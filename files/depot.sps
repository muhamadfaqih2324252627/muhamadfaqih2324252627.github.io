* Letakkan depot_spss.csv di folder kerja, atau ganti /FILE dengan alamat lengkapnya.
GET DATA /TYPE=TXT /FILE='depot_spss.csv' /ARRANGEMENT=DELIMITED /DELIMITERS=',' /FIRSTCASE=2
 /VARIABLES=pelanggan F5 permintaan F5 jarak_lama F8 jarak_1depot F8 jarak_2depot F8 jarak_3depot F8.
EXECUTE.
DESCRIPTIVES VARIABLES=permintaan jarak_lama jarak_1depot jarak_2depot jarak_3depot /STATISTICS=MEAN STDDEV MIN MAX.
EXAMINE VARIABLES=jarak_lama jarak_1depot jarak_2depot jarak_3depot /COMPARE VARIABLES /PLOT=BOXPLOT /STATISTICS=DESCRIPTIVES.
GRAPH /HISTOGRAM=permintaan.
T-TEST PAIRS=jarak_lama WITH jarak_1depot (PAIRED).
NPAR TESTS /FRIEDMAN=jarak_1depot jarak_2depot jarak_3depot.
