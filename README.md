# Portofolio Muhamad Faqih
Mahasiswa Matematika IPB University. Proyek analisis dan optimasi di bidang Supply Chain, Riset Operasi, Konsultan, dan Data.

**Situs:** https://muhamadfaqih2324252627.github.io/

| No | Proyek | Alat | Hasil utama | Jenis data |
|---|---|---|---|---|
| 1 | [Peramalan dan jadwal pemesanan](https://muhamadfaqih2324252627.github.io/permintaan.html) | Python, Excel | -12,9% biaya pesan + simpan | Publik + asumsi |
| 2 | [Optimasi rute](https://muhamadfaqih2324252627.github.io/rute.html) | Python | -9,2% jarak | Benchmark publik |
| 3 | [Analisis penjualan](https://muhamadfaqih2324252627.github.io/penjualan.html) | SQL, Python | 25% pelanggan, 69% pendapatan | Publik |
| 4 | [Lokasi depot](https://muhamadfaqih2324252627.github.io/depot.html) | Python | -53,3% jarak | Benchmark + asumsi |
| 5 | [Kualitas produksi](https://muhamadfaqih2324252627.github.io/kualitas.html) | R | Cacat 23,1% ke 11,1% | Publik |
| 6 | [Mengapa laba turun](https://muhamadfaqih2324252627.github.io/laba.html) | Excel | Laba -55,3% | Simulasi |

## Struktur
- `*.html`: halaman utama dan proyek
- `projects.json`: daftar proyek pada carousel
- `config.js`: CV, Tentang saya, statistik pengunjung
- `files/`: kode, data, dan laporan

## Menjalankan lokal
    python -m http.server
Lalu buka http://localhost:8000. Kebutuhan pustaka Python ada di `requirements.txt`.

Link lamaran (tanpa kartu coming soon): `/?mode=lamaran&bidang=supply-chain`

## Menjalankan kode tiap proyek
Pasang pustaka: `pip install -r requirements.txt`, lalu jalankan dari folder `files/`.

| Proyek | Perintah | File yang harus diunduh dulu ke `files/` |
|---|---|---|
| Peramalan | `python analisis_permintaan.py`, `python optimasi_pemesanan.py` | `dataset.xlsx` (kolom date, sales) dari [Mendeley](https://data.mendeley.com/datasets/xwmbk7n3c8/1) |
| Rute | `python rute_cvrp.py` | `Loggi-n401-k23.vrp` dan `.sol` dari [CVRPLib](https://galgos.inf.puc-rio.br/cvrplib/en/mission) |
| Depot | `python rute_cvrp.py` **lebih dulu** (membuat `hasil.json`), lalu `python depot.py` | sama dengan proyek rute |
| Penjualan | `python analisis_sql.py` | `online_retail_II.xlsx` dari [UCI](https://archive.ics.uci.edu/dataset/502/online+retail+ii) |
| Kualitas | `Rscript kualitas.R` | sudah tersedia |
