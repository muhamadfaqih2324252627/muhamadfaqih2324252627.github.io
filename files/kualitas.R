# Pengendalian kualitas statistik (R dasar). Data: paket qcc (pistonrings, orangejuice).
p <- read.table("pistonrings.txt", header=TRUE); o <- read.table("orangejuice.txt", header=TRUE)

# 1. Peta X-bar dan R: batas dari 25 sampel awal, dipakai memantau 15 sampel berikutnya (n = 5)
x <- tapply(p$diameter, p$sample, mean); r <- tapply(p$diameter, p$sample, function(v) diff(range(v)))
CL <- mean(x[1:25]); Rb <- mean(r[1:25]); UCL <- CL + 0.577*Rb; LCL <- CL - 0.577*Rb; UR <- 2.114*Rb
luar <- which(x > UCL | x < LCL)
# 2. Kapabilitas, spesifikasi 74,000 +/- 0,05 mm (asumsi mengikuti contoh buku teks)
kap <- function(id) {
  m <- mean(p$diameter[p$sample %in% id]); s <- mean(r[id])/2.326
  c(mean=m, sigma=s, Cp=0.1/(6*s), Cpk=min(74.05-m, m-73.95)/(3*s), ppm=1e6*(pnorm(73.95,m,s)+pnorm(74.05,m,s,lower.tail=FALSE)))
}
k1 <- kap(1:25); k2 <- kap(26:40)
# 3. Peta p kaleng jus (n = 50): sebelum dan sesudah penyetelan mesin
a <- o[o$trial,]; b <- o[!o$trial,]
pa <- sum(a$D)/sum(a$size); pb <- sum(b$D)/sum(b$size)
batas <- pa + c(-3,3)*sqrt(pa*(1-pa)/50)
ol <- a$sample[a$D/a$size > batas[2] | a$D/a$size < batas[1]]
uji <- prop.test(c(sum(a$D), sum(b$D)), c(sum(a$size), sum(b$size)))

print(list(CL=CL, UCL=UCL, LCL=LCL, Rbar=Rb, UR=UR, luar=luar, fase1=k1, fase2=k2, p_sebelum=pa, p_sesudah=pb, batas=batas, p_luar=ol, p_value=uji$p.value), digits=6)
j <- function(v) paste0("[", paste(signif(v,7), collapse=","), "]")
writeLines(sprintf('{"x":%s,"r":%s,"L":%s,"k1":%s,"k2":%s,"p":%s,"pl":%s}', j(x), j(r), j(c(LCL,CL,UCL,Rb,UR)), j(k1), j(k2), j(o$D/o$size), j(c(max(0,batas[1]),pa,batas[2],pb))), "../hasil.json")
png("peta_kendali.png", 1200, 500); plot(x, type="b", pch=19, ylim=range(x,LCL,UCL), xlab="Nomor sampel", ylab="Rata-rata diameter (mm)", main="Peta X-bar"); abline(h=c(LCL,CL,UCL), lty=c(2,1,2)); invisible(dev.off())
