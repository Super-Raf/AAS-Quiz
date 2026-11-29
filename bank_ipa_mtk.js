window.QUIZ_BANK.FIS = [
    {
        id: 'FIS-1', no: 1, topic: 'Besaran Pokok dan Turunan', level: 'C2', type: 'PG',
        indicator: 'Diberikan tabel besaran dan satuannya, siswa dapat menentukan besaran turunan beserta satuan yang tepat.',
        stimulus: 'Perhatikan data pasangan besaran dan satuan SI berikut:<br>1) Daya — Watt (kg·m²·s⁻³)<br>2) Jumlah zat — mol<br>3) Tekanan — Pascal (kg·m⁻¹·s⁻²)<br>4) Intensitas cahaya — kandela<br>5) Momentum — kg·m·s⁻¹',
        question: 'Kelompok besaran turunan beserta satuan SI yang tepat ditunjukkan oleh nomor ....',
        options: ['1, 2, dan 3', '1, 3, dan 5', '2, 3, dan 4', '2, 4, dan 5', '3, 4, dan 5'],
        answer: 1,
        explanation: 'Jumlah zat (mol) dan intensitas cahaya (kandela) adalah besaran pokok. Daya (Watt), Tekanan (Pascal), dan Momentum (kg·m·s⁻¹) diturunkan dari besaran-besaran pokok sehingga merupakan besaran turunan (1, 3, dan 5).'
    },
    {
        id: 'FIS-2', no: 2, topic: 'Analisis Dimensi', level: 'C4', type: 'PG',
        indicator: 'Diberikan persamaan cepat rambat gelombang pada kegiatan praktikum, siswa dapat menganalisis kebenaran persamaan tersebut berdasarkan analisis dimensi.',
        stimulus: 'Dalam praktikum gelombang pada dawai, cepat rambat gelombang (v) diduga bergantung pada gaya tegangan tali (F) dan massa per satuan panjang tali (μ = m/L) melalui persamaan v = √(F / μ).',
        question: 'Berdasarkan analisis dimensi, pernyataan yang paling tepat mengenai persamaan tersebut adalah ....',
        options: [
            'Salah, karena dimensi ruas kanan adalah [L][T]⁻² sedangkan ruas kiri [L][T]⁻¹',
            'Benar, karena dimensi √([M][L][T]⁻² / [M][L]⁻¹) menghasilkan [L][T]⁻¹ yang sama dengan dimensi v',
            'Salah, karena massa per satuan panjang memiliki dimensi [M][L]',
            'Benar, karena dimensi gaya [M][L][T]⁻¹ dibagi [M][L]⁻¹ menghasilkan [L]²[T]⁻²',
            'Salah, karena konstanta akar tidak memiliki dimensi'
        ],
        answer: 1,
        explanation: 'Dimensi F = [M][L][T]⁻² dan dimensi μ = [M][L]⁻¹. Maka dimensi F/μ = [L]²[T]⁻². Jika diakarkan menjadi √([L]²[T]⁻²) = [L][T]⁻¹, tepat sama dengan dimensi cepat rambat v = [L][T]⁻¹.'
    },
    {
        id: 'FIS-3', no: 3, topic: 'Pengukuran Panjang (Jangka Sorong)', level: 'C3', type: 'PG',
        indicator: 'Diberikan gambar hasil pengukuran panjang menggunakan jangka sorong, siswa dapat menentukan hasil pengukuran dengan benar.',
        stimulus: 'Hasil pengukuran diameter sebuah silinder logam dengan jangka sorong (ketelitian 0,01 cm) menunjukkan angka nol skala nonius terletak di antara 4,3 cm dan 4,4 cm pada skala utama, sementara garis ke-6 skala nonius berimpit lurus dengan garis skala utama.',
        question: 'Hasil pengukuran diameter silinder logam tersebut adalah ....',
        options: ['4,30 cm', '4,36 cm', '4,46 cm', '4,60 cm', '4,90 cm'],
        answer: 1,
        explanation: 'Skala Utama (SU) = 4,3 cm. Skala Nonius (SN) = 6 × 0,01 cm = 0,06 cm. Hasil pengukuran = 4,3 cm + 0,06 cm = 4,36 cm.'
    },
    {
        id: 'FIS-4', no: 4, topic: 'Dimensi Besaran', level: 'C3', type: 'PG',
        indicator: 'Diberikan persamaan ketinggian benda yang dilepaskan tanpa kecepatan awal, siswa dapat menentukan dimensi ketinggian.',
        stimulus: 'Sebuah batu dijatuhkan bebas dari menara sehingga ketinggiannya memenuhi persamaan h = ½ g t², dengan g adalah percepatan gravitasi dan t adalah selang waktu.',
        question: 'Dimensi dari besaran ketinggian (h) berdasarkan persamaan tersebut adalah ....',
        options: ['[L][T]⁻¹', '[L][T]⁻²', '[L]', '[M][L]', '[L]²[T]⁻²'],
        answer: 2,
        explanation: 'Angka ½ tidak berdimensi. Dimensi g = [L][T]⁻² dan t² = [T]². Hasil kali [L][T]⁻² × [T]² = [L] (dimensi panjang).'
    },
    {
        id: 'FIS-5', no: 5, topic: 'Perkalian Titik Vektor (Dot Product)', level: 'C3', type: 'PG',
        indicator: 'Diberikan dua gaya dalam bentuk vektor satuan, siswa dapat menghitung hasil perkalian titik (dot) kedua vektor.',
        stimulus: 'Diketahui dua vektor gaya: F₁ = (3i + 4j − 2k) N dan F₂ = (2i − 3j + 5k) N.',
        question: 'Nilai hasil perkalian titik (F₁ · F₂) dari kedua vektor tersebut adalah ....',
        options: ['−16', '−4', '8', '16', '28'],
        answer: 0,
        explanation: 'F₁ · F₂ = (3)(2) + (4)(−3) + (−2)(5) = 6 − 12 − 10 = −16.'
    },
    {
        id: 'FIS-6', no: 6, topic: 'Resultan Vektor', level: 'C3', type: 'PG',
        indicator: 'Diberikan gambar dua kapal tunda yang menarik kapal kargo dengan sudut tertentu, siswa dapat menghitung besar resultan gaya.',
        stimulus: 'Dua kapal tunda menarik sebuah kapal kargo dengan gaya masing-masing F₁ = 40 kN dan F₂ = 40 kN. Sudut apit antara kedua tali penarik adalah 120°.',
        question: 'Besar resultan gaya yang bekerja pada kapal kargo tersebut adalah ....',
        options: ['20 kN', '40 kN', '40√2 kN', '40√3 kN', '80 kN'],
        answer: 1,
        explanation: 'R = √(F₁² + F₂² + 2·F₁·F₂·cos 120°) = √(40² + 40² + 2·40·40·(−0,5)) = √(1600 + 1600 − 1600) = 40 kN.'
    },
    {
        id: 'FIS-7', no: 7, topic: 'GLB dan GLBB Menyusul', level: 'C3', type: 'PG',
        indicator: 'Diberikan kasus dua mobil yang bergerak searah (GLB dan GLBB), siswa dapat menghitung waktu yang diperlukan mobil di belakang untuk menyusul mobil di depannya.',
        stimulus: 'Mobil A bergerak lurus beraturan dengan kelajuan tetap 20 m/s melewati titik P. Tepat saat itu, Mobil B yang berada di titik P mulai bergerak searah dari keadaan diam dengan percepatan tetap 4 m/s².',
        question: 'Waktu yang diperlukan Mobil B untuk menyusul Mobil A adalah ....',
        options: ['5 sekon', '8 sekon', '10 sekon', '12 sekon', '20 sekon'],
        answer: 2,
        explanation: 'Syarat menyusul dari titik awal sama: s_A = s_B → v_A · t = ½ · a_B · t² → 20t = ½(4)t² → 20t = 2t² → t = 10 sekon.'
    },
    {
        id: 'FIS-8', no: 8, topic: 'Grafik Kecepatan terhadap Waktu (v-t)', level: 'C3', type: 'PG',
        indicator: 'Diberikan grafik v–t gerak sebuah mobil, siswa dapat menghitung jarak tempuh pada selang waktu tertentu.',
        stimulus: 'Sebuah mobil bergerak dari diam (t = 0 s) dipercepat beraturan hingga mencapai kelajuan 18 m/s pada t = 4 s, lalu bergerak konstan 18 m/s hingga t = 10 s.',
        question: 'Total jarak yang ditempuh mobil selama 10 sekon pertama adalah ....',
        options: ['72 meter', '108 meter', '144 meter', '162 meter', '180 meter'],
        answer: 2,
        explanation: 'Luas di bawah grafik v-t = Luas trapesium = ½ × (jumlah sisi sejajar) × tinggi = ½ × (10 + 6) × 18 = 8 × 18 = 144 meter.'
    },
    {
        id: 'FIS-9', no: 9, topic: 'Gerak Vertikal ke Atas (GVA)', level: 'C3', type: 'PG',
        indicator: 'Diberikan data kecepatan awal bola yang dilempar vertikal ke atas, siswa dapat menentukan keadaan bola pada waktu tertentu.',
        stimulus: 'Sebuah bola dilempar vertikal ke atas dengan kecepatan awal 30 m/s dari permukaan tanah (g = 10 m/s²).',
        question: 'Keadaan gerak bola tepat pada saat t = 4 sekon setelah dilempar adalah ....',
        options: [
            'Sedang bergerak naik pada ketinggian 40 m',
            'Tepat berada di titik tertinggi (45 m)',
            'Sedang bergerak turun dengan kelajuan 10 m/s pada ketinggian 40 m',
            'Sudah menyentuh tanah kembali',
            'Sedang bergerak turun dengan kelajuan 20 m/s pada ketinggian 25 m'
        ],
        answer: 2,
        explanation: 'Waktu puncak t_puncak = v₀/g = 30/10 = 3 s. Pada t = 4 s, bola sudah turun 1 s dari puncak. v(4) = 30 − 10(4) = −10 m/s (turun 10 m/s), dan h(4) = 30(4) − ½(10)(4²) = 120 − 80 = 40 m.'
    },
    {
        id: 'FIS-10', no: 10, topic: 'Gerak Vertikal ke Atas (GVA)', level: 'C3', type: 'PG',
        indicator: 'Diberikan data waktu bola kembali ke permukaan tanah, siswa dapat menghitung ketinggian maksimum yang dicapai bola.',
        stimulus: 'Sebuah bola dilempar vertikal ke atas dan kembali jatuh ke titik pelemparan setelah berada di udara selama 6 sekon (g = 10 m/s²).',
        question: 'Ketinggian maksimum yang dicapai bola tersebut adalah ....',
        options: ['30 meter', '45 meter', '60 meter', '90 meter', '180 meter'],
        answer: 1,
        explanation: 'Waktu total 6 s berarti waktu naik = 3 s dan waktu turun = 3 s. h_maks = ½ g t_naik² = ½(10)(3²) = 45 meter.'
    },
    {
        id: 'FIS-11', no: 11, topic: 'Gerak Parabola Horizontal', level: 'C3', type: 'PG',
        indicator: 'Diberikan gambar mobil prototipe yang meninggalkan tepi tebing secara mendatar, siswa dapat menghitung jarak horizontal titik jatuh mobil.',
        stimulus: 'Sebuah mobil mainan prototipe meluncur mendatar dari tepi meja setinggi 1,25 meter dengan kelajuan horizontal 4 m/s (g = 10 m/s²).',
        question: 'Jarak mendatar titik jatuh mobil dari kaki meja adalah ....',
        options: ['1,0 meter', '2,0 meter', '2,5 meter', '4,0 meter', '5,0 meter'],
        answer: 1,
        explanation: 'Waktu jatuh t = √(2h/g) = √(2 × 1,25 / 10) = √0,25 = 0,5 s. Jarak mendatar x = v_x · t = 4 × 0,5 = 2,0 meter.'
    },
    {
        id: 'FIS-12', no: 12, topic: 'Jarak Jangkauan Gerak Parabola', level: 'C3', type: 'PG',
        indicator: 'Diberikan data kecepatan awal dan jarak jatuh bola tendangan, siswa dapat menentukan sudut elevasi tendangan.',
        stimulus: 'Seorang pemain menendang bola dengan kelajuan awal 20 m/s pada lapangan datar sehingga jatuh pada jarak mendatar 20√3 meter (g = 10 m/s²).',
        question: 'Salah satu sudut elevasi tendangan yang memenuhi kondisi tersebut adalah ....',
        options: ['15°', '30°', '37°', '45°', '53°'],
        answer: 1,
        explanation: 'X_maks = (v₀² sin 2α)/g → 20√3 = (400 sin 2α)/10 → sin 2α = (20√3)/40 = ½√3. Maka 2α = 60° → α = 30° (atau komplementernya 60°).'
    },
    {
        id: 'FIS-13', no: 13, topic: 'Pengaruh Sudut Elevasi', level: 'C4', type: 'PG',
        indicator: 'Diberikan data peluru yang ditembakkan dengan sudut elevasi yang diubah, siswa dapat menganalisis pengaruh perubahan sudut terhadap jarak tempuh, tinggi maksimum, dan waktu di udara.',
        stimulus: 'Dua peluru identik A dan B ditembakkan dari tanah datar dengan kelajuan awal yang sama besar, namun sudut elevasi A adalah 30° sedangkan B adalah 60°.',
        question: 'Perbandingan besaran gerak antara peluru A dan peluru B yang tepat adalah ....',
        options: [
            'Jarak mendatar A lebih jauh daripada B',
            'Jarak mendatar A sama dengan B, tetapi tinggi maksimum B lebih besar daripada A',
            'Waktu di udara A lebih lama daripada B',
            'Tinggi maksimum A sama dengan tinggi maksimum B',
            'Kecepatan di titik puncak kedua peluru bernilai nol'
        ],
        answer: 1,
        explanation: 'Sudut 30° dan 60° saling berpenyiku (jumlah 90°), sehingga menghasilkan jarak jangkauan mendatar (X_maks) yang sama. Namun karena sin 60° > sin 30°, peluru B memiliki tinggi maksimum dan waktu di udara lebih besar.'
    },
    {
        id: 'FIS-14', no: 14, topic: 'Gaya Sentripetal', level: 'C2', type: 'PG',
        indicator: 'Diberikan kasus sepeda yang melewati lintasan melingkar, siswa dapat menjelaskan hubungan kecepatan linear dengan gaya sentripetal.',
        stimulus: 'Seorang pesepeda melintasi tikungan jalan melingkar mendatar dengan jari-jari kelengkungan tetap R.',
        question: 'Jika pesepeda menambah kelajuan linearnya menjadi 2 kali semula pada lintasan yang sama, maka gaya sentripetal yang diperlukan menjadi ....',
        options: ['½ kali semula', 'Tetap sama', '2 kali semula', '4 kali semula', '8 kali semula'],
        answer: 3,
        explanation: 'Gaya sentripetal memenuhi F_s = m v² / R. Karena F_s sebanding dengan kuadrat kelajuan linear (v²), jika v menjadi 2 kali lipat, maka F_s menjadi 2² = 4 kali semula.'
    },
    {
        id: 'FIS-15', no: 15, topic: 'Hubungan Roda-roda', level: 'C3', type: 'PG',
        indicator: 'Diberikan gambar empat roda yang dihubungkan sabuk dan sepusat, siswa dapat menghitung kecepatan sudut salah satu roda.',
        stimulus: 'Roda A (R_A = 10 cm) dihubungkan sabuk dengan Roda B (R_B = 20 cm). Roda B sepusat dengan Roda C (R_C = 5 cm), dan Roda C bersinggungan dengan Roda D (R_D = 15 cm). Jika ω_A = 12 rad/s.',
        question: 'Kecepatan sudut Roda D (ω_D) adalah ....',
        options: ['2 rad/s', '4 rad/s', '6 rad/s', '8 rad/s', '18 rad/s'],
        answer: 0,
        explanation: 'Sabuk A–B: ω_A·R_A = ω_B·R_B → 12(10) = ω_B(20) → ω_B = 6 rad/s. Sepusat B–C: ω_C = ω_B = 6 rad/s. Bersinggungan C–D: ω_C·R_C = ω_D·R_D → 6(5) = ω_D(15) → ω_D = 2 rad/s.'
    },
    {
        id: 'FIS-16', no: 16, topic: 'Grafik v-t dan Gerak Menyusul', level: 'C4', type: 'PGK',
        indicator: 'Diberikan grafik v–t dua pesepeda, siswa dapat menganalisis percepatan serta waktu dan posisi saat pesepeda menyusul.',
        stimulus: 'Pesepeda P berangkat dari garis start dengan kecepatan konstan 8 m/s. Pada saat t = 0 s yang sama dari garis start, pesepeda Q bergerak dari diam dengan percepatan tetap 2 m/s².',
        question: 'Pilih semua pernyataan yang BENAR mengenai gerak kedua pesepeda tersebut!',
        options: [
            'Percepatan pesepeda P adalah 0 m/s² sedangkan pesepeda Q adalah 2 m/s²',
            'Pesepeda Q menyusul pesepeda P pada saat t = 8 sekon',
            'Posisi saat keduanya berpapasan adalah 64 meter dari garis start',
            'Saat menyusul P, kecepatan pesepeda Q masih lebih kecil daripada P'
        ],
        answers: [0, 1, 2],
        explanation: 's_P = s_Q → 8t = ½(2)t² → t = 8 s. Jarak saat menyusul = 8 × 8 = 64 m. Saat t = 8 s, kecepatan Q adalah v_Q = 2(8) = 16 m/s (lebih besar dari P).'
    },
    {
        id: 'FIS-17', no: 17, topic: 'Gerak Jatuh Bebas (Grafik)', level: 'C2', type: 'PGK',
        indicator: 'Diberikan gambar apel yang jatuh dari pohon, siswa dapat memilih grafik hubungan besaran gerak yang sesuai dengan gerak jatuh bebas.',
        stimulus: 'Sebuah apel matang terlepas dari tangkainya (v₀ = 0) dan jatuh bebas menuju tanah tanpa gesekan udara.',
        question: 'Pilih karakteristik grafik hubungan besaran gerak jatuh bebas apel yang BENAR!',
        options: [
            'Grafik kecepatan terhadap waktu (v–t) berupa garis lurus miring ke atas melalui titik asal (0,0)',
            'Grafik percepatan terhadap waktu (a–t) berupa garis lurus mendatar konstan sebesar g',
            'Grafik jarak jatuh terhadap waktu (h–t) berupa kurva parabola terbuka ke atas',
            'Grafik kecepatan terhadap waktu (v–t) berupa garis lurus mendatar konstan'
        ],
        answers: [0, 1, 2],
        explanation: 'Pada GJB: a = g (konstan, grafik a-t mendatar), v = g·t (linear melalui 0,0), dan h = ½ g t² (kuadratik/parabola).'
    },
    {
        id: 'FIS-18', no: 18, topic: 'Gerak Jatuh Bebas (Analisis Energi & Gerak)', level: 'C4', type: 'PGK',
        indicator: 'Diberikan data benda yang dijatuhkan dari gedung tanpa kecepatan awal, siswa dapat menganalisis pernyataan yang benar tentang percepatan, jenis gerak, dan energi benda.',
        stimulus: 'Sebuah bola bermassa 0,5 kg dijatuhkan dari atap gedung setinggi 20 m tanpa kecepatan awal (g = 10 m/s², gesekan udara diabaikan).',
        question: 'Pilih pernyataan yang BENAR selama bola jatuh menuju tanah!',
        options: [
            'Bola mengalami gerak lurus berubah beraturan (GLBB) dipercepat dengan percepatan 10 m/s²',
            'Energi potensial berkurang sedangkan energi kinetik bertambah, namun energi mekaniknya tetap 100 J',
            'Tepat sesaat menyentuh tanah, kelajuan bola mencapai 20 m/s',
            'Percepatan bola semakin besar ketika mendekati permukaan tanah'
        ],
        answers: [0, 1, 2],
        explanation: 'EM = mgh = 0,5 × 10 × 20 = 100 J (kekal). v = √(2gh) = √(2×10×20) = 20 m/s. Percepatan gravitasi tetap 10 m/s².'
    },
    {
        id: 'FIS-19', no: 19, topic: 'Hubungan Roda-Roda', level: 'C4', type: 'PGK',
        indicator: 'Diberikan gambar tiga roda yang dihubungkan dan data kelajuan linier salah satu roda, siswa dapat menganalisis kecepatan sudut dan kelajuan linier setiap roda.',
        stimulus: 'Roda 1 (R₁ = 4 cm) sepusat dengan Roda 2 (R₂ = 12 cm). Roda 2 dihubungkan rantai dengan Roda 3 (R₃ = 6 cm). Kelajuan linear tepi Roda 2 adalah 1,2 m/s.',
        question: 'Pilih analisis besaran gerak yang BENAR untuk sistem tiga roda tersebut!',
        options: [
            'Kecepatan sudut Roda 2 adalah 10 rad/s',
            'Kecepatan sudut Roda 1 sama dengan Roda 2 yaitu 10 rad/s',
            'Kelajuan linear tepi Roda 3 adalah 1,2 m/s',
            'Kecepatan sudut Roda 3 adalah 10 rad/s'
        ],
        answers: [0, 1, 2],
        explanation: 'ω₂ = v₂/R₂ = 1,2 / 0,12 = 10 rad/s. Sepusat: ω₁ = ω₂ = 10 rad/s. Rantai 2–3: v₃ = v₂ = 1,2 m/s, sehingga ω₃ = v₃/R₃ = 1,2 / 0,06 = 20 rad/s.'
    },
    {
        id: 'FIS-20', no: 20, topic: 'Gerak Parabola dari Atas Gedung', level: 'C4', type: 'BS',
        indicator: 'Diberikan data peluru yang ditembakkan dari atas gedung dengan sudut elevasi tertentu, siswa dapat menganalisis pernyataan terkait energi, kecepatan, percepatan, dan jarak mendatar peluru.',
        stimulus: 'Sebuah peluru ditembakkan condong ke atas dengan sudut elevasi 37° dari atap gedung setinggi 25 meter (gesekan udara diabaikan).',
        question: 'Tentukan nilai Benar atau Salah dari setiap pernyataan analisis gerak peluru berikut!',
        statements: [
            { text: 'Di titik tertinggi lintasannya, komponen kecepatan vertikal peluru (v_y) sama dengan nol.', answer: true },
            { text: 'Di titik tertinggi lintasannya, energi kinetik peluru bernilai nol.', answer: false },
            { text: 'Selama melayang di udara, arah percepatan peluru selalu vertikal ke bawah sebesar g.', answer: true },
            { text: 'Komponen kecepatan horizontal peluru (v_x) selalu tetap sejak ditembakkan hingga menyentuh tanah.', answer: true }
        ],
        explanation: 'Di titik puncak v_y = 0, tetapi v_x = v₀ cos 37° ≠ 0 sehingga energi kinetik tidak nol. Percepatan hanya gravitasi ke bawah (g) dan v_x tetap konstan (GLB).'
    },
    {
        id: 'FIS-21', no: 21, topic: 'Gerak Melingkar Beraturan (GMB)', level: 'C4', type: 'BS',
        indicator: 'Diberikan data partikel pada tepi roda yang bergerak melingkar beraturan, siswa dapat menganalisis kecepatan linier, kecepatan sudut, dan percepatan sentripetal partikel.',
        stimulus: 'Sebuah partikel berada di tepi roda berjari-jari 0,5 m yang berputar beraturan dengan frekuensi 2 Hz (π = 3,14).',
        question: 'Evaluasi pernyataan mengenai partikel pada tepi roda tersebut!',
        statements: [
            { text: 'Kecepatan sudut roda adalah 4π rad/s.', answer: true },
            { text: 'Kelajuan linear partikel bernilai 2π m/s.', answer: true },
            { text: 'Vektor kecepatan linear partikel selalu tetap karena geraknya beraturan.', answer: false },
            { text: 'Percepatan sentripetal partikel berarah menuju pusat lingkaran sebesar 8π² m/s².', answer: true }
        ],
        explanation: 'ω = 2πf = 4π rad/s; v = ωR = 4π(0,5) = 2π m/s; a_s = ω²R = 16π²(0,5) = 8π² m/s². Besar kecepatan tetap, tetapi arahnya selalu berubah menyinggung lingkaran.'
    },
    {
        id: 'FIS-22', no: 22, topic: 'GLB dan GLBB Bersepeda', level: 'C4', type: 'BS',
        indicator: 'Diberikan deskripsi perjalanan bersepeda pada lintasan lurus, siswa dapat menganalisis jenis gerak, arah percepatan, serta jarak dan perpindahan.',
        stimulus: 'Rafa bersepeda lurus ke timur sejauh 300 m dengan kecepatan tetap, lalu mengerem hingga berhenti pada jarak 50 m berikutnya.',
        question: 'Tentukan Benar atau Salah pernyataan berikut terkait perjalanan Rafa!',
        statements: [
            { text: 'Pada 300 m pertama, sepeda melakukan Gerak Lurus Beraturan (GLB).', answer: true },
            { text: 'Saat mengerem pada 50 m terakhir, arah percepatan sepeda berlawanan dengan arah geraknya (ke barat).', answer: true },
            { text: 'Total jarak tempuh Rafa sama dengan besar perpindahannya yaitu 350 m.', answer: true },
            { text: 'Selama proses pengereman hingga berhenti, kecepatan sepeda bernilai konstan.', answer: false }
        ],
        explanation: 'Karena lintasan lurus satu arah tanpa berbalik, jarak = perpindahan = 300 + 50 = 350 m. Perlambatan berarti arah percepatan berlawanan arah kecepatan.'
    },
    {
        id: 'FIS-23', no: 23, topic: 'Grafik v-t Dua Benda', level: 'C4', type: 'BS',
        indicator: 'Diberikan grafik v–t dua benda, siswa dapat menganalisis percepatan, kecepatan, dan jarak tempuh kedua benda.',
        stimulus: 'Mobil X bergerak konstan 15 m/s sejak t = 0 s. Mobil Y bergerak dari diam dengan percepatan 3 m/s² sejak t = 0 s pada lintasan lurus sejajar.',
        question: 'Tentukan Benar atau Salah pernyataan perbandingan grafik v–t kedua mobil!',
        statements: [
            { text: 'Kemiringan (gradien) grafik v–t Mobil Y lebih besar daripada Mobil X.', answer: true },
            { text: 'Pada saat t = 5 sekon, kecepatan kedua mobil sama besar yaitu 15 m/s.', answer: true },
            { text: 'Pada saat t = 5 sekon, Mobil Y telah menyusul Mobil X.', answer: false },
            { text: 'Luas daerah di bawah grafik v–t menunjukkan jarak tempuh masing-masing mobil.', answer: true }
        ],
        explanation: 'Pada t = 5 s, v_Y = 3(5) = 15 m/s = v_X, tetapi jarak X = 15×5 = 75 m sedangkan Y = ½(3)(25) = 37,5 m (belum menyusul).'
    }
];

