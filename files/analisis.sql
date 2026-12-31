-- Tabel mentah: trx(invoice, stock, qty, tgl, price, cust, country). Baris kembar persis sudah dibuang.
-- name: bersih
CREATE TABLE jual AS SELECT *, qty*price AS nilai FROM trx
WHERE invoice NOT LIKE 'C%' AND qty>0 AND price>0 AND stock GLOB '[0-9]*';
-- name: kpi
SELECT ROUND(SUM(nilai)) omzet, COUNT(DISTINCT invoice) pesanan, COUNT(DISTINCT cust) pelanggan, COUNT(DISTINCT stock) produk FROM jual;
-- name: tahunan
SELECT CASE WHEN tgl<'2010-12' THEN 'Des09-Nov10' ELSE 'Des10-Nov11' END th, ROUND(SUM(nilai)) omzet, COUNT(DISTINCT invoice) pesanan
FROM jual WHERE tgl<'2011-12' GROUP BY th;
-- name: bulanan
SELECT substr(tgl,1,7) bln, SUM(nilai) v FROM jual WHERE tgl<'2011-12' GROUP BY bln ORDER BY bln;
-- name: pareto
WITH p AS (SELECT stock, SUM(nilai) v FROM jual GROUP BY stock),
k AS (SELECT v, SUM(v) OVER (ORDER BY v DESC, stock)/SUM(v) OVER () kum FROM p)
SELECT SUM(kum<=0.8) n80, COUNT(*) n FROM k;
-- name: rfm
WITH r AS (SELECT cust, julianday('2011-12-10')-julianday(MAX(tgl)) rec, COUNT(DISTINCT invoice) frek, SUM(nilai) uang FROM jual WHERE cust IS NOT NULL GROUP BY cust),
s AS (SELECT *, NTILE(5) OVER (ORDER BY rec DESC) R, NTILE(5) OVER (ORDER BY frek) F FROM r)
SELECT CASE WHEN R>=4 AND F>=4 THEN 'Utama' WHEN R<=2 AND F>=4 THEN 'Mulai hilang' WHEN R>=4 THEN 'Baru atau jarang' WHEN R<=2 THEN 'Pasif' ELSE 'Menengah' END seg,
COUNT(*) n, ROUND(SUM(uang)) v FROM s GROUP BY seg ORDER BY v DESC;
-- name: batal
SELECT ROUND(-SUM(qty*price)) nilai, COUNT(DISTINCT invoice) n FROM trx WHERE invoice LIKE 'C%' AND stock GLOB '[0-9]*';
-- name: batal_top
SELECT stock, ROUND(-SUM(qty*price)) v FROM trx WHERE invoice LIKE 'C%' AND stock GLOB '[0-9]*' GROUP BY stock ORDER BY v DESC LIMIT 5;
-- name: order_nilai
SELECT SUM(nilai) v FROM jual GROUP BY invoice;
