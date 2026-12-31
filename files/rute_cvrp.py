"""CVRP Loggi-n401-k23: nearest neighbor vs Clarke-Wright vs OR-Tools, plus validasi eksak."""
import json, random, re, numpy as np
from ortools.constraint_solver import pywrapcp, routing_enums_pb2 as en

t = open("Loggi-n401-k23.vrp").read()
sec = lambda a, b: t.split(a)[1].split(b)[0].split()
N = 401; D = np.zeros((N, N), int)
D[np.tril_indices(N, -1)] = list(map(int, sec("EDGE_WEIGHT_SECTION", "NODE_COORD_SECTION"))); D += D.T
q = list(map(int, sec("DEMAND_SECTION", "DEPOT_SECTION")[1::2]))
xy = np.array(sec("NODE_COORD_SECTION", "DEMAND_SECTION"), float).reshape(N, 3)[:, 1:]
best = [[0] + [int(v) for v in l.split(":")[1].split()] + [0] for l in open("Loggi-n401-k23.sol") if l.startswith("Route")]
cost = lambda R: int(sum(D[a, b] for r in R for a, b in zip(r, r[1:])))

def nn(ids, C):
    sisa, R = set(ids), []
    while sisa:
        r, muat = [0], 0
        while (c := [j for j in sisa if muat + q[j] <= C]):
            j = min(c, key=lambda j: D[r[-1], j]); r.append(j); sisa.remove(j); muat += q[j]
        R.append(r + [0])
    return R

def savings(ids, C):
    R = {i: [i] for i in ids}
    for s, i, j in sorted(((D[0,i]+D[0,j]-D[i,j], i, j) for i in ids for j in ids if i < j), reverse=True):
        a, b = R[i], R[j]
        if a is b or s <= 0 or sum(q[k] for k in a+b) > C or i not in (a[0], a[-1]) or j not in (b[0], b[-1]): continue
        m = (a if a[-1] == i else a[::-1]) + (b if b[0] == j else b[::-1])
        for k in m: R[k] = m
    return [[0] + r + [0] for r in {id(r): r for r in R.values()}.values()]

def ortools(ids, C, detik):
    node = [0] + list(ids); n = len(node); K = sum(q[i] for i in ids)//C + 4
    M = pywrapcp.RoutingIndexManager(n, K, 0); m = pywrapcp.RoutingModel(M)
    d = m.RegisterTransitMatrix(D[np.ix_(node, node)].tolist()); m.SetArcCostEvaluatorOfAllVehicles(d)
    m.AddDimensionWithVehicleCapacity(m.RegisterUnaryTransitVector([q[i] for i in node]), 0, [C]*K, True, "muat")
    p = pywrapcp.DefaultRoutingSearchParameters()
    p.first_solution_strategy = en.FirstSolutionStrategy.SAVINGS
    p.local_search_metaheuristic = en.LocalSearchMetaheuristic.GUIDED_LOCAL_SEARCH
    p.time_limit.seconds = detik
    s = m.SolveWithParameters(p); R = []
    for k in range(K):
        i, r = m.Start(k), []
        while not m.IsEnd(i): r.append(node[M.IndexToNode(i)]); i = s.Value(m.NextVar(i))
        if len(r) > 1: R.append(r + [0])
    return R

def exact(ids, C):
    """Eksak: Held-Karp untuk tiap himpunan, lalu partisi himpunan (dynamic programming)."""
    n = len(ids); INF = 10**12; H = [[INF]*n for _ in range(1 << n)]
    for i in range(n): H[1 << i][i] = D[0, ids[i]]
    rute = [INF] * (1 << n)
    for S in range(1, 1 << n):
        isi = [i for i in range(n) if S >> i & 1]
        for i in isi:
            for j in range(n):
                if not S >> j & 1: H[S | 1 << j][j] = min(H[S | 1 << j][j], H[S][i] + D[ids[i], ids[j]])
        if sum(q[ids[i]] for i in isi) <= C: rute[S] = min(H[S][i] + D[ids[i], 0] for i in isi)
    f = [0] + [INF] * ((1 << n) - 1)
    for S in range(1, 1 << n):
        T = S
        while T:
            f[S] = min(f[S], rute[T] + f[S ^ T]); T = (T - 1) & S
    return int(f[-1]), True

if __name__ == "__main__":
    random.seed(7); semua = range(1, N); S30 = random.sample(semua, 30); S12 = S30[:12]
    out = {"xy": xy.tolist(), "cek_sol": cost(best), "best": best}
    for nama, ids, C, det in [("kecil", S30, 50, 15), ("penuh", semua, 100, 90)]:
        out[nama] = {m: {"R": R, "cost": cost(R)} for m, R in [("Nearest neighbor", nn(ids, C)), ("Clarke-Wright", savings(ids, C)), ("OR-Tools GLS", ortools(ids, C, det))]}
    out["sens"] = {C: (lambda R: [cost(R), len(R)])(ortools(semua, C, 30)) for C in (75, 100, 125)}
    f, ok = exact(S12, 30); out["val"] = {"milp": f, "optimal": ok, "ortools": cost(ortools(S12, 30, 5))}
    json.dump(out, open("hasil.json", "w"))
    for k in ("kecil", "penuh"): print(k, {m: (v["cost"], len(v["R"])) for m, v in out[k].items()})
    print(out["sens"], out["val"], out["cek_sol"], xy[:3].tolist())
