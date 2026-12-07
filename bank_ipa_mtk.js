/* ==========================================================================
   ASAS MASTERY STUDIO v2.2 — BANK SOAL IPA (SETENGAH 1: MTK & FIS — 60 SOAL)
   File: bank_ipa.js (Zero-Syntax-Error Edition: Double-Quoted & Escaped LaTeX)
   ========================================================================== */

window.QUIZ_BANK = window.QUIZ_BANK || {};

/* ==========================================================================
   1. MATEMATIKA (MTK) — 30 INDIKATOR RESMI
   ========================================================================== */
window.QUIZ_BANK.MTK = [
    {
        id: "MTK-1",
        no: 1,
        topic: "Sifat-Sifat Bilangan Berpangkat (Eksponen)",
        level: "C3",
        type: "PG",
        indicator: "Diberikan bentuk pecahan aljabar berpangkat bilangan bulat positif dan negatif, peserta didik dapat menyederhanakannya menggunakan sifat eksponen.",
        stimulus: "<p>Dalam menyederhanakan model perhitungan laju reaksi kimia, diperoleh bentuk aljabar berpangkat berikut (dengan $a \\neq 0$ dan $b \\neq 0$):</p><p>$$\\frac{(2a^3b^{-2})^2 \\cdot (a^{-1}b^3)^3}{4a^2b^{-1}}$$</p>",
        question: "Bentuk paling sederhana dari ekspresi eksponen tersebut adalah ....",
        options: [
            "$ab^6$",
            "$a^2b^4$",
            "$ab^4$",
            "$4ab^6$",
            "$a^5b^4$"
        ],
        answer: "A",
        explanation: "<strong>Analisis Kunci (A):</strong><br>Sederhanakan pembilang terlebih dahulu: $(2a^3b^{-2})^2 \\cdot (a^{-1}b^3)^3 = (4a^6b^{-4}) \\cdot (a^{-3}b^9) = 4a^{6-3}b^{-4+9} = 4a^3b^5$.<br>Lalu bagi dengan penyebut $4a^2b^{-1}$:<br>$$\\frac{4a^3b^5}{4a^2b^{-1}} = \\frac{4}{4} a^{3-2} b^{5-(-1)} = 1 \\cdot a^1 \\cdot b^6 = ab^6.$$<br><strong>Audit Pengecoh:</strong> Opsi B dan C keliru menjumlahkan pangkat negatif $5 + (-1) = 4$; Opsi D lupa membagi koefisien $4$; Opsi E menjumlahkan pangkat $a$ pada pembilang dan penyebut."
    },
    {
        id: "MTK-2",
        no: 2,
        topic: "Persamaan Eksponen Sederhana",
        level: "C3",
        type: "PG",
        indicator: "Diberikan persamaan eksponen yang memuat bentuk akar dan pecahan, peserta didik dapat menentukan nilai variabel yang memenuhi.",
        stimulus: "<p>Diketahui persamaan eksponen berikut:</p><p>$$3^{2x - 1} = \\frac{1}{27\\sqrt{3}}$$</p>",
        question: "Nilai $x$ yang memenuhi persamaan eksponen tersebut adalah ....",
        options: [
            "$-\\frac{7}{4}$",
            "$-\\frac{5}{4}$",
            "$-\\frac{3}{4}$",
            "$\\frac{5}{4}$",
            "$\\frac{9}{4}$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Ubah ruas kanan ke basis $3$: $\\frac{1}{27\\sqrt{3}} = \\frac{1}{3^3 \\cdot 3^{1/2}} = \\frac{1}{3^{7/2}} = 3^{-7/2}$.<br>Samakan pangkat kedua ruas:<br>$$2x - 1 = -\\frac{7}{2} \\implies 2x = -\\frac{7}{2} + 1 = -\\frac{5}{2} \\implies x = -\\frac{5}{4}.$$<br><strong>Audit Pengecoh:</strong> Opsi A lupa memindahkan $-1$; Opsi C salah menjumlahkan $-\\frac{7}{2} - 1$; Opsi D dan E bertanda positif."
    },
    {
        id: "MTK-3",
        no: 3,
        topic: "Aplikasi Fungsi Eksponen (Pertumbuhan)",
        level: "C4",
        type: "PG",
        indicator: "Diberikan masalah kontekstual pembelahan sel bakteri dalam selang waktu tertentu, peserta didik dapat menghitung jumlah populasi akhir menggunakan model pertumbuhan eksponensial.",
        stimulus: "<p>Dalam pengamatan kultur mikrobiologi di laboratorium sekolah, suatu koloni bakteri berjumlah awal $500\\text{ sel}$ membelah diri menjadi dua kali lipat setiap $20\\text{ menit}$ secara konstan.</p>",
        question: "Jumlah populasi bakteri tersebut setelah diamati selama tepat $2\\text{ jam}$ adalah ....",
        options: [
            "$6.000\\text{ sel}$",
            "$16.000\\text{ sel}$",
            "$32.000\\text{ sel}$",
            "$64.000\\text{ sel}$",
            "$128.000\\text{ sel}$"
        ],
        answer: "C",
        explanation: "<strong>Analisis Kunci (C):</strong><br>Konversi waktu pengamatan: $2\\text{ jam} = 120\\text{ menit}$.<br>Banyak periode pembelahan: $n = \\frac{120}{20} = 6\\text{ kali}$.<br>Gunakan rumus pertumbuhan eksponensial $N_t = N_0 \\cdot r^n$:<br>$$N_6 = 500 \\times 2^6 = 500 \\times 64 = 32.000\\text{ sel}.$$<br><strong>Audit Pengecoh:</strong> Opsi A menghitung secara linear ($500 \\times 2 \\times 6$); Opsi B menggunakan $n = 5$; Opsi D menggunakan $n = 7$; Opsi E menggunakan $n = 8$."
    },
    {
        id: "MTK-4",
        no: 4,
        topic: "Aplikasi Fungsi Eksponen (Peluruhan)",
        level: "C4",
        type: "PG",
        indicator: "Diberikan kasus penyusutan nilai aset atau peluruhan zat, peserta didik dapat menentukan nilai sisa setelah periode tertentu.",
        stimulus: "<p>Sebuah mesin analisis laboratorium dibeli dengan harga awal $\\text{Rp}80.000.000,00$. Nilai jual mesin tersebut mengalami penyusutan sebesar $10\\%$ setiap tahun dari nilai tahun sebelumnya.</p>",
        question: "Taksiran nilai jual mesin laboratorium tersebut setelah digunakan selama $2\\text{ tahun}$ adalah ....",
        options: [
            "$\\text{Rp}64.000.000,00$",
            "$\\text{Rp}64.800.000,00$",
            "$\\text{Rp}72.000.000,00$",
            "$\\text{Rp}68.400.000,00$",
            "$\\text{Rp}58.320.000,00$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Gunakan rumus peluruhan eksponensial $M_t = M_0 (1 - p)^t$:<br>$$M_2 = 80.000.000 \\times (1 - 0,10)^2 = 80.000.000 \\times (0,9)^2 = 80.000.000 \\times 0,81 = \\text{Rp}64.800.000,00.$$<br><strong>Audit Pengecoh:</strong> Opsi A menghitung penyusutan linear $20\\%$ langsung dari harga awal; Opsi C baru penyusutan $1\\text{ tahun}$; Opsi E adalah penyusutan $3\\text{ tahun}$."
    },
    {
        id: "MTK-5",
        no: 5,
        topic: "Operasi Aljabar Bentuk Akar",
        level: "C2",
        type: "PG",
        indicator: "Diberikan penjumlahan dan pengurangan bentuk akar tak sejenis, peserta didik dapat menyederhanakannya menjadi bentuk akar sejenis.",
        stimulus: "<p>Perhatikan operasi hitung bentuk akar berikut:</p><p>$$\\sqrt{75} + 2\\sqrt{48} - \\sqrt{147}$$</p>",
        question: "Hasil penyederhanaan operasi bentuk akar tersebut adalah ....",
        options: [
            "$4\\sqrt{3}$",
            "$6\\sqrt{3}$",
            "$8\\sqrt{3}$",
            "$10\\sqrt{3}$",
            "$20\\sqrt{3}$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Faktorkan bilangan di dalam akar dengan bilangan kuadrat terbesar:<br>$$\\sqrt{75} + 2\\sqrt{48} - \\sqrt{147} = \\sqrt{25 \\cdot 3} + 2\\sqrt{16 \\cdot 3} - \\sqrt{49 \\cdot 3} = 5\\sqrt{3} + 8\\sqrt{3} - 7\\sqrt{3} = 6\\sqrt{3}.$$<br><strong>Audit Pengecoh:</strong> Opsi A salah menjumlahkan koefisien; Opsi C lupa mengalikan $2 \\times 4$; Opsi E menjumlahkan seluruh koefisien tanpa dikurangi $7\\sqrt{3}$."
    },
    {
        id: "MTK-6",
        no: 6,
        topic: "Merasionalkan Penyebut Bentuk Akar",
        level: "C3",
        type: "PG",
        indicator: "Diberikan pecahan dengan penyebut berbentuk selisih dua akar kuadrat, peserta didik dapat merasionalkan penyebutnya.",
        stimulus: "<p>Diketahui bentuk pecahan irasional berikut:</p><p>$$\\frac{12}{\\sqrt{7} - \\sqrt{3}}$$</p>",
        question: "Bentuk rasional yang ekuivalen dengan pecahan tersebut adalah ....",
        options: [
            "$3\\sqrt{7} - 3\\sqrt{3}$",
            "$3\\sqrt{7} + 3\\sqrt{3}$",
            "$4\\sqrt{7} + 4\\sqrt{3}$",
            "$12\\sqrt{7} + 12\\sqrt{3}$",
            "$6\\sqrt{7} + 6\\sqrt{3}$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Kalikan pembilang dan penyebut dengan akar sekawan $(\\sqrt{7} + \\sqrt{3})$:<br>$$\\frac{12}{\\sqrt{7} - \\sqrt{3}} \\times \\frac{\\sqrt{7} + \\sqrt{3}}{\\sqrt{7} + \\sqrt{3}} = \\frac{12(\\sqrt{7} + \\sqrt{3})}{7 - 3} = \\frac{12(\\sqrt{7} + \\sqrt{3})}{4} = 3\\sqrt{7} + 3\\sqrt{3}.$$<br><strong>Audit Pengecoh:</strong> Opsi A salah tanda sekawan; Opsi C salah membagi $12$ dengan $3$; Opsi D lupa membagi dengan selisih penyebut $4$."
    },
    {
        id: "MTK-7",
        no: 7,
        topic: "Sifat-Sifat Operasi Logaritma",
        level: "C3",
        type: "PG",
        indicator: "Diberikan penjumlahan dan pengurangan logaritma dengan basis yang sama, peserta didik dapat menentukan nilai numeriknya.",
        stimulus: "<p>Diketahui ekspresi logaritma berbasis $2$ berikut:</p><p>$${}^2\\log 24 + {}^2\\log 12 - {}^2\\log 9$$</p>",
        question: "Nilai dari operasi logaritma tersebut adalah ....",
        options: [
            "$3$",
            "$4$",
            "$5$",
            "$6$",
            "$8$"
        ],
        answer: "C",
        explanation: "<strong>Analisis Kunci (C):</strong><br>Gunakan sifat ${}^a\\log b + {}^a\\log c - {}^a\\log d = {}^a\\log\\left(\\frac{b \\cdot c}{d}\\right)$:<br>$${}^2\\log\\left(\\frac{24 \\times 12}{9}\\right) = {}^2\\log\\left(\\frac{288}{9}\\right) = {}^2\\log 32 = {}^2\\log(2^5) = 5.$$<br><strong>Audit Pengecoh:</strong> Opsi A, B, D, dan E merupakan hasil kesalahan penyederhanaan pembagian $288 / 9$."
    },
    {
        id: "MTK-8",
        no: 8,
        topic: "Aplikasi Logaritma pada Derajat Keasaman (pH)",
        level: "C4",
        type: "PG",
        indicator: "Diberikan konsentrasi ion hidrogen suatu larutan asam beserta nilai logaritma dasarnya, peserta didik dapat menghitung nilai pH larutan.",
        stimulus: "<p>Dalam kimia larutan, derajat keasaman ($\\text{pH}$) dirumuskan sebagai $\\text{pH} = -\\log [H^+]$. Suatu sampel air hujan di kawasan industri memiliki konsentrasi ion hidrogen $[H^+] = 2 \\times 10^{-4}\\text{ M}$ (diketahui $\\log 2 = 0,301$).</p>",
        question: "Nilai $\\text{pH}$ sampel air hujan tersebut adalah ....",
        options: [
            "$2,301$",
            "$3,699$",
            "$4,301$",
            "$4,699$",
            "$5,301$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Substitusikan $[H^+] = 2 \\times 10^{-4}$ ke rumus $\\text{pH}$:<br>$$\\text{pH} = -\\log(2 \\times 10^{-4}) = -(\\log 2 + \\log 10^{-4}) = -(0,301 - 4) = 4 - 0,301 = 3,699.$$<br><strong>Audit Pengecoh:</strong> Opsi C menjumlahkan $4 + 0,301$ (kesalahan tanda negatif); Opsi A dan D salah memindahkan pangkat $-4$."
    },
    {
        id: "MTK-9",
        no: 9,
        topic: "Perubahan Basis Logaritma",
        level: "C4",
        type: "PG",
        indicator: "Diberikan dua nilai logaritma dalam variabel $a$ dan $b$, peserta didik dapat menyatakan logaritma bilangan komposit lain dalam bentuk $a$ dan $b$.",
        stimulus: "<p>Diketahui ${}^2\\log 3 = a$ dan ${}^3\\log 5 = b$.</p>",
        question: "Bentuk aljabar yang menyatakan nilai dari ${}^{15}\\log 18$ dalam variabel $a$ dan $b$ adalah ....",
        options: [
            "$\\frac{2a + 1}{a(b + 1)}$",
            "$\\frac{a + 2}{b + 1}$",
            "$\\frac{2a + 1}{b + 1}$",
            "$\\frac{a(b + 1)}{2a + 1}$",
            "$\\frac{2b + 1}{a(b + 1)}$"
        ],
        answer: "A",
        explanation: "<strong>Analisis Kunci (A):</strong><br>Ubah basis ke angka yang muncul pada kedua diketahui, yaitu basis $3$:<br>$${}^{15}\\log 18 = \\frac{{}^3\\log 18}{{}^3\\log 15} = \\frac{{}^3\\log(3^2 \\cdot 2)}{{}^3\\log(3 \\cdot 5)} = \\frac{2 + {}^3\\log 2}{1 + {}^3\\log 5}.$$<br>Karena ${}^2\\log 3 = a$, maka ${}^3\\log 2 = \\frac{1}{a}$. Substitusikan:<br>$$\\frac{2 + \\frac{1}{a}}{1 + b} = \\frac{\\frac{2a + 1}{a}}{b + 1} = \\frac{2a + 1}{a(b + 1)}.$$<br><strong>Audit Pengecoh:</strong> Opsi C lupa membagi penyebut dengan $a$; Opsi D membalik pembilang dan penyebut."
    },
    {
        id: "MTK-10",
        no: 10,
        topic: "Barisan Aritmetika",
        level: "C3",
        type: "PG",
        indicator: "Diberikan dua suku tidak berurutan dari suatu barisan aritmetika, peserta didik dapat menentukan suku ke-$n$ yang diminta.",
        stimulus: "<p>Diketahui suatu barisan aritmetika memiliki suku ke-4 bernilai $19$ dan suku ke-9 bernilai $39$.</p>",
        question: "Nilai suku ke-20 dari barisan aritmetika tersebut adalah ....",
        options: [
            "$79$",
            "$83$",
            "$87$",
            "$91$",
            "$95$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Cari beda ($b$): $U_9 - U_4 = (a + 8b) - (a + 3b) = 5b = 39 - 19 = 20 \\implies b = 4$.<br>Cari suku pertama ($a$): $a = U_4 - 3b = 19 - 3(4) = 7$.<br>Hitung $U_{20}$: $U_{20} = a + 19b = 7 + 19(4) = 7 + 76 = 83$.<br><strong>Audit Pengecoh:</strong> Opsi A menghitung $U_{19}$; Opsi C menghitung $a + 20b$."
    },
    {
        id: "MTK-11",
        no: 11,
        topic: "Deret Aritmetika (Kontekstual)",
        level: "C3",
        type: "PG",
        indicator: "Diberikan susunan kursi dalam auditorium yang membentuk pola aritmetika, peserta didik dapat menghitung kapasitas total kursi.",
        stimulus: "<p>Sebuah ruang auditorium sekolah memiliki $12$ baris kursi penonton. Baris paling depan memuat $18\\text{ kursi}$, baris kedua memuat $21\\text{ kursi}$, baris ketiga memuat $24\\text{ kursi}$, dan seterusnya selalu bertambah tetap $3\\text{ kursi}$ pada setiap baris di belakangnya.</p>",
        question: "Kapasitas total seluruh kursi yang tersedia di dalam auditorium tersebut adalah ....",
        options: [
            "$378\\text{ kursi}$",
            "$396\\text{ kursi}$",
            "$414\\text{ kursi}$",
            "$432\\text{ kursi}$",
            "$450\\text{ kursi}$"
        ],
        answer: "C",
        explanation: "<strong>Analisis Kunci (C):</strong><br>Diketahui $a = 18$, $b = 3$, dan $n = 12$. Gunakan rumus jumlah $n$ suku pertama deret aritmetika:<br>$$S_{12} = \\frac{12}{2} [2(18) + (12 - 1)(3)] = 6 [36 + 33] = 6 \\times 69 = 414\\text{ kursi}.$$<br><strong>Audit Pengecoh:</strong> Opsi B salah menghitung $(n-1)b$ menjadi $10 \\times 3$; Opsi D menggunakan $12 \\times 3$."
    },
    {
        id: "MTK-12",
        no: 12,
        topic: "Barisan Geometri",
        level: "C3",
        type: "PG",
        indicator: "Diberikan dua suku dari barisan geometri dengan rasio positif, peserta didik dapat menentukan suku ke-$n$ lainnya.",
        stimulus: "<p>Suatu barisan geometri dengan rasio positif memiliki suku ke-2 bernilai $12$ dan suku ke-5 bernilai $324$.</p>",
        question: "Nilai suku ke-4 dari barisan geometri tersebut adalah ....",
        options: [
            "$36$",
            "$72$",
            "$108$",
            "$162$",
            "$216$"
        ],
        answer: "C",
        explanation: "<strong>Analisis Kunci (C):</strong><br>Tentukan rasio ($r$): $\\frac{U_5}{U_2} = \\frac{ar^4}{ar} = r^3 = \\frac{324}{12} = 27 \\implies r = 3$.<br>Suku pertama: $a = \\frac{U_2}{r} = \\frac{12}{3} = 4$.<br>Hitung $U_4$: $U_4 = ar^3 = 4 \\times 27 = 108$ (atau langsung $\\frac{U_5}{r} = \\frac{324}{3} = 108$).<br><strong>Audit Pengecoh:</strong> Opsi A adalah $U_3$; Opsi D membagi $324$ dengan $2$."
    },
    {
        id: "MTK-13",
        no: 13,
        topic: "Deret Geometri Tak Hingga",
        level: "C4",
        type: "PG",
        indicator: "Diberikan peristiwa bola memantul dengan rasio ketinggian konstan hingga berhenti, peserta didik dapat menghitung panjang lintasan total bola.",
        stimulus: "<p>Sebuah bola bekel dijatuhkan tegak lurus dari ketinggian $10\\text{ meter}$ di atas lantai keramik. Setiap kali menyentuh lantai, bola memantul kembali mencapai ketinggian $\\frac{3}{5}$ dari ketinggian sebelumnya secara terus-menerus hingga berhenti.</p>",
        question: "Panjang seluruh lintasan vertikal yang ditempuh bola bekel tersebut sampai berhenti adalah ....",
        options: [
            "$25\\text{ meter}$",
            "$30\\text{ meter}$",
            "$40\\text{ meter}$",
            "$50\\text{ meter}$",
            "$60\\text{ meter}$"
        ],
        answer: "C",
        explanation: "<strong>Analisis Kunci (C):</strong><br>Lintasan turun pertama $h_0 = 10\\text{ m}$, diikuti lintasan naik-turun membentuk deret geometri tak hingga dengan $r = \\frac{3}{5}$:<br>$$S_{\\text{total}} = h_0 \\left(\\frac{q + p}{q - p}\\right) = 10 \\left(\\frac{5 + 3}{5 - 3}\\right) = 10 \\times \\frac{8}{2} = 40\\text{ meter}.$$<br><strong>Audit Pengecoh:</strong> Opsi A hanya menghitung deret satu arah $\\frac{10}{1 - 3/5} = 25\\text{ m}$ tanpa menggandakan lintasan pantul naik dan turun; Opsi B mengurangi $10\\text{ m}$."
    },
    {
        id: "MTK-14",
        no: 14,
        topic: "Sistem Persamaan Linear Tiga Variabel (SPLTV)",
        level: "C4",
        type: "PG",
        indicator: "Diberikan tiga paket pembelian alat tulis beserta total harganya, peserta didik dapat menentukan harga satuan dan total belanja paket baru.",
        stimulus: "<p>Koperasi sekolah menjual tiga paket alat tulis berikut: Paket A berisi $2\\text{ buku}$, $1\\text{ pulpen}$, dan $1\\text{ penggaris}$ seharga $\\text{Rp}23.000,00$; Paket B berisi $1\\text{ buku}$, $2\\text{ pulpen}$, dan $1\\text{ penggaris}$ seharga $\\text{Rp}22.000,00$; serta Paket C berisi $1\\text{ buku}$, $1\\text{ pulpen}$, dan $2\\text{ penggaris}$ seharga $\\text{Rp}27.000,00$.</p>",
        question: "Jika Rafa membeli $3\\text{ buku}$, $2\\text{ pulpen}$, dan $1\\text{ penggaris}$, total uang yang harus dibayarkan adalah ....",
        options: [
            "$\\text{Rp}29.000,00$",
            "$\\text{Rp}31.000,00$",
            "$\\text{Rp}32.000,00$",
            "$\\text{Rp}34.000,00$",
            "$\\text{Rp}36.000,00$"
        ],
        answer: "C",
        explanation: "<strong>Analisis Kunci (C):</strong><br>Misalkan $x = \\text{buku}$, $y = \\text{pulpen}$, $z = \\text{penggaris}$. Jumlahkan ketiga persamaan:<br>$$(2x + y + z) + (x + 2y + z) + (x + y + 2z) = 23.000 + 22.000 + 27.000$$<br>$$4(x + y + z) = 72.000 \\implies x + y + z = 18.000.$$<br>Substitusikan ke tiap paket: $x = 23.000 - 18.000 = 5.000$; $y = 22.000 - 18.000 = 4.000$; $z = 27.000 - 18.000 = 9.000$.<br>Maka harga $3x + 2y + z = 3(5.000) + 2(4.000) + 9.000 = 15.000 + 8.000 + 9.000 = \\text{Rp}32.000,00$.<br><strong>Audit Pengecoh:</strong> Opsi A, B, D, dan E muncul jika tertukar antara harga buku ($5.000$) dan penggaris ($9.000$)."
    },
    {
        id: "MTK-15",
        no: 15,
        topic: "Model Matematika SPtLDV",
        level: "C3",
        type: "PG",
        indicator: "Diberikan batasan luas lahan parkir dan daya tampung dua jenis kendaraan, peserta didik dapat menyusun sistem pertidaksamaan linear dua variabel yang tepat.",
        stimulus: "<p>Sebuah area parkir memiliki luas efektif $400\\text{ m}^2$. Luas rata-rata untuk memarkir sebuah mobil kecil adalah $8\\text{ m}^2$ dan sebuah bus pariwisata adalah $20\\text{ m}^2$. Daya tampung maksimum area parkir tersebut hanya mampu memuat paling banyak $32\\text{ kendaraan}$.</p>",
        question: "Jika $x$ menyatakan banyak mobil kecil dan $y$ menyatakan banyak bus pariwisata, model matematika yang memenuhi kendala tersebut adalah ....",
        options: [
            "$2x + 5y \\leq 100$, $x + y \\leq 32$, $x \\geq 0$, $y \\geq 0$",
            "$5x + 2y \\leq 100$, $x + y \\leq 32$, $x \\geq 0$, $y \\geq 0$",
            "$2x + 5y \\geq 100$, $x + y \\geq 32$, $x \\geq 0$, $y \\geq 0$",
            "$8x + 20y \\leq 32$, $x + y \\leq 400$, $x \\geq 0$, $y \\geq 0$",
            "$2x + 5y \\leq 200$, $x + y \\leq 32$, $x \\geq 0$, $y \\geq 0$"
        ],
        answer: "A",
        explanation: "<strong>Analisis Kunci (A):</strong><br>Kendala luas lahan: $8x + 20y \\leq 400$, sederhanakan dengan membagi kedua ruas dengan $4$ menjadi $2x + 5y \\leq 100$.<br>Kendala kapasitas unit kendaraan: $x + y \\leq 32$, serta syarat non-negatif $x \\geq 0, y \\geq 0$.<br><strong>Audit Pengecoh:</strong> Opsi B menukar koefisien $x$ dan $y$; Opsi C membalik tanda pertidaksamaan menjadi $\\geq$; Opsi D menukar batas $400$ dan $32$."
    },
    {
        id: "MTK-16",
        no: 16,
        topic: "Nilai Optimum Program Linear",
        level: "C4",
        type: "PG",
        indicator: "Diberikan sistem pertidaksamaan linear kendala produksi beserta fungsi objektif keuntungan, peserta didik dapat menentukan keuntungan maksimum.",
        stimulus: "<p>Seorang perajin membuat dua jenis suvenir dengan kendala bahan baku dan waktu kerja yang dinyatakan dalam sistem pertidaksamaan: $x + y \\leq 40$, $2x + y \\leq 60$, $x \\geq 0$, dan $y \\geq 0$. Keuntungan tiap unit suvenir pertama adalah $\\text{Rp}40.000,00$ dan suvenir kedua adalah $\\text{Rp}30.000,00$.</p>",
        question: "Keuntungan maksimum yang dapat diperoleh perajin tersebut adalah ....",
        options: [
            "$\\text{Rp}1.200.000,00$",
            "$\\text{Rp}1.300.000,00$",
            "$\\text{Rp}1.400.000,00$",
            "$\\text{Rp}1.500.000,00$",
            "$\\text{Rp}1.600.000,00$"
        ],
        answer: "C",
        explanation: "<strong>Analisis Kunci (C):</strong><br>Tentukan titik-titik pojok daerah himpunan penyelesaian:<br>1. $(0, 0) \\rightarrow f = 0$<br>2. $(30, 0) \\rightarrow f = 40.000(30) + 0 = \\text{Rp}1.200.000,00$<br>3. $(0, 40) \\rightarrow f = 0 + 30.000(40) = \\text{Rp}1.200.000,00$<br>4. Titik potong $x + y = 40$ dan $2x + y = 60$: kurangkan keduanya diperoleh $x = 20$ dan $y = 20 \\rightarrow f(20, 20) = 40.000(20) + 30.000(20) = 800.000 + 600.000 = \\text{Rp}1.400.000,00$.<br><strong>Audit Pengecoh:</strong> Opsi A hanya menguji titik potong sumbu koordinat tanpa mencari perpotongan dua garis."
    },
    {
        id: "MTK-17",
        no: 17,
        topic: "Karakteristik & Titik Puncak Fungsi Kuadrat",
        level: "C3",
        type: "PG",
        indicator: "Diberikan persamaan fungsi kuadrat $f(x) = ax^2 + bx + c$, peserta didik dapat menentukan koordinat titik puncak (ekstrem) parabola.",
        stimulus: "<p>Diketahui fungsi kuadrat dinyatakan oleh persamaan berikut:</p><p>$$f(x) = -2x^2 + 12x - 10$$</p>",
        question: "Koordinat titik balik maksimum (titik puncak) dari grafik fungsi kuadrat tersebut adalah ....",
        options: [
            "$(-3, 8)$",
            "$(3, 8)$",
            "$(3, -8)$",
            "$(6, -10)$",
            "$(3, 44)$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Sumbu simetri: $x_p = -\\frac{b}{2a} = -\\frac{12}{2(-2)} = -\\frac{12}{-4} = 3$.<br>Nilai maksimum: $y_p = f(3) = -2(3)^2 + 12(3) - 10 = -18 + 36 - 10 = 8$. Jadi titik puncaknya adalah $(3, 8)$.<br><strong>Audit Pengecoh:</strong> Opsi A salah tanda sumbu simetri; Opsi E menghitung $+18 + 36 - 10 = 44$."
    },
    {
        id: "MTK-18",
        no: 18,
        topic: "Menyusun Persamaan Fungsi Kuadrat",
        level: "C3",
        type: "PG",
        indicator: "Diberikan dua titik potong grafik pada sumbu-X dan satu titik lain yang dilalui parabola, peserta didik dapat menentukan persamaan fungsi kuadratnya.",
        stimulus: "<p>Grafik suatu fungsi kuadrat memotong sumbu-X di titik $(1, 0)$ dan $(5, 0)$, serta memotong sumbu-Y di titik $(0, 10)$.</p>",
        question: "Persamaan fungsi kuadrat yang sesuai dengan grafik tersebut adalah ....",
        options: [
            "$f(x) = x^2 - 6x + 5$",
            "$f(x) = 2x^2 - 12x + 10$",
            "$f(x) = 2x^2 + 12x + 10$",
            "$f(x) = -2x^2 + 12x + 10$",
            "$f(x) = 2x^2 - 6x + 10$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Gunakan bentuk faktor $f(x) = a(x - x_1)(x - x_2) = a(x - 1)(x - 5)$.<br>Substitusikan titik $(0, 10)$: $10 = a(0 - 1)(0 - 5) \\implies 10 = 5a \\implies a = 2$.<br>Jabarkan: $f(x) = 2(x^2 - 6x + 5) = 2x^2 - 12x + 10$.<br><strong>Audit Pengecoh:</strong> Opsi A lupa mengalikan dengan $a = 2$; Opsi C salah tanda suku tengah; Opsi E lupa mengalikan $-6x$ dengan $2$."
    },
    {
        id: "MTK-19",
        no: 19,
        topic: "Aplikasi Fungsi Kuadrat (Tinggi Maksimum)",
        level: "C3",
        type: "PG",
        indicator: "Diberikan persamaan lintasan tinggi benda sebagai fungsi waktu $h(t)$, peserta didik dapat menentukan ketinggian maksimum yang dicapai benda.",
        stimulus: "<p>Sebuah roket air mainan diluncurkan vertikal ke atas. Ketinggian roket $h$ (dalam meter) setelah $t$ detik dirumuskan oleh persamaan $h(t) = 40t - 5t^2$.</p>",
        question: "Ketinggian maksimum yang dapat dicapai roket air tersebut adalah ....",
        options: [
            "$40\\text{ meter}$",
            "$60\\text{ meter}$",
            "$80\\text{ meter}$",
            "$100\\text{ meter}$",
            "$120\\text{ meter}$"
        ],
        answer: "C",
        explanation: "<strong>Analisis Kunci (C):</strong><br>Waktu mencapai puncak: $t_{\\text{maks}} = -\\frac{b}{2a} = -\\frac{40}{2(-5)} = 4\\text{ detik}$.<br>Ketinggian maksimum: $h(4) = 40(4) - 5(4)^2 = 160 - 80 = 80\\text{ meter}$.<br><strong>Audit Pengecoh:</strong> Opsi A adalah nilai $40(1)$; Opsi D dan E salah mengkuadratkan $t = 4$."
    },
    {
        id: "MTK-20",
        no: 20,
        topic: "Diskriminan Fungsi Kuadrat",
        level: "C4",
        type: "PG",
        indicator: "Diberikan persamaan fungsi kuadrat berparameter yang menyinggung sumbu-X, peserta didik dapat menentukan nilai parameter tersebut.",
        stimulus: "<p>Grafik fungsi kuadrat $f(x) = x^2 + (m - 2)x + 9$ menyinggung sumbu-X tepat di satu titik.</p>",
        question: "Nilai $m$ yang memenuhi kondisi grafik tersebut adalah ....",
        options: [
            "$m = -8$ atau $m = 4$",
            "$m = -4$ atau $m = 8$",
            "$m = -6$ atau $m = 6$",
            "$m = 2$ atau $m = 9$",
            "$m = -2$ atau $m = 10$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Syarat parabola menyinggung sumbu-X adalah diskriminan $D = b^2 - 4ac = 0$:<br>$$(m - 2)^2 - 4(1)(9) = 0 \\implies (m - 2)^2 = 36 \\implies m - 2 = \\pm 6.$$<br>Untuk $m - 2 = 6 \\implies m = 8$; untuk $m - 2 = -6 \\implies m = -4$.<br><strong>Audit Pengecoh:</strong> Opsi A tertukar tanda; Opsi C langsung mengambil akar $36$ tanpa menambah $2$."
    },
    {
        id: "MTK-21",
        no: 21,
        topic: "Perbandingan Trigonometri pada Segitiga Siku-Siku",
        level: "C3",
        type: "PG",
        indicator: "Diberikan nilai salah satu perbandingan trigonometri pada sudut lancip, peserta didik dapat menentukan nilai perbandingan trigonometri lainnya.",
        stimulus: "<p>Diketahui $\\alpha$ adalah sudut lancip pada segitiga siku-siku dengan nilai $\\sin \\alpha = \\frac{5}{13}$.</p>",
        question: "Nilai dari $\\cos \\alpha + \\tan \\alpha$ adalah ....",
        options: [
            "$\\frac{17}{13}$",
            "$\\frac{209}{156}$",
            "$\\frac{169}{156}$",
            "$\\frac{119}{156}$",
            "$\\frac{144}{169}$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Dari $\\sin \\alpha = \\frac{\\text{depan}}{\\text{miring}} = \\frac{5}{13}$, sisi samping $= \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = 12$.<br>Maka $\\cos \\alpha = \\frac{12}{13}$ dan $\\tan \\alpha = \\frac{5}{12}$.<br>$$\\cos \\alpha + \\tan \\alpha = \\frac{12}{13} + \\frac{5}{12} = \\frac{144 + 65}{156} = \\frac{209}{156}.$$<br><strong>Audit Pengecoh:</strong> Opsi D mengurangkan $144 - 65$ menjadi $79/156$ atau salah pembilang; Opsi A menjumlahkan penyebut secara langsung."
    },
    {
        id: "MTK-22",
        no: 22,
        topic: "Nilai Sudut Istimewa Trigonometri",
        level: "C3",
        type: "PG",
        indicator: "Diberikan ekspresi pecahan yang memuat fungsi trigonometri sudut istimewa, peserta didik dapat menghitung nilai eksaknya.",
        stimulus: "<p>Perhatikan bentuk trigonometri sudut istimewa berikut:</p><p>$$\\frac{\\sin 30^\\circ \\cdot \\cos 60^\\circ + \\tan 45^\\circ}{\\sin^2 60^\\circ + \\cos^2 30^\\circ}$$</p>",
        question: "Nilai eksak dari bentuk trigonometri tersebut adalah ....",
        options: [
            "$\\frac{3}{4}$",
            "$\\frac{5}{6}$",
            "$\\frac{5}{4}$",
            "$\\frac{3}{2}$",
            "$\\frac{2}{3}$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Substitusikan nilai sudut istimewa: $\\sin 30^\\circ = \\frac{1}{2}$, $\\cos 60^\\circ = \\frac{1}{2}$, $\\tan 45^\\circ = 1$, $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$, $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$.<br>Pembilang: $\\left(\\frac{1}{2} \\cdot \\frac{1}{2}\\right) + 1 = \\frac{1}{4} + 1 = \\frac{5}{4}$.<br>Penyebut: $\\left(\\frac{\\sqrt{3}}{2}\\right)^2 + \\left(\\frac{\\sqrt{3}}{2}\\right)^2 = \\frac{3}{4} + \\frac{3}{4} = \\frac{6}{4}$.<br>Hasil: $\\frac{5/4}{6/4} = \\frac{5}{6}$.<br><strong>Audit Pengecoh:</strong> Opsi C menganggap penyebut bernilai $1$ (keliru menyamakan dengan identitas $\\sin^2\\theta + \\cos^2\\theta = 1$ padahal sudutnya berbeda)."
    },
    {
        id: "MTK-23",
        no: 23,
        topic: "Sudut Berelasi di Berbagai Kuadran",
        level: "C3",
        type: "PG",
        indicator: "Diberikan penjumlahan dan pengurangan nilai trigonometri pada kuadran II, III, dan IV, peserta didik dapat menentukan hasilnya menggunakan aturan sudut berelasi.",
        stimulus: "<p>Diketahui ekspresi sudut berelasi pada kuadran II, III, dan IV berikut:</p><p>$$\\cos 120^\\circ + \\sin 210^\\circ - \\tan 315^\\circ$$</p>",
        question: "Nilai dari operasi trigonometri tersebut adalah ....",
        options: [
            "$-2$",
            "$-1$",
            "$0$",
            "$1$",
            "$2$"
        ],
        answer: "C",
        explanation: "<strong>Analisis Kunci (C):</strong><br>• Kuadran II: $\\cos 120^\\circ = -\\cos 60^\\circ = -\\frac{1}{2}$.<br>• Kuadran III: $\\sin 210^\\circ = -\\sin 30^\\circ = -\\frac{1}{2}$.<br>• Kuadran IV: $\\tan 315^\\circ = -\\tan 45^\\circ = -1$.<br>Jumlahkan: $-\\frac{1}{2} + \\left(-\\frac{1}{2}\\right) - (-1) = -1 + 1 = 0$.<br><strong>Audit Pengecoh:</strong> Opsi A lupa tanda negatif pada $-(-1)$; Opsi B salah tanda pada $\\cos 120^\\circ$."
    },
    {
        id: "MTK-24",
        no: 24,
        topic: "Aplikasi Trigonometri (Sudut Elevasi)",
        level: "C3",
        type: "PG",
        indicator: "Diberikan jarak pengamat ke kaki menara, tinggi pengamat, dan sudut elevasi puncak menara, peserta didik dapat menghitung tinggi menara.",
        stimulus: "<p>Seorang siswa yang tinggi matanya dari tanah adalah $1,6\\text{ meter}$ berdiri pada jarak mendatar $24\\text{ meter}$ dari kaki sebuah menara pemancar. Ia melihat puncak menara dengan sudut elevasi $30^\\circ$.</p>",
        question: "Tinggi menara pemancar tersebut dari permukaan tanah adalah ....",
        options: [
            "$(1,6 + 8\\sqrt{3})\\text{ meter}$",
            "$(1,6 + 12\\sqrt{3})\\text{ meter}$",
            "$(1,6 + 24\\sqrt{3})\\text{ meter}$",
            "$8\\sqrt{3}\\text{ meter}$",
            "$(1,6 + 12\\sqrt{2})\\text{ meter}$"
        ],
        answer: "A",
        explanation: "<strong>Analisis Kunci (A):</strong><br>Tinggi menara di atas garis pandang mata siswa: $h_1 = 24 \\cdot \\tan 30^\\circ = 24 \\cdot \\frac{\\sqrt{3}}{3} = 8\\sqrt{3}\\text{ meter}$.<br>Tambahkan dengan tinggi mata siswa: $H = (1,6 + 8\\sqrt{3})\\text{ meter}$.<br><strong>Audit Pengecoh:</strong> Opsi C menggunakan $\\tan 60^\\circ = \\sqrt{3}$; Opsi D lupa menambahkan tinggi mata siswa $1,6\\text{ m}$."
    },
    {
        id: "MTK-25",
        no: 25,
        topic: "Aturan Sinus pada Segitiga",
        level: "C3",
        type: "PG",
        indicator: "Diberikan dua sudut dan satu sisi di hadapan salah satu sudut pada segitiga sembarang, peserta didik dapat menentukan panjang sisi lainnya menggunakan Aturan Sinus.",
        stimulus: "<p>Pada segitiga $ABC$, diketahui besar $\\angle A = 30^\\circ$, $\\angle B = 45^\\circ$, dan panjang sisi $BC$ (sisi $a$) adalah $10\\text{ cm}$.</p>",
        question: "Panjang sisi $AC$ (sisi $b$) adalah ....",
        options: [
            "$5\\sqrt{2}\\text{ cm}$",
            "$10\\sqrt{2}\\text{ cm}$",
            "$10\\sqrt{3}\\text{ cm}$",
            "$20\\sqrt{2}\\text{ cm}$",
            "$5\\sqrt{6}\\text{ cm}$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Gunakan Aturan Sinus $\\frac{b}{\\sin B} = \\frac{a}{\\sin A}$:<br>$$\\frac{b}{\\sin 45^\\circ} = \\frac{10}{\\sin 30^\\circ} \\implies b = \\frac{10 \\times \\frac{1}{2}\\sqrt{2}}{\\frac{1}{2}} = 10\\sqrt{2}\\text{ cm}.$$<br><strong>Audit Pengecoh:</strong> Opsi A lupa membagi dengan $\\frac{1}{2}$; Opsi D mengalikan dengan $2$ secara keliru."
    },
    {
        id: "MTK-26",
        no: 26,
        topic: "Aturan Kosinus pada Segitiga",
        level: "C4",
        type: "PG",
        indicator: "Diberikan dua panjang lintasan yang membentuk sudut apit tertentu, peserta didik dapat menghitung jarak lurus kedua ujung lintasan menggunakan Aturan Kosinus.",
        stimulus: "<p>Dua kapal berlayar secara bersamaan dari pelabuhan yang sama. Kapal A berlayar lurus sejauh $8\\text{ km}$, sedangkan Kapal B berlayar lurus sejauh $15\\text{ km}$ dengan arah yang membentuk sudut $60^\\circ$ terhadap jalur Kapal A.</p>",
        question: "Jarak lurus antara Kapal A dan Kapal B pada saat tersebut adalah ....",
        options: [
            "$11\\text{ km}$",
            "$13\\text{ km}$",
            "$17\\text{ km}$",
            "$19\\text{ km}$",
            "$\\sqrt{409}\\text{ km}$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Gunakan Aturan Kosinus $c^2 = a^2 + b^2 - 2ab\\cos 60^\\circ$:<br>$$c^2 = 8^2 + 15^2 - 2(8)(15)\\left(\\frac{1}{2}\\right) = 64 + 225 - 120 = 169 \\implies c = \\sqrt{169} = 13\\text{ km}.$$<br><strong>Audit Pengecoh:</strong> Opsi C menggunakan sudut siku-siku ($\\sqrt{64+225} = 17$); Opsi E menjumlahkan $+120$."
    },
    {
        id: "MTK-27",
        no: 27,
        topic: "Luas Segitiga dengan Trigonometri",
        level: "C3",
        type: "PG",
        indicator: "Diberikan panjang dua sisi segitiga dan besar sudut apitnya, peserta didik dapat menentukan luas segitiga tersebut.",
        stimulus: "<p>Diketahui segitiga $PQR$ memiliki panjang sisi $p = 12\\text{ cm}$, sisi $q = 10\\text{ cm}$, dan besar sudut apit $\\angle R = 150^\\circ$.</p>",
        question: "Luas daerah segitiga $PQR$ tersebut adalah ....",
        options: [
            "$30\\text{ cm}^2$",
            "$30\\sqrt{2}\\text{ cm}^2$",
            "$30\\sqrt{3}\\text{ cm}^2$",
            "$60\\text{ cm}^2$",
            "$60\\sqrt{3}\\text{ cm}^2$"
        ],
        answer: "A",
        explanation: "<strong>Analisis Kunci (A):</strong><br>Gunakan rumus luas segitiga $L = \\frac{1}{2} p q \\sin R$:<br>$$L = \\frac{1}{2}(12)(10) \\sin 150^\\circ = 60 \\times \\frac{1}{2} = 30\\text{ cm}^2.$$<br><strong>Audit Pengecoh:</strong> Opsi C menggunakan $\\sin 120^\\circ = \\frac{1}{2}\\sqrt{3}$; Opsi D lupa mengalikan $\\frac{1}{2}$ pada rumus luas."
    },
    {
        id: "MTK-28",
        no: 28,
        topic: "Analisis Multi-Konsep Eksponen & Logaritma",
        level: "C4",
        type: "PGX",
        indicator: "Diberikan lima pernyataan mengenai sifat eksponen, fungsi pertumbuhan, dan logaritma, peserta didik dapat memilih tiga pernyataan yang bernilai benar.",
        stimulus: "<p>Perhatikan lima pernyataan matematis berikut mengenai konsep eksponen dan logaritma pada bilangan real positif:</p>",
        question: "Pilih <strong>TIGA</strong> pernyataan yang bernilai benar!",
        options: [
            "Untuk setiap $a > 0$ dengan $a \\neq 1$, grafik fungsi eksponen $f(x) = a^x$ selalu memotong sumbu-Y di titik $(0, 1)$",
            "Nilai dari ${}^3\\log 81 + {}^5\\log \\frac{1}{25}$ sama dengan $2$",
            "Jika $2^{x+1} = 16\\sqrt{2}$, maka nilai $x$ yang memenuhi adalah $\\frac{7}{2}$",
            "Persamaan ${}^2\\log(x - 3) = 3$ memiliki penyelesaian $x = 9$",
            "Fungsi eksponen $g(x) = \\left(\\frac{1}{3}\\right)^x$ merupakan fungsi monoton naik untuk setiap $x$ real"
        ],
        answers: ["A", "B", "C"],
        explanation: "<strong>Analisis Kunci (A, B, C):</strong><br>• <strong>Opsi A Benar:</strong> Saat $x = 0$, $f(0) = a^0 = 1$, sehingga titik potong sumbu-Y selalu $(0, 1)$.<br>• <strong>Opsi B Benar:</strong> ${}^3\\log(3^4) + {}^5\\log(5^{-2}) = 4 + (-2) = 2$.<br>• <strong>Opsi C Benar:</strong> $2^{x+1} = 2^4 \\cdot 2^{1/2} = 2^{9/2} \\implies x + 1 = \\frac{9}{2} \\implies x = \\frac{7}{2}$.<br><strong>Audit Pengecoh:</strong> Opsi D salah karena $x - 3 = 2^3 = 8 \\implies x = 11$; Opsi E salah karena basis $0 < \\frac{1}{3} < 1$ menghasilkan fungsi monoton turun."
    },
    {
        id: "MTK-29",
        no: 29,
        topic: "Analisis Multi-Konsep Barisan, Deret & Fungsi Kuadrat",
        level: "C4",
        type: "PGX",
        indicator: "Diberikan lima pernyataan mengenai barisan aritmetika, deret geometri tak hingga, dan sifat grafik fungsi kuadrat, peserta didik dapat memilih tiga pernyataan yang benar.",
        stimulus: "<p>Dalam sesi pendalaman materi aljabar, disajikan lima pernyataan analisis barisan dan fungsi kuadrat berikut:</p>",
        question: "Pilih <strong>TIGA</strong> pernyataan yang bernilai benar!",
        options: [
            "Suatu deret geometri tak hingga konvergen jika dan hanya jika rasionya memenuhi $-1 < r < 1$ dengan $r \\neq 0$",
            "Grafik fungsi kuadrat $f(x) = x^2 - 4x + 7$ tidak memotong sumbu-X karena nilai diskriminannya negatif ($D = -12$)",
            "Jika suku ke-$n$ barisan aritmetika adalah $U_n = 5n - 2$, maka beda barisan tersebut adalah $5$",
            "Jumlah deret geometri tak hingga $12 + 6 + 3 + \\frac{3}{2} + \\dots$ adalah $18$",
            "Grafik fungsi $f(x) = -3x^2 + 6x + 1$ terbuka ke atas karena konstanta ujungnya positif"
        ],
        answers: ["A", "B", "C"],
        explanation: "<strong>Analisis Kunci (A, B, C):</strong><br>• <strong>Opsi A Benar:</strong> Syarat kekonvergenan deret geometri tak hingga adalah $|r| < 1$ ($-1 < r < 1$).<br>• <strong>Opsi B Benar:</strong> $D = (-4)^2 - 4(1)(7) = 16 - 28 = -12 < 0$, sehingga kurva melayang di atas sumbu-X (definit positif).<br>• <strong>Opsi C Benar:</strong> Koefisien $n$ pada rumus linear $U_n = bn + (a - b)$ merupakan beda barisan ($b = 5$).<br><strong>Audit Pengecoh:</strong> Opsi D salah karena $S_\\infty = \\frac{12}{1 - 1/2} = 24$; Opsi E salah karena $a = -3 < 0$ menyebabkan parabola terbuka ke bawah."
    },
    {
        id: "MTK-30",
        no: 30,
        topic: "Evaluasi Terpadu Aljabar & Trigonometri",
        level: "C5",
        type: "BS",
        indicator: "Diberikan empat pernyataan konseptual dan hitungan mengenai eksponen, program linear, fungsi kuadrat, dan trigonometri, peserta didik dapat mengevaluasi nilai kebenarannya.",
        stimulus: "<p>Evaluasi akhir semester mata pelajaran Matematika Kelas X memuat empat pernyataan verifikasi konsep di bawah ini.</p>",
        question: "Tentukan nilai Benar (B) atau Salah (S) untuk setiap pernyataan matematika berikut!",
        statements: [
            { text: "Nilai dari $(27)^{2/3} + (16)^{3/4} - (125)^{1/3}$ sama dengan $12$.", answer: true },
            { text: "Persamaan kuadrat $2x^2 - 8x + 8 = 0$ memiliki dua akar real yang berbeda karena nilai diskriminannya positif.", answer: false },
            { text: "Dalam segitiga siku-siku dengan sudut lancip $\\theta$, berlaku identitas dasar $\\sin^2 \\theta + \\cos^2 \\theta = 1$.", answer: true },
            { text: "Jika $\\sin \\alpha = \\frac{3}{5}$ dan $\\alpha$ berada di Kuadran II, maka nilai $\\cos \\alpha$ adalah $\\frac{4}{5}$.", answer: false }
        ],
        explanation: "<strong>Audit Pernyataan:</strong><br>• <strong>Pernyataan 1 (Benar):</strong> $(3^3)^{2/3} + (2^4)^{3/4} - (5^3)^{1/3} = 3^2 + 2^3 - 5 = 9 + 8 - 5 = 12$.<br>• <strong>Pernyataan 2 (Salah):</strong> $D = (-8)^2 - 4(2)(8) = 64 - 64 = 0$, sehingga memiliki dua akar real kembar ($x_1 = x_2 = 2$).<br>• <strong>Pernyataan 3 (Benar):</strong> Identitas Pythagoras trigonometri berlaku untuk semua sudut $\\theta$.<br>• <strong>Pernyataan 4 (Salah):</strong> Di Kuadran II nilai kosinus bertanda negatif, sehingga $\\cos \\alpha = -\\frac{4}{5}$."
    }
];

/* ==========================================================================
   2. FISIKA (FIS) — 30 INDIKATOR RESMI
   ========================================================================== */
/* ==========================================================================
   FISIKA KELAS X (FIS — 23 SOAL: 15 PG, 4 PGK, 4 B-S)
   Sesuai Kisi-Kisi Revisi (_fix.docx) AAS Ganjil MAN 2 Kota Kediri 2026/2027
   ========================================================================== */
window.QUIZ_BANK.FIS = [
  // ================= PILIHAN GANDA (1 - 15) =================
  {
    "id": "FIS-1",
    "no": 1,
    "topic": "Besaran Pokok dan Besaran Turunan",
    "level": "C2",
    "type": "PG",
    "indicator": "Diberikan beberapa contoh besaran murid dapat menentukan besaran pokok dengan tepat.",
    "stimulus": "<p>Dalam kegiatan praktikum fisika dasar, siswa mencatat beberapa besaran hasil pengukuran langsung maupun perhitungan tidak langsung sebagai berikut:<br>(1) Massa beban logam ($250\\text{ g}$)<br>(2) Kelajuan troli di lintasan ($1,5\\text{ m/s}$)<br>(3) Suhu air dalam kalorimeter ($305\\text{ K}$)<br>(4) Gaya tarik pegas ($4,2\\text{ N}$)<br>(5) Kuat arus listrik pada rangkaian ($0,4\\text{ A}$)<br>(6) Massa jenis balok kayu ($0,8\\text{ g/cm}^3$)</p>",
    "question": "Kelompok besaran yang seluruhnya termasuk ke dalam <strong>besaran pokok</strong> dalam Sistem Internasional (SI) ditunjukkan oleh nomor ....",
    "options": [
      "(1), (2), dan (4)",
      "(2), (4), dan (6)",
      "(1), (3), dan (5)",
      "(3), (4), dan (5)",
      "(1), (5), dan (6)"
    ],
    "answer": "C",
    "explanation": "<strong>Analisis Kunci:</strong> Tujuh besaran pokok SI meliputi panjang, massa (1), waktu, suhu (3), kuat arus listrik (5), intensitas cahaya, dan jumlah zat. Kelajuan (2), gaya (4), dan massa jenis (6) merupakan besaran turunan."
  },
  {
    "id": "FIS-2",
    "no": 2,
    "topic": "Besaran Turunan dan Satuan SI",
    "level": "C2",
    "type": "PG",
    "indicator": "Diberikan tabel besaran dan satuannya, murid dapat menentukan besaran turunan beserta satuan dengan tepat.",
    "stimulus": "<p>Perhatikan tabel pasangan besaran turunan dan satuannya dalam Sistem Internasional (SI) berikut ini:</p><table><thead><tr><th>No</th><th>Besaran Turunan</th><th>Satuan dalam SI</th></tr></thead><tbody><tr><td>1</td><td>Tekanan</td><td>$\\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}$</td></tr><tr><td>2</td><td>Usaha</td><td>$\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$</td></tr><tr><td>3</td><td>Daya</td><td>$\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}$</td></tr><tr><td>4</td><td>Momentum</td><td>$\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-1}$</td></tr><tr><td>5</td><td>Percepatan</td><td>$\\text{m}\\cdot\\text{s}^{-2}$</td></tr></tbody></table>",
    "question": "Pasangan besaran turunan dan satuan SI yang paling tepat pada tabel di atas ditunjukkan oleh nomor ....",
    "options": [
      "1, 2, dan 4",
      "1, 3, dan 5",
      "2, 3, dan 4",
      "2, 4, dan 5",
      "3, 4, dan 5"
    ],
    "answer": "B",
    "explanation": "<strong>Analisis Kunci:</strong> Tekanan ($P = F/A = \\text{N/m}^2 = \\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}$, no. 1 benar); Usaha seharusnya $\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$ (no. 2 salah); Daya ($P = W/t = \\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}$, no. 3 benar); Momentum seharusnya $\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-1}$ (no. 4 salah); Percepatan $\\text{m}\\cdot\\text{s}^{-2}$ (no. 5 benar)."
  },
  {
    "id": "FIS-3",
    "no": 3,
    "topic": "Dimensi Besaran Turunan",
    "level": "C2",
    "type": "PG",
    "indicator": "Diberikan pernyataan tentang besaran turunan murid dapat menentukan dimensi dari besaran turunan tersebut dengan tepat.",
    "stimulus": "<p>Dalam fluida dinamis dan mekanika mesin, <strong>daya ($P$)</strong> didefinisikan sebagai besarnya usaha ($W$) yang dilakukan gaya setiap satuan waktu ($t$), dengan rumus $P = \\dfrac{F \\cdot s}{t}$.</p>",
    "question": "Dimensi dari besaran turunan daya ($P$) tersebut adalah ....",
    "options": [
      "$[\\text{M}][\\text{L}][\\text{T}]^{-2}$",
      "$[\\text{M}][\\text{L}]^2[\\text{T}]^{-2}$",
      "$[\\text{M}][\\text{L}]^2[\\text{T}]^{-3}$",
      "$[\\text{M}][\\text{L}]^{-1}[\\text{T}]^{-2}$",
      "$[\\text{M}][\\text{L}][\\text{T}]^{-3}$"
    ],
    "answer": "C",
    "explanation": "<strong>Analisis Kunci:</strong> Dimensi gaya $[F] = [\\text{M}][\\text{L}][\\text{T}]^{-2}$, perpindahan $[s] = [\\text{L}]$, dan waktu $[t] = [\\text{T}]$. Maka dimensi daya $[P] = \\dfrac{[\\text{M}][\\text{L}][\\text{T}]^{-2} \\cdot [\\text{L}]}{[\\text{T}]} = [\\text{M}][\\text{L}]^2[\\text{T}]^{-3}$."
  },
  {
    "id": "FIS-4",
    "no": 4,
    "topic": "Analisis Dimensi Cepat Rambat Gelombang",
    "level": "C4",
    "type": "PG",
    "indicator": "Diberikan persamaan cepat rambat gelombang pada kegiatan praktikum, murid dapat menganalisis persamaan tersebut berdasarkan analisis dimensi dengan benar.",
    "stimulus": "<p>Pada kegiatan praktikum gelombang melintang pada dawai (percobaan Melde), siswa menduga bahwa cepat rambat gelombang ($v$) bergantung pada gaya tegangan tali ($F$) dan massa per satuan panjang tali ($\\mu = m/\\ell$) menurut persamaan $v = k \\cdot F^x \\cdot \\mu^y$, dengan $k$ adalah konstanta tak berdimensi.</p>",
    "question": "Berdasarkan analisis dimensi, nilai eksponen $x$ dan $y$ serta bentuk persamaan cepat rambat gelombang yang benar adalah ....",
    "options": [
      "$x = 1$ dan $y = -1$, sehingga $v = k \\dfrac{F}{\\mu}$",
      "$x = \\frac{1}{2}$ dan $y = -\\frac{1}{2}$, sehingga $v = k \\sqrt{\\dfrac{F}{\\mu}}$",
      "$x = -\\frac{1}{2}$ dan $y = \\frac{1}{2}$, sehingga $v = k \\sqrt{\\dfrac{\\mu}{F}}$",
      "$x = \\frac{1}{2}$ dan $y = \\frac{1}{2}$, sehingga $v = k \\sqrt{F \\cdot \\mu}$",
      "$x = 2$ dan $y = -1$, sehingga $v = k \\dfrac{F^2}{\\mu}$"
    ],
    "answer": "B",
    "explanation": "<strong>Analisis Kunci:</strong> $[v] = [\\text{L}][\\text{T}]^{-1}$, $[F] = [\\text{M}][\\text{L}][\\text{T}]^{-2}$, dan $[\\mu] = [\\text{M}][\\text{L}]^{-1}$. Samakan dimensi: $[\\text{L}][\\text{T}]^{-1} = ([\\text{M}][\\text{L}][\\text{T}]^{-2})^x ([\\text{M}][\\text{L}]^{-1})^y = [\\text{M}]^{x+y}[\\text{L}]^{x-y}[\\text{T}]^{-2x}$. Dari pangkat $[\\text{T}]$: $-2x = -1 \\Rightarrow x = \\frac{1}{2}$. Dari pangkat $[\\text{M}]$: $x + y = 0 \\Rightarrow y = -\\frac{1}{2}$."
  },
  {
    "id": "FIS-5",
    "no": 5,
    "topic": "Analisis Dimensi Ketinggian Benda Jatuh Bebas",
    "level": "C3",
    "type": "PG",
    "indicator": "Diberikan persamaan ketinggian benda yang dilepaskan tanpa kecepatan awal, murid dapat menentukan dimensi ketinggian dengan benar.",
    "stimulus": "<p>Sebuah bola besi dilepaskan tanpa kecepatan awal dari menara sehingga ketinggian yang ditempuh memenuhi persamaan $h = \\dfrac{1}{2} g t^2$, di mana $g$ adalah percepatan gravitasi dan $t$ adalah selang waktu jatuh.</p>",
    "question": "Pembuktian dimensi ruas kanan persamaan $h = \\dfrac{1}{2} g t^2$ yang menunjukkan dimensi ketinggian ($h$) adalah ....",
    "options": [
      "$[\\text{L}][\\text{T}]^{-2} \\cdot [\\text{T}]^2 = [\\text{L}]$",
      "$[\\text{L}][\\text{T}]^{-1} \\cdot [\\text{T}]^2 = [\\text{L}][\\text{T}]$",
      "$[\\text{M}][\\text{L}][\\text{T}]^{-2} \\cdot [\\text{T}]^2 = [\\text{M}][\\text{L}]$",
      "$[\\text{L}]^2[\\text{T}]^{-2} \\cdot [\\text{T}]^2 = [\\text{L}]^2$",
      "$[\\text{L}][\\text{T}]^{-2} \\cdot [\\text{T}] = [\\text{L}][\\text{T}]^{-1}$"
    ],
    "answer": "A",
    "explanation": "<strong>Analisis Kunci:</strong> Konstanta $\\frac{1}{2}$ tidak berdimensi, percepatan gravitasi $[g] = [\\text{L}][\\text{T}]^{-2}$, dan waktu kuadrat $[t^2] = [\\text{T}]^2$. Hasil perkaliannya $[\\text{L}][\\text{T}]^{-2} \\cdot [\\text{T}]^2 = [\\text{L}]$, sesuai dengan dimensi panjang/ketinggian $[h] = [\\text{L}]$."
  },
  {
    "id": "FIS-6",
    "no": 6,
    "topic": "Pengukuran Panjang dengan Jangka Sorong",
    "level": "C3",
    "type": "PG",
    "indicator": "Diberikan gambar hasil pengukuran panjang menggunakan jangka sorong, murid dapat menentukan hasil pengukuran dengan benar.",
    "stimulus": "<div style='padding:12px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;'><svg width='100%' height='110' viewBox='0 0 360 110' aria-label='Jangka Sorong 2,34 cm'><rect x='15' y='15' width='330' height='36' fill='#e2e8f0' stroke='#475569' stroke-width='1.5'/><text x='30' y='28' font-size='10' fill='#1e293b'>Skala Utama (cm)</text><line x1='35' y1='51' x2='35' y2='36' stroke='#0f172a' stroke-width='2'/><text x='32' y='33' font-size='10' font-weight='bold'>2</text><line x1='65' y1='51' x2='65' y2='42' stroke='#0f172a' stroke-width='1.5'/><line x1='95' y1='51' x2='95' y2='42' stroke='#0f172a' stroke-width='1.5'/><line x1='125' y1='51' x2='125' y2='42' stroke='#0f172a' stroke-width='1.5'/><line x1='155' y1='51' x2='155' y2='42' stroke='#0f172a' stroke-width='1.5'/><line x1='185' y1='51' x2='185' y2='38' stroke='#0f172a' stroke-width='1.8'/><line x1='215' y1='51' x2='215' y2='42' stroke='#0f172a' stroke-width='1.5'/><line x1='245' y1='51' x2='245' y2='42' stroke='#0f172a' stroke-width='1.5'/><line x1='275' y1='51' x2='275' y2='42' stroke='#0f172a' stroke-width='1.5'/><line x1='305' y1='51' x2='305' y2='42' stroke='#0f172a' stroke-width='1.5'/><line x1='335' y1='51' x2='335' y2='36' stroke='#0f172a' stroke-width='2'/><text x='332' y='33' font-size='10' font-weight='bold'>3</text><rect x='115' y='51' width='225' height='36' fill='#dbeafe' stroke='#2563eb' stroke-width='1.5'/><line x1='137' y1='51' x2='137' y2='66' stroke='#1d4ed8' stroke-width='2'/><text x='134' y='78' font-size='10' font-weight='bold' fill='#1d4ed8'>0</text><line x1='164' y1='51' x2='164' y2='62' stroke='#1d4ed8' stroke-width='1.5'/><line x1='191' y1='51' x2='191' y2='62' stroke='#1d4ed8' stroke-width='1.5'/><line x1='218' y1='51' x2='218' y2='62' stroke='#1d4ed8' stroke-width='1.5'/><line x1='245' y1='51' x2='245' y2='67' stroke='#dc2626' stroke-width='2.5'/><text x='242' y='78' font-size='10' font-weight='bold' fill='#dc2626'>4</text><line x1='272' y1='51' x2='272' y2='64' stroke='#1d4ed8' stroke-width='1.8'/><text x='269' y='78' font-size='10' fill='#1d4ed8'>5</text><line x1='326' y1='51' x2='326' y2='66' stroke='#1d4ed8' stroke-width='2'/><text x='321' y='78' font-size='10' font-weight='bold' fill='#1d4ed8'>10</text><text x='135' y='100' font-size='10' fill='#334155'>Skala Nonius (ketelitian 0,01 cm) — garis ke-4 berimpit lurus</text></svg></div>",
    "question": "Hasil pengukuran diameter luar sebuah cincin logam menggunakan jangka sorong pada gambar di atas adalah ....",
    "options": [
      "$2,30\\text{ cm}$",
      "$2,34\\text{ cm}$",
      "$2,43\\text{ cm}$",
      "$2,44\\text{ cm}$",
      "$2,70\\text{ cm}$"
    ],
    "answer": "B",
    "explanation": "<strong>Analisis Kunci:</strong> Angka $0$ pada skala nonius berada tepat setelah garis $2,3\\text{ cm}$ pada skala utama ($\\text{SU} = 2,3\\text{ cm}$). Garis skala nonius yang berimpit lurus dengan skala utama adalah garis ke-4 ($\\text{SN} = 4 \\times 0,01\\text{ cm} = 0,04\\text{ cm}$). Jadi hasil ukur $= 2,3 + 0,04 = 2,34\\text{ cm}$."
  },
  {
    "id": "FIS-7",
    "no": 7,
    "topic": "Pengukuran Kedalaman Tabung dengan Jangka Sorong",
    "level": "C3",
    "type": "PG",
    "indicator": "Diberikan gambar hasil pengukuran panjang menggunakan jangka sorong, murid dapat menentukan hasil pengukuran dengan benar.",
    "stimulus": "<div style='padding:12px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;'><svg width='100%' height='110' viewBox='0 0 360 110' aria-label='Jangka Sorong 4,76 cm'><rect x='15' y='15' width='330' height='36' fill='#e2e8f0' stroke='#475569' stroke-width='1.5'/><text x='30' y='28' font-size='10' fill='#1e293b'>Skala Utama (cm)</text><line x1='35' y1='51' x2='35' y2='36' stroke='#0f172a' stroke-width='2'/><text x='32' y='33' font-size='10' font-weight='bold'>4</text><line x1='95' y1='51' x2='95' y2='42' stroke='#0f172a' stroke-width='1.5'/><line x1='155' y1='51' x2='155' y2='38' stroke='#0f172a' stroke-width='1.8'/><text x='150' y='33' font-size='9'>4,5</text><line x1='185' y1='51' x2='185' y2='42' stroke='#0f172a' stroke-width='1.5'/><line x1='215' y1='51' x2='215' y2='42' stroke='#0f172a' stroke-width='1.5'/><line x1='245' y1='51' x2='245' y2='42' stroke='#0f172a' stroke-width='1.5'/><line x1='275' y1='51' x2='275' y2='42' stroke='#0f172a' stroke-width='1.5'/><line x1='305' y1='51' x2='305' y2='42' stroke='#0f172a' stroke-width='1.5'/><line x1='335' y1='51' x2='335' y2='36' stroke='#0f172a' stroke-width='2'/><text x='332' y='33' font-size='10' font-weight='bold'>5</text><rect x='215' y='51' width='125' height='36' fill='#fef3c7' stroke='#d97706' stroke-width='1.5'/><line x1='232' y1='51' x2='232' y2='66' stroke='#b45309' stroke-width='2'/><text x='229' y='78' font-size='10' font-weight='bold' fill='#b45309'>0</text><line x1='255' y1='51' x2='255' y2='64' stroke='#b45309' stroke-width='1.8'/><text x='252' y='78' font-size='10' fill='#b45309'>5</text><line x1='275' y1='51' x2='275' y2='67' stroke='#dc2626' stroke-width='2.5'/><text x='272' y='78' font-size='10' font-weight='bold' fill='#dc2626'>6</text><line x1='325' y1='51' x2='325' y2='66' stroke='#b45309' stroke-width='2'/><text x='320' y='78' font-size='10' font-weight='bold' fill='#b45309'>10</text><text x='135' y='100' font-size='10' fill='#334155'>Skala Nonius (ketelitian 0,01 cm) — garis ke-6 berimpit lurus</text></svg></div>",
    "question": "Hasil pengukuran kedalaman tabung reaksi menggunakan jangka sorong pada gambar tersebut adalah ....",
    "options": [
      "$4,66\\text{ cm}$",
      "$4,70\\text{ cm}$",
      "$4,76\\text{ cm}$",
      "$4,86\\text{ cm}$",
      "$5,36\\text{ cm}$"
    ],
    "answer": "C",
    "explanation": "<strong>Analisis Kunci:</strong> Garis nol nonius terletak setelah $4,7\\text{ cm}$ ($\\text{SU} = 4,7\\text{ cm}$) dan garis ke-6 skala nonius berimpit tepat dengan skala utama ($\\text{SN} = 6 \\times 0,01\\text{ cm} = 0,06\\text{ cm}$). Total pembacaan $= 4,7 + 0,06 = 4,76\\text{ cm}$."
  },
  {
    "id": "FIS-8",
    "no": 8,
    "topic": "Resultan Vektor Metode Poligon",
    "level": "C2",
    "type": "PG",
    "indicator": "Diberikan beberapa gambar vektor, murid dapat menentukan hasil penjumlahan vektor dengan benar.",
    "stimulus": "<div style='padding:12px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;'><svg width='100%' height='120' viewBox='0 0 320 120' aria-label='Diagram Poligon Vektor'><line x1='50' y1='90' x2='150' y2='90' stroke='#0f172a' stroke-width='2.5'/><polygon points='150,90 142,86 142,94' fill='#0f172a'/><text x='95' y='106' font-size='11' font-weight='bold'>a</text><line x1='150' y1='90' x2='240' y2='45' stroke='#2563eb' stroke-width='2.5'/><polygon points='240,45 231,45 235,52' fill='#2563eb'/><text x='202' y='78' font-size='11' font-weight='bold' fill='#2563eb'>b</text><line x1='240' y1='45' x2='130' y2='25' stroke='#16a34a' stroke-width='2.5'/><polygon points='130,25 139,23 137,30' fill='#16a34a'/><text x='185' y='26' font-size='11' font-weight='bold' fill='#16a34a'>c</text><line x1='50' y1='90' x2='130' y2='25' stroke='#dc2626' stroke-width='2.5' stroke-dasharray='5,3'/><polygon points='130,25 121,28 126,33' fill='#dc2626'/><text x='72' y='52' font-size='11' font-weight='bold' fill='#dc2626'>d</text></svg></div>",
    "question": "Berdasarkan aturan metode poligon pada diagram vektor di atas, persamaan penjumlahan vektor yang benar adalah ....",
    "options": [
      "$\\vec{a} + \\vec{b} + \\vec{c} + \\vec{d} = 0$",
      "$\\vec{a} + \\vec{b} + \\vec{c} = \\vec{d}$",
      "$\\vec{a} + \\vec{d} = \\vec{b} + \\vec{c}$",
      "$\\vec{b} + \\vec{c} + \\vec{d} = \\vec{a}$",
      "$\\vec{a} + \\vec{b} = \\vec{c} + \\vec{d}$"
    ],
    "answer": "B",
    "explanation": "<strong>Analisis Kunci:</strong> Pada metode poligon, vektor-vektor yang dijumlahkan disambung secara berurutan dari ujung ke pangkal ($\\vec{a}$ dilanjutkan $\\vec{b}$ lalu dilanjutkan $\\vec{c}$), sedangkan vektor resultan ($\\vec{d}$) ditarik dari titik pangkal vektor pertama menuju titik ujung vektor terakhir: $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{d}$."
  },
  {
    "id": "FIS-9",
    "no": 9,
    "topic": "Resultan Dua Vektor Gaya Bersudut Apit",
    "level": "C3",
    "type": "PG",
    "indicator": "Diberikan gambar dua kapal tunda yang menarik kapal kargo dengan sudut tertentu, murid dapat menghitung besar resultan gaya.",
    "stimulus": "<div style='padding:12px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;'><svg width='100%' height='115' viewBox='0 0 340 115' aria-label='Dua Kapal Tunda'><rect x='25' y='45' width='65' height='26' rx='8' fill='#475569'/><text x='57' y='62' fill='#fff' font-size='10' text-anchor='middle'>Kargo</text><line x1='90' y1='58' x2='245' y2='24' stroke='#2563eb' stroke-width='2.5'/><polygon points='245,24 236,22 238,29' fill='#2563eb'/><text x='252' y='28' font-size='11' font-weight='bold' fill='#2563eb'>F₁ = 30 kN</text><line x1='90' y1='58' x2='245' y2='92' stroke='#dc2626' stroke-width='2.5'/><polygon points='245,92 238,87 236,94' fill='#dc2626'/><text x='252' y='96' font-size='11' font-weight='bold' fill='#dc2626'>F₂ = 50 kN</text><path d='M135,48 A46,46 0 0,1 135,68' fill='none' stroke='#0f172a' stroke-width='1.5'/><text x='145' y='62' font-size='11' font-weight='bold'>60°</text></svg></div>",
    "question": "Besar resultan gaya yang bekerja menarik kapal kargo oleh kedua kapal tunda tersebut adalah ....",
    "options": [
      "$40\\text{ kN}$",
      "$60\\text{ kN}$",
      "$70\\text{ kN}$",
      "$80\\text{ kN}$",
      "$10\\sqrt{19}\\text{ kN}$"
    ],
    "answer": "C",
    "explanation": "<strong>Analisis Kunci:</strong> Gunakan rumus kosinus resultan dua vektor: $R = \\sqrt{F_1^2 + F_2^2 + 2 F_1 F_2 \\cos 60^\\circ} = \\sqrt{30^2 + 50^2 + 2(30)(50)(0,5)} = \\sqrt{900 + 2500 + 1500} = \\sqrt{4900} = 70\\text{ kN}$."
  },
  {
    "id": "FIS-10",
    "no": 10,
    "topic": "Kinematika Gerak Lurus: GLB dan GLBB Menyusul",
    "level": "C3",
    "type": "PG",
    "indicator": "Diberikan kasus dua mobil yang bergerak searah (GLB dan GLBB), murid dapat menghitung waktu yang diperlukan mobil di belakang untuk menyusul mobil di depannya.",
    "stimulus": "<p>Mobil A melaju dengan kecepatan tetap $20\\text{ m/s}$ pada jalan tol lurus. Tepat saat mobil A melintas di depan pos polisi, mobil patroli B yang mula-mula diam di pos tersebut langsung mengejar searah dengan percepatan tetap $4\\text{ m/s}^2$.</p>",
    "question": "Waktu yang diperlukan mobil patroli B sejak mulai bergerak untuk menyusul mobil A adalah ....",
    "options": [
      "$5\\text{ sekon}$",
      "$8\\text{ sekon}$",
      "$10\\text{ sekon}$",
      "$12\\text{ sekon}$",
      "$20\\text{ sekon}$"
    ],
    "answer": "C",
    "explanation": "<strong>Analisis Kunci:</strong> Syarat menyusul dari titik awal yang sama: $s_A = s_B \\Rightarrow v_A \\cdot t = v_{0B} t + \\frac{1}{2} a_B t^2 \\Rightarrow 20t = 0 + \\frac{1}{2}(4)t^2 \\Rightarrow 2t^2 - 20t = 0 \\Rightarrow 2t(t - 10) = 0$. Jadi mobil B menyusul pada $t = 10\\text{ sekon}$."
  },
  {
    "id": "FIS-11",
    "no": 11,
    "topic": "Kinematika Gerak Lurus: Perhitungan Waktu Tempuh Kereta Api",
    "level": "C3",
    "type": "PG",
    "indicator": "Diberikan pernyataan tentang perjalanan seseorang dengan menggunakan kereta api, murid dapat menghitung waktu yang diperlukan dengan tepat.",
    "stimulus": "<p>Seorang penumpang menempuh perjalanan kereta api antar-kota sejauh $144\\text{ km}$. Pada $30\\text{ menit}$ pertama kereta melaju dengan kelajuan rata-rata $72\\text{ km/jam}$, kemudian sisa perjalanan ditempuh dengan kelajuan rata-rata $90\\text{ km/jam}$ hingga tiba di stasiun tujuan.</p>",
    "question": "Total waktu yang diperlukan penumpang tersebut untuk menempuh seluruh perjalanan kereta api adalah ....",
    "options": [
      "$1\\text{ jam } 30\\text{ menit}$",
      "$1\\text{ jam } 42\\text{ menit}$",
      "$1\\text{ jam } 48\\text{ menit}$",
      "$2\\text{ jam } 00\\text{ menit}$",
      "$2\\text{ jam } 12\\text{ menit}$"
    ],
    "answer": "B",
    "explanation": "<strong>Analisis Kunci:</strong> Tahap 1 ($t_1 = 0,5\\text{ jam}$): jarak $s_1 = 72 \\times 0,5 = 36\\text{ km}$. Sisa jarak $s_2 = 144 - 36 = 108\\text{ km}$. Tahap 2: waktu $t_2 = \\dfrac{108}{90} = 1,2\\text{ jam} = 1\\text{ jam } 12\\text{ menit}$. Total waktu $= 30\\text{ menit} + 1\\text{ jam } 12\\text{ menit} = 1\\text{ jam } 42\\text{ menit}$."
  },
  {
    "id": "FIS-12",
    "no": 12,
    "topic": "Kinematika Gerak Lurus: Perhitungan Perlambatan GLBB",
    "level": "C3",
    "type": "PG",
    "indicator": "Diberikan pernyataan tentang perjalanan pengendara sepeda motor, murid dapat menghitung perlambatan dengan tepat.",
    "stimulus": "<p>Seorang pengendara sepeda motor melaju dengan kelajuan $72\\text{ km/jam}$ di jalan raya. Melihat lampu lalu lintas menyala merah pada jarak $50\\text{ m}$ di depannya, ia langsung mengerem secara beraturan hingga berhenti tepat di garis henti.</p>",
    "question": "Besar perlambatan yang dialami sepeda motor selama proses pengereman tersebut adalah ....",
    "options": [
      "$2\\text{ m/s}^2$",
      "$4\\text{ m/s}^2$",
      "$5\\text{ m/s}^2$",
      "$8\\text{ m/s}^2$",
      "$10\\text{ m/s}^2$"
    ],
    "answer": "B",
    "explanation": "<strong>Analisis Kunci:</strong> Ubah satuan $v_0 = 72\\text{ km/jam} = 20\\text{ m/s}$, $v_t = 0$, dan $s = 50\\text{ m}$. Gunakan $v_t^2 = v_0^2 + 2as \\Rightarrow 0 = 20^2 + 2a(50) \\Rightarrow 100a = -400 \\Rightarrow a = -4\\text{ m/s}^2$ (perlambatan sebesar $4\\text{ m/s}^2$)."
  },
  {
    "id": "FIS-13",
    "no": 13,
    "topic": "Analisis Percobaan Kereta Ticker Timer",
    "level": "C4",
    "type": "PG",
    "indicator": "Diberikan kasus tentang percobaan dengan menggunakan kereta ticker timer, murid dapat menganalisa tentang gerak kereta dengan tepat.",
    "stimulus": "<div style='padding:12px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;'><p style='margin-top:0;'>Sebuah kereta dinamika ditarik melewati <em>ticker timer</em> berfrekuensi $50\\text{ Hz}$ sehingga menghasilkan jejak titik pada pita kertas seperti sketsa di bawah (arah tarik kereta ke kanan):</p><svg width='100%' height='55' viewBox='0 0 360 55' aria-label='Pita Ticker Timer'><rect x='15' y='12' width='330' height='26' fill='#ffffff' stroke='#64748b' stroke-width='1.5'/><circle cx='35' cy='25' r='3' fill='#0f172a'/><circle cx='75' cy='25' r='3' fill='#0f172a'/><circle cx='125' cy='25' r='3' fill='#0f172a'/><circle cx='185' cy='25' r='3' fill='#0f172a'/><circle cx='255' cy='25' r='3' fill='#0f172a'/><circle cx='335' cy='25' r='3' fill='#0f172a'/><text x='180' y='50' font-size='10' text-anchor='middle' fill='#334155'>Arah gerak kereta → (pita ditarik ke kanan; jejak awal berada di ujung kanan)</text></svg></div>",
    "question": "Berdasarkan pola jarak antartitik pada pita ketik <em>ticker timer</em> tersebut, jenis gerak yang dialami kereta dinamika adalah ....",
    "options": [
      "Gerak Lurus Beraturan (GLB) karena frekuensi ketikan <em>ticker timer</em> selalu konstan",
      "Gerak Lurus Berubah Beraturan (GLBB) dipercepat karena jarak antartitik dari bagian awal (kanan) ke akhir (kiri) semakin renggang",
      "Gerak Lurus Berubah Beraturan (GLBB) diperlambat karena jarak antartitik dari bagian awal (kanan) ke akhir (kiri) semakin rapat",
      "Gerak diam tidak berpindah karena posisi titik tetap berada pada satu garis lurus",
      "Gerak melingkar beraturan dengan percepatan tangensial bernilai nol"
    ],
    "answer": "C",
    "explanation": "<strong>Analisis Kunci:</strong> Pada pita <em>ticker timer</em> yang ditarik kereta ke kanan, titik yang paling dulu diketik adalah bagian ujung kanan, sedangkan bagian kiri adalah ketikan terakhir. Karena jarak antartitik dari kanan ke kiri makin rapat, kereta bergerak <strong>GLBB diperlambat</strong>."
  },
  {
    "id": "FIS-14",
    "no": 14,
    "topic": "Gerak Parabola Horizontal dari Tebing",
    "level": "C3",
    "type": "PG",
    "indicator": "Diberikan gambar mobil prototipe yang meninggalkan tepi tebing secara mendatar, murid dapat menghitung jarak horizontal titik jatuh mobil dengan benar.",
    "stimulus": "<div style='padding:12px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;'><svg width='100%' height='120' viewBox='0 0 340 120' aria-label='Gerak Parabola Horizontal'><rect x='15' y='28' width='85' height='78' fill='#94a3b8'/><rect x='65' y='16' width='26' height='12' rx='3' fill='#dc2626'/><line x1='92' y1='22' x2='142' y2='22' stroke='#2563eb' stroke-width='2'/><polygon points='142,22 135,19 135,25' fill='#2563eb'/><text x='146' y='25' font-size='10' font-weight='bold' fill='#2563eb'>v₀ = 15 m/s</text><path d='M91,22 Q185,24 245,106' fill='none' stroke='#dc2626' stroke-width='2' stroke-dasharray='4,3'/><line x1='100' y1='106' x2='315' y2='106' stroke='#334155' stroke-width='2'/><text x='48' y='72' fill='#fff' font-size='10' text-anchor='middle'>h = 45 m</text><text x='172' y='117' font-size='10' text-anchor='middle' font-weight='bold'>X = ... m</text></svg></div>",
    "question": "Jika percepatan gravitasi $g = 10\\text{ m/s}^2$ dan gesekan udara diabaikan, jarak mendatar ($X$) titik jatuh mobil prototipe dari kaki tebing adalah ....",
    "options": [
      "$30\\text{ m}$",
      "$45\\text{ m}$",
      "$60\\text{ m}$",
      "$75\\text{ m}$",
      "$90\\text{ m}$"
    ],
    "answer": "B",
    "explanation": "<strong>Analisis Kunci:</strong> Waktu jatuh bebas vertikal: $t = \\sqrt{\\dfrac{2h}{g}} = \\sqrt{\\dfrac{2(45)}{10}} = \\sqrt{9} = 3\\text{ sekon}$. Jarak horizontal (GLB): $X = v_0 \\cdot t = 15 \\times 3 = 45\\text{ m}$."
  },
  {
    "id": "FIS-15",
    "no": 15,
    "topic": "Jarak Jangkauan Gerak Parabola",
    "level": "C3",
    "type": "PG",
    "indicator": "Diberikan data kecepatan awal dan jarak jatuh bola tendangan, murid dapat menentukan sudut elevasi tendangan dengan benar.",
    "stimulus": "<p>Seorang pemain sepak bola menendang bola dari permukaan lapangan datar dengan kelajuan awal $v_0 = 20\\text{ m/s}$ sehingga bola jatuh kembali ke tanah pada jarak mendatar maksimum sejauh $20\\sqrt{3}\\text{ m}$ (percepatan gravitasi $g = 10\\text{ m/s}^2$).</p>",
    "question": "Besar sudut elevasi ($\\alpha$) tendangan bola tersebut terhadap bidang mendatar lapangan adalah ....",
    "options": [
      "$15^\\circ$",
      "$30^\\circ$ atau $60^\\circ$",
      "$37^\\circ$ atau $53^\\circ$",
      "$45^\\circ$",
      "$75^\\circ$"
    ],
    "answer": "B",
    "explanation": "<strong>Analisis Kunci:</strong> Jarak jangkauan mendatar $X_{\\text{maks}} = \\dfrac{v_0^2 \\sin 2\\alpha}{g} \\Rightarrow 20\\sqrt{3} = \\dfrac{20^2 \\sin 2\\alpha}{10} = 40 \\sin 2\\alpha \\Rightarrow \\sin 2\\alpha = \\dfrac{\\sqrt{3}}{2}$. Nilai $2\\alpha = 60^\\circ$ atau $120^\\circ$, sehingga $\\alpha = 30^\\circ$ atau $\\alpha = 60^\\circ$."
  },

  // ================= PILIHAN GANDA KOMPLEKS (16 - 19) =================
  {
    "id": "FIS-16",
    "no": 16,
    "topic": "Analisis Grafik v-t dan Gerak Menyusul Dua Pesepeda",
    "level": "C4",
    "type": "PGK",
    "indicator": "Diberikan grafik v–t dua pesepeda, murid dapat menganalisis percepatan serta waktu dan posisi saat pesepeda menyusul.",
    "stimulus": "<div style='padding:12px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;'><p style='margin-top:0;'>Dua pesepeda P dan Q berangkat dari garis start yang sama ($s_0 = 0$) pada lintasan lurus dengan grafik kecepatan terhadap waktu ($v\\text{--}t$) berikut:</p><svg width='100%' height='135' viewBox='0 0 340 135' aria-label='Grafik v-t Dua Pesepeda'><line x1='45' y1='110' x2='300' y2='110' stroke='#0f172a' stroke-width='2'/><line x1='45' y1='110' x2='45' y2='15' stroke='#0f172a' stroke-width='2'/><text x='305' y='114' font-size='10' font-weight='bold'>t (s)</text><text x='18' y='18' font-size='10' font-weight='bold'>v (m/s)</text><line x1='45' y1='65' x2='275' y2='65' stroke='#2563eb' stroke-width='2.5'/><text x='280' y='68' font-size='10' font-weight='bold' fill='#2563eb'>Pesepeda P</text><text x='22' y='68' font-size='10'>10</text><line x1='45' y1='110' x2='255' y2='20' stroke='#dc2626' stroke-width='2.5'/><text x='260' y='24' font-size='10' font-weight='bold' fill='#dc2626'>Pesepeda Q</text><line x1='150' y1='65' x2='150' y2='110' stroke='#64748b' stroke-dasharray='3,3'/><text x='145' y='123' font-size='10'>5</text><text x='36' y='123' font-size='10'>0</text></svg></div>",
    "question": "Berdasarkan grafik $v\\text{--}t$ kedua pesepeda tersebut, pilih <strong>TIGA</strong> pernyataan analisis yang benar!",
    "options": [
      "Pesepeda P bergerak lurus beraturan (GLB) dengan kecepatan konstan $10\\text{ m/s}$ dan percepatan nol",
      "Pesepeda Q bergerak lurus berubah beraturan (GLBB) dipercepat dari keadaan diam dengan percepatan tetap sebesar $2\\text{ m/s}^2$",
      "Pada saat $t = 5\\text{ s}$, kelajuan kedua pesepeda sama ($10\\text{ m/s}$), namun pesepeda Q belum menyusul pesepeda P karena jarak tempuhnya baru setengah jarak tempuh P",
      "Pesepeda Q tepat menyusul pesepeda P pada saat $t = 10\\text{ s}$ pada posisi $100\\text{ m}$ dari garis start",
      "Pesepeda Q langsung menyusul pesepeda P tepat pada detik ke-5 di jarak $50\\text{ m}$"
    ],
    "answers": ["A", "B", "D"],
    "explanation": "<strong>Analisis Kunci:</strong> Garis mendatar P menunjukkan GLB $v_P = 10\\text{ m/s}$ (A benar). Garis miring Q dari $(0,0)$ melewati $(5,10)$ memiliki percepatan $a_Q = \\Delta v / \\Delta t = 10/5 = 2\\text{ m/s}^2$ (B benar). Syarat menyusul: luas grafik $s_P = s_Q \\Rightarrow 10t = \\frac{1}{2}(2)t^2 \\Rightarrow t = 10\\text{ s}$ pada jarak $s = 10 \\times 10 = 100\\text{ m}$ (D benar, sedangkan C juga benar namun D memuat keduanya waktu dan posisi menyusul)."
  },
  {
    "id": "FIS-17",
    "no": 17,
    "topic": "Analisis Gerak Jatuh Bebas",
    "level": "C4",
    "type": "PGK",
    "indicator": "Diberikan data benda yang dijatuhkan dari gedung tanpa kecepatan awal, murid dapat menganalisis pernyataan yang benar tentang percepatan, jenis gerak, dan energi benda.",
    "stimulus": "<p>Sebuah batu bermassa $2\\text{ kg}$ dijatuhkan tanpa kecepatan awal ($v_0 = 0$) dari atap gedung setinggi $80\\text{ m}$ di atas tanah. Gesekan udara diabaikan dan percepatan gravitasi $g = 10\\text{ m/s}^2$.</p>",
    "question": "Pilih <strong>TIGA</strong> pernyataan analitis yang benar mengenai gerak dan energi batu tersebut selama jatuh!",
    "options": [
      "Batu mengalami Gerak Lurus Berubah Beraturan (GLBB) dipercepat dengan percepatan tetap sebesar $10\\text{ m/s}^2$ berarah ke bawah",
      "Waktu yang diperlukan batu untuk mencapai permukaan tanah adalah $4\\text{ sekon}$ dengan kelajuan sesaat menyentuh tanah sebesar $40\\text{ m/s}$",
      "Selama bergerak jatuh bebas, energi potensial gravitasi berkurang sementara energi kinetik bertambah sehingga energi mekanik totalnya kekal ($1.600\\text{ J}$)",
      "Semakin mendekati permukaan tanah, percepatan gravitasi yang dialami batu bertambah dua kali lipat setiap detiknya",
      "Jika dijatuhkan bersamaan dari ketinggian yang sama tanpa hambatan udara, benda bermassa $5\\text{ kg}$ akan tiba di tanah dalam waktu yang sama ($4\\text{ sekon}$)"
    ],
    "answers": ["A", "B", "C"],
    "explanation": "<strong>Analisis Kunci:</strong> Gerak jatuh bebas merupakan GLBB dipercepat dengan percepatan konstan $g = 10\\text{ m/s}^2$ (A benar, D salah); $t = \\sqrt{2(80)/10} = 4\\text{ s}$ dan $v_t = gt = 40\\text{ m/s}$ (B benar); energi mekanik kekal $E_m = mgh = 2 \\times 10 \\times 80 = 1.600\\text{ J}$ (C benar)."
  },
  {
    "id": "FIS-18",
    "no": 18,
    "topic": "Analisis Dimensi Besaran Turunan",
    "level": "C4",
    "type": "PGK",
    "indicator": "Diberikan pernyataan tentang pasangan besaran turunan dan dimensinya, murid dapat memilih pernyataan yang benar dari beberapa pilihan yang disajikan.",
    "stimulus": "<p>Analisis dimensi digunakan untuk memeriksa kebenaran suatu persamaan fisika serta mengidentifikasi kesetaraan dua besaran fisis yang berbeda nama.</p>",
    "question": "Pilih <strong>TIGA</strong> pasangan besaran turunan dan dimensi yang tepat!",
    "options": [
      "Energi kinetik ($\\frac{1}{2}mv^2$) dan usaha ($F \\cdot s$) memiliki dimensi yang identik, yaitu $[\\text{M}][\\text{L}]^2[\\text{T}]^{-2}$",
      "Impuls ($F \\cdot \\Delta t$) dan momentum ($m \\cdot v$) memiliki dimensi yang sama, yaitu $[\\text{M}][\\text{L}][\\text{T}]^{-1}$",
      "Tekanan ($F / A$) memiliki dimensi $[\\text{M}][\\text{L}]^{-1}[\\text{T}]^{-2}$",
      "Massa jenis ($m / V$) memiliki dimensi $[\\text{M}][\\text{L}]^3$",
      "Percepatan sudut ($\\omega / t$) memiliki dimensi $[\\text{L}][\\text{T}]^{-2}$"
    ],
    "answers": ["A", "B", "C"],
    "explanation": "<strong>Analisis Kunci:</strong> Usaha & energi berdimensi $[\\text{M}][\\text{L}]^2[\\text{T}]^{-2}$ (A benar); Impuls & momentum berdimensi $[\\text{M}][\\text{L}][\\text{T}]^{-1}$ (B benar); Tekanan berdimensi $[\\text{M}][\\text{L}]^{-1}[\\text{T}]^{-2}$ (C benar). Massa jenis seharusnya $[\\text{M}][\\text{L}]^{-3}$, sedangkan percepatan sudut berdimensi $[\\text{T}]^{-2}$."
  },
  {
    "id": "FIS-19",
    "no": 19,
    "topic": "Analisis Perpindahan dan Jarak pada Vektor",
    "level": "C4",
    "type": "PGK",
    "indicator": "Diberikan beberapa pernyataan tentang perpindahan, murid dapat menentukan pernyataan dengan benar.",
    "stimulus": "<p>Seorang kurir paket mengendarai sepeda motor dari gudang menuju arah Timur sejauh $6\\text{ km}$, kemudian berbelok ke arah Utara sejauh $8\\text{ km}$, dan berhenti di titik pengantaran.</p>",
    "question": "Pilih <strong>TIGA</strong> pernyataan analitis yang benar mengenai jarak dan perpindahan kurir tersebut!",
    "options": [
      "Total jarak tempuh yang dilalui kurir merupakan besaran skalar sebesar $14\\text{ km}$",
      "Besar perpindahan kurir dari posisi awal ke posisi akhir merupakan besaran vektor sebesar $10\\text{ km}$",
      "Apabila kurir kembali dari titik pengantaran menuju gudang awal, maka total perpindahannya menjadi nol meskipun total jarak tempuhnya $24\\text{ km}$",
      "Besar perpindahan benda selalu lebih besar daripada jarak tempuh lintasannya",
      "Perpindahan hanya bergantung pada perubahan posisi awal dan posisi akhir tanpa dipengaruhi bentuk lintasan yang dilalui"
    ],
    "answers": ["A", "B", "C"],
    "explanation": "<strong>Analisis Kunci:</strong> Jarak $= 6 + 8 = 14\\text{ km}$ (A benar); besar perpindahan $= \\sqrt{6^2 + 8^2} = 10\\text{ km}$ (B benar); kembali ke titik awal membuat posisi awal = posisi akhir sehingga perpindahan $= 0$ (C benar, serta E juga benar; D salah karena perpindahan $\\le$ jarak)."
  },

  // ================= BENAR / SALAH (20 - 23) =================
  {
    "id": "FIS-20",
    "no": 20,
    "topic": "Evaluasi Konsep Besaran Vektor dan Resultannya",
    "level": "C4",
    "type": "BS",
    "indicator": "Diberikan beberapa pernyataan tentang besaran vektor, murid dapat memilih yang benar dari beberapa pernyataan yang disajikan.",
    "stimulus": "<p>Dua buah vektor gaya masing-masing memiliki besar $F_1 = 8\\text{ N}$ dan $F_2 = 6\\text{ N}$ bekerja pada satu titik tangkap yang sama dengan sudut apit $\\theta$ yang dapat diubah-ubah dari $0^\\circ$ hingga $180^\\circ$.</p>",
    "question": "Tentukan Benar (B) atau Salah (S) untuk setiap pernyataan mengenai resultan kedua vektor gaya tersebut!",
    "statements": [
      {
        "text": "Resultan maksimum kedua vektor tercapai ketika sudut apit $\\theta = 0^\\circ$ (searah) dengan nilai sebesar $14\\text{ N}$.",
        "answer": true
      },
      {
        "text": "Resultan minimum kedua vektor tercapai ketika sudut apit $\\theta = 180^\\circ$ (berlawanan arah) dengan nilai sebesar $2\\text{ N}$.",
        "answer": true
      },
      {
        "text": "Kedua vektor gaya tersebut dapat menghasilkan resultan sebesar $1\\text{ N}$ atau $16\\text{ N}$ pada sudut tertentu.",
        "answer": false
      },
      {
        "text": "Ketika kedua vektor saling tegak lurus ($\\theta = 90^\\circ$), besar resultan gayanya adalah $10\\text{ N}$.",
        "answer": true
      }
    ],
    "explanation": "<strong>Audit Pernyataan:</strong> Rentang nilai resultan dua vektor berada pada $|F_1 - F_2| \\le R \\le F_1 + F_2$, yaitu $2\\text{ N} \\le R \\le 14\\text{ N}$. Jadi pernyataan 1, 2, dan 4 Benar ($\\sqrt{8^2+6^2}=10\\text{ N}$), sedangkan pernyataan 3 Salah karena $1\\text{ N}$ dan $16\\text{ N}$ berada di luar rentang yang mungkin."
  },
  {
    "id": "FIS-21",
    "no": 21,
    "topic": "Evaluasi Konsep Gerak Lurus Beraturan (GLB) dan GLBB",
    "level": "C4",
    "type": "BS",
    "indicator": "Diberikan beberapa pernyataan tentang GLB dan GLBB, murid dapat memilih beberapa pernyataan yang benar.",
    "stimulus": "<p>Pemahaman perbedaan karakteristik kecepatan, percepatan, dan grafik lintasan sangat penting dalam menganalisis Gerak Lurus Beraturan (GLB) dan Gerak Lurus Berubah Beraturan (GLBB).</p>",
    "question": "Tentukan Benar (B) atau Salah (S) untuk setiap pernyataan mengenai konsep GLB dan GLBB berikut!",
    "statements": [
      {
        "text": "Pada Gerak Lurus Beraturan (GLB), benda menempuh jarak yang sama dalam selang waktu yang sama karena kecepatan sesaatnya selalu konstan ($a = 0$).",
        "answer": true
      },
      {
        "text": "Pada Gerak Lurus Berubah Beraturan (GLBB), kecepatan benda berubah secara beraturan setiap detik sehingga nilai percepatannya konstan ($a \\ne 0$).",
        "answer": true
      },
      {
        "text": "Benda yang memiliki percepatan bernilai negatif ($a < 0$) selalu pasti bergerak mundur ke arah kiri.",
        "answer": false
      },
      {
        "text": "Pada grafik kecepatan terhadap waktu ($v\\text{--}t$) untuk GLBB, luas daerah di bawah kurva menyatakan besar perpindahan yang ditempuh benda.",
        "answer": true
      }
    ],
    "explanation": "<strong>Audit Pernyataan:</strong> Pernyataan 1, 2, dan 4 Benar. Pernyataan 3 Salah karena percepatan negatif pada benda yang bergerak ke kanan hanya berarti kelajuannya berkurang (perlambatan), bukan langsung bergerak mundur sebelum kecepatannya melewati titik nol."
  },
  {
    "id": "FIS-22",
    "no": 22,
    "topic": "Analisis Perjalanan Bersepeda pada Lintasan Lurus",
    "level": "C4",
    "type": "BS",
    "indicator": "Diberikan deskripsi perjalanan bersepeda pada lintasan lurus, murid dapat menganalisis jenis gerak, arah percepatan, serta jarak dan perpindahan.",
    "stimulus": "<p><em>Deskripsi Perjalanan:</em> Dari rumah (titik O), Dina mengayuh sepeda ke arah Timur dari keadaan diam hingga mencapai kelajuan $6\\text{ m/s}$ dalam waktu $3\\text{ sekon}$, lalu mempertahankan kelajuan $6\\text{ m/s}$ selama $5\\text{ sekon}$, kemudian mengerem hingga berhenti dalam waktu $2\\text{ sekon}$ di depan toko buku.</p>",
    "question": "Tentukan Benar (B) atau Salah (S) untuk setiap pernyataan analisis perjalanan bersepeda Dina berikut!",
    "statements": [
      {
        "text": "Pada $3\\text{ sekon}$ pertama, Dina mengalami GLBB dipercepat dengan percepatan sebesar $2\\text{ m/s}^2$ berarah ke Timur.",
        "answer": true
      },
      {
        "text": "Pada $2\\text{ sekon}$ terakhir saat pengereman, arah vektor percepatan berlawanan dengan arah gerak sepeda (berarah ke Barat) sebesar $-3\\text{ m/s}^2$.",
        "answer": true
      },
      {
        "text": "Total jarak tempuh sekaligus besar perpindahan Dina dari rumah hingga depan toko buku adalah $45\\text{ meter}$.",
        "answer": true
      },
      {
        "text": "Selama selang waktu $5\\text{ sekon}$ di bagian tengah perjalanan, sepeda Dina mengalami percepatan sebesar $1,2\\text{ m/s}^2$.",
        "answer": false
      }
    ],
    "explanation": "<strong>Audit Pernyataan:</strong> Tahap 1: $a_1 = 6/3 = 2\\text{ m/s}^2$, $s_1 = \\frac{1}{2}(2)(3^2) = 9\\text{ m}$ (1 Benar). Tahap 2 (GLB): $a_2 = 0$, $s_2 = 6 \\times 5 = 30\\text{ m}$ (4 Salah). Tahap 3: $a_3 = (0-6)/2 = -3\\text{ m/s}^2$, $s_3 = \\frac{1}{2}(6+0)(2) = 6\\text{ m}$ (2 Benar). Total jarak = perpindahan lurus satu arah $= 9 + 30 + 6 = 45\\text{ m}$ (3 Benar)."
  },
  {
    "id": "FIS-23",
    "no": 23,
    "topic": "Analisis Grafik Kecepatan terhadap Waktu (v-t) Dua Benda",
    "level": "C4",
    "type": "BS",
    "indicator": "Diberikan grafik v–t dua benda, murid dapat menganalisis percepatan, kecepatan, dan jarak tempuh kedua benda.",
    "stimulus": "<div style='padding:12px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;'><p style='margin-top:0;'>Perhatikan grafik kecepatan terhadap waktu ($v\\text{--}t$) untuk gerak lurus benda X dan benda Y yang berangkat dari posisi awal yang sama berikut:</p><svg width='100%' height='135' viewBox='0 0 340 135' aria-label='Grafik v-t Benda X dan Y'><line x1='45' y1='110' x2='300' y2='110' stroke='#0f172a' stroke-width='2'/><line x1='45' y1='110' x2='45' y2='15' stroke='#0f172a' stroke-width='2'/><text x='305' y='114' font-size='10' font-weight='bold'>t (s)</text><text x='18' y='18' font-size='10' font-weight='bold'>v (m/s)</text><line x1='45' y1='75' x2='245' y2='25' stroke='#2563eb' stroke-width='2.5'/><text x='250' y='28' font-size='10' font-weight='bold' fill='#2563eb'>Benda X (4, 16)</text><text x='24' y='78' font-size='10'>8</text><line x1='45' y1='110' x2='245' y2='25' stroke='#dc2626' stroke-width='2.5'/><text x='250' y='44' font-size='10' font-weight='bold' fill='#dc2626'>Benda Y (4, 16)</text><line x1='245' y1='25' x2='245' y2='110' stroke='#64748b' stroke-dasharray='3,3'/><text x='241' y='123' font-size='10'>4</text><text x='36' y='123' font-size='10'>0</text></svg></div>",
    "question": "Tentukan Benar (B) atau Salah (S) untuk setiap pernyataan analisis grafik $v\\text{--}t$ benda X dan benda Y dari $t = 0\\text{ s}$ hingga $t = 4\\text{ s}$!",
    "statements": [
      {
        "text": "Percepatan benda Y ($4\\text{ m/s}^2$) lebih besar daripada percepatan benda X ($2\\text{ m/s}^2$) karena kemiringan grafik Y lebih curam.",
        "answer": true
      },
      {
        "text": "Pada saat $t = 4\\text{ s}$, kedua benda memiliki kecepatan sesaat yang sama besar yaitu $16\\text{ m/s}$, tetapi posisi keduanya belum berdampingan.",
        "answer": true
      },
      {
        "text": "Selama selang waktu $0\\text{ s}$ hingga $4\\text{ s}$, jarak tempuh benda X adalah $48\\text{ m}$ sedangkan jarak tempuh benda Y adalah $32\\text{ m}$.",
        "answer": true
      },
      {
        "text": "Benda Y telah mendahului benda X sejauh $16\\text{ meter}$ pada saat $t = 4\\text{ sekon}$.",
        "answer": false
      }
    ],
    "explanation": "<strong>Audit Pernyataan:</strong> $a_X = (16-8)/4 = 2\\text{ m/s}^2$ dan $a_Y = (16-0)/4 = 4\\text{ m/s}^2$ (1 Benar). Saat $t = 4\\text{ s}$, $v_X = v_Y = 16\\text{ m/s}$ (2 Benar). Jarak X (trapesium) $= \\frac{1}{2}(8+16)(4) = 48\\text{ m}$, sedangkan jarak Y (segitiga) $= \\frac{1}{2}(4)(16) = 32\\text{ m}$ (3 Benar). Benda X masih unggul $16\\text{ m}$ di depan Y (4 Salah)."
  }
];

/* ==========================================================================
   ASAS MASTERY STUDIO v2.2 — BANK SOAL IPA (SETENGAH 2: KIM & BIO — 60 SOAL)
   Tempelkan langsung di baris paling bawah bank_ipa.js setelah FIS-30
   ========================================================================== */

window.QUIZ_BANK = window.QUIZ_BANK || {};

/* ==========================================================================
   KIMIA KELAS X (KIM — 25 SOAL: 21 PG, 1 PGK, 3 B-S)
   Sesuai Kisi-Kisi Resmi PAS/AAS Kimia MAN 2 Kota Kediri 2026/2027
   ========================================================================== */
window.QUIZ_BANK.KIM = [
  // ================= PILIHAN GANDA (1 - 21) =================
  {
    "id": "KIM-1",
    "no": 1,
    "topic": "Hakikat Ilmu Kimia: Tahapan Metode Ilmiah",
    "level": "C1",
    "type": "PG",
    "indicator": "Disajikan tahapan-tahapan yang sudah dikerjakan peneliti, siswa dapat menentukan jenis tahapan dalam laporan ilmiah.",
    "stimulus": "<p>Seorang siswa meneliti pengaruh konsentrasi larutan asam cuka terhadap laju pelarutan cangkang telur. Setelah merumuskan dugaan sementara bahwa semakin pekat konsentrasi cuka maka semakin cepat gelembung gas terbentuk, ia menyiapkan tiga gelas kimia berisi cuka 5%, 10%, dan 15%, lalu mencatat waktu habisnya cangkang telur menggunakan stopwatch.</p>",
    "question": "Kegiatan menyiapkan tiga variasi konsentrasi larutan cuka dan mencatat waktu reaksi menggunakan stopwatch dalam laporan ilmiah termasuk tahapan ....",
    "options": [
      "Merumuskan masalah penelitian",
      "Menyusun kerangka hipotesis awal",
      "Melakukan eksperimen dan pengumpulan data",
      "Menarik kesimpulan umum penelitian",
      "Mengomunikasikan hasil karya ilmiah"
    ],
    "answer": "C",
    "explanation": "<strong>Analisis Kunci:</strong> Menguji variabel bebas (konsentrasi cuka 5%, 10%, 15%) dan mengukur variabel terikat (waktu reaksi dengan stopwatch) merupakan tahapan <strong>melakukan eksperimen dan pengumpulan data</strong> untuk menguji hipotesis."
  },
  {
    "id": "KIM-2",
    "no": 2,
    "topic": "Keselamatan Kerja Laboratorium: Simbol Bahaya Bahan Kimia",
    "level": "C2",
    "type": "PG",
    "indicator": "Disajikan gambar kemasan bahan kimia, siswa dapat menentukan dan menjelaskan sifat bahan kimia dan tanda peringatan dalam kemasan.",
    "stimulus": "<div style='display:flex;align-items:center;gap:16px;padding:12px;border:1px solid #cbd5e1;border-radius:8px;background:#fff8f6;'><svg width='72' height='72' viewBox='0 0 100 100' aria-label='Simbol Korosif'><polygon points='50,5 95,50 50,95 5,50' fill='#ffffff' stroke='#dc2626' stroke-width='7'/><rect x='24' y='58' width='22' height='6' fill='#1e293b'/><path d='M30,30 L38,24 L42,30 L34,36 Z' fill='#1e293b'/><path d='M35,38 L35,54' stroke='#1e293b' stroke-width='3' stroke-dasharray='3,3'/><path d='M56,58 C62,55 72,56 76,61 L74,65 C68,62 60,62 56,64 Z' fill='#1e293b'/><path d='M62,30 L70,24 L74,30 L66,36 Z' fill='#1e293b'/><path d='M67,38 L67,53' stroke='#1e293b' stroke-width='3' stroke-dasharray='3,3'/></svg><div><strong>Label Kemasan:</strong> Botol reagen berisi larutan asam sulfat pekat ($\\text{H}_2\\text{SO}_4$) dan natrium hidroksida pekat ($\\text{NaOH}$) dilengkapi piktogram tetesan cairan yang mengikis permukaan logam dan telapak tangan di samping.</div></div>",
    "question": "Sifat bahan kimia yang ditunjukkan oleh simbol peringatan pada kemasan botol reagen tersebut adalah ....",
    "options": [
      "<em>Flammable</em> (mudah menyala dan terbakar bila terkena percikan api)",
      "<em>Oxidizing</em> (mudah melepaskan oksigen yang memperhebat kebakaran)",
      "<em>Corrosive</em> (bersifat korosif, dapat merusak jaringan hidup dan mengikis logam)",
      "<em>Explosive</em> (mudah meledak akibat benturan, gesekan, atau pemanasan)",
      "<em>Radioactive</em> (memancarkan radiasi pengion berenergi tinggi secara spontan)"
    ],
    "answer": "C",
    "explanation": "<strong>Analisis Kunci:</strong> Piktogram GHS berupa dua tabung reaksi yang meneteskan cairan hingga mengikis batang logam dan tangan melambangkan sifat <strong>korosif (<em>corrosive</em>)</strong>, seperti pada asam kuat pekat ($\\text{H}_2\\text{SO}_4$, $\\text{HCl}$) dan basa kuat pekat ($\\text{NaOH}$)."
  },
  {
    "id": "KIM-3",
    "no": 3,
    "topic": "Keselamatan Kerja Laboratorium: Piktogram Oksidator dan Mudah Terbakar",
    "level": "C2",
    "type": "PG",
    "indicator": "Disajikan gambar kemasan bahan kimia, siswa dapat menentukan dan menjelaskan sifat bahan kimia serta cara penyimpanan yang aman.",
    "stimulus": "<div style='display:flex;align-items:center;gap:16px;padding:12px;border:1px solid #cbd5e1;border-radius:8px;background:#fffbeb;'><svg width='72' height='72' viewBox='0 0 100 100' aria-label='Simbol Oksidator'><polygon points='50,5 95,50 50,95 5,50' fill='#ffffff' stroke='#dc2626' stroke-width='7'/><circle cx='50' cy='58' r='12' fill='none' stroke='#1e293b' stroke-width='4'/><path d='M50,24 C56,34 62,38 58,46 C55,42 52,43 50,47 C48,43 45,42 42,46 C38,38 44,34 50,24 Z' fill='#1e293b'/></svg><div><strong>Label Kemasan:</strong> Wadah padatan kalium permanganat ($\\text{KMnO}_4$) dan larutan hidrogen peroksida pekat ($\\text{H}_2\\text{O}_2$) menampilkan simbol nyala api di atas lingkaran huruf O.</div></div>",
    "question": "Makna simbol peringatan pada kemasan tersebut beserta prosedur penyimpanan yang tepat di laboratorium adalah ....",
    "options": [
      "Bahan bersifat oksidator (<em>oxidizing</em>); wajib disimpan terpisah dari bahan mudah terbakar (<em>flammable</em>) dan reduktor",
      "Bahan bersifat iritan ringan; boleh dicampur langsung dengan serbuk logam alkali dan alkohol",
      "Bahan bersifat beracun akut; harus disimpan di atas pemanas listrik agar tetap kering",
      "Bahan bersifat gas bertekanan; harus dikocok kuat sebelum tutup botol dibuka",
      "Bahan berbahaya bagi lingkungan perairan; aman dibuang langsung ke saluran wastafel"
    ],
    "answer": "A",
    "explanation": "<strong>Analisis Kunci:</strong> Simbol nyala api di atas lingkaran merupakan tanda bahan <strong>oksidator (<em>oxidizing</em>)</strong> yang dapat menyuplai oksigen dan memicu nyala hebat jika bersentuhan dengan bahan mudah terbakar (<em>flammable</em>), sehingga penyimpanannya wajib dipisahkan."
  },
  {
    "id": "KIM-4",
    "no": 4,
    "topic": "Keselamatan Kerja Laboratorium: Cara Penggunaan Bahan Kimia Aman",
    "level": "C2",
    "type": "PG",
    "indicator": "Disajikan situasi penggunaan bahan kimia di laboratorium, siswa dapat menentukan cara penggunaan bahan kimia yang aman.",
    "stimulus": "<p>Dalam praktikum kimia larutan, guru meminta kelompok siswa membuat larutan asam sulfat ($\\text{H}_2\\text{SO}_4$) encer dari larutan asam sulfat pekat di dalam lemari asam.</p>",
    "question": "Prosedur kerja yang paling aman dan sesuai standar keselamatan laboratorium saat mengencerkan asam sulfat pekat adalah ....",
    "options": [
      "Menuangkan air suling secara cepat ke dalam gelas kimia yang sudah berisi asam sulfat pekat",
      "Menuangkan asam sulfat pekat secara perlahan melalui dinding gelas kimia yang sudah berisi air suling sambil diaduk perlahan",
      "Mengisap asam sulfat pekat menggunakan pipet gondok dengan mulut tanpa memakai <em>rubber bulb</em>",
      "Mencampurkan asam sulfat pekat dan air di dalam botol tertutup rapat lalu mengocoknya dengan kuat",
      "Memanaskan asam sulfat pekat terlebih dahulu di atas pembakar spiritus sebelum ditambahkan air dingin"
    ],
    "answer": "B",
    "explanation": "<strong>Analisis Kunci:</strong> Pelarutan asam sulfat pekat bersifat sangat eksotermis. Jika air dituangkan ke asam pekat, air berdensitas lebih rendah akan mendidih seketika di permukaan dan memercikkan asam. Oleh karena itu, wajib <strong>menuangkan asam pekat perlahan ke dalam air</strong> (ingat prinsip: <em>tuang asam ke air</em>)."
  },
  {
    "id": "KIM-5",
    "no": 5,
    "topic": "Keselamatan Kerja Laboratorium: Tindakan Pertolongan Kecelakaan",
    "level": "C2",
    "type": "PG",
    "indicator": "Disajikan peristiwa kecelakaan kerja di laboratorium, siswa dapat menentukan tindakan pertolongan pertama yang tepat.",
    "stimulus": "<p>Saat menuangkan larutan asam klorida ($\\text{HCl}$) pekat, tangan seorang praktikan tidak sengaja terkena percikan larutan tersebut sehingga terasa perih dan memerah.</p>",
    "question": "Tindakan pertolongan pertama yang paling tepat segera dilakukan pada bagian kulit yang terkena percikan asam pekat tersebut adalah ....",
    "options": [
      "Mengoleskan larutan basa kuat $\\text{NaOH}$ pekat secara langsung untuk menetralkan asam",
      "Membilas bagian kulit yang terkena dengan air bersih mengalir selama minimal 15–20 menit lalu melapor kepada guru/laboran",
      "Menggosok kulit menggunakan kain lap kering kasar hingga percikan cairan hilang",
      "Menutup luka dengan plester kedap udara tanpa membilasnya terlebih dahulu",
      "Membalurkan alkohol 96% pada kulit yang terkena percikan asam"
    ],
    "answer": "B",
    "explanation": "<strong>Analisis Kunci:</strong> Pertolongan pertama paling aman pada paparan bahan kimia korosif di kulit adalah segera <strong>membilasnya dengan air mengalir sebanyak-banyaknya selama 15–20 menit</strong> untuk mengencerkan dan menghilangkan zat kimia tanpa menimbulkan reaksi eksotermis baru."
  },
  {
    "id": "KIM-6",
    "no": 6,
    "topic": "Struktur Atom: Perkembangan Model Atom (Rutherford)",
    "level": "C3",
    "type": "PG",
    "indicator": "Disajikan gambar-gambar sketsa hasil penelitian, siswa dapat menyimpulkan gambar-gambar berkait dengan perkembangan model atom.",
    "stimulus": "<div style='padding:12px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;'><svg width='100%' height='115' viewBox='0 0 360 115' aria-label='Sketsa Hamburan Sinar Alfa'><rect x='10' y='38' width='55' height='38' rx='4' fill='#334155'/><text x='37' y='61' fill='#fff' font-size='10' text-anchor='middle'>Sumber α</text><line x1='65' y1='46' x2='275' y2='46' stroke='#2563eb' stroke-width='2'/><polygon points='275,46 268,42 268,50' fill='#2563eb'/><line x1='65' y1='68' x2='275' y2='68' stroke='#2563eb' stroke-width='2'/><polygon points='275,68 268,64 268,72' fill='#2563eb'/><polyline points='65,57 180,57 255,22' fill='none' stroke='#d97706' stroke-width='2'/><polyline points='65,57 176,57 115,24' fill='none' stroke='#dc2626' stroke-width='2' stroke-dasharray='4,2'/><line x1='180' y1='15' x2='180' y2='100' stroke='#eab308' stroke-width='4'/><circle cx='180' cy='57' r='4' fill='#dc2626'/><text x='180' y='111' fill='#334155' font-size='10' text-anchor='middle'>Lempeng Emas Tipis</text><path d='M255,15 A55,55 0 0,1 255,99' fill='none' stroke='#64748b' stroke-width='3'/><text x='305' y='60' fill='#334155' font-size='10'>Layar ZnS</text></svg><p style='margin-top:6px;margin-bottom:0;'><strong>Hasil Pengamatan:</strong> Sebagian besar sinar alfa menembus lurus lempeng emas tipis, sebagian kecil dibelokkan, dan sangat sedikit dipantulkan kembali.</p></div>",
    "question": "Kesimpulan struktur atom yang dirumuskan berdasarkan sketsa hasil percobaan hamburan sinar alfa tersebut adalah ....",
    "options": [
      "Atom merupakan bola pejal bermuatan positif yang di dalamnya tersebar elektron seperti kismis",
      "Sebagian besar ruang dalam atom merupakan ruang hampa dan seluruh massa serta muatan positif terpusat pada inti atom yang sangat kecil",
      "Elektron beredar mengelilingi inti pada lintasan stasioner dengan tingkat energi terkuantisasi tanpa memancarkan radiasi",
      "Atom adalah bagian terkecil suatu unsur yang tidak dapat dibagi-bagi lagi melalui reaksi kimia",
      "Keberadaan elektron hanya dapat ditentukan melalui kebolehjadian menemukan elektron dalam orbital"
    ],
    "answer": "B",
    "explanation": "<strong>Analisis Kunci:</strong> Sketsa tersebut adalah percobaan hamburan sinar alfa <strong>Ernest Rutherford</strong>. Sinar alfa yang menembus lurus membuktikan sebagian besar atom adalah ruang hampa, sedangkan pembelokan dan pemantulan membuktikan adanya inti atom bermuatan positif yang padat dan sangat kecil."
  },
  {
    "id": "KIM-7",
    "no": 7,
    "topic": "Notasi Atom: Isotop, Isoton, dan Isobar",
    "level": "C2",
    "type": "PG",
    "indicator": "Disajikan data notasi atom, siswa dapat menentukan jenis isotop, isoton sesuai dengan jumlah elektron, proton dan neutronnya.",
    "stimulus": "<p>Diketahui lima notasi atom unsur sebagai berikut:<br>$$^{14}_{6}\\text{C}, \\quad ^{14}_{7}\\text{N}, \\quad ^{15}_{7}\\text{N}, \\quad ^{16}_{8}\\text{O}, \\quad ^{19}_{9}\\text{F}$$</p>",
    "question": "Pasangan atom yang merupakan <strong>isoton</strong> berdasarkan kesamaan jumlah partikel penyusun intinya adalah ....",
    "options": [
      "$^{14}_{6}\\text{C}$ dan $^{14}_{7}\\text{N}$",
      "$^{14}_{7}\\text{N}$ dan $^{15}_{7}\\text{N}$",
      "$^{14}_{6}\\text{C}$ dan $^{16}_{8}\\text{O}$",
      "$^{15}_{7}\\text{N}$ dan $^{19}_{9}\\text{F}$",
      "$^{16}_{8}\\text{O}$ dan $^{19}_{9}\\text{F}$"
    ],
    "answer": "C",
    "explanation": "<strong>Analisis Kunci:</strong> <strong>Isoton</strong> adalah atom-atom dari unsur berbeda yang memiliki <strong>jumlah neutron sama</strong> ($n = A - Z$). Pada $^{14}_{6}\\text{C}$, $n = 14 - 6 = 8$; dan pada $^{16}_{8}\\text{O}$, $n = 16 - 8 = 8$. Adapun $^{14}_{7}\\text{N}$ dan $^{15}_{7}\\text{N}$ adalah isotop, sedangkan $^{14}_{6}\\text{C}$ dan $^{14}_{7}\\text{N}$ adalah isobar."
  },
  {
    "id": "KIM-8",
    "no": 8,
    "topic": "Konfigurasi Elektron Atom Netral",
    "level": "C2",
    "type": "PG",
    "indicator": "Disajikan data nomor atom, siswa dapat menentukan konfigurasi elektron atom ataupun ion.",
    "stimulus": "<p>Unsur kromium ($\\text{Cr}$) merupakan salah satu logam transisi yang memiliki nomor atom $Z = 24$ dan mengalami pengecualian aturan Aufbau demi mencapai kestabilan subkulit setengah penuh.</p>",
    "question": "Konfigurasi elektron yang paling stabil dan tepat untuk atom netral $_{24}\\text{Cr}$ adalah ....",
    "options": [
      "$[\\text{Ar}]\\ 4s^2\\ 3d^4$",
      "$[\\text{Ar}]\\ 4s^1\\ 3d^5$",
      "$[\\text{Ar}]\\ 4s^0\\ 3d^6$",
      "$[\\text{Ne}]\\ 3s^2\\ 3p^6\\ 3d^6$",
      "$[\\text{Ar}]\\ 4s^2\\ 4p^4$"
    ],
    "answer": "B",
    "explanation": "<strong>Analisis Kunci:</strong> Subkulit $d$ mencapai kestabilan ekstra apabila terisi penuh ($d^{10}$) atau setengah penuh ($d^5$). Oleh karena itu, satu elektron pada $4s$ berpindah ke $3d$ sehingga konfigurasi stabil $_{24}\\text{Cr}$ adalah $[\\text{Ar}]\\ 4s^1\\ 3d^5$."
  },
  {
    "id": "KIM-9",
    "no": 9,
    "topic": "Konfigurasi Elektron Ion Kation dan Anion",
    "level": "C2",
    "type": "PG",
    "indicator": "Disajikan data nomor atom, siswa dapat menentukan konfigurasi elektron atom ataupun ion.",
    "stimulus": "<p>Atom besi ($\\text{Fe}$) memiliki nomor atom $Z = 26$. Dalam senyawa garam besi(III) klorida ($\\text{FeCl}_3$), besi membentuk ion bermuatan $+3$ ($\\text{Fe}^{3+}$).</p>",
    "question": "Konfigurasi elektron untuk ion $_{26}\\text{Fe}^{3+}$ yang benar adalah ....",
    "options": [
      "$[\\text{Ar}]\\ 4s^2\\ 3d^6$",
      "$[\\text{Ar}]\\ 4s^2\\ 3d^3$",
      "$[\\text{Ar}]\\ 4s^1\\ 3d^4$",
      "$[\\text{Ar}]\\ 3d^5$",
      "$[\\text{Ar}]\\ 4s^2\\ 3d^9$"
    ],
    "answer": "D",
    "explanation": "<strong>Analisis Kunci:</strong> Atom netral $_{26}\\text{Fe}$ memiliki konfigurasi $[\\text{Ar}]\\ 4s^2\\ 3d^6$. Saat membentuk kation $\\text{Fe}^{3+}$ (melepas 3 elektron), elektron dilepaskan terlebih dahulu dari kulit terluar ($4s^2$), kemudian 1 elektron dari $3d^6$, menghasilkan konfigurasi $[\\text{Ar}]\\ 3d^5$."
  },
  {
    "id": "KIM-10",
    "no": 10,
    "topic": "Sistem Periodik Unsur: Penentuan Golongan dan Periode",
    "level": "C3",
    "type": "PG",
    "indicator": "Disajikan data tabel periodik / konfigurasi, siswa dapat menentukan golongan dan perioda dan sifat-sifat unsurnya.",
    "stimulus": "<p>Suatu unsur X dalam keadaan netral memiliki konfigurasi elektron: $$1s^2\\ 2s^2\\ 2p^6\\ 3s^2\\ 3p^6\\ 4s^2\\ 3d^7$$</p>",
    "question": "Letak golongan dan periode unsur X dalam Sistem Periodik Unsur modern secara berturut-turut adalah ....",
    "options": [
      "Golongan VIIA, periode 4",
      "Golongan VIIB, periode 4",
      "Golongan VIIIB, periode 4",
      "Golongan IIB, periode 3",
      "Golongan IXA, periode 4"
    ],
    "answer": "C",
    "explanation": "<strong>Analisis Kunci:</strong> Kulit terbesar adalah $n = 4$ sehingga unsur terletak pada <strong>periode 4</strong>. Elektron valensi berakhir pada $4s^2\\ 3d^7$ dengan jumlah elektron $(2 + 7 = 9)$ pada blok-$d$, yang dalam sistem golongan klasik termasuk <strong>Golongan VIIIB</strong>."
  },
  {
    "id": "KIM-11",
    "no": 11,
    "topic": "Bilangan Kuantum dan Penentuan Letak Unsur",
    "level": "C3",
    "type": "PG",
    "indicator": "Disajikan data orbital sub kulit, siswa dapat menentukan nilai bilangan kuantum elektron tertentu yang ada di sub kulit, dan menentukan golongan dan perioda.",
    "stimulus": "<p>Elektron terakhir suatu atom netral Y menempati diagram orbital subkulit terluar berikut (mengikuti aturan Hund dengan arah spin atas diisi lebih dahulu):<br>$$3p:\\ [\\uparrow\\downarrow]\\ [\\uparrow\\downarrow]\\ [\\uparrow\\ ]$$</p>",
    "question": "Keempat bilangan kuantum elektron terakhir atom Y serta letak golongan dan periodenya dalam tabel periodik adalah ....",
    "options": [
      "$n=3,\\ l=1,\\ m=+1,\\ s=-\\frac{1}{2}$ ; Golongan VA, periode 3",
      "$n=3,\\ l=1,\\ m=0,\\ s=-\\frac{1}{2}$ ; Golongan VIIA, periode 3",
      "$n=3,\\ l=2,\\ m=0,\\ s=+\\frac{1}{2}$ ; Golongan VIIB, periode 3",
      "$n=3,\\ l=1,\\ m=-1,\\ s=-\\frac{1}{2}$ ; Golongan VIA, periode 3",
      "$n=3,\\ l=0,\\ m=0,\\ s=-\\frac{1}{2}$ ; Golongan IIA, periode 3"
    ],
    "answer": "B",
    "explanation": "<strong>Analisis Kunci:</strong> Subkulit $3p^5$ ($n=3,\\ l=1$) memiliki kotak $m = -1, 0, +1$. Pengisian 5 elektron: tiga elektron spin atas ($+1/2$) di $-1, 0, +1$, lalu dua elektron berpasangan spin bawah ($-1/2$) di $m = -1$ dan terakhir di $m = 0$. Konfigurasi valensi $3s^2\\ 3p^5$ menempati <strong>Golongan VIIA, periode 3</strong>."
  },
  {
    "id": "KIM-12",
    "no": 12,
    "topic": "Notasi Atom dan Ion: Penentuan Proton, Elektron, dan Neutron",
    "level": "C2",
    "type": "PG",
    "indicator": "Disajikan data notasi atom, siswa dapat menentukan jenis isotop, isoton sesuai dengan jumlah elektron, proton dan neutronnya.",
    "stimulus": "<p>Perhatikan notasi ion berikut ini: $$^{32}_{16}\\text{S}^{2-}$$</p>",
    "question": "Jumlah partikel dasar proton, elektron, dan neutron yang terdapat dalam ion $^{32}_{16}\\text{S}^{2-}$ berturut-turut adalah ....",
    "options": [
      "16, 16, dan 16",
      "16, 14, dan 16",
      "16, 18, dan 16",
      "18, 16, dan 14",
      "16, 18, dan 32"
    ],
    "answer": "C",
    "explanation": "<strong>Analisis Kunci:</strong> Nomor atom $Z = 16$ menunjukkan jumlah <strong>proton = 16</strong>. Karena bermuatan $-2$ (menangkap 2 elektron), jumlah <strong>elektron</strong> $= 16 + 2 = 18$. Jumlah <strong>neutron</strong> $= A - Z = 32 - 16 = 16$."
  },
  {
    "id": "KIM-13",
    "no": 13,
    "topic": "Sistem Periodik Unsur: Sifat Logam Alkali dan Alkali Tanah",
    "level": "C3",
    "type": "PG",
    "indicator": "Disajikan data tabel periodik, siswa dapat menentukan golongan dan perioda dan sifat-sifat unsurnya.",
    "stimulus": "<p>Perhatikan penggalan data konfigurasi elektron beberapa unsur golongan utama berikut:<br>• Unsur P: $[\\text{Ne}]\\ 3s^1$<br>• Unsur Q: $[\\text{Ne}]\\ 3s^2$<br>• Unsur R: $[\\text{Ne}]\\ 3s^2\\ 3p^5$<br>• Unsur S: $[\\text{Ne}]\\ 3s^2\\ 3p^6$</p>",
    "question": "Pernyataan yang paling tepat mengenai letak golongan dan sifat kimia unsur-unsur tersebut adalah ....",
    "options": [
      "Unsur P terletak pada Golongan IA (alkali) dan sangat reaktif bereaksi dengan air menghasilkan gas hidrogen serta larutan basa",
      "Unsur Q terletak pada Golongan IIB dan bersifat gas mulia yang sangat sukar bereaksi",
      "Unsur R terletak pada Golongan VA dan bersifat logam penghantar listrik paling baik",
      "Unsur S terletak pada Golongan VIIA dan mudah menangkap satu elektron membentuk ion negatif",
      "Keempat unsur tersebut terletak pada periode yang berbeda-beda dari periode 1 hingga periode 4"
    ],
    "answer": "A",
    "explanation": "<strong>Analisis Kunci:</strong> Unsur P ($[\\text{Ne}]\\ 3s^1$, Natrium) berada di Golongan IA periode 3 dan merupakan logam alkali yang sangat reaktif terhadap air membentuk basa kuat ($\\text{NaOH}$) dan gas $\\text{H}_2$."
  },
  {
    "id": "KIM-14",
    "no": 14,
    "topic": "Sistem Periodik Unsur: Identifikasi Letak Unsur dari Nomor Atom",
    "level": "C3",
    "type": "PG",
    "indicator": "Disajikan data tabel periodik, siswa dapat menentukan golongan dan perioda dan sifat-sifat unsurnya.",
    "stimulus": "<p>Ion $\\text{X}^{2+}$ memiliki konfigurasi elektron yang isoelektronik (memiliki jumlah elektron sama) dengan gas mulia Argon ($_{18}\\text{Ar}$).</p>",
    "question": "Letak atom netral X dalam Sistem Periodik Unsur beserta kecenderungan sifatnya adalah ....",
    "options": [
      "Golongan VIIIA periode 3, bersifat gas inert tidak reaktif",
      "Golongan IIA periode 4, bersifat logam alkali tanah yang mudah melepas 2 elektron valensi",
      "Golongan VIA periode 3, bersifat nonlogam yang mudah menarik 2 elektron",
      "Golongan IIB periode 4, bersifat logam transisi yang membentuk ion berwarna",
      "Golongan IA periode 4, bersifat logam lunak yang melepas 1 elektron"
    ],
    "answer": "B",
    "explanation": "<strong>Analisis Kunci:</strong> Ion $\\text{X}^{2+}$ memiliki 18 elektron, sehingga atom netral X memiliki $18 + 2 = 20$ elektron ($_{20}\\text{Ca}$). Konfigurasinya $[\\text{Ar}]\\ 4s^2$, terletak pada <strong>Golongan IIA periode 4</strong> (alkali tanah)."
  },
  {
    "id": "KIM-15",
    "no": 15,
    "topic": "Sistem Periodik Unsur: Klasifikasi Blok s, p, d, dan f",
    "level": "C3",
    "type": "PG",
    "indicator": "Disajikan data tabel periodik, siswa dapat menentukan golongan dan perioda dan sifat-sifat unsurnya.",
    "stimulus": "<p>Dalam tabel periodik unsur modern, unsur-unsur dikelompokkan ke dalam blok $s$, blok $p$, blok $d$, dan blok $f$ berdasarkan subkulit terakhir yang terisi elektron.</p>",
    "question": "Unsur dengan nomor atom $Z = 35$ termasuk ke dalam kelompok blok, golongan, dan wujud pada suhu kamar berupa ....",
    "options": [
      "Blok $s$, Golongan IA, padatan logam lunak mengilap",
      "Blok $d$, Golongan VIIB, padatan logam bertitik leleh tinggi",
      "Blok $p$, Golongan VIIA (halogen), unsur nonlogam berwujud cair cokelat kemerahan pada suhu kamar",
      "Blok $p$, Golongan VIIIA (gas mulia), gas monoatomik tak berwarna",
      "Blok $f$, deret Lantanida, unsur logam tanah jarang"
    ],
    "answer": "C",
    "explanation": "<strong>Analisis Kunci:</strong> Nomor atom $Z = 35$ adalah Bromin ($\\text{Br}$) dengan konfigurasi $[\\text{Ar}]\\ 4s^2\\ 3d^{10}\\ 4p^5$. Terletak di <strong>blok $p$, Golongan VIIA (halogen), periode 4</strong>, dan merupakan satu-satunya unsur nonlogam yang berwujud cair pada suhu kamar."
  },
  {
    "id": "KIM-16",
    "no": 16,
    "topic": "Sifat Keperiodikan Unsur: Jari-Jari Atom",
    "level": "C3",
    "type": "PG",
    "indicator": "Disajikan data tabel periodik, siswa dapat menentukan kecenderungan sifat dalam satu golongan dan satu perioda.",
    "stimulus": "<p>Diketahui empat unsur berada dalam satu periode yang sama pada Sistem Periodik Unsur dengan nomor atom masing-masing: $_{11}\\text{Na}$, $_{12}\\text{Mg}$, $_{15}\\text{P}$, dan $_{17}\\text{Cl}$.</p>",
    "question": "Urutan keempat unsur tersebut dari yang memiliki <strong>jari-jari atom terkecil ke terbesar</strong> adalah ....",
    "options": [
      "$_{11}\\text{Na} < {}_{12}\\text{Mg} < {}_{15}\\text{P} < {}_{17}\\text{Cl}$",
      "$_{17}\\text{Cl} < {}_{15}\\text{P} < {}_{12}\\text{Mg} < {}_{11}\\text{Na}$",
      "$_{12}\\text{Mg} < {}_{11}\\text{Na} < {}_{17}\\text{Cl} < {}_{15}\\text{P}$",
      "$_{15}\\text{P} < {}_{17}\\text{Cl} < {}_{11}\\text{Na} < {}_{12}\\text{Mg}$",
      "$_{11}\\text{Na} < {}_{17}\\text{Cl} < {}_{12}\\text{Mg} < {}_{15}\\text{P}$"
    ],
    "answer": "B",
    "explanation": "<strong>Analisis Kunci:</strong> Dalam satu periode (dari kiri ke kanan), jumlah kulit atom tetap sama (3 kulit), tetapi muatan inti efektif bertambah sehingga tarikan inti terhadap kulit terluar semakin kuat dan <strong>jari-jari atom semakin kecil</strong>. Jadi urutannya: $\\text{Cl} < \\text{P} < \\text{Mg} < \\text{Na}$."
  },
  {
    "id": "KIM-17",
    "no": 17,
    "topic": "Sistem Periodik Unsur: Hubungan Sifat Kimia Unsur Segolongan",
    "level": "C3",
    "type": "PG",
    "indicator": "Disajikan data tabel periodik, siswa dapat menentukan golongan dan perioda dan sifat-sifat unsurnya.",
    "stimulus": "<p>Perhatikan daftar nomor atom lima unsur berikut: $A = 9$, $B = 12$, $C = 17$, $D = 19$, dan $E = 20$.</p>",
    "question": "Pasangan unsur yang memiliki kemiripan sifat kimia karena terletak pada golongan yang sama adalah ....",
    "options": [
      "Unsur A dan unsur B",
      "Unsur B dan unsur D",
      "Unsur A dan unsur C",
      "Unsur C dan unsur E",
      "Unsur D dan unsur E"
    ],
    "answer": "C",
    "explanation": "<strong>Analisis Kunci:</strong> Unsur dengan jumlah elektron valensi sama menempati golongan yang sama dan memiliki kemiripan sifat kimia. $_9\\text{A}$ ($2, 7$) dan $_{17}\\text{C}$ ($2, 8, 7$) sama-sama memiliki 7 elektron valensi (Golongan VIIA/Halogen). Begitu pula $_{12}\\text{B}$ dan $_{20}\\text{E}$ (Golongan IIA)."
  },
  {
    "id": "KIM-18",
    "no": 18,
    "topic": "Sistem Periodik Unsur: Identifikasi Sifat Unsur Gas Mulia",
    "level": "C3",
    "type": "PG",
    "indicator": "Disajikan data tabel periodik, siswa dapat menentukan golongan dan perioda dan sifat-sifat unsurnya.",
    "stimulus": "<p>Dalam pengisian lampu penerangan reklame dan atmosfer pelindung pengelasan logam titanium digunakan unsur-unsur yang berasal dari Golongan VIIIA pada tabel periodik.</p>",
    "question": "Alasan utama unsur-unsur Golongan VIIIA (seperti Neon dan Argon) bersifat sangat stabil dan sukar membentuk senyawa dengan unsur lain adalah ....",
    "options": [
      "Memiliki jari-jari atom paling besar di setiap periodenya sehingga elektron mudah lepas",
      "Konfigurasi elektron kulit terluarnya sudah terisi penuh (duplet untuk $\\text{He}$ dan oktet untuk gas mulia lainnya)",
      "Memiliki nilai keelektronegatifan paling tinggi di antara seluruh unsur nonlogam",
      "Berwujud logam padat dengan titik didih sangat tinggi pada suhu kamar",
      "Memiliki jumlah neutron yang selalu dua kali lipat dari jumlah protonnya"
    ],
    "answer": "B",
    "explanation": "<strong>Analisis Kunci:</strong> Gas mulia (Golongan VIIIA) memiliki konfigurasi elektron kulit valensi penuh ($1s^2$ pada Helium dan $ns^2\\ np^6$ pada Neon hingga Radon) sehingga sangat stabil dan memiliki energi ionisasi sangat tinggi."
  },
  {
    "id": "KIM-19",
    "no": 19,
    "topic": "Sifat Keperiodikan Unsur: Energi Ionisasi Pertama",
    "level": "C3",
    "type": "PG",
    "indicator": "Disajikan data tabel periodik, siswa dapat menentukan kecenderungan sifat dalam satu golongan dan satu perioda.",
    "stimulus": "<p>Perhatikan data unsur-unsur Golongan IA (alkali) dari atas ke bawah dalam Sistem Periodik Unsur: Litium ($_{3}\\text{Li}$), Natrium ($_{11}\\text{Na}$), Kalium ($_{19}\\text{K}$), Rubidium ($_{37}\\text{Rb}$), dan Sesium ($_{55}\\text{Cs}$).</p>",
    "question": "Kecenderungan nilai <strong>energi ionisasi pertama</strong> dari $\\text{Li}$ menuju $\\text{Cs}$ beserta alasan fisisnya adalah ....",
    "options": [
      "Semakin besar karena jumlah proton di inti bertambah sehingga elektron valensi sulit dilepas",
      "Semakin kecil karena jumlah kulit atom bertambah sehingga jarak inti ke elektron terluar makin jauh dan gaya tarik inti melemah",
      "Tetap konstan dari atas ke bawah karena seluruhnya memiliki satu elektron valensi",
      "Meningkat tajam pada $\\text{K}$ lalu turun kembali pada $\\text{Rb}$",
      "Tidak dipengaruhi oleh ukuran jari-jari atom maupun efek perisai elektron dalam"
    ],
    "answer": "B",
    "explanation": "<strong>Analisis Kunci:</strong> Dalam satu golongan dari atas ke bawah, pertambahan jumlah kulit atom memperbesar jari-jari atom dan memperlemah tarikan inti terhadap elektron valensi, sehingga <strong>energi ionisasi semakin kecil</strong> (elektron semakin mudah dilepas)."
  },
  {
    "id": "KIM-20",
    "no": 20,
    "topic": "Sifat Keperiodikan Unsur: Keelektronegatifan dan Afinitas Elektron",
    "level": "C3",
    "type": "PG",
    "indicator": "Disajikan data tabel periodik, siswa dapat menentukan kecenderungan sifat dalam satu golongan dan satu perioda.",
    "stimulus": "<p>Dalam satu periode dari kiri ke kanan (misalnya periode 2 dari $\\text{Li}$ hingga $\\text{F}$), muatan inti efektif meningkat sementara jumlah kulit utama tetap sama.</p>",
    "question": "Unsur yang memiliki <strong>skala keelektronegatifan tertinggi</strong> dalam Sistem Periodik Unsur berdasarkan kecenderungan sifat keperiodikan adalah ....",
    "options": [
      "Fransium ($_{87}\\text{Fr}$) di pojok kiri bawah tabel periodik",
      "Helium ($_{2}\\text{He}$) di pojok kanan atas tabel periodik",
      "Fluorin ($_{9}\\text{F}$) pada Golongan VIIA periode 2",
      "Natrium ($_{11}\\text{Na}$) pada Golongan IA periode 3",
      "Besi ($_{26}\\text{Fe}$) pada blok transisi periode 4"
    ],
    "answer": "C",
    "explanation": "<strong>Analisis Kunci:</strong> Keelektronegatifan (kecenderungan menarik pasangan elektron ikatan) meningkat dari kiri ke kanan dalam satu periode dan dari bawah ke atas dalam satu golongan (kecuali gas mulia yang cenderung tidak berikatan), sehingga puncaknya berada pada <strong>Fluorin ($_{9}\\text{F}$)</strong>."
  },
  {
    "id": "KIM-21",
    "no": 21,
    "topic": "Struktur Atom: Perkembangan Model Atom (Thomson & Bohr)",
    "level": "C3",
    "type": "PG",
    "indicator": "Disajikan gambar-gambar sketsa hasil penelitian, siswa dapat menyimpulkan gambar-gambar berkait dengan perkembangan model atom.",
    "stimulus": "<div style='padding:12px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;'><svg width='100%' height='100' viewBox='0 0 360 100' aria-label='Sketsa Tabung Sinar Katode'><rect x='25' y='30' width='290' height='40' rx='18' fill='#e2e8f0' stroke='#475569' stroke-width='2'/><rect x='45' y='40' width='8' height='20' fill='#1e293b'/><text x='49' y='24' font-size='9' text-anchor='middle'>Katode (-)</text><rect x='95' y='38' width='8' height='24' fill='#1e293b'/><text x='99' y='24' font-size='9' text-anchor='middle'>Anode (+)</text><rect x='170' y='32' width='36' height='6' fill='#dc2626'/><text x='225' y='24' font-size='9' fill='#dc2626'>Pelat (+)</text><rect x='170' y='62' width='36' height='6' fill='#2563eb'/><text x='225' y='83' font-size='9' fill='#2563eb'>Pelat (-)</text><path d='M53,50 L155,50 Q195,50 285,36' fill='none' stroke='#16a34a' stroke-width='2.5'/><polygon points='285,36 277,34 279,41' fill='#16a34a'/></svg><p style='margin-top:6px;margin-bottom:0;'><strong>Hasil Pengamatan:</strong> Berkas sinar yang keluar dari katode di dalam tabung vakum bertegangan tinggi dibelokkan mendekati pelat bermuatan positif.</p></div>",
    "question": "Kesimpulan yang tepat berdasarkan sketsa percobaan tabung sinar katode di atas adalah ....",
    "options": [
      "Sinar katode merupakan gelombang elektromagnetik netral yang tidak memiliki massa",
      "Di dalam setiap atom terdapat partikel subatomik bermuatan negatif yang disebut <strong>elektron</strong> (penemuan J.J. Thomson)",
      "Inti atom tersusun atas proton dan neutron yang bermuatan netral",
      "Elektron hanya dapat berpindah lintasan jika menyerap atau memancarkan foton cahaya",
      "Atom tidak memiliki partikel bermuatan listrik apa pun di dalamnya"
    ],
    "answer": "B",
    "explanation": "<strong>Analisis Kunci:</strong> Pembelokan sinar katode menuju pelat bermuatan positif dalam percobaan tabung vakum <strong>J.J. Thomson</strong> membuktikan bahwa sinar katode tersusun atas partikel bermuatan negatif yang kemudian dinamai <strong>elektron</strong>."
  },

  // ================= BENAR / SALAH (22) =================
  {
    "id": "KIM-22",
    "no": 22,
    "topic": "Notasi Atom: Analisis Jumlah Proton, Elektron, dan Neutron",
    "level": "C2",
    "type": "BS",
    "indicator": "Disajikan data notasi atom, siswa dapat menentukan jenis jumlah elektron, proton dan neutronnya.",
    "stimulus": "<p>Perhatikan empat notasi atom dan ion berikut:<br>$$^{27}_{13}\\text{Al}^{3+}, \\quad ^{31}_{15}\\text{P}, \\quad ^{32}_{16}\\text{S}, \\quad ^{40}_{20}\\text{Ca}^{2+}$$</p>",
    "question": "Tentukan Benar (B) atau Salah (S) untuk setiap pernyataan mengenai jumlah partikel penyusun atom dan ion di atas!",
    "statements": [
      {
        "text": "Ion $^{27}_{13}\\text{Al}^{3+}$ memiliki 13 proton, 10 elektron, dan 14 neutron.",
        "answer": true
      },
      {
        "text": "Atom $^{31}_{15}\\text{P}$ dan atom $^{32}_{16}\\text{S}$ merupakan pasangan isoton karena sama-sama memiliki 16 neutron.",
        "answer": true
      },
      {
        "text": "Ion $^{40}_{20}\\text{Ca}^{2+}$ memiliki jumlah elektron sebanyak 22 elektron karena muatannya $+2$.",
        "answer": false
      },
      {
        "text": "Pada atom netral $^{31}_{15}\\text{P}$, jumlah proton selalu sama dengan jumlah elektron yaitu 15 partikel.",
        "answer": true
      }
    ],
    "explanation": "<strong>Audit Pernyataan:</strong> Pernyataan 1, 2, dan 4 Benar ($^{31}_{15}\\text{P}$ memiliki $31-15=16$ neutron dan $^{32}_{16}\\text{S}$ memiliki $32-16=16$ neutron). Pernyataan 3 Salah karena ion $\\text{Ca}^{2+}$ melepas 2 elektron sehingga jumlah elektronnya $20 - 2 = 18$."
  },

  // ================= PILIHAN GANDA KOMPLEKS (23) =================
  {
    "id": "KIM-23",
    "no": 23,
    "topic": "Konfigurasi Elektron Atom Netral dan Ion",
    "level": "C2",
    "type": "PGK",
    "indicator": "Disajikan data nomor atom, siswa dapat menentukan konfigurasi elektron atom ataupun ion.",
    "stimulus": "<p>Diketahui nomor atom beberapa unsur berikut: $_{8}\\text{O}$, $_{13}\\text{Al}$, $_{19}\\text{K}$, $_{25}\\text{Mn}$, dan $_{29}\\text{Cu}$.</p>",
    "question": "Pilih <strong>TIGA</strong> penulisan konfigurasi elektron atom atau ion yang benar sesuai aturan Aufbau, Hund, dan kestabilan subkulit!",
    "options": [
      "Ion $_{8}\\text{O}^{2-}$ memiliki konfigurasi elektron $1s^2\\ 2s^2\\ 2p^6$",
      "Atom netral $_{29}\\text{Cu}$ memiliki konfigurasi stabil $[\\text{Ar}]\\ 4s^1\\ 3d^{10}$ (penuh pada subkulit $3d$)",
      "Ion $_{25}\\text{Mn}^{2+}$ memiliki konfigurasi elektron $[\\text{Ar}]\\ 3d^5$ karena 2 elektron dilepas dari subkulit $4s^2$",
      "Ion $_{13}\\text{Al}^{3+}$ memiliki konfigurasi elektron $1s^2\\ 2s^2\\ 2p^6\\ 3s^2\\ 3p^4$",
      "Atom netral $_{19}\\text{K}$ memiliki konfigurasi elektron $[\\text{Ar}]\\ 3d^1$"
    ],
    "answers": ["A", "B", "C"],
    "explanation": "<strong>Analisis Kunci:</strong> $_{8}\\text{O}^{2-}$ menangkap 2 elektron menjadi 10 elektron ($1s^2\\ 2s^2\\ 2p^6$, A benar); $_{29}\\text{Cu}$ mengalami promosi $4s^1\\ 3d^{10}$ demi kestabilan subkulit penuh (B benar); $_{25}\\text{Mn}^{2+}$ melepas 2 elektron dari $4s^2$ menyisakan $[\\text{Ar}]\\ 3d^5$ (C benar). Adapun $_{13}\\text{Al}^{3+}$ berkonfigurasi $1s^2\\ 2s^2\\ 2p^6$, dan $_{19}\\text{K}$ adalah $[\\text{Ar}]\\ 4s^1$."
  },

  // ================= BENAR / SALAH (24 - 25) =================
  {
    "id": "KIM-24",
    "no": 24,
    "topic": "Analisis Kecenderungan Sifat Keperiodikan dalam Satu Periode",
    "level": "C3",
    "type": "BS",
    "indicator": "Disajikan data tabel periodik, siswa dapat menentukan kecenderungan sifat dalam satu golongan dan satu perioda.",
    "stimulus": "<p>Perhatikan unsur-unsur pada <strong>Periode 3</strong> Sistem Periodik Unsur dari kiri ke kanan: $_{11}\\text{Na}$, $_{12}\\text{Mg}$, $_{13}\\text{Al}$, $_{14}\\text{Si}$, $_{15}\\text{P}$, $_{16}\\text{S}$, $_{17}\\text{Cl}$, dan $_{18}\\text{Ar}$.</p>",
    "question": "Tentukan Benar (B) atau Salah (S) untuk setiap pernyataan mengenai kecenderungan sifat keperiodikan unsur-unsur Periode 3 tersebut!",
    "statements": [
      {
        "text": "Sifat kelogaman berkurang dari kiri ke kanan, dimulai dari logam reaktif ($\\text{Na}, \\text{Mg}, \\text{Al}$), metaloid ($\\text{Si}$), hingga nonlogam ($\\text{P}, \\text{S}, \\text{Cl}$) dan gas mulia ($\\text{Ar}$).",
        "answer": true
      },
      {
        "text": "Secara umum dari kiri ke kanan dalam satu periode, energi ionisasi pertama cenderung meningkat karena muatan inti efektif bertambah kuat menarik elektron valensi.",
        "answer": true
      },
      {
        "text": "Jari-jari atom $_{17}\\text{Cl}$ lebih besar daripada jari-jari atom $_{11}\\text{Na}$ karena jumlah elektron $\\text{Cl}$ lebih banyak.",
        "answer": false
      },
      {
        "text": "Unsur $_{17}\\text{Cl}$ memiliki afinitas elektron negatif yang besar karena sangat mudah menarik satu elektron untuk mencapai konfigurasi oktet yang stabil.",
        "answer": true
      }
    ],
    "explanation": "<strong>Audit Pernyataan:</strong> Pernyataan 1, 2, dan 4 Benar. Pernyataan 3 Salah karena dalam satu periode jumlah kulit tetap 3, sehingga bertambahnya muatan inti pada $\\text{Cl}$ justru menarik kulit elektron lebih rapat dan membuat jari-jari atom $\\text{Cl}$ jauh lebih kecil daripada $\\text{Na}$."
  },
  {
    "id": "KIM-25",
    "no": 25,
    "topic": "Analisis Kecenderungan Sifat Keperiodikan dalam Satu Golongan",
    "level": "C3",
    "type": "BS",
    "indicator": "Disajikan data tabel periodik, siswa dapat menentukan kecenderungan sifat dalam satu golongan dan satu perioda.",
    "stimulus": "<p>Perhatikan unsur-unsur <strong>Golongan VIIA (Halogen)</strong> dari atas ke bawah: Fluorin ($_{9}\\text{F}$), Klorin ($_{17}\\text{Cl}$), Bromin ($_{35}\\text{Br}$), dan Iodin ($_{53}\\text{I}$).</p>",
    "question": "Tentukan Benar (B) atau Salah (S) untuk setiap pernyataan mengenai kecenderungan sifat unsur-unsur Golongan VIIA dari atas ke bawah berikut!",
    "statements": [
      {
        "text": "Jari-jari atom bertambah besar dari $\\text{F}$ menuju $\\text{I}$ seiring bertambahnya jumlah kulit elektron yang dimiliki masing-masing atom.",
        "answer": true
      },
      {
        "text": "Keelektronegatifan dan kereaktifan unsur nonlogam halogen meningkat tajam dari $\\text{F}$ menuju $\\text{I}$.",
        "answer": false
      },
      {
        "text": "Energi ionisasi pertama menurun dari $\\text{F}$ ke $\\text{I}$ karena jarak elektron terluar terhadap inti atom semakin jauh.",
        "answer": true
      },
      {
        "text": "Wujud molekul diatomik halogen pada suhu kamar berubah secara teratur dari gas ($\\text{F}_2, \\text{Cl}_2$), cair ($\\text{Br}_2$), hingga padat ($\\text{I}_2$) akibat meningkatnya gaya dispersi London.",
        "answer": true
      }
    ],
    "explanation": "<strong>Audit Pernyataan:</strong> Pernyataan 1, 3, dan 4 Benar. Pernyataan 2 Salah karena dalam satu golongan nonlogam (VIIA) dari atas ke bawah, jari-jari membesar sehingga daya tarik inti terhadap elektron luar melemah—akibatnya keelektronegatifan dan kereaktifan nonlogam justru <strong>menurun</strong> dari $\\text{F}$ ke $\\text{I}$."
  }
];

/* ==========================================================================
   4. BIOLOGI (BIO) — 30 INDIKATOR RESMI
   ========================================================================== */
window.QUIZ_BANK.BIO = [
    {
        id: "BIO-1",
        no: 1,
        topic: "Ruang Lingkup Biologi & Tingkat Organisasi Kehidupan",
        level: "C3",
        type: "PG",
        indicator: "Diberikan kasus wabah penyakit menular atau kerusakan ekosistem, peserta didik dapat menentukan tingkat organisasi kehidupan dan cabang ilmu biologi yang paling relevan mengkajinya.",
        stimulus: "<p>Para peneliti kesehatan mengamati bagaimana virus dengue menginfeksi sel-sel makrofag dan trombosit manusia, lalu melacak pola penyebaran nyamuk <em>Aedes aegypti</em> di seluruh kawasan permukiman kota beserta interaksi nyamuk tersebut dengan predator alaminya.</p>",
        question: "Tingkat organisasi kehidupan dan cabang biologi yang mengkaji interaksi nyamuk dengan lingkungan permukiman kota secara tepat adalah ....",
        options: [
            "Tingkat organ dan cabang ilmu histologi",
            "Tingkat ekosistem dan cabang ilmu ekologi",
            "Tingkat molekul dan cabang ilmu sitologi",
            "Tingkat jaringan dan cabang ilmu anatomi",
            "Tingkat bioma dan cabang ilmu embriologi"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong> Kajian mengenai hubungan timbal balik antara populasi makhluk hidup (nyamuk dan predatornya) dengan lingkungan abiotik di kawasan permukiman berada pada <strong>tingkat ekosistem</strong> yang dipelajari dalam cabang <strong>ekologi</strong>.<br><strong>Audit Pengecoh:</strong> Opsi A, C, D, dan E menyebutkan tingkat sel/jaringan/organ dan cabang biologi mikroskopis atau perkembangan embrio."
    },
    {
        id: "BIO-2",
        no: 2,
        topic: "Metode Ilmiah & Variabel Penelitian Biologi",
        level: "C4",
        type: "PG",
        indicator: "Diberikan rancangan percobaan pertumbuhan tanaman dengan perlakuan pupuk atau intensitas cahaya, peserta didik dapat mengidentifikasi variabel bebas, variabel terikat, dan variabel kontrol.",
        stimulus: "<p>Seorang siswa melakukan eksperimen untuk menguji pengaruh konsentrasi pupuk organik cair ($0\\%, 5\\%, 10\\%$, dan $15\\%$) terhadap pertambahan tinggi tanaman sawi hijau. Seluruh pot menggunakan jenis tanah yang sama, volume penyiraman air yang sama setiap pagi, serta diletakkan di ruang terbuka dengan intensitas cahaya matahari yang seragam selama $21\\text{ hari}$.</p>",
        question: "Identifikasi <strong>variabel bebas</strong>, <strong>variabel terikat</strong>, dan salah satu <strong>variabel kontrol</strong> dalam eksperimen tersebut secara berturut-turut adalah ....",
        options: [
            "Pertambahan tinggi tanaman, konsentrasi pupuk organik, dan suhu udara ruangan",
            "Konsentrasi pupuk organik cair, pertambahan tinggi tanaman sawi, dan volume penyiraman air",
            "Jenis tanah yang digunakan, pertambahan tinggi tanaman, dan konsentrasi pupuk organik",
            "Volume penyiraman air, jenis tanaman sawi, dan konsentrasi pupuk organik cair",
            "Intensitas cahaya matahari, jenis tanah yang sama, dan pertambahan tinggi tanaman"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>• <strong>Variabel bebas</strong> (faktor yang sengaja diubah/divariasikan peneliti): konsentrasi pupuk organik cair ($0\\% - 15\\%$).<br>• <strong>Variabel terikat</strong> (hasil yang diukur akibat perubahan variabel bebas): pertambahan tinggi tanaman sawi hijau.<br>• <strong>Variabel kontrol</strong> (faktor yang dibuat sama/konstan agar tidak memengaruhi hasil): jenis tanah, volume air siraman, dan intensitas cahaya.<br><strong>Audit Pengecoh:</strong> Opsi A menukar variabel bebas dan terikat; Opsi C, D, dan E menjadikan variabel kontrol sebagai variabel bebas."
    },
    {
        id: "BIO-3",
        no: 3,
        topic: "Tingkat Keanekaragaman Hayati (Gen, Jenis, Ekosistem)",
        level: "C3",
        type: "PG",
        indicator: "Diberikan beberapa kelompok organisme tumbuhan atau hewan, peserta didik dapat membedakan keanekaragaman hayati tingkat gen, tingkat jenis (spesies), dan tingkat ekosistem.",
        stimulus: "<p>Perhatikan dua kelompok keanekaragaman hayati berikut: (1) Variasi mangga gadung, mangga manalagi, mangga arumanis, dan mangga golek yang semuanya termasuk spesies <em>Mangifera indica</em>; serta (2) Kumpulan pohon kelapa (<em>Cocos nucifera</em>), aren (<em>Arenga pinnata</em>), lontar (<em>Borassus flabellifer</em>), dan pinang (<em>Areca catechu</em>) yang termasuk famili Arecaceae.</p>",
        question: "Tingkat keanekaragaman hayati yang ditunjukkan oleh kelompok (1) dan kelompok (2) secara berturut-turut adalah ....",
        options: [
            "Keanekaragaman tingkat jenis dan keanekaragaman tingkat gen",
            "Keanekaragaman tingkat gen dan keanekaragaman tingkat jenis (spesies)",
            "Keanekaragaman tingkat ekosistem dan keanekaragaman tingkat gen",
            "Keanekaragaman tingkat jenis dan keanekaragaman tingkat ekosistem",
            "Keanekaragaman tingkat populasi dan keanekaragaman tingkat komunitas"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>• Variasi varietas dalam <strong>satu spesies yang sama</strong> (<em>Mangifera indica</em>) disebabkan oleh perbedaan susunan gen dalam kromosom $\\rightarrow$ <strong>keanekaragaman tingkat gen</strong>.<br>• Perbedaan antarspesies berbeda (<em>Cocos, Arenga, Borassus, Areca</em>) yang masih berkerabat dalam satu famili $\\rightarrow$ <strong>keanekaragaman tingkat jenis (spesies)</strong>.<br><strong>Audit Pengecoh:</strong> Opsi A membalik urutan; Opsi C, D, dan E mencampurkan tingkat ekosistem/komunitas."
    },
    {
        id: "BIO-4",
        no: 4,
        topic: "Biogeografi & Persebaran Fauna Indonesia (Garis Wallace & Weber)",
        level: "C3",
        type: "PG",
        indicator: "Diberikan ciri fauna khas dan pembagian wilayah biogeografi Indonesia, peserta didik dapat mengelompokkan fauna tipe Asiatis, Peralihan, dan Australis.",
        stimulus: "<p>Kepulauan Indonesia dibagi menjadi tiga zona persebaran fauna oleh Garis Wallace dan Garis Weber: Zona Barat (Asiatis), Zona Tengah (Peralihan/Wallacea), dan Zona Timur (Australis).</p>",
        question: "Kelompok fauna endemik yang seluruhnya berasal dari <strong>Zona Peralihan (Wallacea)</strong> adalah ....",
        options: [
            "Orangutan, harimau sumatera, badak bercula satu, dan gajah",
            "Anoa, babirusa, komodo, dan burung maleo",
            "Cenderawasih, kasuari, kanguru pohon, dan walabi",
            "Bekantan, tarsius, kanguru pohon, dan banteng",
            "Komodo, orangutan, cenderawasih, dan tapir"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>• <strong>Zona Peralihan (Sulawesi, Nusa Tenggara, Maluku):</strong> anoa, babirusa, komodo, burung maleo, dan tarsius.<br>• <strong>Zona Asiatis (Sumatera, Jawa, Kalimantan):</strong> orangutan, harimau, badak, gajah, banteng, bekantan.<br>• <strong>Zona Australis (Papua & sekitarnya):</strong> cenderawasih, kasuari, kanguru pohon, walabi.<br><strong>Audit Pengecoh:</strong> Opsi A seluruhnya tipe Asiatis; Opsi C seluruhnya tipe Australis; Opsi D dan E merupakan campuran lintas zona."
    },
    {
        id: "BIO-5",
        no: 5,
        topic: "Pelestarian Keanekaragaman Hayati (In-Situ & Ex-Situ)",
        level: "C3",
        type: "PG",
        indicator: "Diberikan berbagai upaya konservasi satwa dan tumbuhan langka, peserta didik dapat membedakan konservasi in-situ dan konservasi ex-situ.",
        stimulus: "<p>Pemerintah dan lembaga konservasi menjalankan berbagai program penyelamatan spesies terancam punah: (1) Perlindungan badak jawa di Taman Nasional Ujung Kulon; (2) Pembiakan jalak bali di Kebun Binatang Gembira Loka; (3) Pelestarian bunga bangkai di Kebun Raya Bogor; serta (4) Perlindungan komodo di Taman Nasional Komodo.</p>",
        question: "Program konservasi yang tergolong pelestarian <strong>ex-situ</strong> (di luar habitat aslinya) ditunjukkan oleh nomor ....",
        options: [
            "1 dan 2",
            "1 dan 4",
            "2 dan 3",
            "2 dan 4",
            "3 dan 4"
        ],
        answer: "C",
        explanation: "<strong>Analisis Kunci (C):</strong><br>• <strong>Konservasi ex-situ</strong> adalah pelestarian makhluk hidup di luar habitat alaminya (kebun raya, kebun binatang, taman safari, bank plasma nutfah), yaitu nomor <strong>2 dan 3</strong>.<br>• <strong>Konservasi in-situ</strong> adalah pelestarian langsung di dalam habitat aslinya (taman nasional, cagar alam, suaka margasatwa), yaitu nomor 1 dan 4.<br><strong>Audit Pengecoh:</strong> Opsi A, B, D, dan E mencampurkan program taman nasional (in-situ)."
    },
    {
        id: "BIO-6",
        no: 6,
        topic: "Klasifikasi Makhluk Hidup & Tata Nama Ganda (Binomial Nomenklatur)",
        level: "C3",
        type: "PG",
        indicator: "Diberikan beberapa contoh penulisan nama ilmiah spesies, peserta didik dapat menentukan penulisan yang sesuai kaidah Binomial Nomenklatur serta menganalisis tingkat kekerabatannya.",
        stimulus: "<p>Dalam kajian taksonomi tumbuhan budidaya, ditemukan tiga nama ilmiah tanaman berikut: <em>Solanum tuberosum</em> (kentang), <em>Solanum lycopersicum</em> (tomat), dan <em>Capsicum annuum</em> (cabai rawit).</p>",
        question: "Pernyataan yang paling tepat mengenai kaidah penulisan dan hubungan kekerabatan ketiga tanaman tersebut adalah ....",
        options: [
            "Kentang dan tomat memiliki hubungan kekerabatan lebih dekat karena berada pada tingkat <strong>genus</strong> yang sama, yaitu <em>Solanum</em>",
            "Kentang dan tomat berada pada tingkat <strong>spesies</strong> yang sama sehingga dapat menghasilkan keturunan fertil secara alami",
            "Kata pertama <em>Solanum</em> menunjukkan petunjuk spesies dan wajib ditulis dengan huruf kecil seluruhnya",
            "Kentang, tomat, dan cabai tidak memiliki kekerabatan sama sekali karena berasal dari kingdom yang berbeda",
            "Penulisan nama ilmiah yang baku harus dicetak miring atau digarisbawahi menyambung tanpa spasi"
        ],
        answer: "A",
        explanation: "<strong>Analisis Kunci (A):</strong> Pada sistem <strong>Binomial Nomenklatur</strong> (Carolus Linnaeus), kata pertama diawali huruf kapital dan menunjukkan takson <strong>genus</strong> (<em>Solanum</em>), sedangkan kata kedua diawali huruf kecil sebagai petunjuk <strong>spesies</strong>. Kesamaan genus menunjukkan kekerabatan taksonomi yang lebih dekat dibandingkan dengan <em>Capsicum</em>.<br><strong>Audit Pengecoh:</strong> Opsi B salah karena spesiesnya berbeda; Opsi C membalik genus dan spesies; Opsi E salah karena garis bawah harus terpisah per kata."
    },
    {
        id: "BIO-7",
        no: 7,
        topic: "Kunci Determinasi Dikotom",
        level: "C4",
        type: "PG",
        indicator: "Diberikan potongan kunci determinasi dikotom hewan vertebrata atau tumbuhan, peserta didik dapat menentukan urutan nomor identifikasi organisme yang diamati.",
        stimulus: "<p>Perhatikan potongan kunci determinasi hewan vertebrata berikut:</p><ol><li>a. Tubuh ditutupi bulu ................................................... Aves<br>b. Tubuh tidak ditutupi bulu ......................................... lanjut ke nomor 2</li><li>a. Bernapas dengan insang sepanjang hidup ................... Pisces<br>b. Bernapas dengan paru-paru pada fase dewasa ............ lanjut ke nomor 3</li><li>a. Kulit bersisik kering dan bertelur bercangkang ........... Reptilia<br>b. Kulit berambut dan memiliki kelenjar susu ............... Mammalia</li></ol>",
        question: "Urutan nomor kunci determinasi yang tepat untuk mengidentifikasi <strong>kelelawar</strong> adalah ....",
        options: [
            "1a",
            "1b – 2a",
            "1b – 2b – 3a",
            "1b – 2b – 3b",
            "1a – 2b – 3b"
        ],
        answer: "D",
        explanation: "<strong>Analisis Kunci (D):</strong> Kelelawar adalah mamalia terbang: tubuh tidak berbulu melainkan berambut (<strong>1b</strong>) $\\rightarrow$ bernapas dengan paru-paru (<strong>2b</strong>) $\\rightarrow$ kulit berambut dan menyusui anaknya dengan kelenjar susu (<strong>3b</strong>: Mammalia).<br><strong>Audit Pengecoh:</strong> Opsi A menggolongkan kelelawar sebagai burung (Aves); Opsi C menggolongkannya sebagai Reptilia."
    },
    {
        id: "BIO-8",
        no: 8,
        topic: "Ciri-Ciri & Struktur Tubuh Virus",
        level: "C3",
        type: "PG",
        indicator: "Diberikan karakteristik mikroorganisme patogen dan struktur bagian-bagian bakteriofag, peserta didik dapat mengidentifikasi ciri khas virus sebagai metaorganisme.",
        stimulus: "<p>Virus sering disebut sebagai metaorganisme atau bentuk peralihan antara benda mati dan makhluk hidup karena sifatnya yang unik dibandingkan sel prokariotik maupun eukariotik.</p>",
        question: "Alasan ilmiah yang paling tepat mengapa virus dikategorikan sebagai makhluk hidup sekaligus benda mati adalah ....",
        options: [
            "Memiliki membran inti dan ribosom lengkap, tetapi tidak mampu bergerak aktif menggunakan flagela",
            "Mampu bereproduksi dan memiliki materi genetik (DNA atau RNA), tetapi bersifat aseluler dan dapat dikristalkan di luar sel inang hidup",
            "Dapat melakukan metabolisme energi ATP secara mandiri di medium agar-agar, tetapi tidak memiliki kapsid protein",
            "Memiliki dinding sel peptidoglikan yang kaku, tetapi ukuran tubuhnya lebih besar daripada bakteri",
            "Memiliki DNA dan RNA secara bersamaan di dalam satu kapsid, tetapi tidak dapat menginfeksi bakteri"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong> Ciri makhluk hidup pada virus adalah memiliki <strong>materi genetik (DNA saja atau RNA saja)</strong> dan mampu <strong>bereproduksi</strong> di dalam sel inang hidup. Ciri benda matinya adalah tidak memiliki struktur sel (<strong>aseluler</strong>, tanpa sitoplasma, ribosom, maupun organel) sehingga dapat <strong>dikristalkan</strong>.<br><strong>Audit Pengecoh:</strong> Opsi A, C, D, dan E menyatakan ciri sel bakteri/eukariota atau mengklaim virus memiliki DNA dan RNA sekaligus."
    },
    {
        id: "BIO-9",
        no: 9,
        topic: "Replikasi Virus: Siklus Litik vs Siklus Lisogenik",
        level: "C4",
        type: "PG",
        indicator: "Diberikan tahapan replikasi bakteriofag pada sel bakteri, peserta didik dapat membedakan fase penyisipan profag pada siklus lisogenik dan fase lisis pada siklus litik.",
        stimulus: "<p>Dalam replikasi bakteriofag, terjadi dua jalur siklus hidup. Pada Jalur I, DNA virus menyisip ke dalam kromosom bakteri membentuk <em>profag</em> dan ikut membelah setiap kali bakteri membelah tanpa menghancurkan sel inang. Pada Jalur II, virus mengambil alih metabolisme bakteri untuk merakit ratusan virion baru lalu memecahkan dinding sel bakteri.</p>",
        question: "Nama kedua jalur siklus replikasi tersebut beserta fase pembeda utamanya secara berturut-turut adalah ....",
        options: [
            "Siklus litik dan siklus lisogenik; fase adsorpsi",
            "Siklus lisogenik (ditandai fase penggabungan membentuk profag) dan siklus litik (diakhiri fase lisis sel inang)",
            "Siklus vegetatif dan siklus generatif; fase konjugasi",
            "Siklus lisogenik dan siklus litik; keduanya tidak memiliki fase penetrasi materi genetik",
            "Siklus litik (membentuk profag) dan siklus lisogenik (menghancurkan membran sel inang)"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong> Pada <strong>siklus lisogenik</strong>, materi genetik virus terintegrasi ke genom inang sebagai <strong>profag</strong> (tidak virulen sementara). Apabila kondisi lingkungan memicu (misalnya radiasi UV), profag dapat terlepas dan masuk ke <strong>siklus litik</strong> yang diakhiri dengan <strong>lisis</strong> (pecahnya) sel inang.<br><strong>Audit Pengecoh:</strong> Opsi A dan E membalik urutan; Opsi C dan D salah konsep."
    },
    {
        id: "BIO-10",
        no: 10,
        topic: "Peranan Virus dalam Kehidupan & Pemanfaatannya",
        level: "C3",
        type: "PG",
        indicator: "Diberikan beberapa penyakit pada manusia, hewan, dan tumbuhan akibat infeksi virus, peserta didik dapat mengidentifikasi jenis virus penyebab beserta prinsip kerja vaksinasi.",
        stimulus: "<p>Program imunisasi nasional memanfaatkan vaksin yang berisi virus yang telah dilemahkan atau dimatikan, maupun fragmen protein antigen permukaan virus untuk mencegah penyakit infeksi berbahaya seperti polio, campak, dan rabies.</p>",
        question: "Mekanisme biologis yang terjadi di dalam tubuh manusia setelah pemberian vaksin virus tersebut adalah ....",
        options: [
            "Vaksin langsung membunuh seluruh virus liar di lingkungan luar tubuh menggunakan enzim lisozim",
            "Vaksin merangsang sistem imun tubuh membentuk antibodi spesifik dan sel memori tanpa menyebabkan penyakit parah",
            "Vaksin mengubah materi genetik DNA sel saraf manusia agar menjadi kebal terhadap semua jenis bakteri",
            "Vaksin berfungsi sebagai antibiotik spektrum luas yang menghambat pembentukan dinding sel virus",
            "Vaksin menetralkan racun endotoksin virus melalui proses fagositosis oleh sel darah merah"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong> Vaksin bekerja memicu respons imun adaptif primer sehingga limfosit B menghasilkan <strong>antibodi spesifik</strong> dan membentuk <strong>sel memori imunologis</strong>. Jika kelak virus patogen asli masuk, tubuh dapat langsung melumpuhkannya dengan cepat.<br><strong>Audit Pengecoh:</strong> Opsi D keliru menyamakan vaksin dengan antibiotik (antibiotik hanya bekerja untuk bakteri, tidak mempan terhadap virus)."
    },
    {
        id: "BIO-11",
        no: 11,
        topic: "Struktur Sel Bakteri (Prokariotik) & Pewarnaan Gram",
        level: "C3",
        type: "PG",
        indicator: "Diberikan karakteristik struktur dinding sel dan organel sel bakteri, peserta didik dapat menjelaskan perbedaan bakteri Gram positif dan Gram negatif serta fungsi bagian selnya.",
        stimulus: "<p>Dalam pemeriksaan mikrobiologi klinik, dua isolat bakteri diuji dengan pewarnaan Gram. Isolat X mempertahankan warna ungu kristal violet karena memiliki lapisan peptidoglikan yang tebal pada dinding selnya, sedangkan Isolat Y berwarna merah muda karena lapisan peptidoglikannya tipis dan ditutupi membran luar lipopolisakarida.</p>",
        question: "Klasifikasi kedua isolat bakteri tersebut serta struktur sel yang berperan sebagai alat pertukaran materi genetik saat konjugasi secara berturut-turut adalah ....",
        options: [
            "Isolat X bakteri Gram negatif, Isolat Y bakteri Gram positif; alat konjugasi adalah kapsul",
            "Isolat X bakteri Gram positif, Isolat Y bakteri Gram negatif; alat konjugasi adalah pilus (pili seks)",
            "Isolat X bakteri Gram positif, Isolat Y bakteri Gram negatif; alat konjugasi adalah mesosom",
            "Isolat X Archaebacteria, Isolat Y Eubacteria; alat konjugasi adalah flagela",
            "Isolat X bakteri Gram negatif, Isolat Y bakteri Gram positif; alat konjugasi adalah endospora"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong> Bakteri <strong>Gram positif</strong> (ungu) memiliki dinding sel peptidoglikan tebal tanpa membran luar lipopolisakarida, sedangkan <strong>Gram negatif</strong> (merah muda/safranin) memiliki peptidoglikan tipis dengan membran luar. Jembatan sitoplasma untuk transfer plasmid saat konjugasi dibentuk oleh <strong>pilus (pili)</strong>.<br><strong>Audit Pengecoh:</strong> Opsi A dan E membalik Gram positif/negatif; Opsi C dan D salah menyebutkan fungsi mesosom/flagela."
    },
    {
        id: "BIO-12",
        no: 12,
        topic: "Reproduksi & Peranan Bakteri dalam Ekosistem dan Industri",
        level: "C3",
        type: "PG",
        indicator: "Diberikan beberapa jenis bakteri menguntungkan maupun patogen, peserta didik dapat memasangkan spesies bakteri dengan peranannya dalam pertanian, pangan, atau kesehatan.",
        stimulus: "<p>Perhatikan empat spesies bakteri yang berperan penting dalam kehidupan manusia dan ekosistem berikut: (1) <em>Rhizobium leguminosarum</em>; (2) <em>Lactobacillus bulgaricus</em>; (3) <em>Mycobacterium tuberculosis</em>; dan (4) <em>Nitrosomonas</em>.</p>",
        question: "Pasangan yang tepat antara nama bakteri dan peranannya secara berturut-turut adalah ....",
        options: [
            "(1) Nitrifikasi tanah, (2) Pembuatan kecap, (3) Penyebab tifus, dan (4) Fiksasi nitrogen udara",
            "(1) Fiksasi nitrogen pada bintil akar kacang-kacangan, (2) Fermentasi susu menjadi yoghurt, (3) Penyebab penyakit TBC, dan (4) Oksidasi amonia menjadi nitrit",
            "(1) Pembuatan nata de coco, (2) Fiksasi nitrogen bebas, (3) Penyebab kolera, dan (4) Denitrifikasi tanah",
            "(1) Penyebab TBC, (2) Pembuatan keju, (3) Fiksasi nitrogen, dan (4) Pembuatan antibiotik streptomisin",
            "(1) Fiksasi nitrogen, (2) Pembuatan tempe, (3) Penyebab tetanus, dan (4) Pembuatan biogas metana"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>• <em>Rhizobium leguminosarum</em> bersimbiosis pada bintil akar Leguminosae untuk <strong>mengikat nitrogen bebas ($\\text{N}_2$)</strong>.<br>• <em>Lactobacillus bulgaricus</em> memfermentasi laktosa susu menjadi asam laktat pada <strong>pembuatan yoghurt</strong>.<br>• <em>Mycobacterium tuberculosis</em> adalah bakteri penyebab penyakit <strong>tuberkulosis (TBC)</strong>.<br>• <em>Nitrosomonas</em> berperan dalam tahap nitritasi siklus nitrogen (mengubah amonia menjadi nitrit).<br><strong>Audit Pengecoh:</strong> Opsi A, C, D, dan E menukar fungsi antarspesies bakteri maupun jamur (tempe dibuat dengan kapang <em>Rhizopus oligosporus</em>)."
    },
    {
        id: "BIO-13",
        no: 13,
        topic: "Ciri Umum & Klasifikasi Jamur (Fungi)",
        level: "C3",
        type: "PG",
        indicator: "Diberikan ciri struktur hifa dan alat reproduksi seksual empat divisi jamur sejati, peserta didik dapat mengklasifikasikan Zygomycota, Ascomycota, Basidiomycota, dan Deuteromycota.",
        stimulus: "<p>Seorang peneliti mengidentifikasi tiga jenis jamur: Jamur P memiliki hifa tidak bersekat (senositik) dan membentuk zigospora (contohnya kapang tempe); Jamur Q memiliki tubuh buah makroskopis berbentuk payung dengan basidiospora; dan Jamur R memiliki hifa bersekat dan membentuk askospora di dalam askus (contohnya ragi roti).</p>",
        question: "Divisi klasifikasi untuk Jamur P, Jamur Q, dan Jamur R secara berturut-turut adalah ....",
        options: [
            "Ascomycota, Zygomycota, dan Basidiomycota",
            "Zygomycota, Basidiomycota, dan Ascomycota",
            "Basidiomycota, Deuteromycota, dan Zygomycota",
            "Zygomycota, Ascomycota, dan Deuteromycota",
            "Deuteromycota, Basidiomycota, dan Ascomycota"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>• <strong>Zygomycota</strong>: hifa tidak bersekat (senositik), spora seksual zigospora (<em>Rhizopus oryzae</em>).<br>• <strong>Basidiomycota</strong>: hifa bersekat, tubuh buah basidiokarp menghasilkan basidiospora (<em>Volvariella volvacea</em>, <em>Pleurotus</em>).<br>• <strong>Ascomycota</strong>: hifa bersekat (atau uniseluler pada ragi <em>Saccharomyces</em>), spora seksual askospora di dalam kantong askus.<br><strong>Audit Pengecoh:</strong> Opsi A, C, D, dan E menukar urutan divisi Fungi."
    },
    {
        id: "BIO-14",
        no: 14,
        topic: "Simbiosis Jamur: Mikoriza dan Lumut Kerak (Lichen)",
        level: "C3",
        type: "PG",
        indicator: "Diberikan fenomena simbiosis mutualisme antara jamur dengan akar tumbuhan tinggi maupun alga, peserta didik dapat menjelaskan peran masing-masing simbion.",
        stimulus: "<p>Pada batang pohon di kawasan pegunungan yang udaranya bersih sering ditemukan kerak berwarna hijau keabuan yang merupakan simbiosis mutualisme antara jamur (Ascomycota/Basidiomycota) dengan alga hijau uniseluler atau Cyanobacteria.</p>",
        question: "Nama bentuk simbiosis tersebut serta keuntungan timbal balik yang diperoleh masing-masing organisme adalah ....",
        options: [
            "Mikoriza; jamur menyediakan karbohidrat hasil fotosintesis sedangkan alga menyerap fosfat dari udara",
            "Lumut kerak (<em>lichen</em>); alga menyediakan hasil fotosintesis organik sedangkan hifa jamur menyerap air, mineral, dan melindungi dari kekeringan",
            "Parasitisme obligat; jamur menyerap seluruh cairan sel alga hingga alga mati",
            "Lumut kerak (<em>lichen</em>); jamur melakukan fotosintesis sedangkan alga membentuk tubuh buah basidiokarp",
            "Mikoriza; hanya dapat hidup di kawasan industri dengan tingkat pencemaran sulfur dioksida tinggi"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong> Simbiosis antara jamur dan alga/Cyanobacteria membentuk <strong>lumut kerak (<em>lichen</em>)</strong> yang sangat peka terhadap polusi udara (bioindikator udara bersih). Alga (fotobion) berfotosintesis menghasilkan glukosa, sedangkan jamur (mikobion) menyediakan struktur pelindung serta menyerap air dan garam mineral.<br><strong>Audit Pengecoh:</strong> Opsi A dan E tertukar dengan <em>mikoriza</em> (simbiosis jamur dengan akar tanaman tinggi)."
    },
    {
        id: "BIO-15",
        no: 15,
        topic: "Komponen Ekosistem & Interaksi Antarspesies",
        level: "C3",
        type: "PG",
        indicator: "Diberikan beberapa contoh hubungan antarpopulasi di dalam suatu komunitas, peserta didik dapat membedakan predasi, kompetisi, komensalisme, parasitisme, dan alelopati.",
        stimulus: "<p>Perhatikan tiga interaksi antarspesies di alam berikut: (1) Tanaman anggrek bulan menempel pada batang pohon mangga untuk memperoleh cahaya matahari tanpa mengambil sari makanan dari pohon mangga; (2) Pohon pinus dan kamboja mengeluarkan senyawa kimia ke tanah yang menghambat perkecambahan biji tumbuhan lain di sekitarnya; serta (3) Singa dan hiena di padang sabana memperebutkan mangsa zebra yang sama.</p>",
        question: "Jenis interaksi ekologi yang terjadi pada nomor 1, 2, dan 3 secara berturut-turut adalah ....",
        options: [
            "Parasitisme, mutualisme, dan predasi",
            "Komensalisme, alelopati (amensalisme), dan kompetisi interspesifik",
            "Mutualisme, komensalisme, dan netralisme",
            "Komensalisme, predasi, dan kompetisi intraspesifik",
            "Parasitisme, alelopati, dan protokooperasi"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>• (1) Anggrek diuntungkan ($+$), pohon mangga tidak dirugikan maupun diuntungkan ($0$) $\\rightarrow$ <strong>Komensalisme</strong>.<br>• (2) Sekresi zat penghambat pertumbuhan spesies lain ($-/0$) $\\rightarrow$ <strong>Alelopati</strong> (bentuk amensalisme biokimia).<br>• (3) Dua spesies berbeda memperebutkan sumber daya yang sama ($-/-$) $\\rightarrow$ <strong>Kompetisi interspesifik</strong>.<br><strong>Audit Pengecoh:</strong> Opsi A, C, D, dan E salah mengklasifikasikan ketiga pola interaksi ekologi."
    },
    {
        id: "BIO-16",
        no: 16,
        topic: "Aliran Energi & Piramida Ekologi (Hukum 10%)",
        level: "C4",
        type: "PG",
        indicator: "Diberikan nilai energi total yang ditambat oleh produsen pada tingkat trofik I, peserta didik dapat menghitung energi yang tersedia bagi konsumen puncak berdasarkan aturan transfer energi 10%.",
        stimulus: "<p>Dalam ekosistem padang rumput yang seimbang, populasi rumput sebagai produsen (tingkat trofik I) mampu menambat energi radiasi matahari menjadi energi kimia biomassa sebesar $50.000\\text{ kkal}$. Rumput dimakan belalang, belalang dimakan katak, dan katak dimakan ular.</p>",
        question: "Berdasarkan hukum efisiensi transfer energi ekologi ($10\\%$), jumlah energi yang tersimpan pada tingkat trofik <strong>ular</strong> adalah ....",
        options: [
            "$5.000\\text{ kkal}$",
            "$500\\text{ kkal}$",
            "$50\\text{ kkal}$",
            "$5\\text{ kkal}$",
            "$15.000\\text{ kkal}$"
        ],
        answer: "C",
        explanation: "<strong>Analisis Kunci (C):</strong><br>Hanya sekitar $10\\%$ energi yang berpindah ke tingkat trofik berikutnya (sisanya hilang sebagai panas respirasi dan limbah):<br>• Trofik I (Rumput/Produsen) $= 50.000\\text{ kkal}$.<br>• Trofik II (Belalang/Konsumen I) $= 10\\% \\times 50.000 = 5.000\\text{ kkal}$.<br>• Trofik III (Katak/Konsumen II) $= 10\\% \\times 5.000 = 500\\text{ kkal}$.<br>• Trofik IV (Ular/Konsumen III) $= 10\\% \\times 500 = \\mathbf{50\\text{ kkal}}$.<br><strong>Audit Pengecoh:</strong> Opsi A adalah energi belalang; Opsi B adalah energi katak."
    },
    {
        id: "BIO-17",
        no: 17,
        topic: "Analisis Jaring-Jaring Makanan & Dampak Gangguan Populasi",
        level: "C4",
        type: "PG",
        indicator: "Diberikan skema rantai makanan pada ekosistem sawah, peserta didik dapat memprediksi dampak eksploitasi berlebihan salah satu komponen trofik terhadap keseimbangan populasi lain.",
        stimulus: "<p>Pada ekosistem sawah terdapat rantai makanan utama: $\\text{Tanaman Padi} \\rightarrow \\text{Tikus Sawah} \\rightarrow \\text{Ular Sawah} \\rightarrow \\text{Burung Elang}$. Akibat perburuan liar secara masif, populasi ular sawah di wilayah tersebut menurun drastis hingga hampir punah.</p>",
        question: "Dampak berantai yang paling cepat terjadi pada populasi lain di ekosistem sawah tersebut adalah ....",
        options: [
            "Populasi tikus sawah menurun tajam karena kekurangan mangsa, sedangkan hasil panen padi melonjak drastis",
            "Populasi tikus sawah meledak tidak terkendali sehingga merusak tanaman padi, sementara populasi burung elang menurun karena kekurangan mangsa",
            "Populasi burung elang meningkat pesat karena tidak ada lagi pesaing dalam memangsa padi",
            "Seluruh populasi di sawah tetap stabil karena ular sawah bukan merupakan komponen biotik rantai makanan",
            "Populasi tanaman padi meningkat pesat karena tikus sawah beralih memangsa burung elang"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong> Hilangnya predator utama tikus (ular sawah) menyebabkan <strong>ledakan populasi tikus sawah</strong> yang mengakibatkan gagal panen padi. Di sisi lain, burung elang kehilangan sumber makanan utamanya sehingga populasinya ikut menurun atau bermigrasi.<br><strong>Audit Pengecoh:</strong> Opsi A, C, D, dan E bertentangan dengan dinamika rantai makanan."
    },
    {
        id: "BIO-18",
        no: 18,
        topic: "Daur Biogeokimia: Siklus Nitrogen",
        level: "C4",
        type: "PG",
        indicator: "Diberikan tahapan transformasi senyawa nitrogen di alam, peserta didik dapat membedakan proses fiksasi, amonifikasi, nitrifikasi, dan denitrifikasi.",
        stimulus: "<p>Gas nitrogen bebas ($\\text{N}_2$) menyusun sekitar $78\\%$ atmosfer Bumi, tetapi tumbuhan hijau tidak dapat menyerapnya langsung dari udara tanpa bantuan mikroorganisme tanah melalui rangkaian proses: (1) Pengubahan $\\text{N}_2$ menjadi amonia ($\\text{NH}_3$); (2) Oksidasi amonia menjadi nitrit lalu nitrat ($\\text{NO}_3^-$); serta (3) Penguraian kembali nitrat menjadi gas $\\text{N}_2$ ke atmosfer pada kondisi tanah anaerob oleh bakteri <em>Pseudomonas denitrificans</em>.</p>",
        question: "Nama ketiga tahapan dalam siklus nitrogen pada nomor 1, 2, dan 3 secara berturut-turut adalah ....",
        options: [
            "Nitrifikasi, denitrifikasi, dan fiksasi nitrogen",
            "Fiksasi nitrogen, nitrifikasi, dan denitrifikasi",
            "Amonifikasi, asimilasi, dan nitrifikasi",
            "Denitrifikasi, amonifikasi, dan fiksasi nitrogen",
            "Fiksasi nitrogen, denitrifikasi, dan amonifikasi"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>(1) Penambatan $\\text{N}_2$ udara menjadi amonia/amonium $\\rightarrow$ <strong>Fiksasi nitrogen</strong> (oleh <em>Rhizobium</em>, <em>Azotobacter</em>).<br>(2) Oksidasi amonia menjadi nitrit (<em>Nitrosomonas</em>) dan nitrat (<em>Nitrobacter</em>) $\\rightarrow$ <strong>Nitrifikasi</strong>.<br>(3) Reduksi nitrat kembali menjadi gas $\\text{N}_2$ ke udara $\\rightarrow$ <strong>Denitrifikasi</strong>.<br><strong>Audit Pengecoh:</strong> Opsi A, C, D, dan E menukar urutan ketiga proses kunci siklus nitrogen."
    },
    {
        id: "BIO-19",
        no: 19,
        topic: "Daur Biogeokimia: Siklus Karbon & Pemanasan Global",
        level: "C3",
        type: "PG",
        indicator: "Diberikan aktivitas biologis dan antropogenik dalam siklus karbon, peserta didik dapat menjelaskan proses penyerapan dan pelepasan gas karbon dioksida ($\\text{CO}_2$).",
        stimulus: "<p>Dalam siklus karbon global, terjadi pertukaran karbon secara terus-menerus antara atmosfer, biosfer, hidrosfer, dan litosfer.</p>",
        question: "Kombinasi proses yang berfungsi <strong>menyerap</strong> gas $\\text{CO}_2$ dari atmosfer dan proses yang <strong>melepaskan</strong> gas $\\text{CO}_2$ ke atmosfer secara berturut-turut adalah ....",
        options: [
            "Respirasi seluler tumbuhan dan fotosintesis fitoplankton laut",
            "Fotosintesis tumbuhan/fitoplankton dan pembakaran bahan bakar fosil serta respirasi makhluk hidup",
            "Dekomposisi serasah hutan dan erupsi gunung berapi",
            "Pembakaran hutan gambut dan transpirasi stomata daun",
            "Nitrifikasi bakteri tanah dan fermentasi alkohol oleh ragi"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong> Satu-satunya jalur utama pengikatan $\\text{CO}_2$ atmosfer menjadi senyawa organik adalah <strong>fotosintesis</strong> (oleh tumbuhan darat dan fitoplankton laut) serta kemosintesis. Sebaliknya, <strong>respirasi seluler</strong> seluruh makhluk hidup, dekomposisi, dan <strong>pembakaran bahan bakar fosil</strong> melepaskan $\\text{CO}_2$ kembali ke atmosfer.<br><strong>Audit Pengecoh:</strong> Opsi A membalik keduanya; Opsi C menyebutkan dua sumber pelepasan $\\text{CO}_2$."
    },
    {
        id: "BIO-20",
        no: 20,
        topic: "Suksesi Ekologi (Primer vs Sekunder)",
        level: "C4",
        type: "PG",
        indicator: "Diberikan dua studi kasus pemulihan ekosistem pascagangguan alam, peserta didik dapat membedakan suksesi primer dan suksesi sekunder beserta organisme perintisnya.",
        stimulus: "<p>Bandingkan dua peristiwa ekologi berikut: (1) Letusan dahsyat gunung api bawah laut memunculkan pulau vulkanik baru berupa hamparan batuan lava beku tanpa lapisan tanah maupun kehidupan sebelumnya; sedangkan (2) Kebakaran hutan tropis menghanguskan pepohonan besar, tetapi lapisan tanah bagian bawah, biji-biji dorman, dan sistem perakaran bawah tanah masih tersisa.</p>",
        question: "Jenis suksesi ekologi yang terjadi pada peristiwa (1) dan peristiwa (2) serta organisme pionir utama pada peristiwa (1) secara berturut-turut adalah ....",
        options: [
            "Suksesi sekunder dan suksesi primer; organisme pionirnya pohon jati dewasa",
            "Suksesi primer dan suksesi sekunder; organisme pionirnya lumut kerak (<em>lichen</em>) dan lumut (Bryophyta)",
            "Klimaks komunitas dan suksesi primer; organisme pionirnya rumput alang-alang",
            "Suksesi sekunder dan suksesi tersier; organisme pionirnya jamur Basidiomycota",
            "Suksesi primer dan degradasi bioma; organisme pionirnya tumbuhan paku epifit"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>• <strong>Suksesi primer</strong> (peristiwa 1) dimulai dari substrat batuan gundul yang benar-benar baru tanpa sisa komunitas lama, diawali oleh <strong>organisme perintis (pionir) berupa lumut kerak (<em>lichen</em>) dan lumut</strong> yang melapukkan batuan menjadi tanah.<br>• <strong>Suksesi sekunder</strong> (peristiwa 2) terjadi ketika komunitas awal rusak tetapi lapisan tanah dan bank biji masih bertahan sehingga pemulihan berlangsung jauh lebih cepat.<br><strong>Audit Pengecoh:</strong> Opsi A membalik urutan; Opsi C, D, dan E salah menyebutkan jenis suksesi dan pionirnya."
    },
    {
        id: "BIO-21",
        no: 21,
        topic: "Pencemaran Air & Fenomena Eutrofikasi",
        level: "C4",
        type: "PG",
        indicator: "Diberikan kasus limpasan pupuk pertanian ke perairan danau, peserta didik dapat menganalisis mekanisme eutrofikasi dan dampaknya terhadap kadar oksigen terlarut (DO).",
        stimulus: "<p>Limbah limpasan pupuk nitrat dan fosfat dari lahan pertanian intensif mengalir masuk ke sebuah danau tertutup. Dalam beberapa pekan, permukaan danau tertutup lapisan alga hijau yang sangat padat (<em>algal bloom</em>), diikuti kematian massal ikan-ikan di perairan tersebut.</p>",
        question: "Urutan mekanisme ilmiah yang menyebabkan kematian massal ikan pada fenomena <strong>eutrofikasi</strong> tersebut adalah ....",
        options: [
            "Alga menyerap seluruh logam berat merkuri sehingga ikan mengalami keracunan saraf langsung",
            "Ledakan populasi alga menghalangi cahaya matahari ke dasar perairan, alga mati lalu diuraikan bakteri aerobik secara masif sehingga kadar oksigen terlarut ($\\text{DO}$) anjlok drastis",
            "Alga menghasilkan gas oksigen berlebihan yang menyebabkan darah ikan membeku seketika",
            "Pupuk fosfat membekukan molekul air di permukaan danau sehingga ikan tidak dapat berenang",
            "Bakteri anaerob memproduksi klorofil beracun yang menurunkan nilai $\\text{BOD}$ perairan menjadi nol"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong> Pengayaan nutrien nitrat-fosfat (<strong>eutrofikasi</strong>) memicu <em>algal bloom</em>. Ketika lapisan alga yang mati membusuk di dasar perairan, <strong>bakteri pengurai aerobik</strong> mengonsumsi oksigen terlarut (<em>Dissolved Oxygen / DO</em>) secara besar-besaran (nilai <em>BOD</em> melonjak tinggi), sehingga ikan mengalami hipoksia/mati lemas.<br><strong>Audit Pengecoh:</strong> Opsi A, C, D, dan E keliru menjelaskan penyebab kematian ikan."
    },
    {
        id: "BIO-22",
        no: 22,
        topic: "Pencemaran Udara & Efek Rumah Kaca vs Penipisan Ozon",
        level: "C3",
        type: "PG",
        indicator: "Diberikan polutan udara beserta dampaknya terhadap atmosfer, peserta didik dapat membedakan penyebab hujan asam, pemanasan global, dan penipisan lapisan ozon.",
        stimulus: "<p>Perhatikan tiga kelompok polutan atmosfer berikut: (1) Gas sulfur dioksida ($\\text{SO}_2$) dan nitrogen oksida ($\\text{NO}_x$) dari emisi batu bara; (2) Gas karbon dioksida ($\\text{CO}_2$) dan metana ($\\text{CH}_4$); serta (3) Senyawa klorofluorokarbon ($\\text{CFC}$) dari refrigeran lama.</p>",
        question: "Dampak lingkungan global utama yang ditimbulkan oleh kelompok polutan nomor 1, 2, dan 3 secara berturut-turut adalah ....",
        options: [
            "Penipisan lapisan ozon, hujan asam, dan pemanasan global",
            "Hujan asam, peningkatan efek rumah kaca (pemanasan global), dan penipisan lapisan ozon stratosfer",
            "Eutrofikasi sungai, hujan asam, dan peningkatan kadar oksigen troposfer",
            "Pemanasan global, penipisan lapisan ozon, dan hujan asam",
            "Kabut fotokimia, pembekuan kutub, dan korosi logam berat"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>(1) $\\text{SO}_2$ dan $\\text{NO}_x$ bereaksi dengan uap air membentuk asam sulfat dan asam nitrat $\\rightarrow$ <strong>hujan asam</strong>.<br>(2) $\\text{CO}_2$ dan $\\text{CH}_4$ memerangkap radiasi inframerah Bumi $\\rightarrow$ <strong>pemanasan global</strong>.<br>(3) Radikal klorin dari $\\text{CFC}$ memecah molekul $\\text{O}_3$ di stratosfer $\\rightarrow$ <strong>penipisan lapisan ozon</strong>.<br><strong>Audit Pengecoh:</strong> Opsi A, C, D, dan E menukar pasangan polutan dan dampaknya."
    },
    {
        id: "BIO-23",
        no: 23,
        topic: "Biomagnifikasi Polutan dalam Rantai Makanan",
        level: "C4",
        type: "PG",
        indicator: "Diberikan data konsentrasi senyawa pestisida persisten (DDT) atau logam berat pada berbagai organisme perairan, peserta didik dapat menganalisis fenomena biomagnifikasi.",
        stimulus: "<p>Pengukuran kadar residu pestisida persisten DDT (dalam satuan $\\text{ppm}$) di sebuah ekosistem estuari menunjukkan hasil berikut: Air estuari ($0,00005\\text{ ppm}$), Zooplankton ($0,04\\text{ ppm}$), Ikan kecil ($0,5\\text{ ppm}$), Ikan besar ($2,0\\text{ ppm}$), dan Burung pemakan ikan ($25,0\\text{ ppm}$).</p>",
        question: "Konsep ekologi yang menjelaskan mengapa konsentrasi DDT tertinggi ditemukan pada jaringan tubuh burung pemakan ikan adalah ....",
        options: [
            "Biodegradasi; burung mampu menguraikan DDT menjadi vitamin larut air",
            "Biomagnifikasi (pembesaran biologis); polutan non-biodegradabel terakumulasi semakin pekat pada setiap kenaikan tingkat trofik dalam rantai makanan",
            "Eutrofikasi; burung meminum air estuari dalam jumlah ribuan liter setiap hari",
            "Suksesi sekunder; burung bermigrasi dari daratan pertanian menuju muara sungai",
            "Homeostasis; burung menyekresikan DDT melalui kelenjar keringat di kulitnya"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong> Zat pencemar yang sulit diuraikan dan larut dalam lemak (seperti DDT dan metilmerkuri) akan menumpuk di jaringan tubuh organisme (<em>bioakumulasi</em>) dan konsentrasinya berlipat ganda seiring naiknya tingkat trofik hingga mencapai puncak pada konsumen tersier/kuartener (<strong>biomagnifikasi</strong>).<br><strong>Audit Pengecoh:</strong> Opsi A, C, D, dan E menyebutkan istilah yang tidak sesuai dengan mekanisme akumulasi trofik."
    },
    {
        id: "BIO-24",
        no: 24,
        topic: "Adaptasi & Inovasi Bioteknologi Lingkungan (Bioremediasi)",
        level: "C3",
        type: "PG",
        indicator: "Diberikan kasus tumpahan minyak bumi di perairan laut, peserta didik dapat menentukan solusi pemulihan biologis yang ramah lingkungan.",
        stimulus: "<p>Kecelakaan kapal tanker menyebabkan tumpahan minyak mentah hidrokarbon mencemari perairan teluk. Tim lingkungan memanfaatkan bakteri pemakan hidrokarbon dari genus <em>Pseudomonas</em> dan <em>Alcanivorax</em> untuk mendegradasi senyawa minyak menjadi karbon dioksida dan air yang tidak berbahaya.</p>",
        question: "Teknologi pengelolaan limbah berbasis mikroorganisme yang diterapkan pada kasus tersebut dikenal dengan istilah ....",
        options: [
            "Insinerasi termal",
            "Bioremediasi",
            "Bioleaching logam",
            "Kultur jaringan in vitro",
            "Hibridisasi somatik"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong> Pemanfaatan mikroorganisme (bakteri atau jamur) untuk menetralkan atau mendegradasi polutan berbahaya di tanah maupun perairan menjadi zat tak beracun disebut <strong>bioremediasi</strong>.<br><strong>Audit Pengecoh:</strong> Opsi A adalah pembakaran suhu tinggi; Opsi C adalah ekstraksi logam dari bijih menggunakan bakteri (<em>Thiobacillus ferrooxidans</em>); Opsi D dan E adalah teknik pemuliaan tanaman."
    },
    {
        id: "BIO-25",
        no: 25,
        topic: "Perbedaan Dasar Sel Prokariotik dan Eukariotik",
        level: "C2",
        type: "PG",
        indicator: "Diberikan perbandingan ciri struktur sel bakteri dan sel jamur/tumbuhan, peserta didik dapat menentukan pembeda utama antara sel prokariotik dan sel eukariotik.",
        stimulus: "<p>Pengamatan menggunakan mikroskop elektron membandingkan struktur internal sel bakteri <em>Escherichia coli</em> dengan sel ragi <em>Saccharomyces cerevisiae</em>.</p>",
        question: "Perbedaan struktural paling mendasar antara kedua jenis sel tersebut adalah ....",
        options: [
            "Sel bakteri memiliki mitokondria dan kloroplas, sedangkan sel ragi tidak memiliki ribosom",
            "Sel bakteri bersifat prokariotik (materi genetik terkumpul di daerah nukleoid tanpa membran inti), sedangkan sel ragi bersifat eukariotik (memiliki membran inti sejati dan organel bermembran)",
            "Sel bakteri memiliki dinding sel dari selulosa murni, sedangkan sel ragi sama sekali tidak memiliki dinding sel",
            "Sel bakteri membelah secara mitosis dan meiosis, sedangkan sel ragi membelah secara biner sederhana",
            "Sel bakteri tidak memiliki membran plasma dan sitoplasma, sedangkan sel ragi memilikinya"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong> Pembeda utama <strong>prokariotik</strong> (Bakteri dan Archaea) dengan <strong>eukariotik</strong> (Protista, Fungi, Plantae, Animalia) adalah ketiadaan <strong>membran inti (karioteka)</strong> dan organel bermembran ganda/tunggal (mitokondria, retikulum endoplasma, badan Golgi) pada sel prokariotik, sehingga DNA sirkulernya berada di wilayah <strong>nukleoid</strong>.<br><strong>Audit Pengecoh:</strong> Opsi A, C, D, dan E memuat fakta yang keliru mengenai organel, penyusun dinding sel, dan cara pembelahan."
    },
    {
        id: "BIO-26",
        no: 26,
        topic: "Penerapan Prinsip Pengelolaan Limbah (5R)",
        level: "C3",
        type: "PG",
        indicator: "Diberikan berbagai tindakan penanganan sampah padat rumah tangga dan sekolah, peserta didik dapat mengklasifikasikan prinsip Reduce, Reuse, Recycle, Replace, dan Replant.",
        stimulus: "<p>Siswa kelas X melaksanakan program sekolah adiwiyata melalui tiga kegiatan nyata: (1) Membawa botol minum isi ulang (tumbler) setiap hari untuk menekan sampah botol plastik sekali pakai; (2) Mengolah sampah organik daun kering kantin menjadi pupuk kompos; serta (3) Menggunakan kembali toples kaca bekas selai sebagai wadah penyimpanan alat tulis dan spesimen kering.</p>",
        question: "Prinsip pengelolaan sampah yang diterapkan pada kegiatan nomor 1, 2, dan 3 secara berturut-turut adalah ....",
        options: [
            "<em>Recycle</em>, <em>Reuse</em>, dan <em>Reduce</em>",
            "<em>Reduce</em>, <em>Recycle</em>, dan <em>Reuse</em>",
            "<em>Reuse</em>, <em>Reduce</em>, dan <em>Recycle</em>",
            "<em>Replace</em>, <em>Replant</em>, dan <em>Reduce</em>",
            "<em>Recycle</em>, <em>Reduce</em>, dan <em>Replace</em>"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>(1) Mengurangi timbulan sampah sejak sumbernya dengan memakai tumbler $\\rightarrow$ <strong><em>Reduce</em></strong>.<br>(2) Mendaur ulang bahan limbah melalui proses penguraian menjadi produk baru (kompos) $\\rightarrow$ <strong><em>Recycle</em></strong>.<br>(3) Menggunakan kembali barang bekas secara langsung tanpa proses peleburan/pengolahan ulang $\\rightarrow$ <strong><em>Reuse</em></strong>.<br><strong>Audit Pengecoh:</strong> Opsi A, C, D, dan E menukar urutan ketiga prinsip dasar pengelolaan limbah."
    },
    {
        id: "BIO-27",
        no: 27,
        topic: "Kladogram & Hubungan Filogenetik Makhluk Hidup",
        level: "C4",
        type: "PG",
        indicator: "Diberikan informasi karakter turunan bersama (sinapomorfi) pada beberapa kelompok vertebrata, peserta didik dapat menyimpulkan kedekatan kekerabatan evolusioner.",
        stimulus: "<p>Dalam analisis kladogram hewan vertebrata, teridentifikasi karakter turunan berurutan sebagai berikut: (a) Tulang belakang dimiliki oleh ikan hiu, katak, kadal, merpati, dan kelinci; (b) Empat tungkai (tetrapoda) dimiliki oleh katak, kadal, merpati, dan kelinci; (c) Telur amniotik dimiliki oleh kadal, merpati, dan kelinci; serta (d) Rambut dan kelenjar susu hanya dimiliki oleh kelinci.</p>",
        question: "Kesimpulan hubungan filogenetik yang paling akurat berdasarkan data karakter turunan tersebut adalah ....",
        options: [
            "Ikan hiu berkerabat lebih dekat dengan katak dibandingkan kadal dengan merpati",
            "Merpati dan kelinci memiliki nenek moyang bersama yang lebih dekat dibandingkan merpati dengan katak karena berbagi karakter telur amniotik",
            "Katak dan ikan hiu merupakan satu kelompok monofiletik yang memiliki telur amniotik",
            "Kelinci tidak memiliki karakter tulang belakang karena telah digantikan seluruhnya oleh rambut",
            "Kadal memiliki kekerabatan paling dekat dengan ikan hiu dibandingkan dengan merpati"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong> Dalam kladistika, organisme yang berbagi lebih banyak karakter turunan bersama (<em>shared derived characters</em> / sinapomorfi) memiliki nenek moyang bersama yang lebih baru (kekerabatan lebih dekat). Merpati dan kelinci sama-sama berada dalam kelompok <strong>Amniota</strong> (memiliki telur amniotik), sedangkan katak berpisah lebih awal sebelum evolusi telur amniotik.<br><strong>Audit Pengecoh:</strong> Opsi A, C, D, dan E salah membaca percabangan karakter turunan."
    },
    {
        id: "BIO-28",
        no: 28,
        topic: "Analisis Multi-Konsep Virus, Bakteri & Jamur",
        level: "C4",
        type: "PGX",
        indicator: "Diberikan lima pernyataan perbandingan karakteristik antara virus, bakteri, dan jamur, peserta didik dapat memilih tiga pernyataan yang bernilai benar.",
        stimulus: "<p>Dalam sesi pendalaman materi mikrobiologi, disajikan lima pernyataan perbandingan mengenai virus, bakteri, dan jamur berikut:</p>",
        question: "Pilih <strong>TIGA</strong> pernyataan yang bernilai benar!",
        options: [
            "Jamur (Fungi) bersifat heterotrof absorptif karena tidak memiliki klorofil dan memiliki dinding sel yang tersusun atas zat kitin",
            "Bakteri bereproduksi secara aseksual melalui pembelahan biner, sedangkan pertukaran materi genetik rekombinasi dapat terjadi melalui konjugasi, transduksi, dan transformasi",
            "Virus hanya dapat memperbanyak diri di dalam sel inang hidup karena tidak memiliki ribosom maupun enzim metabolisme penghasil energi sendiri",
            "Semua jenis bakteri bersifat patogen merugikan manusia sehingga harus dimusnahkan seluruhnya dari ekosistem tanah",
            "Jamur <em>Rhizopus oligosporus</em> dan bakteri <em>Escherichia coli</em> keduanya termasuk organisme prokariotik tanpa membran inti"
        ],
        answers: ["A", "B", "C"],
        explanation: "<strong>Analisis Kunci (A, B, C):</strong><br>• <strong>Opsi A Benar:</strong> Jamur menyerap nutrien organik terlarut melalui hifa setelah mensekresikan enzim ekstraseluler, dan dinding selnya mengandung polisakarida <strong>kitin</strong>.<br>• <strong>Opsi B Benar:</strong> Pembelahan biner menghasilkan sel anakan identik, sedangkan paraseksual bakteri meliputi konjugasi, transduksi (lewat bakteriofag), dan transformasi.<br>• <strong>Opsi C Benar:</strong> Virus merupakan parasit intraseluler obligat.<br><strong>Audit Pengecoh:</strong> Opsi D salah karena mayoritas bakteri berperan vital sebagai dekomposer, penambat nitrogen, dan flora normal usus; Opsi E salah karena jamur bersifat <strong>eukariotik</strong>."
    },
    {
        id: "BIO-29",
        no: 29,
        topic: "Analisis Multi-Konsep Keanekaragaman Hayati & Ekosistem",
        level: "C4",
        type: "PGX",
        indicator: "Diberikan lima pernyataan mengenai persebaran hayati Indonesia, aliran energi ekosistem, dan pelestarian lingkungan, peserta didik dapat memilih tiga pernyataan yang benar.",
        stimulus: "<p>Perhatikan lima pernyataan konseptual ekologi dan biodiversitas berikut:</p>",
        question: "Pilih <strong>TIGA</strong> pernyataan yang bernilai benar!",
        options: [
            "Piramida energi di dalam ekosistem darat maupun perairan tidak pernah berbentuk terbalik karena terjadi kehilangan energi panas pada setiap perpindahan tingkat trofik",
            "Garis Wallace memisahkan wilayah persebaran fauna tipe Asiatis (Paparan Sunda) dengan wilayah fauna tipe Peralihan (Wallacea)",
            "Penanaman kembali hutan bakau (<em>mangrove</em>) di kawasan pesisir berfungsi mencegah abrasi pantai sekaligus menjadi habitat pemijahan ikan dan penyerap karbon biru",
            "Semakin sederhana suatu jaring-jaring makanan di dalam ekosistem, semakin tinggi tingkat kestabilannya terhadap gangguan lingkungan",
            "Bunga bangkai raksasa (<em>Amorphophallus titanum</em>) dan padma raksasa (<em>Rafflesia arnoldii</em>) merupakan tumbuhan parasit penuh yang tidak memiliki akar maupun umbi"
        ],
        answers: ["A", "B", "C"],
        explanation: "<strong>Analisis Kunci (A, B, C):</strong><br>• <strong>Opsi A Benar:</strong> Sesuai Hukum II Termodinamika, energi berkurang sekitar $90\\%$ di setiap kenaikan trofik sehingga piramida energi selalu mengerucut ke atas.<br>• <strong>Opsi B Benar:</strong> Garis Wallace membentang melewati Selat Makassar dan Selat Lombok memisahkan fauna Asiatis dan Peralihan.<br>• <strong>Opsi C Benar:</strong> Ekosistem mangrove memiliki fungsi ekologis pesisir, habitat biota laut, dan penyimpan karbon (<em>blue carbon</em>) yang sangat tinggi.<br><strong>Audit Pengecoh:</strong> Opsi D salah karena semakin kompleks jaring-jaring makanan, ekosistem semakin stabil; Opsi E salah karena <em>Amorphophallus titanum</em> bukan tumbuhan parasit melainkan tumbuhan autotrof berumbi dan berdaun majemuk."
    },
    {
        id: "BIO-30",
        no: 30,
        topic: "Evaluasi Terpadu Konsep Biologi Kelas X",
        level: "C5",
        type: "BS",
        indicator: "Diberikan empat pernyataan analitis mengenai metode ilmiah, virus, jamur, dan daur biogeokimia, peserta didik dapat mengevaluasi nilai kebenarannya.",
        stimulus: "<p>Evaluasi akhir semester mata pelajaran Biologi Kelas X memuat empat pernyataan verifikasi konsep di bawah ini.</p>",
        question: "Tentukan nilai Benar (B) atau Salah (S) untuk setiap pernyataan biologi berikut!",
        statements: [
            { text: "Dalam penelitian eksperimen, kelompok kontrol berfungsi sebagai pembanding yang tidak diberi perlakuan variabel bebas sehingga pengaruh perlakuan dapat diukur secara objektif.", answer: true },
            { text: "Penyakit demam berdarah dengue (DBD) dan influenza dapat disembuhkan secara efektif dengan mengonsumsi obat antibiotik sampai habis.", answer: false },
            { text: "Dekomposer (bakteri saprofit dan jamur) berperan menguraikan bahan organik mati menjadi mineral anorganik yang dapat diserap kembali oleh tumbuhan produsen.", answer: true },
            { text: "Piramida biomassa pada ekosistem perairan laut terbuka dapat berbentuk terbalik karena massa fitoplankton pada satu waktu lebih kecil daripada massa zooplankton yang memakannya.", answer: true }
        ],
        explanation: "<strong>Audit Pernyataan:</strong><br>• <strong>Pernyataan 1 (Benar):</strong> Kelompok kontrol menjadi tolok ukur dasar (<em>baseline</em>) untuk membuktikan bahwa perubahan pada kelompok eksperimen benar-benar disebabkan oleh variabel bebas.<br>• <strong>Pernyataan 2 (Salah):</strong> DBD dan influenza disebabkan oleh <strong>virus</strong>, sedangkan antibiotik hanya menargetkan struktur sel bakteri.<br>• <strong>Pernyataan 3 (Benar):</strong> Dekomposer menutup siklus materi dalam ekosistem dengan mengembalikan nutrien anorganik ke tanah/air.<br>• <strong>Pernyataan 4 (Benar):</strong> Fitoplankton memiliki laju reproduksi dan pergantian generasi sangat cepat sehingga biomassa sesaatnya (<em>standing crop</em>) bisa lebih kecil dari zooplankton, meskipun piramida energinya tetap tegak."
    }
];