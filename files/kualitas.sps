* Ganti nama file dengan alamat lengkap. SPCHART memerlukan SPSS dengan fitur Quality Control.
GET DATA /TYPE=TXT /FILE='pistonrings.csv' /ARRANGEMENT=DELIMITED /DELIMITERS=',' /FIRSTCASE=2 /VARIABLES=diameter F8.3 sample F3 trial A5.
EXECUTE.
EXAMINE VARIABLES=diameter /PLOT=HISTOGRAM BOXPLOT NPPLOT.
SPCHART /XR=diameter BY sample.
GET DATA /TYPE=TXT /FILE='orangejuice.csv' /ARRANGEMENT=DELIMITED /DELIMITERS=',' /FIRSTCASE=2 /VARIABLES=sample F3 D F3 size F3 trial A5.
EXECUTE.
SPCHART /P=D BY sample /N=50.
