"""Peramalan permintaan harian dan kebijakan stok (dataset.xlsx: kolom date, sales)."""
import warnings, numpy as np, pandas as pd
from statsmodels.tsa.holtwinters import ExponentialSmoothing
from statsmodels.tsa.statespace.sarimax import SARIMAX
warnings.filterwarnings("ignore")

s = pd.read_excel("dataset.xlsx").set_index("date")["sales"].asfreq("D")
train, test = s[:"2016"], s["2017"]

def faktor(y):
    """Indeks bulanan dan harian (multiplikatif)."""
    r = y / y.groupby(y.index.year).transform("mean")
    bulan = r.groupby(r.index.month).mean()
    hari = r.groupby(r.index.dayofweek).mean()
    return bulan, hari / hari.mean()

def dekomposisi(y, idx):
    bulan, hari = faktor(y)
    tahunan = y.groupby(y.index.year).mean()
    # tren: pertumbuhan tahun terakhir diredam setengah
    level = tahunan.iloc[-1] * (1 + 0.5 * (tahunan.iloc[-1] / tahunan.iloc[-2] - 1))
    return pd.Series(level * bulan[idx.month].values * hari[idx.dayofweek].values, idx)

def holt_winters(y, idx):
    bulan, _ = faktor(y)
    d = y / bulan[y.index.month].values
    m = ExponentialSmoothing(d, trend="add", damped_trend=True, seasonal="mul", seasonal_periods=7).fit()
    return pd.Series(m.forecast(len(idx)).values * bulan[idx.month].values, idx)

def sarima(y, idx):
    def fourier(i):
        t = 2 * np.pi * i.dayofyear.values / 365.25
        return pd.DataFrame({f"{f.__name__}{k}": f(k * t) for k in (1, 2, 3) for f in (np.sin, np.cos)}, i)
    m = SARIMAX(y, exog=fourier(y.index), order=(1, 0, 1), seasonal_order=(0, 1, 1, 7)).fit(disp=False)
    return pd.Series(m.forecast(len(idx), exog=fourier(idx)).values, idx)

model = {"Naive musiman": lambda y, i: pd.Series(s.shift(364)[i].values, i),
         "Holt-Winters": holt_winters, "SARIMA + Fourier": sarima, "Dekomposisi": dekomposisi}

if __name__ == "__main__":
    for nama, f in model.items():
        p = f(train, test.index); e = test - p
        print(f"{nama:18s} MAE={e.abs().mean():.2f} WAPE={e.abs().sum()/test.sum():.1%} bias={e.mean():+.2f}")
    best = dekomposisi
    res = test - best(train, test.index)
    print("std galat", res.std())
    fc = best(s, pd.date_range("2018-01-01", "2018-12-31"))
    print(fc.resample("MS").mean().round(2).tolist(), fc.sum())

    # Simulasi 2017: stok diperiksa harian, kebijakan dibuat hanya dari data 2013-2016
    L, z, S, H = 7, 1.645, 150000, 2000
    p = best(train, test.index)
    r16 = train["2016"] - best(train[:"2015"], train["2016"].index); sg = r16.std()
    Q = round(np.sqrt(2 * p.sum() * S / H))
    mu = p.resample("MS").mean()
    for nama, rop in {"ROP tetap": pd.Series(p.mean()*L + z*sg*L**.5, test.index),
                      "ROP bulanan": pd.Series(mu[test.index.to_period("M").to_timestamp()].values*L + z*sg*L**.5, test.index)}.items():
        stok, pesanan, hilang, rata, n = rop.iloc[0] + Q/2, {}, 0, [], 0
        for i, (d, q) in enumerate(test.items()):
            stok += pesanan.pop(i, 0)
            jual = min(stok, q); hilang += q - jual; stok -= jual
            if stok + sum(pesanan.values()) <= rop[d]:
                pesanan[i + L] = Q; n += 1
            rata.append(stok)
        print(nama, "fill", 1 - hilang/test.sum(), "hilang", hilang, "stok rata2", np.mean(rata), "pesan", n, "Q", Q, "sg", sg)