window.QUIZ_BANK.KIM = [
    {
        id: 'KIM-1', no: 1, topic: 'Metode Ilmiah', level: 'C1', type: 'PG',
        indicator: 'Menjelaskan tahapan metode ilmiah.',
        question: 'Urutan tahapan metode ilmiah yang sistematis dalam penelitian kimia adalah ....',
        options: [
            'Observasi → Hipotesis → Merumuskan masalah → Eksperimen → Kesimpulan',
            'Observasi → Merumuskan masalah → Hipotesis → Eksperimen → Analisis data → Kesimpulan',
            'Hipotesis → Observasi → Eksperimen → Merumuskan masalah → Kesimpulan',
            'Merumuskan masalah → Eksperimen → Hipotesis → Observasi → Kesimpulan',
            'Eksperimen → Analisis data → Hipotesis → Observasi → Kesimpulan'
        ],
        answer: 1,
        explanation: 'Metode ilmiah diawali dari pengamatan (observasi), perumusan masalah, penyusunan hipotesis (dugaan sementara), pengujian melalui eksperimen, analisis data, lalu penarikan kesimpulan.'
    },
    {
        id: 'KIM-2', no: 2, topic: 'Laporan Ilmiah', level: 'C2', type: 'PG',
        indicator: 'Disajikan tahapan-tahapan yang sudah dikerjakan peneliti, siswa dapat menentukan jenis tahapan dalam laporan ilmiah.',
        stimulus: 'Seorang siswa menuliskan kalimat: "Diduga semakin tinggi konsentrasi larutan HCl, maka semakin cepat laju pembentukan gas hidrogen pada reaksi dengan pita magnesium."',
        question: 'Pernyataan tersebut dalam sistematika laporan ilmiah termasuk bagian ....',
        options: ['Rumusan masalah', 'Hipotesis penelitian', 'Variabel terikat', 'Analisis data', 'Kesimpulan akhir'],
        answer: 1,
        explanation: 'Kalimat dugaan sementara yang bersifat logis dan dapat diuji melalui percobaan merupakan hipotesis penelitian.'
    },
    {
        id: 'KIM-3', no: 3, topic: 'Simbol Bahan Kimia Berbahaya', level: 'C2', type: 'PG',
        indicator: 'Disajikan gambar kemasan bahan kimia, siswa dapat menentukan dan menjelaskan sifat bahan kimia.',
        stimulus: 'Pada botol larutan asam sulfat pekat (H₂SO₄) tertera piktogram berupa gambar cairan menetes dari tabung reaksi ke tangan dan lempeng logam yang tampak berlubang.',
        question: 'Simbol peringatan tersebut menunjukkan bahwa bahan kimia bersifat ....',
        options: ['Mudah meledak (Explosive)', 'Korosif (Corrosive)', 'Oksidator (Oxidizing)', 'Mudah terbakar (Flammable)', 'Radioaktif'],
        answer: 1,
        explanation: 'Gambar cairan yang merusak logam dan jaringan kulit adalah simbol Corrosive (korosif), yang dapat merusak jaringan hidup maupun benda logam.'
    },
    {
        id: 'KIM-4', no: 4, topic: 'Keselamatan Kerja Laboratorium', level: 'C2', type: 'PG',
        indicator: 'Menentukan cara penggunaan bahan kimia yang aman di laboratorium.',
        question: 'Prosedur keselamatan kerja yang wajib dilakukan saat akan mengencerkan asam sulfat pekat (H₂SO₄) di laboratorium adalah ....',
        options: [
            'Menuangkan air suling sedikit demi sedikit ke dalam gelas kimia berisi asam sulfat pekat',
            'Menuangkan asam sulfat pekat perlahan melalui dinding gelas kimia yang sudah berisi air sambil diaduk',
            'Mencampurkan keduanya sekaligus di dalam labu tertutup rapat',
            'Memanaskan asam sulfat pekat terlebih dahulu sebelum ditambah air dingin',
            'Mengukur volume asam pekat dengan pipet mulut agar lebih akurat'
        ],
        answer: 1,
        explanation: 'Pelarutan asam pekat sangat eksotermis. Jika air dituang ke asam pekat, air dapat mendidih seketika dan memercikkan asam. Selalu tuang ASAM ke dalam AIR perlahan.'
    },
    {
        id: 'KIM-5', no: 5, topic: 'Pertolongan Kecelakaan Laboratorium', level: 'C2', type: 'PG',
        indicator: 'Menentukan tindakan pertolongan kecelakaan di laboratorium.',
        question: 'Jika tangan seorang praktikan tidak sengaja terkena percikan larutan NaOH pekat, tindakan pertolongan pertama yang paling tepat adalah ....',
        options: [
            'Mengoleskan pasta gigi atau mentega pada bagian kulit yang terkena',
            'Membilas bagian kulit yang terkena dengan air mengalir yang banyak selama 15–20 menit',
            'Menetralkannya langsung dengan menyiramkan HCl pekat',
            'Membalut luka dengan kain kasa kering tanpa dibilas',
            'Menggosok kulit dengan tisu kering hingga bersih'
        ],
        answer: 1,
        explanation: 'Pertolongan pertama utama saat kulit terkena bahan kimia korosif (asam maupun basa) adalah segera membilasnya di bawah air mengalir sebanyak-banyaknya.'
    },
    {
        id: 'KIM-6', no: 6, topic: 'Perkembangan Model Atom', level: 'C3', type: 'PG',
        indicator: 'Disajikan gambar-gambar sketsa hasil penelitian, siswa dapat menyimpulkan gambar berkait dengan perkembangan model atom.',
        stimulus: 'Dalam percobaan penembakan lempeng emas tipis dengan partikel sinar alfa, sebagian besar sinar alfa diteruskan lurus, sebagian kecil dibelokkan, dan sangat sedikit dipantulkan kembali.',
        question: 'Kesimpulan model atom yang lahir dari hasil eksperimen tersebut adalah ....',
        options: [
            'Atom merupakan bola pejal bermuatan positif dengan elektron tersebar merata (Thomson)',
            'Sebagian besar ruang atom adalah ruang hampa dengan inti atom bermuatan positif sangat kecil dan padat di pusatnya (Rutherford)',
            'Elektron bergerak mengelilingi inti pada lintasan stasioner dengan tingkat energi tertentu (Bohr)',
            'Atom adalah bagian terkecil materi yang tidak dapat dibagi lagi (Dalton)',
            'Kebolehjadian menemukan elektron dinyatakan dalam awan orbital (Mekanika Kuantum)'
        ],
        answer: 1,
        explanation: 'Eksperimen hamburan sinar alfa Ernest Rutherford membuktikan adanya inti atom bermuatan positif yang padat di pusat dan sebagian besar volume atom berupa ruang hampa.'
    },
    {
        id: 'KIM-7', no: 7, topic: 'Notasi Atom (Isotop, Isoton, Isobar)', level: 'C2', type: 'PG',
        indicator: 'Disajikan data notasi atom, siswa dapat menentukan jenis isotop, isoton sesuai dengan jumlah elektron, proton dan neutronnya.',
        stimulus: 'Diketahui notasi empat unsur berikut: ³¹₁₅P, ³²₁₆S, ³²₁₅P, dan ³⁵₁₇Cl.',
        question: 'Pasangan atom yang merupakan isoton adalah ....',
        options: ['³¹₁₅P dan ³²₁₅P', '³¹₁₅P dan ³²₁₆S', '³²₁₆S dan ³²₁₅P', '³²₁₆S dan ³⁵₁₇Cl', '³¹₁₅P dan ³⁵₁₇Cl'],
        answer: 1,
        explanation: 'Isoton adalah atom berbeda unsur yang memiliki jumlah neutron sama. Neutron ³¹₁₅P = 31 − 15 = 16; Neutron ³²₁₆S = 32 − 16 = 16.'
    },
    {
        id: 'KIM-8', no: 8, topic: 'Konfigurasi Elektron Atom', level: 'C2', type: 'PG',
        indicator: 'Disajikan data nomor atom, siswa dapat menentukan konfigurasi elektron atom.',
        question: 'Konfigurasi elektron yang paling tepat untuk atom kromium dengan nomor atom 24 (₂₄Cr) pada keadaan dasar adalah ....',
        options: [
            '[Ar] 4s² 3d⁴',
            '[Ar] 4s¹ 3d⁵',
            '[Ar] 4s² 3d⁶',
            '[Ne] 3s² 3p⁶ 4s² 3d⁴',
            '[Ar] 4s⁰ 3d⁶'
        ],
        answer: 1,
        explanation: 'Berdasarkan aturan kestabilan orbital setengah penuh pada subkulit d, ₂₄Cr memiliki konfigurasi [Ar] 4s¹ 3d⁵ (bukan 4s² 3d⁴).'
    },
    {
        id: 'KIM-9', no: 9, topic: 'Konfigurasi Elektron Ion', level: 'C2', type: 'PG',
        indicator: 'Disajikan data nomor atom, siswa dapat menentukan konfigurasi elektron ion.',
        question: 'Konfigurasi elektron dari ion besi(III), ₂₆Fe³⁺, adalah ....',
        options: [
            '[Ar] 4s² 3d³',
            '[Ar] 4s¹ 3d⁴',
            '[Ar] 3d⁵',
            '[Ar] 4s² 3d⁶',
            '[Ar] 3d⁶'
        ],
        answer: 2,
        explanation: 'Atom netral ₂₆Fe: [Ar] 4s² 3d⁶. Saat melepas 3 elektron membentuk Fe³⁺, elektron dilepas lebih dulu dari kulit terluar (4s²), lalu 1 elektron dari 3d⁶ sehingga tersisa [Ar] 3d⁵.'
    },
    {
        id: 'KIM-10', no: 10, topic: 'Tabel Periodik (Golongan & Periode)', level: 'C3', type: 'PG',
        indicator: 'Disajikan data tabel periodik, siswa dapat menentukan golongan dan periode unsur.',
        question: 'Suatu unsur X memiliki nomor atom 33. Letak unsur X dalam Sistem Periodik Unsur modern adalah ....',
        options: ['Golongan IIIA, Periode 4', 'Golongan VA, Periode 4', 'Golongan VB, Periode 4', 'Golongan VIIA, Periode 3', 'Golongan VA, Periode 3'],
        answer: 1,
        explanation: 'Konfigurasi ₃₃X: [Ar] 4s² 3d¹⁰ 4p³. Kulit terbesar n = 4 (Periode 4). Elektron valensi blok p = 2 + 3 = 5 (Golongan VA).'
    },
    {
        id: 'KIM-11', no: 11, topic: 'Bilangan Kuantum', level: 'C3', type: 'PG',
        indicator: 'Disajikan data orbital subkulit, siswa dapat menentukan nilai bilangan kuantum elektron tertentu dan menentukan golongan/periode.',
        stimulus: 'Elektron terakhir suatu atom netral terletak pada orbital subkulit 3d⁶ (aturan Hund diisi paralel terlebih dahulu: ↑↓ ↑ ↑ ↑ ↑).',
        question: 'Keempat bilangan kuantum elektron terakhir tersebut serta letak golongannya adalah ....',
        options: [
            'n = 3, l = 2, m = −2, s = −½ ; Golongan VIIIB',
            'n = 3, l = 2, m = +2, s = +½ ; Golongan VIB',
            'n = 3, l = 1, m = −1, s = −½ ; Golongan VIIIA',
            'n = 4, l = 2, m = −2, s = −½ ; Golongan VIIIB',
            'n = 3, l = 2, m = 0, s = +½ ; Golongan IVB'
        ],
        answer: 0,
        explanation: 'Subkulit 3d → n = 3, l = 2. Lima kotak orbital m = −2, −1, 0, +1, +2 diisi 5 elektron ke atas (+½), lalu elektron ke-6 berpasangan di kotak pertama (m = −2) dengan spin s = −½. Konfigurasi 4s² 3d⁶ = Golongan VIIIB.'
    },
    {
        id: 'KIM-12', no: 12, topic: 'Notasi Atom (Partikel Dasar Ion)', level: 'C2', type: 'PG',
        indicator: 'Disajikan data notasi ion, siswa dapat menentukan jumlah elektron, proton, dan neutronnya.',
        question: 'Ion sulfida dilambangkan dengan ³²₁₆S²⁻. Jumlah proton, neutron, dan elektron dalam ion tersebut berturut-turut adalah ....',
        options: ['16, 16, 14', '16, 16, 16', '16, 16, 18', '18, 16, 16', '16, 32, 18'],
        answer: 2,
        explanation: 'Proton = Z = 16; Neutron = A − Z = 32 − 16 = 16; Elektron pada ion 2⁻ = 16 + 2 = 18.'
    },
    {
        id: 'KIM-13', no: 13, topic: 'Tabel Periodik (Unsur Transisi)', level: 'C3', type: 'PG',
        indicator: 'Disajikan data konfigurasi/tabel periodik, siswa dapat menentukan golongan, periode, dan sifat unsur.',
        question: 'Unsur dengan konfigurasi elektron [Ar] 4s² 3d¹⁰ 4p⁶ 5s¹ memiliki sifat-sifat berikut, KECUALI ....',
        options: [
            'Terletak pada golongan IA dan periode 5',
            'Termasuk golongan logam alkali yang sangat reaktif',
            'Cenderung membentuk ion bermuatan +1',
            'Memiliki energi ionisasi pertama yang sangat tinggi',
            'Bereaksi hebat dengan air menghasilkan gas hidrogen'
        ],
        answer: 3,
        explanation: 'Unsur tersebut adalah Rubidium (Golongan IA, Periode 5). Logam alkali memiliki energi ionisasi sangat RENDAH sehingga mudah melepas 1 elektron.'
    },
    {
        id: 'KIM-14', no: 14, topic: 'Sifat Unsur Golongan Utama', level: 'C3', type: 'PG',
        indicator: 'Menentukan golongan, periode, dan sifat khas unsur dalam tabel periodik.',
        question: 'Unsur Y berada pada Periode 3 Golongan VIIA. Pernyataan yang tepat tentang unsur Y adalah ....',
        options: [
            'Berupa logam lunak yang dapat diiris dengan pisau',
            'Merupakan gas mulia yang sukar bereaksi dengan unsur lain',
            'Merupakan nonlogam diatomik (Cl₂) yang sangat elektronegatif dan beracun',
            'Memiliki 3 elektron valensi pada kulit terluarnya',
            'Cenderung membentuk kation Y²⁺ saat berikatan ion'
        ],
        answer: 2,
        explanation: 'Periode 3 Golongan VIIA adalah Klorin (₁₇Cl), unsur halogen nonlogam yang membentuk molekul diatomik Cl₂ dan cenderung menarik 1 elektron membentuk Cl⁻.'
    },
    {
        id: 'KIM-15', no: 15, topic: 'Penentuan Letak Unsur dari Ion', level: 'C3', type: 'PG',
        indicator: 'Menentukan golongan dan periode unsur berdasarkan konfigurasi ionnya.',
        question: 'Ion M²⁺ memiliki konfigurasi elektron 1s² 2s² 2p⁶ 3s² 3p⁶. Dalam tabel periodik, atom netral M terletak pada ....',
        options: ['Golongan VIIIA, Periode 3', 'Golongan IIA, Periode 4', 'Golongan IIA, Periode 3', 'Golongan VIA, Periode 3', 'Golongan IIB, Periode 4'],
        answer: 1,
        explanation: 'Ion M²⁺ memiliki 18 elektron, sehingga atom netral M memiliki 18 + 2 = 20 elektron ([Ar] 4s²), yaitu Golongan IIA dan Periode 4 (Kalsium).'
    },
    {
        id: 'KIM-16', no: 16, topic: 'Kecenderungan Jari-jari Atom', level: 'C3', type: 'PG',
        indicator: 'Disajikan data tabel periodik, siswa dapat menentukan kecenderungan sifat dalam satu golongan dan satu periode.',
        question: 'Diketahui unsur-unsur ₁₁Na, ₁₂Mg, ₁₇Cl, dan ₁₉K. Urutan jari-jari atom dari yang TERKECIL hingga TERBESAR adalah ....',
        options: [
            '₁₉K < ₁₁Na < ₁₂Mg < ₁₇Cl',
            '₁₇Cl < ₁₂Mg < ₁₁Na < ₁₉K',
            '₁₂Mg < ₁₁Na < ₁₇Cl < ₁₉K',
            '₁₇Cl < ₁₁Na < ₁₂Mg < ₁₉K',
            '₁₉K < ₁₇Cl < ₁₂Mg < ₁₁Na'
        ],
        answer: 1,
        explanation: 'Dalam satu periode (Periode 3: Na, Mg, Cl), makin ke kanan jari-jari makin kecil (Cl < Mg < Na). Dalam satu golongan (IA: Na, K), makin ke bawah kulit bertambah sehingga jari-jari makin besar (Na < K).'
    },
    {
        id: 'KIM-17', no: 17, topic: 'Kestabilan Konfigurasi & Pembentukan Ion', level: 'C3', type: 'PG',
        indicator: 'Menentukan sifat unsur berdasarkan letaknya pada sistem periodik.',
        question: 'Unsur P (Z = 8) dan unsur Q (Z = 13) berikatan membentuk senyawa ion. Rumus kimia senyawa yang terbentuk adalah ....',
        options: ['PQ', 'P₂Q₃', 'Q₂P₃', 'Q₃P₂', 'QP₂'],
        answer: 2,
        explanation: '₈P (2, 6 → Golongan VIA) cenderung menangkap 2e⁻ menjadi P²⁻. ₁₃Q (2, 8, 3 → Golongan IIIA) cenderung melepas 3e⁻ menjadi Q³⁺. Senyawa netralnya adalah Q₂P₃.'
    },
    {
        id: 'KIM-18', no: 18, topic: 'Unsur Segolongan dalam SPU', level: 'C3', type: 'PG',
        indicator: 'Menentukan pasangan unsur yang memiliki kemiripan sifat (segolongan).',
        question: 'Unsur-unsur di bawah ini yang memiliki kemiripan sifat kimia karena terletak dalam satu golongan yang sama adalah ....',
        options: [
            '₄Be, ₁₂Mg, dan ₂₀Ca',
            '₆C, ₇N, dan ₈O',
            '₁₁Na, ₁₂Mg, dan ₁₃Al',
            '₉F, ₁₀Ne, dan ₁₁Na',
            '₁₅P, ₁₆S, dan ₁₇Cl'
        ],
        answer: 0,
        explanation: '₄Be (2, 2), ₁₂Mg (2, 8, 2), dan ₂₀Ca (2, 8, 8, 2) semuanya memiliki 2 elektron valensi pada blok s sehingga berada pada Golongan IIA.'
    },
    {
        id: 'KIM-19', no: 19, topic: 'Kecenderungan Energi Ionisasi', level: 'C3', type: 'PG',
        indicator: 'Menentukan kecenderungan energi ionisasi dalam satu golongan dan satu periode.',
        question: 'Pernyataan yang benar mengenai kecenderungan energi ionisasi pertama unsur-unsur dalam tabel periodik adalah ....',
        options: [
            'Dari atas ke bawah dalam satu golongan energi ionisasi semakin besar',
            'Dari kiri ke kanan dalam satu periode energi ionisasi cenderung semakin besar karena muatan inti efektif meningkat',
            'Logam alkali (IA) memiliki energi ionisasi paling besar di setiap periodenya',
            'Unsur golongan IIIA memiliki energi ionisasi jauh lebih besar daripada golongan IIA',
            'Energi ionisasi tidak dipengaruhi oleh jarak elektron valensi terhadap inti atom'
        ],
        answer: 1,
        explanation: 'Dalam satu periode dari kiri ke kanan, jumlah kulit tetap sedangkan muatan inti bertambah sehingga tarikan inti terhadap elektron terluar makin kuat dan energi ionisasi cenderung meningkat.'
    },
    {
        id: 'KIM-20', no: 20, topic: 'Kecenderungan Keelektronegatifan', level: 'C3', type: 'PG',
        indicator: 'Menentukan kecenderungan keelektronegatifan dalam tabel periodik.',
        question: 'Di antara unsur-unsur halogen berikut, unsur yang memiliki nilai keelektronegatifan paling besar adalah ....',
        options: ['Fluorin (₉F)', 'Klorin (₁₇Cl)', 'Bromin (₃₅Br)', 'Iodin (₅₃I)', 'Astatin (₈₅At)'],
        answer: 0,
        explanation: 'Keelektronegatifan dalam satu golongan meningkat dari bawah ke atas karena jari-jari atom paling kecil. Fluorin (F) merupakan unsur paling elektronegatif di seluruh tabel periodik.'
    },
    {
        id: 'KIM-21', no: 21, topic: 'Perkembangan Teori Atom (Bohr vs Kuantum)', level: 'C3', type: 'PG',
        indicator: 'Menyimpulkan perkembangan model atom modern.',
        question: 'Perbedaan mendasar antara model atom Niels Bohr dengan model atom Mekanika Kuantum adalah ....',
        options: [
            'Bohr menyatakan atom bermuatan netral, sedangkan Mekanika Kuantum menyatakan atom bermuatan positif',
            'Bohr menggambarkan lintasan elektron berupa orbit lingkaran pasti, sedangkan Mekanika Kuantum menggambarkannya sebagai daerah kebolehjadian (orbital)',
            'Bohr menemukan neutron di dalam inti, sedangkan Mekanika Kuantum menemukan proton',
            'Model Bohr berlaku untuk semua atom berelektron banyak secara eksak',
            'Model Mekanika Kuantum meniadakan keberadaan inti atom'
        ],
        answer: 1,
        explanation: 'Berdasarkan prinsip ketidakpastian Heisenberg dan dualisme gelombang-partikel de Broglie, posisi elektron tidak dapat dipastikan sebagai orbit garis, melainkan berupa awan peluang (orbital).'
    },
    {
        id: 'KIM-22', no: 22, topic: 'Notasi Atom (Benar-Salah)', level: 'C2', type: 'BS',
        indicator: 'Disajikan data notasi atom, siswa dapat menentukan jumlah elektron, proton, dan neutronnya.',
        stimulus: 'Diberikan dua spesi kimia: atom netral ⁴⁰₂₀Ca dan ion ³⁹₁₉K⁺.',
        question: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut!',
        statements: [
            { text: 'Atom ⁴⁰₂₀Ca dan ion ³⁹₁₉K⁺ merupakan pasangan isoton karena sama-sama memiliki 20 neutron.', answer: true },
            { text: 'Jumlah elektron pada ion ³⁹₁₉K⁺ adalah 18 elektron.', answer: true },
            { text: 'Jumlah proton pada atom ⁴⁰₂₀Ca adalah 40 buah.', answer: false },
            { text: 'Atom ⁴⁰₂₀Ca memiliki jumlah elektron valensi sebanyak 2.', answer: true }
        ],
        explanation: 'Neutron Ca = 40−20 = 20; Neutron K⁺ = 39−19 = 20 (isoton). Proton Ca = 20 (bukan 40). Elektron K⁺ = 19−1 = 18.'
    },
    {
        id: 'KIM-23', no: 23, topic: 'Konfigurasi Elektron Atom & Ion', level: 'C2', type: 'PGK',
        indicator: 'Disajikan data nomor atom, siswa dapat menentukan konfigurasi elektron atom ataupun ion.',
        stimulus: 'Diketahui nomor atom unsur: ₇N, ₁₃Al, ₂₀Ca, dan ₂₉Cu.',
        question: 'Pilih semua pernyataan konfigurasi elektron yang BENAR!',
        options: [
            'Ion ₇N³⁻ memiliki konfigurasi 1s² 2s² 2p⁶ (isoelektronik dengan Neon)',
            'Ion ₁₃Al³⁺ memiliki konfigurasi 1s² 2s² 2p⁶',
            'Atom ₂₉Cu memiliki konfigurasi dasar [Ar] 4s¹ 3d¹⁰',
            'Atom ₂₀Ca memiliki elektron valensi 4'
        ],
        answers: [0, 1, 2],
        explanation: 'N³⁻ (10e⁻) dan Al³⁺ (10e⁻) sama-sama 1s² 2s² 2p⁶. ₂₉Cu memenuhi aturan penuh [Ar] 4s¹ 3d¹⁰. ₂₀Ca ([Ar] 4s²) memiliki elektron valensi 2.'
    },
    {
        id: 'KIM-24', no: 24, topic: 'Kecenderungan Sifat Periodik Seperiode', level: 'C3', type: 'BS',
        indicator: 'Disajikan data tabel periodik, siswa dapat menentukan kecenderungan sifat dalam satu periode.',
        stimulus: 'Perhatikan deret unsur Periode 3 berikut: ₁₁Na, ₁₂Mg, ₁₃Al, ₁₄Si, ₁₅P, ₁₆S, ₁₇Cl.',
        question: 'Tentukan Benar atau Salah pernyataan kecenderungan sifat periodik berikut!',
        statements: [
            { text: 'Sifat logam berkurang secara beraturan dari Natrium (Na) menuju Klorin (Cl).', answer: true },
            { text: 'Jari-jari atom Natrium (Na) lebih kecil daripada jari-jari atom Klorin (Cl).', answer: false },
            { text: 'Silikon (Si) merupakan unsur metaloid (semi logam) yang terletak di antara logam dan nonlogam.', answer: true },
            { text: 'Klorin (Cl) memiliki afinitas elektron paling negatif (paling mudah menarik elektron) di antara ketujuh unsur tersebut.', answer: true }
        ],
        explanation: 'Dalam Periode 3 dari kiri ke kanan: sifat logam berkurang, jari-jari atom mengecil (Na terbesar, Cl terkecil), Si adalah metaloid, dan Cl paling mudah menangkap elektron.'
    },
    {
        id: 'KIM-25', no: 25, topic: 'Kecenderungan Sifat Periodik Segolongan', level: 'C3', type: 'BS',
        indicator: 'Disajikan data tabel periodik, siswa dapat menentukan kecenderungan sifat dalam satu golongan.',
        stimulus: 'Perhatikan unsur-unsur Golongan IA (kecuali H): ₃Li, ₁₁Na, ₁₉K, ₃₇Rb.',
        question: 'Tentukan Benar atau Salah pernyataan kecenderungan sifat dalam golongan IA tersebut!',
        statements: [
            { text: 'Jumlah kulit elektron bertambah dari Litium (Li) ke Rubidium (Rb).', answer: true },
            { text: 'Energi ionisasi Rubidium (Rb) lebih besar daripada Litium (Li).', answer: false },
            { text: 'Kereaktifan logam alkali terhadap air meningkat dari atas ke bawah (Li ke Rb).', answer: true },
            { text: 'Semua unsur tersebut memiliki 1 elektron valensi pada subkulit s.', answer: true }
        ],
        explanation: 'Dari atas ke bawah dalam golongan IA, kulit bertambah → jari-jari membesar → tarikan inti melemah → energi ionisasi makin kecil sehingga makin mudah melepas elektron (makin reaktif).'
    }
];

