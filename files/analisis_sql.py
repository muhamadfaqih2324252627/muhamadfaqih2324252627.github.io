"""Jalankan: python analisis_sql.py  (perlu online_retail_II.xlsx dari UCI, pandas, openpyxl)."""
import sqlite3, re, pandas as pd
def muat():
    d = pd.concat(pd.read_excel("online_retail_II.xlsx", sheet_name=None).values())
    d.columns = ["invoice","stock","desc","qty","tgl","price","cust","country"]
    return d
def jalankan(d):
    d = d.drop_duplicates().copy()
    d["tgl"] = d.tgl.astype(str); d["invoice"] = d.invoice.astype(str); d["stock"] = d.stock.astype(str)
    c = sqlite3.connect(":memory:"); d.drop(columns="desc").to_sql("trx", c, index=False)
    hasil = {}
    for blok in open("analisis.sql").read().split("-- name: ")[1:]:
        nama, q = blok.split("\n", 1)
        if q.lstrip().startswith("CREATE"): c.execute(q)
        else: hasil[nama] = pd.read_sql(q, c)
    return hasil
if __name__ == "__main__":
    for k, v in jalankan(muat()).items(): print("\n##", k); print(v.head(30).to_string(index=False))
