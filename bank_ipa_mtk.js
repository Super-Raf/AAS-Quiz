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
window.QUIZ_BANK.FIS = [
    {
        id: "FIS-1",
        no: 1,
        topic: "Hakikat Fisika & Keselamatan Kerja Laboratorium",
        level: "C3",
        type: "PG",
        indicator: "Diberikan aktivitas penyelidikan ilmiah beserta simbol bahaya bahan kimia/listrik di laboratorium fisika, peserta didik dapat mengidentifikasi hakikat fisika dan prosedur keselamatan kerja.",
        stimulus: "<p>Dalam praktikum rangkaian listrik arus searah di laboratorium fisika, seorang siswa merumuskan dugaan hubungan tegangan dan kuat arus, merangkai amperemeter serta voltmeter secara teliti, lalu menghindari menyentuh terminal catu daya dengan tangan basah setelah melihat simbol tanda seru dan petir pada panel alat.</p>",
        question: "Urutan hakikat fisika yang tercermin dalam kegiatan merumuskan dugaan, menyusun rangkaian ukur, serta menaati simbol peringatan alat secara berturut-turut adalah ....",
        options: [
            "Fisika sebagai produk, fisika sebagai proses, dan keselamatan kerja laboratorium",
            "Fisika sebagai proses, fisika sebagai produk, dan sikap ilmiah non-empiris",
            "Fisika sebagai sikap, fisika sebagai produk, dan hukum kekekalan energi",
            "Fisika sebagai produk, fisika sebagai sikap, dan metode spekulatif",
            "Fisika sebagai teori absolut, fisika sebagai produk, dan kalibrasi instrumen"
        ],
        answer: "A",
        explanation: "<strong>Analisis Kunci (A):</strong> Hakikat fisika meliputi tiga dimensi: (1) <strong>Produk</strong> (kumpulan konsep, hukum, dan teori seperti Hukum Ohm yang mendasari hipotesis), (2) <strong>Proses</strong> (keterampilan merangkai alat, mengukur, dan menganalisis data), dan (3) <strong>Sikap & Keselamatan Kerja</strong> (ketelitian serta kepatuhan terhadap simbol bahaya sengatan listrik).<br><strong>Audit Pengecoh:</strong> Opsi B membalik produk dan proses; Opsi C, D, dan E mencampurkan istilah non-empiris/spekulatif."
    },
    {
        id: "FIS-2",
        no: 2,
        topic: "Besaran Pokok & Besaran Turunan (SI)",
        level: "C2",
        type: "PG",
        indicator: "Diberikan daftar besaran fisis beserta satuannya, peserta didik dapat mengelompokkan besaran pokok dan satuan Sistem Internasional (SI) yang tepat.",
        stimulus: "<p>Perhatikan tabel pasangan besaran fisis dan satuan dalam laporan praktikum berikut:</p><table><thead><tr><th>No</th><th>Besaran Fisis</th><th>Satuan</th></tr></thead><tbody><tr><td>1</td><td>Kuat arus listrik</td><td>Ampere ($\\text{A}$)</td></tr><tr><td>2</td><td>Tekanan hidrostatis</td><td>Pascal ($\\text{Pa}$)</td></tr><tr><td>3</td><td>Intensitas cahaya</td><td>Kandela ($\\text{cd}$)</td></tr><tr><td>4</td><td>Jumlah zat</td><td>Mol ($\\text{mol}$)</td></tr><tr><td>5</td><td>Gaya berat</td><td>Newton ($\\text{N}$)</td></tr></tbody></table>",
        question: "Pasangan yang termasuk ke dalam tujuh <strong>besaran pokok</strong> Sistem Internasional (SI) ditunjukkan oleh nomor ....",
        options: [
            "1, 2, dan 3",
            "1, 3, dan 4",
            "2, 3, dan 5",
            "2, 4, dan 5",
            "3, 4, dan 5"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong> Tujuh besaran pokok SI adalah panjang ($\\text{m}$), massa ($\\text{kg}$), waktu ($\\text{s}$), suhu ($\\text{K}$), kuat arus listrik ($\\text{A}$), intensitas cahaya ($\\text{cd}$), dan jumlah zat ($\\text{mol}$), yaitu nomor <strong>1, 3, dan 4</strong>. Sementara tekanan ($\\text{Pa}$) dan gaya ($\\text{N}$) adalah besaran turunan.<br><strong>Audit Pengecoh:</strong> Opsi A, C, D, dan E memasukkan besaran turunan nomor 2 atau 5."
    },
    {
        id: "FIS-3",
        no: 3,
        topic: "Analisis Dimensi Besaran Turunan",
        level: "C3",
        type: "PG",
        indicator: "Diberikan persamaan fisika yang memuat konstanta atau besaran turunan (usaha, daya, tekanan, momentum), peserta didik dapat menentukan dimensi besaran tersebut.",
        stimulus: "<p>Dalam mekanika, <strong>daya ($P$)</strong> didefinisikan sebagai besar usaha ($W = F \\cdot s$) yang dilakukan tiap satuan waktu ($t$), sedangkan <strong>tekanan ($p$)</strong> didefinisikan sebagai gaya ($F$) per satuan luas permukaan ($A$).</p>",
        question: "Dimensi dari besaran <strong>daya ($P$)</strong> dan <strong>tekanan ($p$)</strong> secara berturut-turut adalah ....",
        options: [
            "$[M][L]^2[T]^{-2}$ dan $[M][L]^{-1}[T]^{-2}$",
            "$[M][L]^2[T]^{-3}$ dan $[M][L]^{-1}[T]^{-2}$",
            "$[M][L]^2[T]^{-3}$ dan $[M][L][T]^{-2}$",
            "$[M][L][T]^{-3}$ dan $[M][L]^{-2}[T]^{-2}$",
            "$[M][L]^3[T]^{-2}$ dan $[M][L]^{-1}[T]^{-1}$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>• Dimensi gaya $[F] = [M][L][T]^{-2}$.<br>• Dimensi usaha $[W] = [F][s] = [M][L]^2[T]^{-2}$, sehingga dimensi daya $[P] = \\frac{[W]}{[t]} = \\frac{[M][L]^2[T]^{-2}}{[T]} = [M][L]^2[T]^{-3}$.<br>• Dimensi tekanan $[p] = \\frac{[F]}{[A]} = \\frac{[M][L][T]^{-2}}{[L]^2} = [M][L]^{-1}[T]^{-2}$.<br><strong>Audit Pengecoh:</strong> Opsi A menuliskan dimensi usaha pada daya; Opsi C dan D salah menghitung pangkat dimensi luas $[L]^2$."
    },
    {
        id: "FIS-4",
        no: 4,
        topic: "Pengukuran dengan Jangka Sorong",
        level: "C3",
        type: "PG",
        indicator: "Diberikan data pembacaan skala utama dan skala nonius jangka sorong berketelitian 0,01 cm, peserta didik dapat menentukan hasil pengukuran diameter benda.",
        stimulus: "<p>Seorang siswa mengukur diameter luar sebuah silinder logam menggunakan jangka sorong berketelitian $0,01\\text{ cm}$. Posisi angka nol skala nonius berada tepat di sebelah kanan garis $2,4\\text{ cm}$ pada skala utama, dan garis skala nonius ke-$7$ berimpit lurus dengan salah satu garis pada skala utama.</p>",
        question: "Hasil pengukuran diameter luar silinder logam tersebut beserta ketidakpastian tunggalnya adalah ....",
        options: [
            "$(2,407 \\pm 0,005)\\text{ cm}$",
            "$(2,47 \\pm 0,005)\\text{ cm}$",
            "$(2,74 \\pm 0,01)\\text{ cm}$",
            "$(3,10 \\pm 0,005)\\text{ cm}$",
            "$(2,47 \\pm 0,05)\\text{ cm}$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Hasil ukur $= \\text{Skala Utama} + (\\text{Skala Nonius} \\times 0,01\\text{ cm}) = 2,4\\text{ cm} + (7 \\times 0,01\\text{ cm}) = 2,47\\text{ cm}$.<br>Ketidakpastian pengukuran tunggal $\\Delta x = \\frac{1}{2} \\times \\text{nst} = \\frac{1}{2} \\times 0,01\\text{ cm} = 0,005\\text{ cm}$.<br><strong>Audit Pengecoh:</strong> Opsi A mengalikan nonius dengan $0,001\\text{ cm}$; Opsi C menukar angka $4$ dan $7$; Opsi D menjumlahkan $2,4 + 0,7$."
    },
    {
        id: "FIS-5",
        no: 5,
        topic: "Pengukuran dengan Mikrometer Sekrup",
        level: "C3",
        type: "PG",
        indicator: "Diberikan posisi skala utama dan skala putar mikrometer sekrup berketelitian 0,01 mm, peserta didik dapat menentukan ketebalan pelat tipis.",
        stimulus: "<p>Pengukuran ketebalan pelat tembaga menggunakan mikrometer sekrup berketelitian $0,01\\text{ mm}$ menunjukkan garis skala utama terakhir yang terlihat adalah $4,5\\text{ mm}$, sedangkan garis skala putar (nonius) ke-$28$ berimpit lurus dengan garis horizontal skala utama.</p>",
        question: "Hasil pengukuran ketebalan pelat tembaga tersebut adalah ....",
        options: [
            "$4,28\\text{ mm}$",
            "$4,78\\text{ mm}$",
            "$7,30\\text{ mm}$",
            "$4,528\\text{ mm}$",
            "$5,28\\text{ mm}$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Hasil ukur $= \\text{Skala Utama} + (\\text{Skala Putar} \\times 0,01\\text{ mm}) = 4,5\\text{ mm} + (28 \\times 0,01\\text{ mm}) = 4,5\\text{ mm} + 0,28\\text{ mm} = 4,78\\text{ mm}$.<br><strong>Audit Pengecoh:</strong> Opsi A mengabaikan garis tengah $0,5\\text{ mm}$; Opsi C menjumlahkan $4,5 + 2,8$; Opsi D mengalikan $28$ dengan $0,001\\text{ mm}$."
    },
    {
        id: "FIS-6",
        no: 6,
        topic: "Aturan Angka Penting (Significant Figures)",
        level: "C3",
        type: "PG",
        indicator: "Diberikan hasil pengukuran panjang dan lebar suatu bidang persegi panjang, peserta didik dapat menghitung luasnya sesuai aturan angka penting.",
        stimulus: "<p>Hasil pengukuran panjang dan lebar selembar pelat aluminium tipis masing-masing adalah $12,4\\text{ cm}$ dan $4,2\\text{ cm}$.</p>",
        question: "Luas permukaan pelat aluminium tersebut menurut aturan penulisan angka penting adalah ....",
        options: [
            "$52,08\\text{ cm}^2$",
            "$52,1\\text{ cm}^2$",
            "$52\\text{ cm}^2$",
            "$50\\text{ cm}^2$",
            "$52,0\\text{ cm}^2$"
        ],
        answer: "C",
        explanation: "<strong>Analisis Kunci (C):</strong><br>Hasil perkalian eksak: $12,4\\text{ cm}$ ($3\\text{ AP}$) $\\times 4,2\\text{ cm}$ ($2\\text{ AP}$) $= 52,08\\text{ cm}^2$.<br>Menurut aturan perkalian angka penting, hasil akhir harus dibulatkan mengikuti jumlah angka penting paling sedikit dari faktor pengalinya ($2\\text{ AP}$), yaitu <strong>$52\\text{ cm}^2$</strong>.<br><strong>Audit Pengecoh:</strong> Opsi A tidak dibulatkan; Opsi B dan E dibulatkan menjadi $3\\text{ AP}$; Opsi D hanya $1\\text{ AP}$."
    },
    {
        id: "FIS-7",
        no: 7,
        topic: "Pengolahan Data Pengukuran Berulang",
        level: "C3",
        type: "PG",
        indicator: "Diberikan lima data hasil pengukuran berulang waktu ayunan bandul, peserta didik dapat menentukan nilai rata-rata dan ketidakpastian pengukurannya.",
        stimulus: "<p>Lima kali pengukuran waktu untuk $10\\text{ getaran}$ bandul sederhana menghasilkan data: $12,4\\text{ s}$; $12,6\\text{ s}$; $12,5\\text{ s}$; $12,4\\text{ s}$; dan $12,6\\text{ s}$.</p>",
        question: "Nilai rata-rata hasil pengukuran ($\\bar{t}$) beserta ketidakpastian rentang $\\Delta t = \\frac{t_{\\text{maks}} - t_{\\text{min}}}{2}$ adalah ....",
        options: [
            "$(12,5 \\pm 0,1)\\text{ s}$",
            "$(12,5 \\pm 0,2)\\text{ s}$",
            "$(12,4 \\pm 0,1)\\text{ s}$",
            "$(12,6 \\pm 0,2)\\text{ s}$",
            "$(12,5 \\pm 0,05)\\text{ s}$"
        ],
        answer: "A",
        explanation: "<strong>Analisis Kunci (A):</strong><br>Nilai rata-rata: $\\bar{t} = \\frac{12,4 + 12,6 + 12,5 + 12,4 + 12,6}{5} = \\frac{62,5}{5} = 12,5\\text{ s}$.<br>Ketidakpastian rentang: $\\Delta t = \\frac{12,6 - 12,4}{2} = \\frac{0,2}{2} = 0,1\\text{ s}$.<br><strong>Audit Pengecoh:</strong> Opsi B lupa membagi selisih maksimum-minimum dengan $2$; Opsi C dan D mengambil modus data."
    },
    {
        id: "FIS-8",
        no: 8,
        topic: "Resultan Dua Vektor Tegak Lurus",
        level: "C3",
        type: "PG",
        indicator: "Diberikan dua vektor gaya atau perpindahan yang saling tegak lurus, peserta didik dapat menentukan besar dan arah vektor resultannya.",
        stimulus: "<p>Dua buah vektor gaya bekerja pada satu titik tangkap yang sama: gaya $F_1 = 6\\text{ N}$ berarah ke timur (sumbu-X positif) dan gaya $F_2 = 8\\text{ N}$ berarah ke utara (sumbu-Y positif).</p>",
        question: "Besar resultan kedua vektor gaya tersebut beserta arah sudutnya terhadap sumbu-X positif adalah ....",
        options: [
            "$10\\text{ N}$ dengan sudut $37^\\circ$",
            "$10\\text{ N}$ dengan sudut $53^\\circ$",
            "$14\\text{ N}$ dengan sudut $45^\\circ$",
            "$2\\text{ N}$ dengan sudut $53^\\circ$",
            "$10\\text{ N}$ dengan sudut $60^\\circ$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Karena saling tegak lurus ($90^\\circ$), besar resultan: $R = \\sqrt{F_1^2 + F_2^2} = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\text{ N}$.<br>Arah sudut terhadap sumbu-X positif: $\\tan \\theta = \\frac{F_y}{F_x} = \\frac{8}{6} = \\frac{4}{3} \\implies \\theta = 53^\\circ$.<br><strong>Audit Pengecoh:</strong> Opsi A tertukar rasio $\\tan 37^\\circ = \\frac{3}{4}$; Opsi C menjumlahkan skalar $6 + 8$."
    },
    {
        id: "FIS-9",
        no: 9,
        topic: "Resultan Dua Vektor Membentuk Sudut Apit",
        level: "C3",
        type: "PG",
        indicator: "Diberikan dua vektor gaya bernilai sama yang mengapit sudut tertentu, peserta didik dapat menghitung besar resultannya menggunakan rumus kosinus.",
        stimulus: "<p>Dua buah gaya masing-masing bernilai $F_1 = 10\\text{ N}$ dan $F_2 = 10\\text{ N}$ bekerja pada sebuah benda dengan membentuk sudut apit $60^\\circ$ satu sama lain.</p>",
        question: "Besar resultan kedua gaya tersebut adalah ....",
        options: [
            "$10\\text{ N}$",
            "$10\\sqrt{2}\\text{ N}$",
            "$10\\sqrt{3}\\text{ N}$",
            "$20\\text{ N}$",
            "$5\\sqrt{3}\\text{ N}$"
        ],
        answer: "C",
        explanation: "<strong>Analisis Kunci (C):</strong><br>Gunakan rumus resultan dua vektor: $R = \\sqrt{F_1^2 + F_2^2 + 2F_1F_2\\cos 60^\\circ}$:<br>$$R = \\sqrt{10^2 + 10^2 + 2(10)(10)\\left(\\frac{1}{2}\\right)} = \\sqrt{100 + 100 + 100} = \\sqrt{300} = 10\\sqrt{3}\\text{ N}.$$<br><strong>Audit Pengecoh:</strong> Opsi A adalah resultan jika sudut apit $120^\\circ$; Opsi B adalah jika sudut apit $90^\\circ$; Opsi D adalah jika sudut apit $0^\\circ$."
    },
    {
        id: "FIS-10",
        no: 10,
        topic: "Penguraian Komponen Vektor (Metode Analitis)",
        level: "C4",
        type: "PG",
        indicator: "Diberikan tiga vektor gaya sebidang dengan arah sudut berbeda terhadap sumbu-X positif, peserta didik dapat menentukan besar resultannya dengan metode analitis.",
        stimulus: "<p>Tiga buah vektor gaya bekerja pada titik asal koordinat Kartesius: $F_1 = 20\\text{ N}$ berarah sepanjang sumbu-X positif ($0^\\circ$), $F_2 = 20\\text{ N}$ membentuk sudut $120^\\circ$ terhadap sumbu-X positif, dan $F_3 = 10\\sqrt{3}\\text{ N}$ berarah sepanjang sumbu-Y negatif ($270^\\circ$).</p>",
        question: "Besar dan arah resultan ketiga vektor gaya tersebut adalah ....",
        options: [
            "$10\\text{ N}$ ke arah sumbu-X positif",
            "$10\\text{ N}$ ke arah sumbu-Y negatif",
            "$20\\text{ N}$ ke arah sumbu-X positif",
            "$10\\sqrt{3}\\text{ N}$ ke arah sumbu-Y positif",
            "$0\\text{ N}$ (setimbang sempurna)"
        ],
        answer: "A",
        explanation: "<strong>Analisis Kunci (A):</strong><br>Uraikan setiap gaya pada sumbu-X dan sumbu-Y:<br>• $F_{1x} = 20\\text{ N}$, $F_{1y} = 0\\text{ N}$.<br>• $F_{2x} = 20 \\cos 120^\\circ = 20(-0,5) = -10\\text{ N}$, $F_{2y} = 20 \\sin 120^\\circ = 20\\left(\\frac{1}{2}\\sqrt{3}\\right) = 10\\sqrt{3}\\text{ N}$.<br>• $F_{3x} = 0\\text{ N}$, $F_{3y} = -10\\sqrt{3}\\text{ N}$.<br>Jumlah komponen: $\\Sigma F_x = 20 - 10 + 0 = 10\\text{ N}$ dan $\\Sigma F_y = 0 + 10\\sqrt{3} - 10\\sqrt{3} = 0\\text{ N}$. Jadi resultan totalnya $10\\text{ N}$ ke arah sumbu-X positif.<br><strong>Audit Pengecoh:</strong> Opsi C lupa mengurangkan komponen $F_{2x} = -10\\text{ N}$; Opsi E salah menghitung proyeksi kosinus."
    },
    {
        id: "FIS-11",
        no: 11,
        topic: "Jarak vs Perpindahan",
        level: "C2",
        type: "PG",
        indicator: "Diberikan lintasan gerak benda berbelok tegak lurus, peserta didik dapat membedakan besar jarak tempuh skalar dan perpindahan vektor.",
        stimulus: "<p>Seorang siswa berjalan kaki dari gerbang sekolah lurus ke arah timur sejauh $80\\text{ meter}$, kemudian berbelok tegak lurus ke arah utara sejauh $60\\text{ meter}$ menuju ruang laboratorium.</p>",
        question: "Besar <strong>jarak tempuh</strong> dan <strong>perpindahan</strong> siswa tersebut secara berturut-turut adalah ....",
        options: [
            "$100\\text{ meter}$ dan $140\\text{ meter}$",
            "$140\\text{ meter}$ dan $100\\text{ meter}$",
            "$140\\text{ meter}$ dan $20\\text{ meter}$",
            "$20\\text{ meter}$ dan $140\\text{ meter}$",
            "$140\\text{ meter}$ dan $140\\text{ meter}$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>• <strong>Jarak</strong> (besaran skalar, panjang total lintasan) $= 80\\text{ m} + 60\\text{ m} = 140\\text{ meter}$.<br>• <strong>Perpindahan</strong> (besaran vektor, perubahan posisi awal ke akhir) $= \\sqrt{80^2 + 60^2} = \\sqrt{6.400 + 3.600} = 100\\text{ meter}$.<br><strong>Audit Pengecoh:</strong> Opsi A menukar nilai jarak dan perpindahan; Opsi C mengurangkan $80 - 60$."
    },
    {
        id: "FIS-12",
        no: 12,
        topic: "Kelajuan Rata-Rata vs Kecepatan Rata-Rata",
        level: "C3",
        type: "PG",
        indicator: "Diberikan gerak benda bolak-balik pada lintasan lurus dalam selang waktu tertentu, peserta didik dapat menghitung kelajuan rata-rata dan kecepatan rata-rata.",
        stimulus: "<p>Sebuah mobil bergerak lurus ke timur sejauh $300\\text{ meter}$ selama $20\\text{ detik}$, kemudian berbalik arah bergerak lurus ke barat sejauh $100\\text{ meter}$ selama $20\\text{ detik}$.</p>",
        question: "Besar <strong>kelajuan rata-rata</strong> dan <strong>kecepatan rata-rata</strong> mobil selama $40\\text{ detik}$ perjalanan tersebut berturut-turut adalah ....",
        options: [
            "$5\\text{ m/s}$ dan $10\\text{ m/s}$",
            "$10\\text{ m/s}$ dan $5\\text{ m/s}$",
            "$10\\text{ m/s}$ dan $10\\text{ m/s}$",
            "$15\\text{ m/s}$ dan $5\\text{ m/s}$",
            "$7,5\\text{ m/s}$ dan $2,5\\text{ m/s}$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>• Kelajuan rata-rata $= \\frac{\\text{Jarak total}}{\\text{Waktu total}} = \\frac{300 + 100}{20 + 20} = \\frac{400}{40} = 10\\text{ m/s}$.<br>• Kecepatan rata-rata $= \\frac{\\text{Perpindahan}}{\\text{Waktu total}} = \\frac{300 - 100}{40} = \\frac{200}{40} = 5\\text{ m/s}$ ke timur.<br><strong>Audit Pengecoh:</strong> Opsi A menukar keduanya; Opsi C menyamakan perpindahan dengan jarak."
    },
    {
        id: "FIS-13",
        no: 13,
        topic: "Gerak Lurus Beraturan (GLB) — Berpapasan",
        level: "C4",
        type: "PG",
        indicator: "Diberikan dua kendaraan yang bergerak saling mendekat dengan kecepatan konstan dari jarak tertentu, peserta didik dapat menentukan waktu dan posisi berpapasan.",
        stimulus: "<p>Kota A dan Kota B terpisah jarak lurus sejauh $180\\text{ km}$. Pada pukul $08.00\\text{ WIB}$, Mobil P berangkat dari Kota A menuju Kota B dengan kelajuan konstan $50\\text{ km/jam}$, sementara pada saat yang sama Mobil Q berangkat dari Kota B menuju Kota A dengan kelajuan konstan $40\\text{ km/jam}$.</p>",
        question: "Waktu dan posisi saat kedua mobil tersebut berpapasan di jalan adalah ....",
        options: [
            "Pukul $09.30\\text{ WIB}$ pada jarak $75\\text{ km}$ dari Kota A",
            "Pukul $10.00\\text{ WIB}$ pada jarak $100\\text{ km}$ dari Kota A",
            "Pukul $10.00\\text{ WIB}$ pada jarak $80\\text{ km}$ dari Kota A",
            "Pukul $10.30\\text{ WIB}$ pada jarak $125\\text{ km}$ dari Kota A",
            "Pukul $09.00\\text{ WIB}$ pada jarak $90\\text{ km}$ dari Kota A"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Syarat berpapasan dari arah berlawanan: $s_P + s_Q = s_{\\text{total}} \\implies v_P t + v_Q t = 180$.<br>$$(50 + 40)t = 180 \\implies 90t = 180 \\implies t = 2\\text{ jam}.$$<br>Waktu berpapasan: $08.00 + 2\\text{ jam} = 10.00\\text{ WIB}$.<br>Jarak dari Kota A: $s_P = v_P \\cdot t = 50 \\times 2 = 100\\text{ km}$.<br><strong>Audit Pengecoh:</strong> Opsi C menuliskan jarak dari Kota B ($80\\text{ km}$); Opsi E hanya membagi $180$ dengan $2$."
    },
    {
        id: "FIS-14",
        no: 14,
        topic: "Gerak Lurus Berubah Beraturan (GLBB) — Perlambatan",
        level: "C3",
        type: "PG",
        indicator: "Diberikan kendaraan yang direm dengan perlambatan konstan hingga berhenti, peserta didik dapat menghitung jarak pengereman.",
        stimulus: "<p>Sebuah kereta komuter melaju dengan kecepatan $20\\text{ m/s}$ mendekati stasiun. Masinis melakukan pengereman sehingga kereta mengalami perlambatan konstan sebesar $4\\text{ m/s}^2$ hingga berhenti tepat di peron.</p>",
        question: "Jarak tempuh kereta sejak mulai direm hingga berhenti sempurna adalah ....",
        options: [
            "$25\\text{ meter}$",
            "$40\\text{ meter}$",
            "$50\\text{ meter}$",
            "$80\\text{ meter}$",
            "$100\\text{ meter}$"
        ],
        answer: "C",
        explanation: "<strong>Analisis Kunci (C):</strong><br>Gunakan persamaan GLBB $v_t^2 = v_0^2 + 2as$ dengan $v_t = 0$, $v_0 = 20\\text{ m/s}$, dan $a = -4\\text{ m/s}^2$:<br>$$0 = 20^2 + 2(-4)s \\implies 8s = 400 \\implies s = 50\\text{ meter}.$$<br><strong>Audit Pengecoh:</strong> Opsi A salah membagi $400$ dengan $16$; Opsi E lupa mengalikan percepatan dengan $2$ ($400 / 4 = 100$)."
    },
    {
        id: "FIS-15",
        no: 15,
        topic: "Analisis Grafik Kecepatan terhadap Waktu ($v-t$)",
        level: "C4",
        type: "PG",
        indicator: "Diberikan uraian profil grafik kecepatan terhadap waktu ($v-t$) yang berbentuk trapesium, peserta didik dapat menentukan jarak tempuh total benda.",
        stimulus: "<p>Gerak sebuah kendaraan listrik tercatat dalam grafik kecepatan terhadap waktu ($v-t$): dari $t = 0\\text{ s}$ hingga $t = 4\\text{ s}$ kecepatan meningkat beraturan dari $0$ menjadi $12\\text{ m/s}$; dari $t = 4\\text{ s}$ hingga $t = 10\\text{ s}$ kecepatan konstan $12\\text{ m/s}$; lalu dari $t = 10\\text{ s}$ hingga $t = 12\\text{ s}$ kecepatan turun beraturan hingga $0\\text{ m/s}$.</p>",
        question: "Jarak total yang ditempuh kendaraan listrik selama $12\\text{ detik}$ tersebut adalah ....",
        options: [
            "$72\\text{ meter}$",
            "$96\\text{ meter}$",
            "$108\\text{ meter}$",
            "$120\\text{ meter}$",
            "$144\\text{ meter}$"
        ],
        answer: "C",
        explanation: "<strong>Analisis Kunci (C):</strong><br>Jarak tempuh pada grafik $v-t$ sama dengan luas daerah di bawah kurva (trapesium dengan sisi sejajar atas $= 10 - 4 = 6\\text{ s}$, alas bawah $= 12\\text{ s}$, dan tinggi $= 12\\text{ m/s}$):<br>$$s = \\frac{(6 + 12)}{2} \\times 12 = 9 \\times 12 = 108\\text{ meter}.$$<br><strong>Audit Pengecoh:</strong> Opsi A hanya menghitung bagian GLB ($6 \\times 12$); Opsi E menghitung luas persegi panjang penuh ($12 \\times 12$)."
    },
    {
        id: "FIS-16",
        no: 16,
        topic: "Gerak Jatuh Bebas (GJB)",
        level: "C3",
        type: "PG",
        indicator: "Diberikan ketinggian awal benda yang jatuh bebas tanpa kecepatan awal, peserta didik dapat menentukan waktu tempuh dan kecepatan saat tiba di tanah.",
        stimulus: "<p>Sebuah kelapa terlepas dari tangkainya pada ketinggian $80\\text{ meter}$ di atas permukaan tanah tanpa kecepatan awal ($g = 10\\text{ m/s}^2$, gesekan udara diabaikan).</p>",
        question: "Waktu yang diperlukan kelapa untuk mencapai tanah beserta kelajuannya sesaat sebelum menyentuh tanah adalah ....",
        options: [
            "$2\\text{ detik}$ dan $20\\text{ m/s}$",
            "$4\\text{ detik}$ dan $40\\text{ m/s}$",
            "$8\\text{ detik}$ dan $80\\text{ m/s}$",
            "$4\\text{ detik}$ dan $20\\text{ m/s}$",
            "$16\\text{ detik}$ dan $40\\text{ m/s}$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>• Waktu jatuh bebas: $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\times 80}{10}} = \\sqrt{16} = 4\\text{ detik}$.<br>• Kecepatan saat menyentuh tanah: $v = g \\cdot t = 10 \\times 4 = 40\\text{ m/s}$.<br><strong>Audit Pengecoh:</strong> Opsi C membagi $80 / 10$ tanpa akar; Opsi E lupa menarik akar dari $16$."
    },
    {
        id: "FIS-17",
        no: 17,
        topic: "Gerak Vertikal ke Atas (GVA)",
        level: "C3",
        type: "PG",
        indicator: "Diberikan kecepatan awal lemparan benda vertikal ke atas, peserta didik dapat menentukan tinggi maksimum dan waktu total benda di udara.",
        stimulus: "<p>Sebuah bola kasti dilemparkan vertikal ke atas dari permukaan tanah dengan kecepatan awal $30\\text{ m/s}$ (percepatan gravitasi $g = 10\\text{ m/s}^2$).</p>",
        question: "Ketinggian maksimum yang dicapai bola serta selang waktu total sejak dilempar hingga kembali jatuh ke tangan pelempar adalah ....",
        options: [
            "$45\\text{ meter}$ dan $3\\text{ detik}$",
            "$45\\text{ meter}$ dan $6\\text{ detik}$",
            "$90\\text{ meter}$ dan $6\\text{ detik}$",
            "$30\\text{ meter}$ dan $6\\text{ detik}$",
            "$45\\text{ meter}$ dan $9\\text{ detik}$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>• Tinggi maksimum ($v_t = 0$): $h_{\\text{maks}} = \\frac{v_0^2}{2g} = \\frac{30^2}{2(10)} = \\frac{900}{20} = 45\\text{ meter}$.<br>• Waktu naik ke puncak $t_{\\text{naik}} = \\frac{v_0}{g} = \\frac{30}{10} = 3\\text{ detik}$, sehingga waktu total bolak-balik $t_{\\text{total}} = 2 \\times 3 = 6\\text{ detik}$.<br><strong>Audit Pengecoh:</strong> Opsi A hanya mencantumkan waktu naik ke puncak ($3\\text{ s}$); Opsi C lupa membagi $900$ dengan $2$."
    },
    {
        id: "FIS-18",
        no: 18,
        topic: "Gerak Vertikal ke Bawah (GVB)",
        level: "C3",
        type: "PG",
        indicator: "Diberikan benda yang dilemparkan vertikal ke bawah dari ketinggian tertentu dengan kecepatan awal tak nol, peserta didik dapat menghitung waktu tiba di permukaan.",
        stimulus: "<p>Dari atas sebuah tebing setinggi $40\\text{ meter}$ di atas permukaan sungai, sebuah batu dilemparkan vertikal ke bawah dengan kecepatan awal $10\\text{ m/s}$ ($g = 10\\text{ m/s}^2$).</p>",
        question: "Kelajuan batu sesaat sebelum menyentuh permukaan air sungai dan waktu tempuhnya adalah ....",
        options: [
            "$20\\text{ m/s}$ dan $1\\text{ detik}$",
            "$30\\text{ m/s}$ dan $2\\text{ detik}$",
            "$30\\text{ m/s}$ dan $3\\text{ detik}$",
            "$40\\text{ m/s}$ dan $3\\text{ detik}$",
            "$25\\text{ m/s}$ dan $2\\text{ detik}$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Gunakan persamaan GVB $v_t^2 = v_0^2 + 2gh$:<br>$$v_t^2 = 10^2 + 2(10)(40) = 100 + 800 = 900 \\implies v_t = 30\\text{ m/s}.$$<br>Waktu tempuh: $t = \\frac{v_t - v_0}{g} = \\frac{30 - 10}{10} = 2\\text{ detik}$.<br><strong>Audit Pengecoh:</strong> Opsi C membagi $30$ dengan $10$ tanpa dikurangi $v_0 = 10$."
    },
    {
        id: "FIS-19",
        no: 19,
        topic: "Gerak Parabola — Titik Tertinggi",
        level: "C3",
        type: "PG",
        indicator: "Diberikan kecepatan awal dan sudut elevasi peluru pada gerak parabola, peserta didik dapat menentukan tinggi maksimum dan kecepatan di titik puncak.",
        stimulus: "<p>Sebuah peluru ditembakkan dari permukaan tanah dengan kecepatan awal $40\\text{ m/s}$ dan sudut elevasi $30^\\circ$ terhadap bidang horizontal ($g = 10\\text{ m/s}^2$).</p>",
        question: "Ketinggian maksimum lintasan peluru beserta besar kecepatannya saat berada di titik tertinggi adalah ....",
        options: [
            "$20\\text{ meter}$ dan $0\\text{ m/s}$",
            "$20\\text{ meter}$ dan $20\\sqrt{3}\\text{ m/s}$",
            "$60\\text{ meter}$ dan $20\\text{ m/s}$",
            "$80\\text{ meter}$ dan $20\\sqrt{3}\\text{ m/s}$",
            "$20\\text{ meter}$ dan $20\\text{ m/s}$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Uraikan kecepatan awal: $v_{0x} = 40 \\cos 30^\\circ = 20\\sqrt{3}\\text{ m/s}$ dan $v_{0y} = 40 \\sin 30^\\circ = 20\\text{ m/s}$.<br>• Tinggi maksimum: $y_{\\text{maks}} = \\frac{v_{0y}^2}{2g} = \\frac{20^2}{2(10)} = \\frac{400}{20} = 20\\text{ meter}$.<br>• Di titik tertinggi, $v_y = 0$, sehingga kecepatan totalnya hanya komponen horizontal konstan $v = v_{0x} = 20\\sqrt{3}\\text{ m/s}$.<br><strong>Audit Pengecoh:</strong> Opsi A menganggap kecepatan di puncak parabola bernilai $0\\text{ m/s}$ (jebakan klasik)."
    },
    {
        id: "FIS-20",
        no: 20,
        topic: "Gerak Parabola — Jangkauan Horizontal Maksimum",
        level: "C3",
        type: "PG",
        indicator: "Diberikan peluru dengan kecepatan awal tertentu, peserta didik dapat menentukan sudut elevasi agar jangkauan mendatar maksimum serta menghitung jarak mendatarnya.",
        stimulus: "<p>Dalam uji coba ketapel mekanik pada tanah datar, proyektil dilontarkan dengan kelajuan awal konstan $20\\text{ m/s}$ ($g = 10\\text{ m/s}^2$).</p>",
        question: "Sudut elevasi yang menghasilkan jarak jangkauan horizontal terjauh beserta besar jarak terjauh tersebut adalah ....",
        options: [
            "$30^\\circ$ dan $20\\sqrt{3}\\text{ meter}$",
            "$45^\\circ$ dan $40\\text{ meter}$",
            "$60^\\circ$ dan $20\\sqrt{3}\\text{ meter}$",
            "$45^\\circ$ dan $20\\text{ meter}$",
            "$90^\\circ$ dan $40\\text{ meter}$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Rumus jangkauan horizontal $x = \\frac{v_0^2 \\sin(2\\alpha)}{g}$ mencapai nilai maksimum saat $\\sin(2\\alpha) = 1 \\implies 2\\alpha = 90^\\circ \\implies \\alpha = 45^\\circ$.<br>Besar jangkauan terjauhnya: $x_{\\text{maks}} = \\frac{20^2 \\times 1}{10} = \\frac{400}{10} = 40\\text{ meter}$.<br><strong>Audit Pengecoh:</strong> Opsi A dan C adalah jarak pada sudut $30^\\circ$ dan $60^\\circ$ ($\\sin 60^\\circ = \\sin 120^\\circ = \\frac{1}{2}\\sqrt{3}$); Opsi D lupa mengkuadratkan $v_0$."
    },
    {
        id: "FIS-21",
        no: 21,
        topic: "Gerak Setengah Parabola dari Ketinggian",
        level: "C4",
        type: "PG",
        indicator: "Diberikan pesawat yang menjatuhkan paket bantuan saat terbang mendatar pada ketinggian tertentu, peserta didik dapat menghitung jarak horizontal jatuhnya paket.",
        stimulus: "<p>Sebuah pesawat logistik terbang mendatar pada ketinggian $125\\text{ meter}$ di atas permukaan tanah dengan kelajuan konstan $60\\text{ m/s}$ untuk menjatuhkan paket bantuan kemanusiaan ($g = 10\\text{ m/s}^2$).</p>",
        question: "Jarak mendatar yang ditempuh paket sejak dilepaskan dari pesawat hingga menyentuh tanah adalah ....",
        options: [
            "$150\\text{ meter}$",
            "$250\\text{ meter}$",
            "$300\\text{ meter}$",
            "$450\\text{ meter}$",
            "$750\\text{ meter}$"
        ],
        answer: "C",
        explanation: "<strong>Analisis Kunci (C):</strong><br>Waktu jatuh paket ditentukan oleh gerak vertikal jatuh bebas: $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\times 125}{10}} = \\sqrt{25} = 5\\text{ detik}$.<br>Jarak horizontal (GLB): $x = v_x \\cdot t = 60 \\times 5 = 300\\text{ meter}$.<br><strong>Audit Pengecoh:</strong> Opsi A menggunakan $t = 2,5\\text{ s}$; Opsi E mengalikan $60 \\times 12,5$."
    },
    {
        id: "FIS-22",
        no: 22,
        topic: "Gerak Melingkar Beraturan — Frekuensi, Periode & Kecepatan Sudut",
        level: "C2",
        type: "PG",
        indicator: "Diberikan jumlah putaran roda dalam selang waktu tertentu, peserta didik dapat menentukan frekuensi, periode, dan kecepatan sudutnya.",
        stimulus: "<p>Sebuah turbin mikrohidro berputar stabil sebanyak $120\\text{ putaran}$ dalam selang waktu tepat $1\\text{ menit}$.</p>",
        question: "Besar frekuensi ($f$), periode ($T$), dan kecepatan sudut ($\\omega$) turbin tersebut secara berturut-turut adalah ....",
        options: [
            "$2\\text{ Hz}$, $0,5\\text{ s}$, dan $4\\pi\\text{ rad/s}$",
            "$0,5\\text{ Hz}$, $2\\text{ s}$, dan $\\pi\\text{ rad/s}$",
            "$120\\text{ Hz}$, $0,008\\text{ s}$, dan $240\\pi\\text{ rad/s}$",
            "$2\\text{ Hz}$, $0,5\\text{ s}$, dan $2\\pi\\text{ rad/s}$",
            "$60\\text{ Hz}$, $2\\text{ s}$, dan $4\\pi\\text{ rad/s}$"
        ],
        answer: "A",
        explanation: "<strong>Analisis Kunci (A):</strong><br>Konversi waktu $t = 1\\text{ menit} = 60\\text{ detik}$.<br>• Frekuensi: $f = \\frac{N}{t} = \\frac{120}{60} = 2\\text{ Hz}$.<br>• Periode: $T = \\frac{1}{f} = \\frac{1}{2} = 0,5\\text{ s}$.<br>• Kecepatan sudut: $\\omega = 2\\pi f = 2\\pi(2) = 4\\pi\\text{ rad/s}$.<br><strong>Audit Pengecoh:</strong> Opsi B menukar frekuensi dan periode; Opsi C lupa mengonversi menit ke detik; Opsi D lupa mengalikan $2\\pi$ dengan $f = 2$."
    },
    {
        id: "FIS-23",
        no: 23,
        topic: "Kecepatan Linear & Percepatan Sentripetal",
        level: "C3",
        type: "PG",
        indicator: "Diberikan jari-jari lintasan dan kecepatan sudut benda yang bergerak melingkar beraturan, peserta didik dapat menghitung kelajuan linear dan percepatan sentripetalnya.",
        stimulus: "<p>Sebuah titik di tepi piringan berjari-jari $0,5\\text{ meter}$ bergerak melingkar beraturan dengan kecepatan sudut konstan $6\\text{ rad/s}$.</p>",
        question: "Besar kelajuan linear ($v$) dan percepatan sentripetal ($a_s$) titik tersebut secara berturut-turut adalah ....",
        options: [
            "$3\\text{ m/s}$ dan $9\\text{ m/s}^2$",
            "$3\\text{ m/s}$ dan $18\\text{ m/s}^2$",
            "$12\\text{ m/s}$ dan $18\\text{ m/s}^2$",
            "$3\\text{ m/s}$ dan $36\\text{ m/s}^2$",
            "$6\\text{ m/s}$ dan $18\\text{ m/s}^2$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>• Kelajuan linear: $v = \\omega \\cdot R = 6 \\times 0,5 = 3\\text{ m/s}$.<br>• Percepatan sentripetal: $a_s = \\omega^2 \\cdot R = 6^2 \\times 0,5 = 36 \\times 0,5 = 18\\text{ m/s}^2$ (atau $a_s = \\frac{v^2}{R} = \\frac{9}{0,5} = 18\\text{ m/s}^2$).<br><strong>Audit Pengecoh:</strong> Opsi A mengkuadratkan $v$ tanpa membagi $0,5$; Opsi D lupa mengalikan $36$ dengan $0,5$."
    },
    {
        id: "FIS-24",
        no: 24,
        topic: "Hubungan Roda-Roda pada Sistem Transmisi",
        level: "C4",
        type: "PG",
        indicator: "Diberikan sistem tiga roda yang dihubungkan sabuk dan sepusat dengan jari-jari berbeda, peserta didik dapat menentukan kelajuan linear roda terakhir.",
        stimulus: "<p>Pada sistem transmisi mesin, Roda A ($R_A = 10\\text{ cm}$) dihubungkan dengan sabuk karet ke Roda B ($R_B = 25\\text{ cm}$), sedangkan Roda B dipasang seporos (sepusat) dengan Roda C ($R_C = 50\\text{ cm}$). Jika Roda A diputar dengan kecepatan sudut $15\\text{ rad/s}$:</p>",
        question: "Besar kelajuan linear pada tepi Roda C adalah ....",
        options: [
            "$1,5\\text{ m/s}$",
            "$3,0\\text{ m/s}$",
            "$6,0\\text{ m/s}$",
            "$7,5\\text{ m/s}$",
            "$15,0\\text{ m/s}$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>1. Roda A dan B dihubungkan sabuk sehingga kelajuan linearnya sama ($v_A = v_B$):<br>$$\\omega_A R_A = \\omega_B R_B \\implies 15 \\times 10 = \\omega_B \\times 25 \\implies \\omega_B = \\frac{150}{25} = 6\\text{ rad/s}.$$<br>2. Roda B dan C sepusat sehingga kecepatan sudutnya sama ($\\omega_C = \\omega_B = 6\\text{ rad/s}$).<br>3. Kelajuan linear Roda C ($R_C = 50\\text{ cm} = 0,5\\text{ m}$): $v_C = \\omega_C \\cdot R_C = 6 \\times 0,5 = 3,0\\text{ m/s}$.<br><strong>Audit Pengecoh:</strong> Opsi A adalah kelajuan linear Roda A dan B ($15 \\times 0,1 = 1,5\\text{ m/s}$); Opsi D mengalikan $15$ dengan $0,5$."
    },
    {
        id: "FIS-25",
        no: 25,
        topic: "Hukum I Newton (Kelembaman / Inersia)",
        level: "C2",
        type: "PG",
        indicator: "Diberikan peristiwa fisik dalam transportasi sehari-hari, peserta didik dapat menjelaskan penerapannya berdasarkan Hukum I Newton.",
        stimulus: "<p>Ketika seorang penumpang berdiri di dalam bus kota yang sedang melaju kencang lalu pengemudi menginjak rem secara mendadak, tubuh penumpang tersebut terdorong condong ke arah depan.</p>",
        question: "Penjelasan fisis yang paling tepat mengenai fenomena tersebut adalah ....",
        options: [
            "Adanya gaya dorong dari kursi belakang yang bekerja akibat Hukum III Newton",
            "Sifat kelembaman (inersia) tubuh penumpang yang cenderung mempertahankan keadaan gerak lurus beraturannya ke depan sesuai Hukum I Newton",
            "Gaya gravitasi bumi tiba-tiba berubah arah menjadi sejajar dengan lantai bus saat pengereman",
            "Percepatan sentripetal menarik tubuh penumpang menuju pusat kelengkungan lintasan",
            "Resultan gaya eksternal pada tubuh penumpang bernilai nol sehingga kecepatan bertambah"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong> Menurut <strong>Hukum I Newton</strong> ($\\Sigma F = 0$), setiap benda memiliki sifat kelembaman (<em>inersia</em>) untuk mempertahankan keadaan geraknya. Saat bus direm mendadak, bagian kaki berhenti bersama lantai bus, tetapi tubuh bagian atas mempertahankan kecepatan awalnya ke depan.<br><strong>Audit Pengecoh:</strong> Opsi A, C, D, dan E menyebutkan hukum dan gaya yang tidak sesuai dengan mekanisme inersia."
    },
    {
        id: "FIS-26",
        no: 26,
        topic: "Hukum II Newton & Gaya Gesek Kinetis",
        level: "C3",
        type: "PG",
        indicator: "Diberikan balok bermassa tertentu yang ditarik gaya mendatar pada permukaan kasar, peserta didik dapat menghitung percepatan gerak balok.",
        stimulus: "<p>Sebuah peti kayu bermassa $5\\text{ kg}$ ditarik secara mendatar di atas lantai beton kasar dengan gaya konstan $F = 30\\text{ N}$. Jika selama bergerak peti mengalami gaya gesek kinetis sebesar $f_k = 10\\text{ N}$:</p>",
        question: "Besar percepatan yang dialami peti kayu tersebut adalah ....",
        options: [
            "$2\\text{ m/s}^2$",
            "$4\\text{ m/s}^2$",
            "$6\\text{ m/s}^2$",
            "$8\\text{ m/s}^2$",
            "$10\\text{ m/s}^2$"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong><br>Gunakan Hukum II Newton $\\Sigma F = m \\cdot a$:<br>$$F - f_k = m \\cdot a \\implies 30 - 10 = 5a \\implies 20 = 5a \\implies a = 4\\text{ m/s}^2.$$<br><strong>Audit Pengecoh:</strong> Opsi C mengabaikan gaya gesek ($30 / 5 = 6\\text{ m/s}^2$); Opsi D menjumlahkan $30 + 10 = 40$."
    },
    {
        id: "FIS-27",
        no: 27,
        topic: "Hukum III Newton (Pasangan Gaya Aksi-Reaksi)",
        level: "C4",
        type: "PG",
        indicator: "Diberikan diagram gaya yang bekerja pada sebuah buku yang diam di atas meja, peserta didik dapat membedakan pasangan gaya aksi-reaksi sejati dari pasangan gaya seimbang.",
        stimulus: "<p>Sebuah buku fisika diletakkan diam di atas permukaan meja datar. Terdapat empat gaya yang teridentifikasi: $W$ adalah gaya tarik gravitasi Bumi pada buku ke bawah; $N$ adalah gaya dorong permukaan meja pada buku ke atas; $N'$ adalah gaya tekan buku pada permukaan meja ke bawah; dan $W'$ adalah gaya tarik gravitasi buku pada Bumi ke atas.</p>",
        question: "Pasangan gaya yang merupakan <strong>pasangan aksi-reaksi sejati</strong> menurut Hukum III Newton adalah ....",
        options: [
            "$W$ dan $N$ karena besarnya sama dan arahnya berlawanan pada buku",
            "$N$ dan $N'$ serta $W$ dan $W'$ karena bekerja pada dua benda yang berbeda akibat interaksi yang sama",
            "$W$ dan $N'$ karena keduanya berarah vertikal ke bawah menuju pusat Bumi",
            "$N$ dan $W'$ karena keduanya berarah vertikal ke atas menjauhi lantai",
            "Hanya $W$ dan $N$ karena buku berada dalam keadaan diam setimbang"
        ],
        answer: "B",
        explanation: "<strong>Analisis Kunci (B):</strong> Syarat mutlak pasangan <strong>aksi-reaksi (Hukum III Newton)</strong> adalah sama besar, berlawanan arah, segaris, dan <strong>bekerja pada dua benda yang berbeda</strong>. Gaya meja pada buku ($N$) berpasangan dengan gaya buku pada meja ($N'$), sedangkan gaya gravitasi Bumi pada buku ($W$) berpasangan dengan gaya gravitasi buku pada Bumi ($W'$).<br><strong>Audit Pengecoh:</strong> Opsi A dan E adalah jebakan paling populer: $W$ dan $N$ bekerja pada benda yang <em>sama</em> (buku), sehingga keduanya merupakan pasangan kesetimbangan Hukum I Newton, bukan aksi-reaksi."
    },
    {
        id: "FIS-28",
        no: 28,
        topic: "Analisis Multi-Konsep Kinematika Gerak Lurus & Parabola",
        level: "C4",
        type: "PGX",
        indicator: "Diberikan lima pernyataan mengenai GLB, GLBB, gerak jatuh bebas, dan gerak parabola, peserta didik dapat memilih tiga pernyataan yang bernilai benar.",
        stimulus: "<p>Dalam evaluasi materi kinematika gerak dua dimensi, disajikan lima pernyataan fisis berikut (gesekan udara diabaikan):</p>",
        question: "Pilih <strong>TIGA</strong> pernyataan yang bernilai benar!",
        options: [
            "Pada gerak parabola, komponen kecepatan arah horizontal ($v_x$) selalu bernilai konstan selama benda berada di udara",
            "Dua benda berbeda massa yang dijatuhkan bebas dari ketinggian yang sama dalam ruang hampa akan menyentuh lantai secara bersamaan",
            "Pasangan sudut elevasi $30^\\circ$ dan $60^\\circ$ dengan kelajuan awal yang sama menghasilkan jarak jangkauan horizontal yang sama jauh",
            "Pada titik tertinggi lintasan gerak vertikal ke atas, percepatan gravitasi yang bekerja pada benda bernilai nol",
            "Benda yang bergerak lurus dengan kelajuan konstan $10\\text{ m/s}$ mengalami percepatan tangensial sebesar $10\\text{ m/s}^2$"
        ],
        answers: ["A", "B", "C"],
        explanation: "<strong>Analisis Kunci (A, B, C):</strong><br>• <strong>Opsi A Benar:</strong> Tidak ada percepatan pada sumbu horizontal ($a_x = 0$), sehingga gerak horizontal bersifat GLB ($v_x = v_{0x}$ konstan).<br>• <strong>Opsi B Benar:</strong> Waktu jatuh bebas $t = \\sqrt{2h/g}$ tidak bergantung pada massa benda.<br>• <strong>Opsi C Benar:</strong> Dua sudut komplemen ($\\alpha_1 + \\alpha_2 = 90^\\circ$) memiliki nilai $\\sin(2\\alpha)$ yang identik ($\sin 60^\\circ = \\sin 120^\\circ$).<br><strong>Audit Pengecoh:</strong> Opsi D salah karena di puncak hanya kecepatan yang nol, percepatan gravitasi tetap $g = 9,8\\text{ m/s}^2$; Opsi E salah karena kelajuan konstan berarti percepatan tangensialnya nol."
    },
    {
        id: "FIS-29",
        no: 29,
        topic: "Analisis Multi-Konsep Vektor, Gerak Melingkar & Dinamika",
        level: "C4",
        type: "PGX",
        indicator: "Diberikan lima pernyataan mengenai besaran vektor, gerak melingkar beraturan, dan Hukum Newton, peserta didik dapat memilih tiga pernyataan yang benar.",
        stimulus: "<p>Perhatikan lima pernyataan konseptual fisika mekanika berikut:</p>",
        question: "Pilih <strong>TIGA</strong> pernyataan yang bernilai benar!",
        options: [
            "Benda yang bergerak melingkar beraturan memiliki kelajuan linear tetap, tetapi vektor kecepatannya terus berubah karena arahnya selalu menyinggung lintasan",
            "Arah percepatan sentripetal pada gerak melingkar beraturan selalu mengarah tegak lurus menuju pusat lingkaran",
            "Dua roda yang bersinggungan langsung pada tepinya memiliki besar kelajuan linear ($v$) yang sama dengan arah putaran yang berlawanan",
            "Usaha, energi kinetik, massa jenis, dan suhu termasuk kelompok besaran vektor karena memiliki nilai besar",
            "Jika resultan gaya pada benda bernilai nol, benda tersebut pasti berada dalam keadaan diam mutlak dan tidak mungkin bergerak"
        ],
        answers: ["A", "B", "C"],
        explanation: "<strong>Analisis Kunci (A, B, C):</strong><br>• <strong>Opsi A Benar:</strong> Vektor kecepatan berubah arah setiap saat sehingga timbul percepatan sentripetal.<br>• <strong>Opsi B Benar:</strong> Sesuai definisinya, percepatan sentripetal (*center-seeking*) selalu menuju pusat lingkaran.<br>• <strong>Opsi C Benar:</strong> Roda bersinggungan menyalurkan gerak titik tepi dengan kelajuan linear sama ($v_1 = v_2$) dan arah putar berlawanan.<br><strong>Audit Pengecoh:</strong> Opsi D salah karena usaha, energi, massa jenis, dan suhu adalah besaran skalar; Opsi E salah karena $\\Sigma F = 0$ juga mencakup benda yang bergerak lurus beraturan (GLB)."
    },
    {
        id: "FIS-30",
        no: 30,
        topic: "Evaluasi Terpadu Pengukuran, Vektor & Mekanika",
        level: "C5",
        type: "BS",
        indicator: "Diberikan empat pernyataan analitis mengenai dimensi, angka penting, kinematika, dan dinamika, peserta didik dapat mengevaluasi nilai kebenarannya.",
        stimulus: "<p>Evaluasi akhir semester mata pelajaran Fisika Kelas X memuat empat pernyataan verifikasi konsep di bawah ini.</p>",
        question: "Tentukan nilai Benar (B) atau Salah (S) untuk setiap pernyataan fisika berikut!",
        statements: [
            { text: "Besaran energi kinetik ($E_k = \\frac{1}{2}mv^2$) dan usaha ($W = F \\cdot s$) memiliki dimensi yang identik, yaitu $[M][L]^2[T]^{-2}$.", answer: true },
            { text: "Bilangan hasil pengukuran $0,00450\\text{ kg}$ memiliki tepat lima angka penting.", answer: false },
            { text: "Resultan dua vektor gaya masing-masing $5\\text{ N}$ dan $12\\text{ N}$ yang bekerja pada satu titik tidak mungkin bernilai kurang dari $7\\text{ N}$ atau lebih dari $17\\text{ N}$.", answer: true },
            { text: "Menurut Hukum II Newton, untuk massa benda yang tetap, percepatan berbanding terbalik dengan resultan gaya yang bekerja padanya.", answer: false }
        ],
        explanation: "<strong>Audit Pernyataan:</strong><br>• <strong>Pernyataan 1 (Benar):</strong> $[E_k] = [M]([L][T]^{-1})^2 = [M][L]^2[T]^{-2}$, sama dengan dimensi usaha dan energi potensial.<br>• <strong>Pernyataan 2 (Salah):</strong> Angka nol di sebelah kiri angka bukan nol pertama tidak penting, sehingga $0,00450$ hanya memiliki $3\\text{ angka penting}$ ($4$, $5$, dan nol di belakang $5$).<br>• <strong>Pernyataan 3 (Benar):</strong> Rentang resultan dua vektor memenuhi $|F_1 - F_2| \\leq R \\leq F_1 + F_2 \\implies 7\\text{ N} \\leq R \\leq 17\\text{ N}$.<br>• <strong>Pernyataan 4 (Salah):</strong> Percepatan berbanding <em>lurus</em> dengan resultan gaya ($a = \\Sigma F / m$) dan berbanding terbalik dengan massa."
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