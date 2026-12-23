// One record per chapter. Each question carries its own explanation.
const lessons = [
{
 id:'pengukuran', title:'Pengukuran', desc:'Besaran, satuan SI, dan cara membaca skala alat ukur.',
 lead:'Dua orang mengukur koin yang sama. Mengapa satu orang menulis 24 mm dan yang lain 24,6 mm?',
 sections:[
 ['Angka selalu butuh satuan','Panjang adalah besaran. Milimeter adalah salah satu satuannya. Dalam SI ada tujuh besaran pokok, yaitu panjang (m), massa (kg), waktu (s), suhu termodinamik (K), kuat arus (A), jumlah zat (mol), dan intensitas cahaya (cd). Luas, misalnya, diturunkan dari dua panjang sehingga satuannya m².'],
 ['Cari garis yang berimpit','Pada jangka sorong, baca skala utama tepat di kiri angka nol nonius. Lalu cari garis nonius yang segaris dengan satu garis utama. Pada model ini sepuluh selang nonius menempati sembilan milimeter. Selisih tiap selang memberi resolusi 0,1 mm.','x = SU + n × 0,1 mm','SU adalah bacaan utama dalam mm dan n adalah indeks garis yang berimpit.'],
 ['Baca putaran mikrometer','Satu putaran penuh memajukan poros 0,5 mm. Dengan 50 bagian per putaran, satu bagian bernilai 0,01 mm. Sertakan tanda setengah milimeter yang sudah terlihat pada selubung.','x = SU + n × 0,01 mm','Di sini n adalah nomor garis pada skala putar. Kedua alat diasumsikan sudah dikoreksi terhadap kesalahan nol.'],
 ['Seberapa pasti hasilnya?','Untuk latihan ini kita perkirakan batas pembulatan sebesar setengah skala terkecil. Jangka sorong memberi ±0,05 mm dan mikrometer ±0,005 mm. Dalam praktik, kalibrasi, tekanan rahang, dan variasi pengukuran berulang juga berpengaruh.']
 ],
 example:['Bagaimana menulis diameter koin?','Nol nonius melewati 24 mm. Garis keenam berimpit.','Tambahkan 6 × 0,1 mm ke 24 mm.','Dengan batas pembulatan, tulis (24,60 ± 0,05) mm.'],
 try:'Geser rahang melewati 18,9 mm. Amati garis nonius saat bacaan utama berganti.',
 quiz:[
 ['Mikrometer menunjukkan 8,5 mm dan garis putar ke-24. Berapa hasilnya?',['8,24 mm','8,74 mm','10,9 mm'],1,'Setiap bagian bernilai 0,01 mm. Tambahkan 0,24 mm ke 8,5 mm.'],
 ['Skala utama 3,2 cm dan garis ke-7 berimpit pada jangka sorong 0,1 mm. Berapa panjangnya?',['32,7 mm','3,27 mm','39 mm'],0,'Ubah 3,2 cm menjadi 32 mm, lalu tambahkan 0,7 mm.']]
},
{
 id:'vektor', title:'Vektor', desc:'Arah, komponen, dan resultan dua gaya.',
 lead:'Dua orang menarik simpul tali dengan gaya sama besar. Mengapa simpul itu bisa tetap diam?',
 sections:[
 ['Arah mengubah hasil','Massa, waktu, dan kelajuan adalah skalar. Nilai dan satuannya sudah cukup. Untuk menyatakan gaya, perpindahan, atau kecepatan kita juga perlu arah. Panjang anak panah mewakili besar vektor.'],
 ['Uraikan ke dua sumbu','Ambil arah kanan sebagai +x dan atas sebagai +y. Ukur sudut θ berlawanan arah jarum jam dari +x. Bayangan anak panah pada setiap sumbu adalah komponennya.','Fₓ = F cos θ   ·   Fᵧ = F sin θ','Pada 180°, komponen x negatif. Komponen y bernilai nol.'],
 ['Jumlahkan per komponen','Pindahkan pangkal B ke ujung A tanpa memutarnya. Panah dari pangkal A menuju ujung B yang baru adalah resultan. Secara aljabar, Rₓ = Aₓ + Bₓ dan Rᵧ = Aᵧ + Bᵧ.','|R| = √(Rₓ² + Rᵧ²)','Bila sudut antara A dan B adalah α, bentuk setaranya ialah |R|² = A² + B² + 2AB cos α. Resultan nol tidak memiliki arah tunggal.']
 ],
 example:['Dua tarikan tegak lurus','Satu gaya 10 N ke timur dan satu lagi 10 N ke utara.','Panjang diagonalnya √(10² + 10²) N = 10√2 N.','Resultan sekitar 14,14 N dengan arah 45° ke utara dari timur.'],
 try:'Samakan besar A dan B. Putar B sampai kedua panah berlawanan arah. Perhatikan resultannya.',
 quiz:[
 ['Dua gaya 6 N dan 8 N tegak lurus. Berapa besar resultannya?',['14 N','2 N','10 N'],2,'Kedua komponen membentuk segitiga siku-siku. Akar dari 36 + 64 adalah 10.'],
 ['Dua gaya masing-masing 5 N saling berlawanan. Berapa resultannya?',['5 N','0 N','10 N'],1,'Pada sumbu yang sama komponen +5 N dan −5 N saling meniadakan.']]
},
{
 id:'gerak-lurus', title:'Gerak Lurus', desc:'Posisi, kecepatan, dan percepatan pada satu sumbu.',
 lead:'Kamu berlari ke ujung lintasan lalu kembali ke garis awal. Apakah perpindahanmu sama dengan jarak larimu?',
 sections:[
 ['Pilih titik acuan','Jarak menjumlahkan seluruh lintasan. Perpindahan hanya membandingkan posisi akhir dan awal. Setelah satu perjalanan pergi-pulang, jarakmu positif dan perpindahanmu nol.'],
 ['GLB dan kemiringan grafik','Pada gerak lurus beraturan (GLB), kecepatan v tetap. Grafik posisi terhadap waktu berupa garis lurus. Kemiringan negatif berarti benda bergerak ke arah sumbu negatif.','x = x₀ + vt','Posisi x dalam meter, waktu t dalam sekon, dan kecepatan v dalam m/s.'],
 ['Saat kecepatan berubah','Pada gerak lurus berubah beraturan (GLBB), percepatan a tetap. Setiap sekon, kecepatan berubah sebesar a dikali satu sekon. Luas bertanda di bawah grafik kecepatan terhadap waktu adalah perpindahan.','v = v₀ + at\nx = x₀ + v₀t + ½at²','Percepatan dalam m/s². Kelajuan berkurang selama tanda v dan a berlawanan.']
 ],
 example:['Kapan kereta berbalik?','Kereta mulai di x = 0 dengan v₀ = 4 m/s dan a = −2 m/s².','Saat v = 0, diperoleh 4 − 2t = 0 sehingga t = 2 s.','Posisinya 4(2) − 2² = 4 m. Sesudah itu kecepatannya negatif.'],
 try:'Coba v₀ = 4 m/s dan a = −2 m/s². Bandingkan titik puncak grafik dengan waktu saat v menjadi nol.',
 quiz:[
 ['Benda mulai dengan 2 m/s dan dipercepat 3 m/s² selama 4 s searah gerak. Kecepatan akhirnya?',['14 m/s','12 m/s','8 m/s'],0,'Perubahan kecepatan 3 × 4 = 12 m/s. Tambahkan kecepatan awal.'],
 ['Mobil bergerak lurus dengan kecepatan tetap 20 m/s selama 15 s. Berapa jaraknya?',['35 m','150 m','300 m'],2,'Untuk GLB satu arah, jarak sama dengan kelajuan dikali waktu.']]
},
{
 id:'parabola', title:'Gerak Parabola', desc:'Lintasan, titik tertinggi, dan jangkauan benda.',
 lead:'Bola melambat saat menanjak. Mengapa ia masih bergerak ke depan tepat di puncak lintasan?',
 sections:[
 ['Satu lintasan, dua gerak','Abaikan hambatan udara. Setelah bola lepas, hanya gravitasi yang bekerja. Arahkan sumbu y ke atas dan tetapkan posisi lempar sebagai titik asal. Komponen horizontal kecepatannya tetap.','x = v₀ cos θ · t\ny = v₀ sin θ · t − ½gt²','v₀ adalah kelajuan awal, θ sudut dari horizontal, dan g besar percepatan gravitasi.'],
 ['Apa yang nol di puncak?','Kecepatan vertikal vᵧ = v₀ sin θ − gt terus berkurang. Tepat di puncak vᵧ nol, sedangkan percepatan vertikal tetap −g. Masukkan waktu naik ke persamaan posisi untuk memperoleh tinggi maksimum.','H = v₀² sin² θ / (2g)','Tinggi diukur dari titik lempar.'],
 ['Dua cara mencapai titik yang sama','Jika titik jatuh setinggi titik awal, waktu terbang dua kali waktu naik. Kalikan dengan kecepatan horizontal untuk memperoleh jangkauan.','R = v₀² sin(2θ) / g','Sudut 30° dan 60° menghasilkan jangkauan sama dengan waktu terbang berbeda. Jangkauan maksimum terjadi pada 45°.']
 ],
 example:['Seberapa tinggi bola melambung?','Dengan v₀ = 20 m/s, θ = 30° dan g = 10 m/s², komponen awal vertikalnya 10 m/s.','Bola mencapai puncak setelah 10 / 10 = 1 s.','Tinggi saat itu 10(1) − ½(10)(1²) = 5 m.'],
 try:'Bandingkan lemparan 30° dan 60° dengan kelajuan awal yang sama. Amati waktu terbang dan titik jatuhnya.',
 quiz:[
 ['Sudut mana yang memberi jangkauan terjauh pada bidang datar tanpa hambatan udara, untuk kelajuan awal tetap?',['30°','45°','60°'],1,'Sinus 2θ paling besar saat 2θ = 90°.'],
 ['Apa yang terjadi di titik tertinggi lemparan miring?',['Gravitasi hilang','Kecepatan horizontal nol','Kecepatan vertikal nol'],2,'Komponen vertikal berganti tanda di puncak. Gravitasi tetap bekerja.']]
},
{
 id:'hukum-newton', title:'Hukum Newton', desc:'Hubungan gaya, massa, gesekan, dan gerak.',
 lead:'Mengapa lemari sulit digeser pada awalnya, lalu terasa lebih ringan ketika sudah bergerak?',
 sections:[
 ['Buat diagram satu benda','Pilih lemari sebagai sistem. Beratnya ke bawah, gaya normal lantai ke atas. Di lantai datar dengan dorongan mendatar, N = mg. Secara horizontal, dorongan bersaing dengan gesekan.'],
 ['Tiga hukum gerak','Hukum I menyatakan bahwa kecepatan tetap jika resultan gaya nol dalam kerangka inersial. Hukum II menghubungkan resultan gaya dengan percepatan. Hukum III memasangkan gaya yang sama besar dan berlawanan arah pada dua benda berbeda.','ΣF = ma','Saat tangan mendorong lemari, lemari mendorong tangan. Hanya gaya pada lemari yang masuk ke diagram lemari.'],
 ['Gesekan menyesuaikan diri','Selama benda diam, gaya gesek statis mengimbangi dorongan sampai batas μₛN. Sesudah meluncur, besar gesekan kinetis adalah μₖN. Dalam model ini μₛ dipilih 1,2 kali μₖ dan g = 9,8 m/s².','a = (F − μₖmg) / m','Berlaku saat balok meluncur ke kanan. Sebelum gaya dorong melewati batas statis, a = 0.']
 ],
 example:['Balok yang sudah meluncur','Massa 5 kg, dorongan 20 N, μₖ = 0,2 dan g dibulatkan menjadi 10 m/s².','Gesekan 0,2 × 5 × 10 = 10 N. Resultan ke kanan 10 N.','Percepatan 10 / 5 = 2 m/s².'],
 try:'Mulai dengan dorongan nol. Naikkan perlahan sampai balok bergerak. Bandingkan gesekan sebelum dan sesudahnya.',
 quiz:[
 ['Balok 10 kg ditarik mendatar 25 N di lantai licin. Berapa percepatannya?',['2,5 m/s²','0,4 m/s²','25 m/s²'],0,'Gaya horizontal bersih 25 N. Bagi dengan massa 10 kg.'],
 ['Hukum mana yang menjelaskan gerak lurus berkecepatan tetap ketika resultan gaya nol?',['Hukum III','Hukum I','Hukum gravitasi'],1,'Hukum I Newton menjelaskan kelembaman, termasuk gerak lurus beraturan.']]
},
{
 id:'usaha-energi', title:'Usaha & Energi', desc:'Usaha, energi gerak, dan kekekalan energi.',
 lead:'Saat bola jatuh, ketinggiannya berkurang dan lajunya bertambah. Bagaimana menghitung perubahan itu tanpa mengukur waktu?',
 sections:[
 ['Gaya yang melakukan usaha','Untuk gaya konstan, hanya komponen sejajar perpindahan yang melakukan usaha. Gaya rem melakukan usaha negatif. Gaya tegak lurus perpindahan melakukan usaha nol.','W = Fs cos θ','θ adalah sudut antara gaya F dan perpindahan sepanjang s. Satu joule sama dengan satu newton meter.'],
 ['Dari ketinggian menjadi gerak','Ambil tanah sebagai acuan energi potensial nol. Dekat permukaan bumi, energi potensial gravitasi bertambah sebanding dengan tinggi. Energi kinetik bertambah sebanding dengan kuadrat laju.','Eₚ = mgh   ·   Eₖ = ½mv²','Usaha total pada benda sama dengan perubahan energi kinetiknya.'],
 ['Apa yang tetap?','Bila hanya gravitasi yang bekerja, energi mekanik sistem bola dan bumi tetap. Untuk bola yang dilepas dari diam, penurunan energi potensial sama dengan kenaikan energi kinetik.','Eₘ = Eₚ + Eₖ   ·   v = √(2gΔh)','Massa saling menghapus dalam persamaan laju. Hambatan udara dapat mengubah sebagian energi mekanik menjadi energi termal.']
 ],
 example:['Setengah perjalanan turun','Bola 2 kg dilepas dari tinggi 20 m dengan g = 10 m/s². Energi awal 400 J.','Pada ketinggian 10 m, energi potensialnya tinggal 200 J.','Energi kinetik 200 J. Lajunya √200 ≈ 14,14 m/s.'],
 try:'Gandakan massa pada ketinggian tetap. Bandingkan energi total dan waktu jatuh kedua bola.',
 quiz:[
 ['Berapa energi potensial benda 3 kg pada ketinggian 10 m jika g = 10 m/s²?',['30 J','100 J','300 J'],2,'Kalikan massa, percepatan gravitasi, dan ketinggian.'],
 ['Gaya 20 N mendorong balok sejauh 5 m searah gaya. Berapa usahanya?',['100 J','4 J','0 J'],0,'Sudut 0° memberi cos 0° = 1. Usaha sebesar 20 × 5 J.']]
},
{
 id:'momentum-impuls', title:'Momentum & Impuls', desc:'Perubahan momentum dan tumbukan dua benda.',
 lead:'Menangkap bola sambil menarik tangan ke belakang terasa lebih nyaman. Apa yang berubah jika bola tetap berhenti?',
 sections:[
 ['Arah sebelum dan sesudah','Momentum linear adalah massa dikali kecepatan. Tentukan tanda positif sebelum menghitung. Dua bola dengan kelajuan sama bisa mempunyai momentum yang saling meniadakan.','p = mv   ·   I = Δp = Fᵣₐₜₐ Δt','Momentum dalam kg·m/s setara dengan impuls dalam N·s. Waktu tangkap lebih panjang memperkecil gaya rata-rata untuk impuls yang sama.'],
 ['Ikuti kedua benda','Selama tumbukan singkat dengan impuls luar yang dapat diabaikan, kedua benda saling memberikan impuls berlawanan. Momentum total sistem tetap.','m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂','u menyatakan kecepatan sebelum tumbukan dan v sesudahnya.'],
 ['Seberapa lenting?','Dalam satu dimensi, koefisien restitusi e membandingkan laju saling menjauh sesudah kontak dengan laju saling mendekat sebelumnya. Untuk e = 1 energi kinetik total kekal. Untuk e = 0 kedua benda bergerak bersama.','v₂ − v₁ = e(u₁ − u₂)','Bola 1 mulai di kiri bola 2. Keduanya hanya bertumbukan jika u₁ lebih besar dari u₂.']
 ],
 example:['Bola dipukul berbalik arah','Bola 0,5 kg bergerak +6 m/s lalu memantul dengan kecepatan −4 m/s.','Momentum berubah dari +3 menjadi −2 kg·m/s.','Impuls pada bola −2 − 3 = −5 N·s, ke arah kiri.'],
 try:'Samakan kedua massa dan diamkan bola kedua. Bandingkan kecepatan setelah tumbukan untuk e = 1 dan e = 0.',
 quiz:[
 ['Impuls total pada satu benda sama dengan apa?',['Energi kinetik','Perubahan momentum','Laju akhir'],1,'Gaya total rata-rata dikali selang waktu menghasilkan perubahan momentum.'],
 ['Bola 2 kg bergerak ke kanan 3 m/s. Berapa momentumnya?',['1,5 kg·m/s ke kiri','5 kg·m/s ke kanan','6 kg·m/s ke kanan'],2,'Momentum 2 × 3 kg·m/s, searah kecepatan.']]
},
{
 id:'getaran-gelombang', title:'Getaran & Gelombang', desc:'Amplitudo, frekuensi, periode, dan cepat rambat.',
 lead:'Saat gelombang bergerak sepanjang tali, apakah satu titik pada tali ikut berjalan sampai ke ujung?',
 sections:[
 ['Ikuti satu titik','Pada gelombang transversal ideal, setiap titik tali bergerak naik turun sementara pola merambat mendatar. Amplitudo A adalah simpangan maksimum dari posisi setimbang. Selisih tinggi puncak dan lembah adalah 2A.'],
 ['Amati waktu dan ruang','Periode T adalah waktu untuk satu getaran penuh. Frekuensi f menghitung banyaknya getaran per sekon. Panjang gelombang λ adalah jarak antara dua puncak berurutan pada saat yang sama.','T = 1 / f   ·   v = λf','Dalam satu periode, sebuah puncak menempuh satu panjang gelombang. Satuan frekuensi adalah hertz (Hz).'],
 ['Baca bentuk gelombang','Gelombang sinus yang bergerak ke kanan dapat dinyatakan dengan posisi x dan waktu t. Menahan x tetap berarti mengamati getaran satu titik. Menahan t tetap berarti memotret sepanjang tali.','y(x,t) = A sin[2π(x/λ − ft)]','Simulasi membebaskan λ dan f untuk menjelajah berbagai laju rambat. Pada tali ideal dengan tegangan dan massa per panjang tetap, λ menyesuaikan ketika f berubah.']
 ],
 example:['Empat getaran tiap sekon','Puncak berurutan berjarak 1,5 m dan frekuensinya 4 Hz.','Satu periode berlangsung 1/4 = 0,25 s.','Puncak menempuh 1,5 m dalam 0,25 s. Cepat rambatnya 6 m/s.'],
 try:'Amati titik yang ditandai. Naikkan amplitudo tanpa mengubah frekuensi. Apakah periodenya ikut berubah?',
 quiz:[
 ['Frekuensi getaran 5 Hz. Berapa periodenya?',['0,2 s','5 s','2 s'],0,'Lima getaran membutuhkan satu sekon, jadi satu getaran memerlukan 1/5 s.'],
 ['Frekuensi 4 Hz dan panjang gelombang 2,5 m. Berapa cepat rambatnya?',['1,6 m/s','10 m/s','6,5 m/s'],1,'Setiap sekon ada empat panjang gelombang yang lewat. Kalikan 4 dengan 2,5 m.']]
}
];