window.QUIZ_BANK.BIO = [
    {
        id: 'BIO-1', no: 1, topic: 'Tingkat Keanekaragaman Gen', level: 'C4', type: 'PG',
        indicator: 'Disajikan kasus variasi tanaman mangga, peserta didik dapat menganalisis tingkat keanekaragaman yang terjadi.',
        stimulus: 'Di kebun percobaan terdapat pohon mangga arumanis, mangga manalagi, mangga gadung, dan mangga golek. Keempatnya memiliki bentuk buah, rasa, dan aroma berbeda tetapi masih dapat disilangkan dan menghasilkan keturunan fertil.',
        question: 'Fenomena variasi pada tanaman mangga tersebut menunjukkan adanya keanekaragaman hayati tingkat ....',
        options: [
            'Jenis, karena nama lokal keempat tanaman tersebut berbeda',
            'Gen, karena terjadi variasi susunan gen dalam satu spesies yang sama (Mangifera indica)',
            'Ekosistem, karena ditanam pada lahan kebun yang berbeda',
            'Genus, karena memiliki marga yang sama tetapi spesies berbeda',
            'Populasi, karena jumlah individu setiap varietas tidak sama'
        ],
        answer: 1,
        explanation: 'Keempat varietas mangga tersebut termasuk dalam satu spesies yang sama (Mangifera indica), sehingga perbedaan sifatnya disebabkan oleh variasi susunan gen (keanekaragaman gen).'
    },
    {
        id: 'BIO-2', no: 2, topic: 'Keanekaragaman Jenis', level: 'C4', type: 'PG',
        indicator: 'Disajikan data beberapa jenis fauna Indonesia, peserta didik dapat menentukan bentuk keanekaragaman berdasarkan perbedaan spesies.',
        stimulus: 'Di Indonesia ditemukan beberapa anggota famili Felidae seperti harimau sumatera (Panthera tigris), macan tutul jawa (Panthera pardus), dan kucing merah kalimantan (Catopuma badia).',
        question: 'Pengelompokan ketiga fauna tersebut menunjukkan keanekaragaman hayati tingkat ....',
        options: ['Gen', 'Jenis (spesies)', 'Ekosistem', 'Varietas', 'Bioma'],
        answer: 1,
        explanation: 'Ketiga hewan berada dalam satu famili (Felidae) tetapi merupakan spesies yang berbeda-beda, sehingga menunjukkan keanekaragaman tingkat jenis.'
    },
    {
        id: 'BIO-3', no: 3, topic: 'Keanekaragaman Ekosistem', level: 'C4', type: 'PG',
        indicator: 'Disajikan ilustrasi ekosistem mangrove dan terumbu karang, peserta didik dapat menganalisis faktor penyebab perbedaan keanekaragaman.',
        stimulus: 'Ekosistem hutan mangrove didominasi tumbuhan bakau berakar napas di perairan payau berlumpur, sedangkan ekosistem terumbu karang berada di perairan laut jernih hangat yang kaya cahaya matahari.',
        question: 'Faktor utama yang menyebabkan terbentuknya kedua ekosistem yang berbeda tersebut adalah ....',
        options: [
            'Perbedaan jenis predator puncak di daratan',
            'Interaksi antara komponen abiotik (salinitas, substrat, penetrasi cahaya) dengan komunitas biotik yang beradaptasi di dalamnya',
            'Mutasi gen yang terjadi serentak pada seluruh ikan laut',
            'Kesamaan garis lintang geografis tanpa pengaruh kondisi fisik perairan',
            'Campur tangan manusia dalam menanam terumbu karang'
        ],
        answer: 1,
        explanation: 'Keanekaragaman ekosistem terbentuk akibat perbedaan kondisi lingkungan abiotik (kadar garam, lumpur vs batu kapur, intensitas cahaya) yang menyeleksi jenis makhluk hidup penyusunnya.'
    },
    {
        id: 'BIO-4', no: 4, topic: 'Konservasi In Situ dan Ex Situ', level: 'C5', type: 'PG',
        indicator: 'Disajikan kasus penurunan populasi satwa endemik, peserta didik dapat menentukan strategi konservasi yang tepat.',
        stimulus: 'Populasi jalak bali (Leucopsar rothschildi) di habitat aslinya menurun drastis akibat perburuan liar, sehingga sebagian individu ditangkarkan di kebun binatang dan taman burung sebelum dilepasliarkan kembali.',
        question: 'Upaya penangkaran jalak bali di luar habitat aslinya tersebut termasuk pelestarian secara ....',
        options: [
            'In situ, karena dilakukan di dalam kawasan cagar alam',
            'Ex situ, karena memelihara dan mengembangbiakkan satwa di luar habitat alaminya',
            'In situ, karena bertujuan mengembalikan satwa ke alam',
            'Suaka margasatwa alami',
            'Taman nasional perairan'
        ],
        answer: 1,
        explanation: 'Pelestarian di luar habitat asli (kebun binatang, taman safari, kebun raya, bank sperma) disebut konservasi ex situ, sedangkan di dalam habitat asli disebut in situ.'
    },
    {
        id: 'BIO-5', no: 5, topic: 'Dasar Klasifikasi Makhluk Hidup', level: 'C4', type: 'PG',
        indicator: 'Disajikan karakteristik beberapa organisme, peserta didik dapat menentukan dasar pengelompokan yang paling tepat.',
        stimulus: 'Seorang siswa mengelompokkan bayam, kangkung, dan sawi ke dalam kelompok "sayuran", sedangkan mawar, melati, dan anggrek ke dalam kelompok "tanaman hias".',
        question: 'Sistem klasifikasi yang digunakan siswa tersebut adalah sistem ....',
        options: [
            'Filogenetik, berdasarkan sejarah evolusi',
            'Alami, berdasarkan persamaan morfologi bunga',
            'Artifisial (buatan), berdasarkan manfaat atau kegunaannya bagi manusia',
            'Kladistik, berdasarkan urutan basa DNA',
            'Biokimia, berdasarkan kandungan enzim'
        ],
        answer: 2,
        explanation: 'Klasifikasi sistem artifisial (buatan) mengelompokkan makhluk hidup berdasarkan tujuan praktis seperti kegunaan, habitat, atau ciri morfologi sederhana.'
    },
    {
        id: 'BIO-6', no: 6, topic: 'Tata Nama Binomial Nomenklatur', level: 'C5', type: 'PG',
        indicator: 'Disajikan beberapa nama ilmiah, peserta didik dapat mengevaluasi penulisan nama ilmiah sesuai kaidah binomial nomenklatur.',
        question: 'Penulisan nama ilmiah tanaman padi yang benar sesuai aturan tata nama ganda (Binomial Nomenklatur) adalah ....',
        options: [
            'oryza sativa',
            'Oryza Sativa',
            'Oryza sativa (dicetak miring atau digarisbawahi terpisah)',
            'ORYZA SATIVA',
            'Oryza_sativa'
        ],
        answer: 2,
        explanation: 'Aturan Binomial Nomenklatur: terdiri dari 2 kata bahasa Latin; kata pertama (genus) diawali huruf kapital, kata kedua (penunjuk spesies) huruf kecil seluruhnya, dan dicetak miring atau digarisbawahi secara terpisah.'
    },
    {
        id: 'BIO-7', no: 7, topic: 'Ciri-ciri Virus', level: 'C3', type: 'PG',
        indicator: 'Disajikan beberapa pernyataan tentang ciri mikroorganisme, murid dapat menentukan beberapa ciri virus.',
        stimulus: 'Perhatikan ciri-ciri agen biologis berikut:<br>1) Bersifat aseluler (tidak memiliki sitoplasma dan organel sel)<br>2) Memiliki dinding sel dari peptidoglikan<br>3) Hanya memiliki satu jenis asam nukleat (DNA saja atau RNA saja)<br>4) Dapat dikristalkan dan hanya bereplikasi di dalam sel hidup',
        question: 'Ciri-ciri yang dimiliki oleh virus ditunjukkan oleh nomor ....',
        options: ['1, 2, dan 3', '1, 3, dan 4', '2, 3, dan 4', '1 dan 2 saja', '2 dan 4 saja'],
        answer: 1,
        explanation: 'Virus bersifat aseluler, memiliki DNA atau RNA saja (tidak keduanya), dapat dikristalkan, dan parasit obligat intraseluler (1, 3, 4). Peptidoglikan dimiliki oleh bakteri.'
    },
    {
        id: 'BIO-8', no: 8, topic: 'Bagian Tubuh Virus', level: 'C2', type: 'PG',
        indicator: 'Disajikan suatu pernyataan, murid dapat menjelaskan nama bagian yang ditunjuk.',
        question: 'Selubung protein yang membungkus materi genetik virus dan tersusun atas subunit-subunit kapsomer disebut ....',
        options: ['Sampul lipid (envelope)', 'Kapsid', 'Virion', 'Profag', 'Mesosom'],
        answer: 1,
        explanation: 'Kapsid adalah selubung protein pelindung asam nukleat virus yang tersusun atas unit-unit protein yang disebut kapsomer.'
    },
    {
        id: 'BIO-9', no: 9, topic: 'Struktur Tubuh Bakteriofage', level: 'C4', type: 'PG',
        indicator: 'Disajikan gambar struktur bakteriofage, murid dapat menganalisis nama bagian yang ditunjuk.',
        stimulus: 'Pada bagian bawah struktur bakteriofage T4 terdapat struktur mirip kaki-kaki halus yang menempel pertama kali pada reseptor dinding sel bakteri Escherichia coli.',
        question: 'Nama bagian tersebut beserta fungsinya yang tepat adalah ....',
        options: [
            'Kapsid — menyimpan materi genetik DNA',
            'Serabut ekor — mengenali reseptor dan melekatkan tubuh virus pada sel inang',
            'Leher — menyintesis protein virus baru',
            'Selubung ekor — menggandakan RNA virus',
            'Lempeng dasar — menghasilkan energi ATP untuk bergerak'
        ],
        answer: 1,
        explanation: 'Serabut ekor (tail fibers) berfungsi mengenali reseptor spesifik pada permukaan sel bakteri inang pada tahap adsorpsi.'
    },
    {
        id: 'BIO-10', no: 10, topic: 'Urutan Daur Litik', level: 'C4', type: 'PG',
        indicator: 'Disajikan gambar daur hidup perkembangan virus, murid dapat menganalisis urutan daur litik.',
        question: 'Urutan tahapan replikasi virus pada daur litik yang benar dari awal hingga akhir adalah ....',
        options: [
            'Adsorpsi → Penetrasi → Sintesis → Perakitan → Lisis',
            'Penetrasi → Adsorpsi → Perakitan → Sintesis → Lisis',
            'Adsorpsi → Penggabungan → Pembelahan → Sintesis → Lisis',
            'Sintesis → Penetrasi → Adsorpsi → Lisis → Perakitan',
            'Adsorpsi → Sintesis → Penetrasi → Perakitan → Lisis'
        ],
        answer: 0,
        explanation: 'Daur litik berlangsung melalui 5 tahap berurutan: Adsorpsi (penempelan), Penetrasi/Injeksi (masuknya asam nukleat), Sintesis/Eklifase (pembentukan komponen virus), Perakitan (assembling), dan Lisis (pecahnya sel inang).'
    },
    {
        id: 'BIO-11', no: 11, topic: 'Fase pada Siklus Litik', level: 'C5', type: 'PG',
        indicator: 'Disajikan gambar replikasi virus, murid dapat menafsirkan nama fase pada bagian yang ditunjuk.',
        stimulus: 'Pada fase ini, DNA virus menghancurkan DNA bakteri inang dan mengambil alih mesin sintesis protein sel untuk memproduksi kapsid, ekor, serta menggandakan DNA virus.',
        question: 'Fase siklus litik yang sedang berlangsung tersebut adalah ....',
        options: ['Adsorpsi', 'Penetrasi', 'Sintesis (Eklifase)', 'Perakitan', 'Lisis'],
        answer: 2,
        explanation: 'Pembentukan bagian-bagian tubuh virus baru menggunakan organel dan enzim sel inang terjadi pada tahap Sintesis (Eklifase).'
    },
    {
        id: 'BIO-12', no: 12, topic: 'Daur Lisogenik', level: 'C5', type: 'PG',
        indicator: 'Disajikan beberapa pernyataan tentang tahap reproduksi bakteriofage, murid dapat memilih tahap pada daur lisogenik.',
        question: 'Peristiwa yang membedakan daur lisogenik dengan daur litik pada reproduksi bakteriofage adalah ....',
        options: [
            'Terjadinya tahap adsorpsi pada dinding sel bakteri',
            'DNA virus menyisip ke dalam kromosom bakteri membentuk profag dan ikut membelah tanpa melisiskan sel inang',
            'Dihasilkannya ratusan virion baru secara langsung',
            'Virus menggunakan enzim lisozim untuk memecah sel inang seketika',
            'Tidak melibatkan asam nukleat virus sama sekali'
        ],
        answer: 1,
        explanation: 'Pada daur lisogenik, terjadi fase penggabungan DNA virus dengan kromosom inang membentuk profag, sehingga setiap sel bakteri membelah, DNA virus ikut terwariskan.'
    },
    {
        id: 'BIO-13', no: 13, topic: 'Karakteristik Bakteri', level: 'C2', type: 'PG',
        indicator: 'Disajikan beberapa pernyataan terkait karakteristik individu, siswa dapat menyebutkan karakteristik bakteri secara benar.',
        question: 'Ciri utama yang membedakan sel bakteri (Prokariota) dari sel tumbuhan maupun jamur (Eukariota) adalah ....',
        options: [
            'Tidak memiliki materi genetik DNA',
            'Tidak memiliki membran inti sel (nukleoid) dan organel bermembran ganda',
            'Tidak memiliki ribosom untuk sintesis protein',
            'Selalu bersifat autotrof karena memiliki kloroplas sejati',
            'Tidak memiliki membran plasma'
        ],
        answer: 1,
        explanation: 'Bakteri bersifat prokariotik: materi genetiknya berada di daerah nukleoid tanpa dibungkus membran inti serta tidak memiliki organel bermembran seperti mitokondria atau kloroplas.'
    },
    {
        id: 'BIO-14', no: 14, topic: 'Bakteri Purba (Archaebacteria)', level: 'C1', type: 'PG',
        indicator: 'Disajikan fakta tentang karakteristik bakteri purba, siswa dapat menyebutkan dengan benar karakter yang dimaksud.',
        stimulus: 'Mikroorganisme ini ditemukan hidup subur di sumber air panas kawah gunung berapi dengan suhu di atas 85°C dan pH sangat asam, serta dinding selnya tidak mengandung peptidoglikan.',
        question: 'Kelompok mikroorganisme tersebut termasuk dalam kingdom/domain ....',
        options: ['Eubacteria (Cyanobacteria)', 'Archaebacteria (Termoasidofil)', 'Protista mirip jamur', 'Fungi (Ascomycota)', 'Bakteri Gram positif'],
        answer: 1,
        explanation: 'Archaebacteria adalah prokariota purba tanpa peptidoglikan yang hidup di habitat ekstrem (metanogen, halofil ekstrem, dan termoasidofil).'
    },
    {
        id: 'BIO-15', no: 15, topic: 'Peranan Bakteri', level: 'C2', type: 'PG',
        indicator: 'Disajikan fakta tentang peranan bakteri, siswa dapat menyebutkan peranan yang dimaksud.',
        question: 'Bakteri Rhizobium leguminosarum yang bersimbiosis pada bintil akar tanaman kacang-kacangan berperan penting dalam bidang pertanian karena mampu ....',
        options: [
            'Menguraikan selulosa menjadi nata de coco',
            'Menambat (memfiksasi) nitrogen bebas dari udara menjadi senyawa nitrat yang menyuburkan tanah',
            'Menghasilkan antibiotik streptomisin untuk membasmi hama',
            'Mengubah alkohol menjadi asam cuka',
            'Menyebabkan penyakit layu pada tanaman tomat'
        ],
        answer: 1,
        explanation: 'Rhizobium bersimbiosis mutualisme dengan akar polong-polongan (Leguminosae) untuk mengikat N₂ bebas di atmosfer menjadi bentuk yang dapat diserap tumbuhan.'
    },
    {
        id: 'BIO-16', no: 16, topic: 'Struktur Bakteri', level: 'C3', type: 'PG',
        indicator: 'Disajikan data hasil pengamatan tentang struktur bakteri, siswa dapat menentukan karakter bakteri dengan benar.',
        stimulus: 'Beberapa spesies bakteri seperti Bacillus dan Clostridium mampu membentuk struktur berdinding tebal dan tahan panas/kekeringan saat kondisi lingkungan memburuk.',
        question: 'Struktur pertahanan diri yang dibentuk bakteri tersebut dinamakan ....',
        options: ['Kapsul', 'Endospora', 'Plasmid', 'Pili', 'Klorosom'],
        answer: 1,
        explanation: 'Endospora adalah bentuk istirahat (dorman) berdinding sangat tebal yang melindungi materi genetik bakteri dari suhu ekstrem, kekeringan, dan zat kimia.'
    },
    {
        id: 'BIO-17', no: 17, topic: 'Dinding Sel Bakteri (Gram Positif & Negatif)', level: 'C3', type: 'PG',
        indicator: 'Disajikan data tentang bakteri berdasarkan lapisan dinding selnya, siswa dapat menentukan dengan benar ciri bakteri berdasarkan lapisan dinding selnya.',
        question: 'Bakteri Gram negatif tampak berwarna merah muda pada pewarnaan Gram karena ....',
        options: [
            'Memiliki lapisan peptidoglikan yang sangat tebal sehingga menahan zat warna kristal violet',
            'Memiliki lapisan peptidoglikan tipis yang diapit membran luar lipopolisakarida sehingga kristal violet luntur saat dicuci alkohol',
            'Sama sekali tidak memiliki dinding sel maupun membran plasma',
            'Mengandung pigmen fikoeritrin yang berwarna merah',
            'Tidak dapat menyerap zat warna safranin'
        ],
        answer: 1,
        explanation: 'Bakteri Gram negatif berdinding peptidoglikan tipis dengan lapisan luar lipopolisakarida (LPS), sehingga warna ungu luntur dan menyerap warna merah safranin.'
    },
    {
        id: 'BIO-18', no: 18, topic: 'Bentuk Bakteri', level: 'C2', type: 'PG',
        indicator: 'Disajikan gambar bakteri, siswa dapat menyebutkan dengan benar bakteri yang dimaksud.',
        stimulus: 'Hasil pengamatan mikroskop menunjukkan sel-sel bakteri berbentuk bulat (kokus) yang tersusun bergerombol tidak beraturan menyerupai buah anggur.',
        question: 'Berdasarkan bentuk dan susunan koloninya, bakteri tersebut tergolong ....',
        options: ['Streptococcus', 'Staphylococcus', 'Diplobacillus', 'Sarcina', 'Spirillum'],
        answer: 1,
        explanation: 'Kokus bergerombol seperti buah anggur disebut Staphylococcus; berantai disebut Streptococcus; kubus 8 sel disebut Sarcina.'
    },
    {
        id: 'BIO-19', no: 19, topic: 'Kladogram dan Persamaan Ciri', level: 'C6', type: 'PGK',
        indicator: 'Disajikan karakteristik beberapa hewan, peserta didik dapat menganalisis hubungan kekerabatan berdasarkan ciri yang dimiliki.',
        stimulus: 'Data ciri turunan empat hewan:<br>• Ikan mas: tulang belakang<br>• Katak: tulang belakang, 4 tungkai<br>• Kadal: tulang belakang, 4 tungkai, telur amniotik<br>• Kelinci: tulang belakang, 4 tungkai, telur amniotik, rambut & kelenjar susu',
        question: 'Pilih semua kesimpulan hubungan kekerabatan yang BENAR berdasarkan data kladogram tersebut!',
        options: [
            'Kadal memiliki kekerabatan evolusioner lebih dekat dengan kelinci daripada dengan katak',
            'Tulang belakang merupakan ciri leluhur bersama (plesiomorfi) bagi keempat hewan tersebut',
            'Rambut dan kelenjar susu merupakan ciri turunan khusus yang memisahkan kelinci dari kadal',
            'Ikan mas dan katak memiliki telur amniotik sebagai ciri bersama'
        ],
        answers: [0, 1, 2],
        explanation: 'Kadal dan kelinci berbagi ciri turunan bersama berupa telur amniotik (amniota), sehingga berkerabat lebih dekat dibanding dengan katak (amfibi).'
    },
    {
        id: 'BIO-20', no: 20, topic: 'Peranan Virus (Penyakit pada Hewan)', level: 'C5', type: 'PGK',
        indicator: 'Disajikan beberapa daftar penyakit, murid dapat menafsirkan dua penyakit pada hewan karena virus.',
        question: 'Pilih semua penyakit pada HEWAN yang disebabkan oleh infeksi virus!',
        options: [
            'Tetelo / Newcastle Disease (NCD) pada unggas',
            'Penyakit Mulut dan Kuku (PMK / FMD) pada sapi dan kambing',
            'Antraks pada sapi (disebabkan Bacillus anthracis)',
            'Rabies pada anjing dan mamalia'
        ],
        answers: [0, 1, 3],
        explanation: 'NCD (Paramyxovirus), PMK (Aphthovirus), dan Rabies (Lyssavirus) disebabkan virus. Antraks disebabkan bakteri Bacillus anthracis.'
    },
    {
        id: 'BIO-21', no: 21, topic: 'Parameter Pencemaran oleh Bakteri', level: 'C3', type: 'PGK',
        indicator: 'Disajikan data hasil pengamatan suatu lingkungan, siswa dapat menentukan parameter pencemaran.',
        stimulus: 'Uji kualitas air sungai di dekat permukiman padat menunjukkan tingginya jumlah bakteri Escherichia coli (Coliform) per 100 mL sampel air.',
        question: 'Pilih semua kesimpulan yang BENAR mengenai parameter biologis pencemaran air tersebut!',
        options: [
            'Tingginya Escherichia coli menjadi indikator bahwa air telah tercemar limbah tinja manusia/hewan',
            'Air tersebut berisiko tinggi mengandung bakteri patogen saluran pencernaan seperti Salmonella typhi dan Vibrio cholerae',
            'Air tersebut aman langsung diminum tanpa dimasak karena E. coli adalah bakteri fotosintetik',
            'Pengolahan limbah domestik (septic tank) yang layak diperlukan untuk menurunkan pencemaran biologis'
        ],
        answers: [0, 1, 3],
        explanation: 'Bakteri Coliform/E. coli digunakan sebagai bioindikator kontaminasi feses dan potensi keberadaan patogen penyebab diare/tifus.'
    },
    {
        id: 'BIO-22', no: 22, topic: 'Identifikasi dan Klasifikasi', level: 'C5', type: 'BS',
        indicator: 'Disajikan kasus pengamatan organisme di lingkungan sekolah, peserta didik dapat menilai kebenaran pernyataan berdasarkan ciri organisme.',
        stimulus: 'Di taman sekolah ditemukan dua organisme: Organisme A (memiliki klorofil, dinding sel selulosa, tidak berpindah tempat) dan Organisme B (tidak berklorofil, dinding sel kitin, menyerap zat organik dari kayu lapuk).',
        question: 'Tentukan Benar atau Salah pernyataan klasifikasi berikut!',
        statements: [
            { text: 'Organisme A termasuk Kingdom Plantae karena bersifat fotoautotrof dan berdinding selulosa.', answer: true },
            { text: 'Organisme B termasuk Kingdom Fungi karena heterotrof saprofit dengan dinding sel kitin.', answer: true },
            { text: 'Organisme B dapat dikelompokkan ke dalam tumbuhan tingkat rendah karena tidak bergerak aktif.', answer: false },
            { text: 'Keduanya termasuk organisme eukariotik karena memiliki membran inti sel.', answer: true }
        ],
        explanation: 'Fungi dipisahkan dari Plantae karena tidak berklorofil, heterotrof, dan dinding selnya tersusun dari zat kitin (bukan selulosa).'
    },
    {
        id: 'BIO-23', no: 23, topic: 'Ciri dan Media Perkembangbiakan Virus', level: 'C4', type: 'BS',
        indicator: 'Disajikan suatu wacana, murid dapat mengorelasikan ciri dan media perkembangbiakan virus yang benar.',
        stimulus: 'Sebuah tim peneliti ingin membiakkan virus influenza di laboratorium untuk pembuatan vaksin.',
        question: 'Evaluasi kebenaran pernyataan mengenai media pembiakan virus berikut!',
        statements: [
            { text: 'Virus dapat dikultur pada medium agar-agar bernutrisi tinggi (nutrient agar) seperti halnya bakteri.', answer: false },
            { text: 'Telur ayam berembrio yang masih hidup dapat digunakan sebagai media kultur virus.', answer: true },
            { text: 'Virus membutuhkan ribosom, ATP, dan enzim milik sel hidup untuk memperbanyak diri.', answer: true },
            { text: 'Di luar sel inang, virus tidak menunjukkan aktivitas metabolisme maupun pembelahan.', answer: true }
        ],
        explanation: 'Virus tidak dapat tumbuh di medium agar mati karena tidak punya organel metabolisme. Virus hanya bisa dikultur pada jaringan/sel hidup seperti embrio ayam atau kultur sel hewan.'
    },
    {
        id: 'BIO-24', no: 24, topic: 'Fungsi Alat pada Bakteri', level: 'C3', type: 'BS',
        indicator: 'Disajikan gambar bakteri secara lengkap, siswa dapat menentukan fungsi alat pada bakteri sesuai gambar.',
        stimulus: 'Struktur sel bakteri lengkap meliputi flagela, pili (fimbriae), plasmid, dan kapsul.',
        question: 'Tentukan Benar atau Salah fungsi struktur tubuh bakteri berikut!',
        statements: [
            { text: 'Flagela berfungsi sebagai alat gerak bakteri menuju atau menjauhi rangsangan kimia.', answer: true },
            { text: 'Pili seks berperan sebagai jembatan penghubung saat terjadi transfer materi genetik (konjugasi).', answer: true },
            { text: 'Plasmid adalah DNA sirkuler kecil di luar kromosom utama yang sering membawa gen resistensi antibiotik.', answer: true },
            { text: 'Kapsul berfungsi sebagai tempat berlangsungnya respirasi seluler penghasil ATP.', answer: false }
        ],
        explanation: 'Respirasi seluler pada bakteri berlangsung pada lipatan membran plasma (mesosom), sedangkan kapsul berfungsi melindungi sel dari fagositosis dan kekeringan.'
    }
];

