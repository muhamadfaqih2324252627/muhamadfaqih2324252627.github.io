"""Lokasi depot p-median (MILP) lalu rute per depot (OR-Tools). Perlu rute_cvrp.py dan file Loggi."""
import json, numpy as np
from scipy.optimize import milp, LinearConstraint, Bounds
from scipy.sparse import csr_matrix, eye, kron, hstack, vstack
import rute_cvrp as r
D, q, xy, N = r.D, r.q, r.xy, r.N
pel = np.arange(1, N)
# calon depot: depot lama + 60 lokasi pelanggan yang tersebar (farthest point sampling)
calon = [0, 1]
while len(calon) < 61: calon.append(int(pel[np.argmax(D[np.ix_(pel, calon[1:])].min(1))]))
n, m = len(pel), len(calon)

def pmedian(p):
    c = np.r_[(D[np.ix_(pel, calon)] * np.array(q)[pel, None]).ravel(), np.zeros(m)]
    A = hstack([kron(eye(n), np.ones((1, m))), csr_matrix((n, m))])          # tiap pelanggan 1 depot
    B = hstack([eye(n*m), -kron(np.ones((n, 1)), eye(m))])                   # x <= y
    C = hstack([csr_matrix((1, n*m)), csr_matrix(np.ones((1, m)))])          # p depot
    res = milp(c, constraints=[LinearConstraint(A, 1, 1), LinearConstraint(B.tocsr(), -np.inf, 0), LinearConstraint(C, p, p)],
               bounds=Bounds(0, 1), integrality=np.r_[np.zeros(n*m), np.ones(m)], options={"time_limit": 60})
    return [calon[j] for j in np.flatnonzero(res.x[n*m:] > .5)], res.status == 0

def rute(dep, ids):
    """Selesaikan rute dengan depot 'dep' dengan menukar baris depot pada matriks."""
    asli, qa = D.copy(), q[0]
    r.D = D.copy(); r.D[0, :] = asli[dep, :]; r.D[:, 0] = asli[:, dep]; r.D[0, 0] = 0
    R = r.ortools([i for i in ids if i != dep] + ([dep] if dep else []), 100, 25)
    jarak = r.cost(R); r.D = asli
    return [[dep if v == 0 else v for v in x] for x in R], jarak

if __name__ == "__main__":
    lama = json.load(open("hasil.json"))["penuh"]["OR-Tools GLS"]
    S = {"Depot lama": {"dep": [0], "R": lama["R"], "rute": lama["cost"], "pasok": 0, "optimal": True}}
    for p in (1, 2, 3):
        dep, ok = pmedian(p); tugas = {d: [] for d in dep}
        for i in pel: tugas[min(dep, key=lambda d: D[i, d])].append(int(i))
        R, total, pasok = [], 0, 0
        for d, ids in tugas.items():
            x, j = rute(d, ids); R += x; total += j
            trip = -(-sum(q[i] for i in ids) // 1000)          # truk pasok 1.000 unit (asumsi)
            pasok += 2 * int(D[0, d]) * trip
        S[f"{p} depot baru"] = {"dep": dep, "R": R, "rute": total, "pasok": pasok, "optimal": ok}
        print(p, dep, ok, total, pasok, len(R), flush=True)
    for s in S.values(): assert set(pel) <= {v for x in s["R"] for v in x} | set(s["dep"])
    json.dump(S, open("depot.json", "w"))
    with open("depot_spss.csv", "w") as f:
        f.write("pelanggan,permintaan,jarak_lama,jarak_1depot,jarak_2depot,jarak_3depot\n")
        for i in pel: f.write(",".join(map(str, [i, q[i]] + [int(min(D[i, d] for d in s["dep"])) for s in S.values()])) + "\n")
