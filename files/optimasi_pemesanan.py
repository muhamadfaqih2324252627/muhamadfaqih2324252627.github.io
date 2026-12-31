"""MILP jadwal pemesanan 2018 (lot sizing). x[t]=jumlah pesan, I[t]=stok akhir, y[t]=1 jika memesan."""
import numpy as np
from scipy.optimize import milp, LinearConstraint, Bounds

ramalan = [15.19,16.38,19.96,23.32,24.75,28.09,29.03,25.3,24.22,21.74,24.13,16.61]  # unit/hari, model dekomposisi
hari = [31,28,31,30,31,30,31,31,30,31,30,31]
D = np.round(np.array(ramalan) * hari)
S, h, SS, I0, K = 150000, 2000/12, 21, 21, 2000   # K = kapasitas sekali pesan (asumsi)

n = 12; Z = np.zeros((n, n)); E = np.eye(n)
c = np.r_[np.zeros(n), np.full(n, h), np.full(n, S)]
# neraca stok: I[t] - I[t-1] - x[t] = -D[t]
A = np.hstack([-E, E - np.eye(n, k=-1), Z]); b = -D; b[0] += I0
# x[t] <= K*y[t]
B = np.hstack([E, Z, -K * E])
res = milp(c, constraints=[LinearConstraint(A, b, b), LinearConstraint(B, -np.inf, 0)],
           bounds=Bounds(np.r_[np.zeros(n), np.full(n, SS), np.zeros(n)], np.r_[np.full(n, K), np.full(n, np.inf), np.ones(n)]),
           integrality=np.r_[np.zeros(2*n), np.ones(n)], options={"mip_rel_gap": 0})
x, I = res.x[:n].round(), res.x[n:2*n].round()
print("status", res.message); print("D", D.astype(int).tolist()); print("x", x.astype(int).tolist()); print("I", I.astype(int).tolist())
print("biaya", round(res.fun), "pesan", int(res.x[2*n:].round().sum()), "pesan tiap bulan", round(12*S + 12*SS*h))