window.QUIZ_BANK.MTK = [
    {
        id: 'MTK-1', no: 1, topic: 'Definisi Eksponen', level: 'L1', type: 'PG',
        indicator: 'Disajikan pernyataan tentang definisi eksponen, murid dapat menentukan definisi eksponen dengan benar.',
        question: 'Untuk setiap bilangan real a dan bilangan bulat positif n, bentuk pangkat aⁿ didefinisikan sebagai ....',
        options: [
            'a + a + a + ... + a (sebanyak n suku)',
            'a × a × a × ... × a (sebanyak n faktor)',
            'n × n × n × ... × n (sebanyak a faktor)',
            'a × n',
            'a dibagi n sebanyak n kali'
        ],
        answer: 1,
        explanation: 'Definisi bilangan berpangkat bulat positif: aⁿ adalah perkalian berulang bilangan pokok (basis) a sebanyak n faktor.'
    },
    {
        id: 'MTK-2', no: 2, topic: 'Logaritma Sederhana', level: 'L3', type: 'PG',
        indicator: 'Disajikan suatu bentuk logaritma sederhana, murid dapat menentukan nilainya dengan benar.',
        question: 'Nilai dari ²log 24 + ²log 12 − ²log 9 adalah ....',
        options: ['3', '4', '5', '6', '8'],
        answer: 2,
        explanation: '²log ((24 × 12) / 9) = ²log (288 / 9) = ²log 32 = ²log (2⁵) = 5.'
    },
    {
        id: 'MTK-3', no: 3, topic: 'Operasi Aljabar pada Eksponen', level: 'L3', type: 'PG',
        indicator: 'Disajikan suatu bentuk operasi aljabar pada eksponen, murid dapat menentukan nilainya dengan benar.',
        question: 'Jika a = 8 dan b = 9, maka nilai dari (a^(2/3) · b^(−1/2)) / (a^(−1/3) · b^(1/2)) adalah ....',
        options: ['4/9', '8/9', '9/8', '8', '72'],
        answer: 1,
        explanation: 'Sederhanakan pangkat: a^(2/3 − (−1/3)) · b^(−1/2 − 1/2) = a¹ · b⁻¹ = a / b = 8 / 9.'
    },
    {
        id: 'MTK-4', no: 4, topic: 'Penerapan Eksponen (Larva Lalat)', level: 'L3', type: 'PG',
        indicator: 'Disajikan narasi tentang perkembangbiakan larva lalat yang mengikuti bentuk eksponen tertentu, murid dapat menentukan jumlah larva setelah kurun waktu tertentu dengan benar.',
        stimulus: 'Jumlah larva lalat pada suatu media tumbuh mengikuti fungsi N(t) = 50 · 2^(t/3), dengan t adalah waktu pengamatan dalam hari.',
        question: 'Banyak larva lalat setelah 12 hari pengamatan adalah ....',
        options: ['200 ekor', '400 ekor', '800 ekor', '1.600 ekor', '3.200 ekor'],
        answer: 2,
        explanation: 'Substitusi t = 12: N(12) = 50 · 2^(12/3) = 50 · 2⁴ = 50 × 16 = 800 ekor.'
    },
    {
        id: 'MTK-5', no: 5, topic: 'Grafik Fungsi Eksponen', level: 'L1', type: 'PG',
        indicator: 'Menentukan nilai fungsi dari grafik fungsi eksponen yang melalui suatu titik.',
        stimulus: 'Grafik fungsi eksponen f(x) = k · 3ˣ melalui titik koordinat (2, 18).',
        question: 'Nilai dari f(4) adalah ....',
        options: ['54', '81', '108', '162', '243'],
        answer: 3,
        explanation: 'Melalui (2, 18) → 18 = k · 3² → 18 = 9k → k = 2. Maka f(x) = 2 · 3ˣ, sehingga f(4) = 2 · 3⁴ = 2 × 81 = 162.'
    },
    {
        id: 'MTK-6', no: 6, topic: 'Masalah Kontekstual Pertumbuhan Eksponensial', level: 'L3', type: 'PG',
        indicator: 'Menentukan model dan jumlah pertumbuhan eksponensial dengan periode lebih dari satu satuan waktu pada soal literasi.',
        stimulus: 'Suatu koloni bakteri membelah diri menjadi 3 kali lipat setiap 20 menit. Pada pukul 08.00 WIB terdapat 40 sel bakteri.',
        question: 'Banyak sel bakteri pada pukul 09.20 WIB adalah ....',
        options: ['360 sel', '1.080 sel', '3.240 sel', '9.720 sel', '29.160 sel'],
        answer: 2,
        explanation: 'Dari 08.00 ke 09.20 = 80 menit. Banyak periode pembelahan n = 80 / 20 = 4 kali. Jumlah akhir = 40 × 3⁴ = 40 × 81 = 3.240 sel.'
    },
    {
        id: 'MTK-7', no: 7, topic: 'Persamaan Eksponen (Penyamaan Basis)', level: 'L2', type: 'PG',
        indicator: 'Menyelesaikan persamaan eksponen dengan basis berbeda melalui penyamaan basis.',
        question: 'Nilai x yang memenuhi persamaan eksponen 9^(2x − 1) = 27^(x + 2) adalah ....',
        options: ['4', '6', '8', '10', '12'],
        answer: 2,
        explanation: 'Ubah ke basis 3: (3²)^(2x − 1) = (3³)^(x + 2) → 3^(4x − 2) = 3^(3x + 6) → 4x − 2 = 3x + 6 → x = 8.'
    },
    {
        id: 'MTK-8', no: 8, topic: 'Perbandingan Trigonometri Sudut Lancip', level: 'L2', type: 'PG',
        indicator: 'Mengaplikasikan perbandingan trigonometri (sinus, cosinus, tangen) dari sudut lancip.',
        stimulus: 'Diketahui segitiga siku-siku dengan panjang sisi miring 13 cm dan panjang sisi di depan sudut lancip θ adalah 5 cm.',
        question: 'Nilai dari cos θ + tan θ adalah ....',
        options: ['17/13', '12/13 + 5/12', '209/156', '169/156', '60/169'],
        answer: 2,
        explanation: 'Sisi samping = √(13² − 5²) = 12 cm. cos θ = 12/13 dan tan θ = 5/12. cos θ + tan θ = 12/13 + 5/12 = (144 + 65)/156 = 209/156.'
    },
    {
        id: 'MTK-9', no: 9, topic: 'Perbandingan Trigonometri Kuadran I', level: 'L2', type: 'PG',
        indicator: 'Diketahui nilai perbandingan suatu tangen yang terletak pada kuadran I, murid dapat menentukan nilai perbandingan yang lain.',
        question: 'Diketahui tan α = ¾ dengan α merupakan sudut lancip di kuadran I. Nilai dari sin α · cos α adalah ....',
        options: ['7/25', '12/25', '16/25', '24/25', '3/5'],
        answer: 1,
        explanation: 'tan α = depan/samping = 3/4 → miring = √(3² + 4²) = 5. Maka sin α = 3/5 dan cos α = 4/5. sin α · cos α = (3/5)(4/5) = 12/25.'
    },
    {
        id: 'MTK-10', no: 10, topic: 'Sudut pada Jam', level: 'L2', type: 'PG',
        indicator: 'Disajikan suatu waktu dalam jam, murid dapat menentukan besar sudut pada jam.',
        question: 'Besar sudut terkecil yang dibentuk oleh jarum pendek dan jarum panjang pada pukul 04.00 tepat adalah ....',
        options: ['60°', '90°', '120°', '150°', '240°'],
        answer: 2,
        explanation: 'Setiap 1 angka pada jam = 360° / 12 = 30°. Pada pukul 04.00, jarum berjarak 4 angka = 4 × 30° = 120°.'
    },
    {
        id: 'MTK-11', no: 11, topic: 'Sudut Elevasi & Operasi Eksponen', level: 'L3', type: 'PGK',
        indicator: 'Disajikan masalah kontekstual sudut elevasi dan bentuk eksponen, murid dapat menentukan nilai perbandingan dengan benar.',
        stimulus: 'Seorang siswa berdiri sejauh 12√3 meter dari kaki tiang bendera dan melihat puncak tiang dengan sudut elevasi 30° (tinggi mata pengamat 1,5 m).',
        question: 'Pilih semua pernyataan yang BENAR dari situasi tersebut!',
        options: [
            'Tinggi tiang di atas garis pandang mata siswa adalah 12 meter',
            'Tinggi total tiang bendera dari tanah adalah 13,5 meter',
            'Nilai tan 30° adalah √3',
            'Perbandingan 2⁵ : 4² bernilai sama dengan 2¹'
        ],
        answers: [0, 1, 3],
        explanation: 'tan 30° = y / (12√3) → 1/√3 = y / (12√3) → y = 12 m. Tinggi tiang = 12 + 1,5 = 13,5 m. Selain itu 2⁵ / (2²)² = 2⁵ / 2⁴ = 2¹.'
    },
    {
        id: 'MTK-12', no: 12, topic: 'Penyusutan Nilai Barang Eksponensial', level: 'L2', type: 'PGK',
        indicator: 'Menganalisis model penyusutan nilai barang dan menentukan semua pernyataan yang benar.',
        stimulus: 'Harga beli sebuah mesin produksi adalah Rp80.000.000,00. Setiap tahun nilai jualnya menyusut 20% dari nilai tahun sebelumnya.',
        question: 'Pilih semua pernyataan yang BENAR mengenai model penyusutan mesin tersebut!',
        options: [
            'Model nilai mesin setelah t tahun adalah V(t) = 80.000.000 · (0,8)ᵗ',
            'Nilai mesin setelah 1 tahun adalah Rp64.000.000,00',
            'Nilai mesin setelah 2 tahun adalah Rp51.200.000,00',
            'Setelah 5 tahun nilai mesin pasti menjadi tepat Rp0,00'
        ],
        answers: [0, 1, 2],
        explanation: 'Faktor peluruhan = 1 − 0,20 = 0,8. V(1) = 80 jt × 0,8 = 64 jt; V(2) = 64 jt × 0,8 = 51,2 jt. Fungsi eksponen tidak pernah mencapai 0.'
    },
    {
        id: 'MTK-13', no: 13, topic: 'Persamaan Eksponen', level: 'L2', type: 'PGK',
        indicator: 'Menentukan semua persamaan eksponen yang mempunyai penyelesaian tertentu.',
        question: 'Pilih semua persamaan eksponen yang memiliki penyelesaian x = 3!',
        options: [
            '2^(2x − 1) = 32',
            '5^(x² − 9) = 1',
            '3^(x + 1) = 27',
            '(1/2)^(x − 1) = 1/4'
        ],
        answers: [0, 1, 3],
        explanation: '1) 2^(2(3)−1) = 2⁵ = 32 (Benar). 2) 5^(9−9) = 5⁰ = 1 (Benar). 3) 3^(3+1) = 81 ≠ 27 (Salah). 4) (1/2)² = 1/4 (Benar).'
    },
    {
        id: 'MTK-14', no: 14, topic: 'Perbandingan Trigonometri Segitiga ABC', level: 'L3', type: 'PGK',
        indicator: 'Disajikan △ABC siku-siku di C, murid dapat menentukan dua pernyataan yang bernilai benar.',
        stimulus: 'Diketahui △ABC siku-siku di titik C dengan panjang sisi AC = 8 cm dan BC = 15 cm.',
        question: 'Pilih pernyataan perbandingan trigonometri yang BENAR pada △ABC!',
        options: [
            'Panjang sisi miring AB adalah 17 cm',
            'Nilai sin A = 15/17',
            'Nilai cos B = 15/17',
            'Nilai tan A = 8/15'
        ],
        answers: [0, 1, 2],
        explanation: 'AB = √(8² + 15²) = 17 cm. Sisi depan sudut A adalah BC = 15, samping A adalah AC = 8 → sin A = 15/17, cos B = 15/17, dan tan A = 15/8.'
    },
    {
        id: 'MTK-15', no: 15, topic: 'Persegi Berimpit Segitiga Siku-siku', level: 'L3', type: 'PGK',
        indicator: 'Disajikan gambar dua bidang (persegi dan segitiga siku-siku) yang berimpit di satu sisi, murid dapat menentukan pernyataan yang salah.',
        stimulus: 'Persegi ABCD memiliki luas 36 cm². Segitiga siku-siku BCE siku-siku di C berimpit pada sisi BC, dengan besar sudut ∠BEC = 45°.',
        question: 'Pilih pernyataan yang SALAH mengenai gabungan bangun tersebut!',
        options: [
            'Panjang sisi persegi BC adalah 6 cm',
            'Panjang sisi CE pada segitiga BCE adalah 12 cm',
            'Panjang sisi miring BE adalah 6√2 cm',
            'Luas segitiga BCE adalah 36 cm²'
        ],
        answers: [1, 3],
        explanation: 'Luas persegi = 36 → BC = 6 cm. Karena ∠BEC = 45° pada segitiga siku-siku, maka CE = BC = 6 cm (bukan 12 cm), BE = 6√2 cm, dan Luas △BCE = ½(6)(6) = 18 cm² (bukan 36 cm²).'
    },
    {
        id: 'MTK-16', no: 16, topic: 'Sifat-sifat Eksponen', level: 'L3', type: 'BS',
        indicator: 'Disajikan lima sifat-sifat eksponen, murid dapat menentukan penilaian benar atau salah dari setiap pernyataan.',
        question: 'Tentukan Benar atau Salah untuk setiap sifat eksponen (a, b ≠ 0) berikut!',
        statements: [
            { text: 'aᵐ · aⁿ = a^(m + n)', answer: true },
            { text: '(aᵐ)ⁿ = a^(m + n)', answer: false },
            { text: 'a⁻ⁿ = 1 / aⁿ', answer: true },
            { text: '(a + b)ⁿ = aⁿ + bⁿ untuk semua n > 1', answer: false }
        ],
        explanation: '(aᵐ)ⁿ = a^(m·n), bukan a^(m+n). Selain itu perpangkatan tidak distributif terhadap penjumlahan: (a+b)ⁿ ≠ aⁿ + bⁿ.'
    },
    {
        id: 'MTK-17', no: 17, topic: 'Peluruhan Eksponensial (Waktu Paruh)', level: 'L2', type: 'BS',
        indicator: 'Menganalisis kebenaran pernyataan tentang peluruhan eksponensial (waktu paruh) dari teks dan tabel data.',
        stimulus: 'Suatu zat radioaktif bermassa awal 160 gram memiliki waktu paruh 4 jam (meluruh menjadi setengahnya setiap 4 jam).',
        question: 'Evaluasi kebenaran pernyataan peluruhan zat radioaktif tersebut!',
        statements: [
            { text: 'Setelah 4 jam, massa zat yang tersisa adalah 80 gram.', answer: true },
            { text: 'Setelah 12 jam, massa zat yang tersisa adalah 20 gram.', answer: true },
            { text: 'Model massa tersisa setelah t jam adalah M(t) = 160 · (½)^(t/4).', answer: true },
            { text: 'Setelah 16 jam, seluruh massa zat habis menjadi 0 gram.', answer: false }
        ],
        explanation: 't = 12 jam → n = 12/4 = 3 kali paruh → 160 × (½)³ = 20 gram. Pada t = 16 jam masih tersisa 10 gram.'
    },
    {
        id: 'MTK-18', no: 18, topic: 'Karakteristik Grafik Fungsi Eksponen', level: 'L1', type: 'BS',
        indicator: 'Karakteristik grafik dan nilai fungsi eksponen.',
        stimulus: 'Diberikan dua fungsi eksponen f(x) = 2ˣ dan g(x) = (½)ˣ.',
        question: 'Tentukan Benar atau Salah pernyataan karakteristik kedua grafik fungsi tersebut!',
        statements: [
            { text: 'Kedua grafik memotong sumbu-Y di titik yang sama yaitu (0, 1).', answer: true },
            { text: 'Fungsi f(x) = 2ˣ merupakan fungsi monoton naik, sedangkan g(x) = (½)ˣ monoton turun.', answer: true },
            { text: 'Sumbu-X (garis y = 0) merupakan asimtot datar bagi kedua grafik fungsi.', answer: true },
            { text: 'Nilai fungsi f(x) = 2ˣ dapat bernilai negatif jika x negatif sangat besar.', answer: false }
        ],
        explanation: 'Untuk basis a > 0, nilai aˣ selalu positif (daerah hasil y > 0), tidak pernah menyentuh atau memotong sumbu-X.'
    },
    {
        id: 'MTK-19', no: 19, topic: 'Perbandingan Trigonometri Segitiga PQR', level: 'L2', type: 'BS',
        indicator: 'Diketahui besar sudut dan panjang salah satu sisi dari △PQR siku-siku di P, murid dapat menentukan penilaian benar atau salah.',
        stimulus: 'Diketahui △PQR siku-siku di P dengan panjang sisi miring QR = 10 cm dan besar sudut ∠Q = 60°.',
        question: 'Tentukan Benar atau Salah pernyataan ukuran pada △PQR tersebut!',
        statements: [
            { text: 'Panjang sisi PQ adalah 5 cm.', answer: true },
            { text: 'Panjang sisi PR adalah 5√3 cm.', answer: true },
            { text: 'Besar sudut ∠R adalah 30°.', answer: true },
            { text: 'Nilai tan R adalah √3.', answer: false }
        ],
        explanation: 'PQ = QR cos 60° = 10(½) = 5 cm; PR = QR sin 60° = 5√3 cm; ∠R = 30°, sehingga tan 30° = 1/√3 (bukan √3).'
    },
    {
        id: 'MTK-20', no: 20, topic: 'Dua Sudut Lancip Berbeda', level: 'L2', type: 'BS',
        indicator: 'Diketahui dua nilai perbandingan trigonometri pada dua sudut lancip yang berbeda, murid dapat menentukan penilaian benar atau salah.',
        stimulus: 'Diketahui α dan β adalah dua sudut lancip dengan sin α = ½ dan cos β = ½.',
        question: 'Evaluasi pernyataan mengenai hubungan sudut α dan β berikut!',
        statements: [
            { text: 'Besar sudut α = 30° dan besar sudut β = 60°.', answer: true },
            { text: 'Kedua sudut α dan β saling berpenyiku (α + β = 90°).', answer: true },
            { text: 'Nilai tan α sama dengan nilai tan β.', answer: false },
            { text: 'Nilai cos α sama dengan nilai sin β yaitu ½√3.', answer: true }
        ],
        explanation: 'sin 30° = ½ dan cos 60° = ½. Karena α + β = 90°, berlaku identitas kofungsi: cos 30° = sin 60° = ½√3, sedangkan tan 30° ≠ tan 60°.'
    }
];