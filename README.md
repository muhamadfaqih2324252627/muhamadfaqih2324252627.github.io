# Peramalan permintaan dan jadwal pemesanan
Simulasi berbasis asumsi biaya: jadwal MILP memangkas frekuensi pesan 50% dan biaya pesan + simpan stok akhir bulan 12,9% (9,4% bila stok berputar ikut dihitung).
- Model ramalan: dekomposisi, MAE 3,84 unit/hari (naive musiman 5,10), uji 2017.
- Data: https://data.mendeley.com/datasets/xwmbk7n3c8/1 (CC BY 4.0)

## Menjalankan
    pip install -r requirements.txt
    python files/analisis_permintaan.py   # perlu dataset.xlsx (kolom date, sales) di folder kerja
    python files/optimasi_pemesanan.py

Keterbatasan: lead time dan biaya adalah asumsi; promosi dan kapasitas gudang belum dimodelkan.
