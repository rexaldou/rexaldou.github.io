const WA_ADMIN = "6287794010968";
const KEYS = {
  TEXT: "sam_texts_v2",
  NEWS: "sam_news_v2",
  FUND: "sam_fund_v2",
  MBM: "sam_mbm_v2",
  CART: "sam_cart_v2",
  CITY: "sam_city_v3",
  FONT: "sam_font_v3",
  TENANTS: "sam_tenants_v4"
};


const DEFAULT_TENANTS = [
  {
    slug: "al-husainy-pamulang",
    samId: "SAM0000001",
    name: "Masjid Jami' Al-Husainy",
    city: "Tangerang Selatan",
    province: "Banten",
    address: "Jl. Raya Pamulang Permai, Tangerang Selatan",
    dkm: "Ust. H. Ahmad Fauzi",
    wa: "6287794010968",
    score: "92.5",
    grade: "Grade A • ★★★★★",
    brandings: ["Masjid Musafir", "Dapur Indonesia"],
    tagline: "Pusat Ibadah, Dakwah Pemuda (SAMudra), dan Pemberdayaan Ekonomi Jamaah Pamulang.",
    mapsUrl: "https://maps.google.com/?q=Pamulang+Tangerang+Selatan",
    dkmMembers: [
      { role: "Ketua DKM", name: "Ust. H. Ahmad Fauzi", phone: "0812-8811-2201" },
      { role: "Sekretaris", name: "H. Budi Santoso", phone: "0813-4422-1900" },
      { role: "Bendahara", name: "Ir. Hendra Wijaya", phone: "0811-9022-3310" },
      { role: "Divisi Pemuda (SAMudra)", name: "Rizky Ramadhan", phone: "0857-1122-8844" }
    ],
    dkmPrograms: [
      { title: "Kajian Subuh & Tahsin Pekanan", schedule: "Setiap Ahad 05.00 WIB", status: "Berjalan" },
      { title: "Dapur Berkah Jumat (200 Porsi)", schedule: "Setiap Jumat Ba'da Sholat", status: "Berjalan" },
      { title: "GPS Digital Academy Remaja", schedule: "Sabtu Malam 20.00 WIB", status: "Berjalan" }
    ],
    posts: [
      { id: "tp-1", author: "Sekretariat DKM Al-Husainy", date: "Hari ini", likes: 18, body: "Alhamdulillah laporan infak Jumat pekan ini terkumpul Rp 6.450.000. Sebagian langsung disalurkan untuk santunan yatim & operasional GPS Digital Academy pemuda masjid." },
      { id: "tp-2", author: "Divisi Pemuda SAMudra", date: "2 hari lalu", likes: 24, body: "Sabtu malam ba'da Isya kita adakan Ngaji & Ngoding Bareng di serambi masjid. Terbuka untuk remaja masjid sekitar Pamulang!" }
    ],
    fundraising: [
      { id: "tf-1", badge: "Renovasi", title: "Perluasan Karpet & Sound System Utama", target: 15000000, raised: 4250000, desc: "Penggantian karpet saf utama dan penataan akustik ruang sholat." },
      { id: "tf-2", badge: "Sosial", title: "Dapur Berkah Jumat Jamaah", target: 5000000, raised: 2100000, desc: "Penyediaan 200 porsi makan siang gratis setiap selesai Sholat Jumat." }
    ],
    products: [
      { id: "ts-1", badge: "UMKM Jamaah", title: "Madu Hutan Asli Jamaah (500ml)", price: 95000, desc: "Panen murni binaan koperasi jamaah Masjid Al-Husainy." },
      { id: "ts-2", badge: "Katering DKM", title: "Paket Nasi Kebuli / Kuning Box (Min. 20)", price: 28000, desc: "Dikelola unit usaha ibu-ibu majelis taklim masjid." }
    ]
  },
  {
    slug: "al-ikhlas-ciputat",
    samId: "SAM0000002",
    name: "Masjid Raya Al-Ikhlas Ciputat",
    city: "Tangerang Selatan",
    province: "Banten",
    address: "Jl. Ir. H. Juanda, Ciputat Timur",
    dkm: "H. Ridwan Kamiluddin",
    wa: "6287794010968",
    score: "84.0",
    grade: "Grade A • ★★★★☆",
    brandings: ["Masjid Musafir", "Masjid Mualaf"],
    tagline: "Masjid Ramah Musafir, Kajian Rutin, dan Sentra Wakaf Produktif.",
    mapsUrl: "https://maps.google.com/?q=Ciputat+Timur+Tangerang+Selatan",
    dkmMembers: [
      { role: "Ketua DKM", name: "H. Ridwan Kamiluddin", phone: "0812-7700-1122" },
      { role: "Bidang Pembinaan Mualaf", name: "Ust. Syahrul Gunawan", phone: "0813-9988-1144" }
    ],
    dkmPrograms: [
      { title: "Rest Area Musafir 24 Jam", schedule: "Setiap Hari", status: "Berjalan" },
      { title: "Pendampingan Syahadat & Fikih Mualaf", schedule: "Kamis 19.30 WIB", status: "Berjalan" }
    ],
    posts: [
      { id: "tp-3", author: "DKM Al-Ikhlas", date: "Kemarin", likes: 31, body: "Fasilitas rest area musafir 24 jam + air minum gratis di teras barat masjid sudah aktif kembali." }
    ],
    fundraising: [
      { id: "tf-3", badge: "Wakaf", title: "Wakaf Panel Surya Hemat Energi Masjid", target: 25000000, raised: 8500000, desc: "Mengurangi beban listrik bulanan masjid lewat energi terbarukan." }
    ],
    products: [
      { id: "ts-3", badge: "Merchandise", title: "Koko Kurta Katun Madinah DKM", price: 145000, desc: "Hasil penjualan 100% masuk kas operasional dakwah masjid." }
    ]
  }
];

const DEFAULT_NEWS = [
  { id: "n1", category: "Kopdar", date: "07 Jul 2025", title: "Silaturahim Antar Masjid (SAM) Nasional", excerpt: "Sinergi terbuka masjid-masjid dan entitas dakwah Indonesia menuju Masjid Makmur Indonesia Maju." },
  { id: "n2", category: "Kopdar", date: "06 Jul 2025", title: "Kopdar SAM 3 — Penguatan Jejaring DKM", excerpt: "Konsolidasi program kolaborasi kemasjidan jangka pendek dan menengah antar pengurus masjid." },
  { id: "n3", category: "Kolaborasi", date: "06 Jul 2025", title: "Kopdar SAM 2 — Standarisasi & Manajemen", excerpt: "Pemetaan potensi masjid makmur untuk mendampingi masjid sekitar dalam penguatan SDM dan operasional." },
  { id: "n4", category: "Sosial", date: "06 Jul 2025", title: "Kopdar SAM 1 — Gerakan Masjid Bantu Masjid", excerpt: "Inisiasi gerakan gotong royong antar masjid agar program dakwah tidak berhenti di tataran wacana." }
];

const DEFAULT_FUNDRAISING = [
  { id: "gbq", badge: "Al-Qur'an", title: "Gerakan Baca Quran (GBQ)", target: 10000000, raised: 1250000, cta: "Infak Sekarang", desc: "Dukungan pengadaan mushaf, halaqah tahsin, dan gerakan cinta Al-Qur'an di masjid jejaring." },
  { id: "gwm", badge: "Wakaf", title: "Gerakan Wakaf Masjid (GWM)", target: 20000000, raised: 0, cta: "Wakaf Sekarang", desc: "Aset amal jariyah bersama untuk sarana prasarana dan perluasan fasilitas ibadah masjid." },
  { id: "mbm", badge: "Kolaborasi", title: "Masjid Bantu Masjid (MBM)", target: 15000000, raised: 24000, cta: "Infak Sekarang", desc: "Sinergi masjid makmur membantu masjid yang membutuhkan penguatan dana dan fasilitas." },
  { id: "gsz", badge: "Zakat", title: "Gerakan Sadar Zakat (GSZ)", target: 10000000, raised: 0, cta: "Zakat Sekarang", desc: "Penghimpunan dan penyaluran zakat terukur bagi mustahik di sekitar lingkungan masjid." }
];

const ECOMMERCE = [
  { id: "p1", badge: "Pangan Umat", title: "Beras Masjid", price: 60000, desc: "Beras berkualitas untuk operasional dapur masjid, santunan dhuafa, dan konsumsi jamaah." },
  { id: "p2", badge: "Digital Masjid", title: "TV Masjid", price: 1000000, desc: "Perangkat layar informasi masjid yang langsung kompatibel dengan Mode TV Masjid SAM." },
  { id: "p3", badge: "Sarana Ibadah", title: "Karpet Masjid", price: 50000, desc: "Unit kontribusi/pengadaan karpet sajadah nyaman dan tebal untuk kenyamanan sholat jamaah." },
  { id: "p4", badge: "Merchandise", title: "Kaos SAM", price: 50000, desc: "Kaos resmi komunitas Silaturahim Antar Masjid untuk syiar dan kekompakan kopdar." }
];

const ELEARNING = [
  { id: "c1", badge: "Kreatif", title: "Belajar Desain Canva", fee: "Rp 50.000 / Seikhlasnya", trainer: "Ustadz Rusliadi", desc: "Bikin flyer kajian, pengumuman masjid, dan konten dakwah rapi tanpa ribet." },
  { id: "c2", badge: "Bahasa", title: "Belajar Bahasa Arab (BBA)", fee: "Rp 50.000 / Seikhlasnya", trainer: "Ustadz Fikri", desc: "Memahami dasar bahasa Al-Qur'an dan bacaan sholat secara praktis untuk jamaah." },
  { id: "c3", badge: "Dakwah", title: "Training Khutbah Jumat (TKJ)", fee: "Rp 50.000 / Seikhlasnya", trainer: "Ustadz Setiadi", desc: "Pembekalan struktur materi, retorika, dan kesiapan khatib masjid." },
  { id: "c4", badge: "Manajemen", title: "Seminar Kemasjidan Indonesia (SKI)", fee: "Rp 50.000 / Seikhlasnya", trainer: "Ustadz Ijeb Marpaung", desc: "Strategi memakmurkan masjid modern meneladani fungsi Masjid Nabawi." }
];

const MOSQUES = [
  { name: "Masjid At-Taubah Villa Pamulang", area: "Pamulang, Tangsel", tag: "Digital Academy", branding: "Masjid Musafir", desc: "Aktif menggelar kajian Subuh, pembinaan remaja, dan host kolaborasi komunitas.", maps: "https://maps.google.com/?q=Masjid+At+Taubah+Villa+Pamulang" },
  { name: "Masjid At-Taqwa Villa Pamulang", area: "Pamulang, Tangsel", tag: "Kajian Subuh", branding: "Dapur Indonesia", desc: "Pusat silaturahim warga dengan agenda kajian rutin dan dapur berkah Jumat.", maps: "https://maps.google.com/?q=Masjid+At+Taqwa+Villa+Pamulang" },
  { name: "Masjid Baiturrahman Kedaung", area: "Pamulang, Tangsel", tag: "Layanan Sosial", branding: "Dapur Indonesia", desc: "Fokus khidmat sosial lingkungan, santunan rutin, dan kolaborasi antar DKM.", maps: "https://maps.google.com/?q=Masjid+Baiturrahman+Kedaung+Pamulang" },
  { name: "Masjid Al-Mujahidin Pamulang", area: "Pamulang, Tangsel", tag: "Ramah Pemuda", branding: "Masjid Musafir", desc: "Ruang terbuka bagi pemuda masjid untuk kelas keterampilan dan diskusi dakwah.", maps: "https://maps.google.com/?q=Masjid+Al+Mujahidin+Pamulang" },
  { name: "Masjid Al-Husainy Cempaka Putih", area: "Ciputat Timur, Tangsel", tag: "Digital Academy", branding: "Masjid Musafir", desc: "Mitra kolaborasi pendidikan digital generasi masjid dan syiar komunitas.", maps: "https://maps.google.com/?q=Masjid+Al+Husainy+Cempaka+Putih+Ciputat+Timur" },
  { name: "Masjid Madinatul 'Ilmi Al Mabrurah", area: "Tangerang Selatan", tag: "Ramah Pemuda", branding: "Masjid Mualaf", desc: "Aktif membina literasi keislaman, mualaf center, dan inovasi program generasi muda.", maps: "https://maps.google.com/?q=Masjid+Madinatul+Ilmi+Tangerang+Selatan" },
  { name: "Masjid Baiturrahmah Pisangan", area: "Ciputat Timur, Tangsel", tag: "Layanan Sosial", branding: "Dapur Indonesia", desc: "Sinergi pelayanan jamaah, kajian rutin, dan kegiatan sosial masyarakat.", maps: "https://maps.google.com/?q=Masjid+Baiturrahmah+Pisangan+Ciputat+Timur" }
];

const YOUTUBE_VIDEOS = [
  { id: "v1", title: "Kopdar Silaturahim Antar Masjid — Konsolidasi DKM", date: "07 Jul 2025", desc: "Sinergi pengurus masjid lintas wilayah untuk program Masjid Bantu Masjid dan pemberdayaan jamaah.", embedId: "jfKfPfyJRdk" },
  { id: "v2", title: "Seminar Kemasjidan Indonesia (SKI) — Manajemen Masjid Makmur", date: "01 Jul 2025", desc: "Bedah standar 5 Pilar & 10 Indikator penilaian masjid makmur bersama tim pembina SAM.", embedId: "5qap5aO4i9A" },
  { id: "v3", title: "Gerakan Masjid Ramah Musafir & Dapur Indonesia", date: "25 Jun 2025", desc: "Standar layanan istirahat musafir 24 jam serta pengelolaan dapur umum berbasis masjid.", embedId: "DWcJFNfaw9c" }
];

const DOA_HARIAN_LIST = [
  { judul: "Doa Masuk Masjid", arab: "اَللّٰهُمَّ افْتَحْ لِيْ أَبْوَابَ رَحْمَتِكَ", latin: "Allahummaf-tahlii abwaaba rahmatik.", arti: "Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.", sumber: "HR. Muslim No. 713" },
  { judul: "Doa Keluar Masjid", arab: "اَللّٰهُمَّ إِنِّيْ أَسْأَلُكَ مِنْ فَضْلِكَ", latin: "Allahumma innii as-aluka min fadhlik.", arti: "Ya Allah, sesungguhnya aku memohon kepada-Mu sebagian dari karunia-Mu.", sumber: "HR. Muslim No. 713" },
  { judul: "Doa Keluar Rumah", arab: "بِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ", latin: "Bismillahi tawakkaltu 'alallahi laa haula wa laa quwwata illaa billah.", arti: "Dengan nama Allah, aku bertawakal kepada Allah. Tiada daya dan kekuatan kecuali dengan pertolongan Allah.", sumber: "HR. Abu Dawud & Tirmidzi" },
  { judul: "Doa Sebelum Tidur", arab: "بِاسْمِكَ اللّٰهُمَّ أَمُوْتُ وَأَحْيَا", latin: "Bismikallahumma amuutu wa ahyaa.", arti: "Dengan nama-Mu ya Allah aku mati dan aku hidup.", sumber: "HR. Bukhari No. 6324" },
  { judul: "Doa Bangun Tidur", arab: "اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُوْرُ", latin: "Alhamdulillahilladzii ahyaanaa ba'da maa amaatanaa wa ilaihin-nusyuur.", arti: "Segala puji bagi Allah yang telah menghidupkan kami setelah mematikan kami, dan kepada-Nya kami kembali.", sumber: "HR. Bukhari No. 6312" },
  { judul: "Doa Mohon Ilmu Bermanfaat & Rezeki Halal", arab: "اَللّٰهُمَّ إِنِّيْ أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا طَيِّبًا وَعَمَلًا مُتَقَبَّلًا", latin: "Allahumma innii as-aluka 'ilman naafi'an wa rizqan thayyiban wa 'amalan mutaqabbalan.", arti: "Ya Allah, sesungguhnya aku memohon kepada-Mu ilmu yang bermanfaat, rezeki yang baik, dan amal yang diterima.", sumber: "HR. Ibnu Majah No. 925" }
];

const REGION_DATA = {
  "Banten": ["Kota Tangerang Selatan", "Kota Tangerang", "Kabupaten Tangerang", "Kota Serang", "Kota Cilegon"],
  "DKI Jakarta": ["Jakarta Selatan", "Jakarta Timur", "Jakarta Pusat", "Jakarta Barat", "Jakarta Utara"],
  "Jawa Barat": ["Kota Depok", "Kota Bekasi", "Kota Bogor", "Kota Bandung", "Kabupaten Bogor"],
  "Jawa Tengah": ["Kota Semarang", "Kota Surakarta", "Kabupaten Banyumas", "Kota Magelang"],
  "DI Yogyakarta": ["Kota Yogyakarta", "Kabupaten Sleman", "Kabupaten Bantul"],
  "Jawa Timur": ["Kota Surabaya", "Kota Malang", "Kabupaten Sidoarjo", "Kota Kediri"],
  "Sumatera Utara": ["Kota Medan", "Kabupaten Deli Serdang", "Kota Binjai"],
  "Sulawesi Selatan": ["Kota Makassar", "Kabupaten Gowa", "Kota Parepare"]
};

const DEFAULT_MBM = [
  { id: "m1", type: "Butuh", masjid: "Masjid Nurul Iman", loc: "Setu, Tangsel", desc: "Membutuhkan 15 mushaf Al-Qur'an ukuran besar untuk jamaah lansia dan dukungan sound system kajian." },
  { id: "m2", type: "Berbagi", masjid: "Masjid At-Taubah", loc: "Pamulang", desc: "Siap berbagi jadwal khatib Jumat dan 40 paket beras untuk masjid sekitar yang membutuhkan." },
  { id: "m3", type: "Butuh", masjid: "Musholla Al-Ikhlas", loc: "Ciputat", desc: "Membutuhkan relawan pengajar TPA dan pendampingan pembuatan laporan kas masjid digital." },
  { id: "m4", type: "Berbagi", masjid: "Tim Digital SAM", loc: "Tangsel", desc: "Siap membantu instalasi Mode TV Masjid dan pelatihan desain publikasi gratis bagi DKM." }
];

const KPI_LIST = [
  { id: "k1", title: "Transparansi Laporan Kas Berkala", desc: "Kas masjid diumumkan rutin mingguan/bulanan secara terbuka." },
  { id: "k2", title: "Kajian & Pendidikan Rutin", desc: "Tersedia jadwal kajian pekanan, TPA, atau kelas Al-Qur'an aktif." },
  { id: "k3", title: "Program Ramah Pemuda & Remaja", desc: "Melibatkan anak muda dalam kepanitiaan, media, atau pelatihan skill." },
  { id: "k4", title: "Layanan Sosial & Peduli Dhuafa", desc: "Memiliki program beras, santunan, atau layanan kesehatan jamaah." },
  { id: "k5", title: "Digitalisasi Informasi Masjid", desc: "Aktif di media sosial, grup jamaah, atau memiliki layar info digital." },
  { id: "k6", title: "Kolaborasi Lintas Masjid", desc: "Terbuka mengikuti kopdar dan sinergi program antar DKM sekitar." }
];

const PILLARS = [
  { num: "Pilar 01", title: "Terus Bergerak Untuk Allah", arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِن تَنصُرُوا اللَّهَ يَنصُرْكُمْ وَيُثَبِّتْ أَقْدَامَكُمْ", ref: "QS. Muhammad (47): 7 — Jika kamu menolong (agama) Allah, niscaya Dia akan menolongmu dan meneguhkan kedudukanmu." },
  { num: "Pilar 02", title: "Masjid Makmur Indonesia Maju", arabic: "إِنَّمَا يَعْمُرُ مَسَاجِدَ اللَّهِ مَنْ آمَنَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ وَأَقَامَ الصَّلَاةَ وَآتَى الزَّكَاةَ", ref: "QS. At-Taubah (9): 17–18 — Memakmurkan masjid Allah berlandaskan iman, sholat, dan zakat." },
  { num: "Pilar 03", title: "Tebar Salam, Sambung Silaturahim", arabic: "وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا", ref: "QS. Ali Imran (3): 103 — Berpeganglah kamu semuanya pada tali Allah dan jangan bercerai-berai." },
  { num: "Pilar 04", title: "Tolong Menolong dalam Kebaikan", arabic: "وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ", ref: "QS. Al-Ma'idah (5): 2 — Tolong-menolong dalam kebajikan dan takwa." },
  { num: "Pilar 05", title: "Engkau Saudaraku", arabic: "إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ", ref: "QS. Al-Hujurat (49): 10 — Sesungguhnya orang-orang mukmin itu bersaudara." }
];

const FALLBACK_SURAH_1 = {
  namaLatin: "Al-Fatihah",
  arti: "Pembukaan",
  tempatTurun: "Mekah",
  jumlahAyat: 7,
  ayat: [
    { nomorAyat: 1, teksArab: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ", teksLatin: "Bismillāhir-raḥmānir-raḥīm(i).", teksIndonesia: "Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang." },
    { nomorAyat: 2, teksArab: "اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَۙ", teksLatin: "Al-ḥamdu lillāhi rabbil-‘ālamīn(a).", teksIndonesia: "Segala puji bagi Allah, Tuhan semesta alam," },
    { nomorAyat: 3, teksArab: "الرَّحْمٰنِ الرَّحِيْمِۙ", teksLatin: "Ar-raḥmānir-raḥīm(i).", teksIndonesia: "Yang Maha Pengasih lagi Maha Penyayang," },
    { nomorAyat: 4, teksArab: "مٰلِكِ يَوْمِ الدِّيْنِۗ", teksLatin: "Māliki yaumid-dīn(i).", teksIndonesia: "Pemilik hari Pembalasan." },
    { nomorAyat: 5, teksArab: "اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِيْنُۗ", teksLatin: "Iyyāka na‘budu wa iyyāka nasta‘īn(u).", teksIndonesia: "Hanya kepada Engkaulah kami menyembah dan hanya kepada Engkaulah kami memohon pertolongan." },
    { nomorAyat: 6, teksArab: "اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَۙ", teksLatin: "Ihdinaṣ-ṣirāṭal-mustaqīm(a).", teksIndonesia: "Bimbinglah kami ke jalan yang lurus," },
    { nomorAyat: 7, teksArab: "صِرَاطَ الَّذِيْنَ اَنْعَمْتَ عَلَيْهِمْ ۙ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّاۤلِّيْنَ", teksLatin: "Ṣirāṭal-lażīna an‘amta ‘alaihim, gairil-magḍūbi ‘alaihim wa laḍ-ḍāllīn(a).", teksIndonesia: "(yaitu) jalan orang-orang yang telah Engkau beri nikmat, bukan (jalan) mereka yang dimurkai dan bukan (pula jalan) orang-orang yang sesat." }
  ]
};

const HADITS_DATA = [
  { book: "Shahih Bukhari", arabic: "مَنْ بَنَى مَسْجِدًا لِلَّهِ بَنَى اللَّهُ لَهُ فِي الْجَنَّةِ مِثْلَهُ", text: "Barang siapa membangun masjid karena Allah, maka Allah akan membangunkan baginya yang semisal di surga.", ref: "HR. Bukhari No. 450" },
  { book: "Shahih Muslim", arabic: "أَحَبُّ الْبِلَادِ إِلَى اللَّهِ مَسَاجِدُهَا", text: "Tempat yang paling dicintai oleh Allah di muka bumi adalah masjid-masjidnya.", ref: "HR. Muslim No. 671" },
  { book: "Shahih Bukhari", arabic: "مَنْ أَحَبَّ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ، وَيُنْسَأَ لَهُ فِي أَثَرِهِ، فَلْيَصِلْ رَحِمَهُ", text: "Siapa yang ingin dilapangkan rezekinya dan dipanjangkan umurnya, hendaklah ia menyambung tali silaturahim.", ref: "HR. Bukhari No. 5986" },
  { book: "Sunan Tirmidzi", arabic: "تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ", text: "Senyummu di hadapan saudaramu adalah sedekah bagimu.", ref: "HR. Tirmidzi No. 1956" },
  { book: "Sunan Abu Dawud", arabic: "بَشِّرِ الْمَشَّائِينَ فِي الظُّلَمِ إِلَى الْمَسَاجِدِ بِالنُّورِ التَّامِّ يَوْمَ الْقِيَامَةِ", text: "Berilah kabar gembira bagi orang yang berjalan menuju masjid dalam kegelapan dengan cahaya sempurna di hari kiamat.", ref: "HR. Abu Dawud No. 561" },
  { book: "Sunan An-Nasa'i", arabic: "إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَلَا إِلَى أَمْوَالِكُمْ، وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ", text: "Sesungguhnya Allah tidak melihat rupa dan harta kalian, tetapi melihat hati dan amal kalian.", ref: "HR. Muslim & An-Nasa'i" },
  { book: "Sunan Ibnu Majah", arabic: "طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ", text: "Menuntut ilmu itu wajib atas setiap muslim.", ref: "HR. Ibnu Majah No. 224" }
];

const FALLBACK_PRAYERS = { Subuh: "04:08", Dzuhur: "11:46", Ashar: "15:10", Maghrib: "18:01", Isya: "19:16" };

let deferredInstallPrompt = null;
let state = {
  adminMode: false,
  activeSection: "home",
  newsFilter: "Semua",
  newsCarouselIndex: 0,
  programCarouselIndex: 0,
  programTab: "fundraising",
  featureTab: "direktori",
  mbmFilter: "Semua",
  zakatMode: "profesi",
  zakatResult: 0,
  tasbihCount: 0,
  tasbihTarget: 33,
  tasbihLabel: "Subhanallah",
  pustakaMode: "quran",
  activeDonateId: null,
  activeCourse: null,
  cityName: "Tangerang Selatan",
  tzOffset: 7,
  tzLabel: "WIB",
  currentSurahData: FALLBACK_SURAH_1,
  ayatLimit: 20,
  ayatQuery: "",
  fontStep: 0,
  pendingNewsThumb: "",
  pendingNewsImages: [],
  pendingNewsImageBytes: [],
  pendingProgramImages: [],
  editingNewsId: null,
  editingNewsImages: [],
  editingFundId: null,
  editingFundImages: [],
  tenants: loadStorage(KEYS.TENANTS, DEFAULT_TENANTS),
  directoryTenants: [],
  activeTenantSlug: "al-husainy-pamulang",
  tenantTab: "feed",
  loginRole: "auto",
  donateContext: { type: "global", tenantSlug: null, itemId: null, title: "" },
  pendingInvoice: null,
  news: structuredClone(DEFAULT_NEWS),
  fundraising: structuredClone(DEFAULT_FUNDRAISING),
  products: structuredClone(ECOMMERCE),
  courses: structuredClone(ELEARNING),
  replacedHomeDefaults: [],
  mbm: loadStorage(KEYS.MBM, DEFAULT_MBM),
  cart: loadStorage(KEYS.CART, []),
  prayerTimes: { ...FALLBACK_PRAYERS }
};

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

function saveStorage(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

function rupiah(n) {
  return "Rp " + Number(n || 0).toLocaleString("id-ID");
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

let toastTimer;
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2700);
}


const ICON_PATHS = {
  kopdar: ["M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2", "M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8", "M23 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"],
  kolaborasi: ["M12 2L2 7l10 5 10-5-10-5z", "M2 17l10 5 10-5", "M2 12l10 5 10-5"],
  sosial: ["M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"],
  quran: ["M4 19.5A2.5 2.5 0 0 1 6.5 17H20", "M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"],
  wakaf: ["M3 21h18", "M5 21V10l7-6 7 6v11", "M9 21v-6h6v6"],
  zakat: ["M12 1v22", "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"],
  cart: ["M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z", "M3 6h18", "M16 10a4 4 0 0 1-8 0"],
  tv: ["M2 7h20v12H2z", "M8 21h8", "M12 19v2"],
  learn: ["M22 10v6M2 10l10-5 10 5-10 5z", "M6 12v5c3 3 9 3 12 0v-5"]
};

function createIconSVG(key) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "18");
  svg.setAttribute("height", "18");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const paths = ICON_PATHS[key] || ICON_PATHS.kolaborasi;
  for (const d of paths) {
    const p = document.createElementNS(ns, "path");
    p.setAttribute("d", d);
    svg.appendChild(p);
  }
  return svg;
}

function buildVisualBar(badgeText, iconKey, accentClass, badgeClass) {
  const bar = el("div", `card-visual-bar${accentClass ? " " + accentClass : ""}`);
  const iconWrap = el("span", "card-visual-icon");
  iconWrap.setAttribute("aria-hidden", "true");
  iconWrap.appendChild(createIconSVG(iconKey));
  bar.append(el("span", badgeClass || "card-tag", badgeText), iconWrap);
  return bar;
}

function buildProgramMedia(item,iconKey,accentClass) {
  const media=el("div","program-card-media");
  const image=document.createElement("img");image.className="program-cover-image";image.src=item.images[0];image.alt=item.title;image.tabIndex=0;image.setAttribute("role","button");
  image.addEventListener("error",()=>{image.remove();const fallback=el("span","image-load-fallback","Foto tidak dapat dimuat");media.prepend(fallback);},{once:true});
  image.addEventListener("click",()=>openProgramDetails({...item,badge:item.badge||item.category,desc:item.desc||item.excerpt}));
  image.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();openProgramDetails({...item,badge:item.badge||item.category,desc:item.desc||item.excerpt});}});
  const label=buildVisualBar(item.badge||item.category,iconKey,accentClass,"program-badge");label.classList.add("program-media-label");
  media.append(image,label);return media;
}


async function shareContent(title, text) {
  const shareUrl = location.protocol.startsWith("http") ? location.href : "https://silaturahimantarmasjid.org/";
  const fullText = `${text}\n\nSelengkapnya di Portal SAM: ${shareUrl}`;
  if (navigator.share) {
    try {
      await navigator.share({ title, text, url: shareUrl });
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(fullText)}`, "_blank", "noopener,noreferrer");
  showToast("Membuka WhatsApp untuk berbagi...");
}

const FONT_LEVELS = [100, 112, 124];
const FONT_LABELS = ["Normal", "Besar (Ramah DKM)", "Ekstra Besar"];

function applyFontStep(step, announce) {
  const clamped = Math.max(0, Math.min(FONT_LEVELS.length - 1, step));
  state.fontStep = clamped;
  document.documentElement.style.fontSize = `${FONT_LEVELS[clamped]}%`;
  saveStorage(KEYS.FONT, clamped);
  if (announce) showToast(`Ukuran teks: ${FONT_LABELS[clamped]}`);
}

function updateOfflineBanner() {
  const banner = document.getElementById("offline-banner");
  if (!banner) return;
  banner.classList.toggle("hidden", navigator.onLine);
}

function initSplashScreen() {
  const splash = document.getElementById("splash-screen");
  if (!splash) return;
  setTimeout(() => splash.classList.add("is-done"), 620);
}

const IMAGE_UPLOAD_LIMIT = 50 * 1024 * 1024;
const IMAGE_MAX_COUNT = 6;
const IMAGE_DATA_URL_LIMIT = 270000;
const ALLOWED_IMAGE_EXTENSIONS = new Set(["png", "jpg", "jpeg", "webp"]);
async function validateImageFiles(files, maxCount = IMAGE_MAX_COUNT) {
  if (files.length > maxCount) throw new Error(`Maksimal ${maxCount} foto.`);
  if (files.reduce((sum, file) => sum + file.size, 0) > IMAGE_UPLOAD_LIMIT) throw new Error("Total ukuran foto maksimal 50 MB sekali unggah.");
  for (const file of files) {
    const ext=file.name.split(".").pop().toLowerCase();
    if (!ALLOWED_IMAGE_EXTENSIONS.has(ext) || !["image/jpeg","image/png","image/webp",""].includes(file.type)) throw new Error("Format ditolak. Gunakan JPG, JPEG, PNG, atau WebP; PDF/Word/Excel tidak diterima di kolom foto.");
    if (!file.size || file.size > IMAGE_UPLOAD_LIMIT) throw new Error("Setiap foto harus berukuran maksimal 50 MB.");
    const bytes=new Uint8Array(await file.slice(0,12).arrayBuffer());
    const isPng=bytes.length>=8&&bytes[0]===0x89&&bytes[1]===0x50&&bytes[2]===0x4e&&bytes[3]===0x47&&bytes[4]===0x0d&&bytes[5]===0x0a&&bytes[6]===0x1a&&bytes[7]===0x0a;
    const isJpeg=bytes.length>=3&&bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff;
    const isWebp=bytes.length>=12&&String.fromCharCode(...bytes.slice(0,4))==="RIFF"&&String.fromCharCode(...bytes.slice(8,12))==="WEBP";
    if (!isPng&&!isJpeg&&!isWebp) throw new Error(`${file.name}: file bukan gambar PNG, JPG, JPEG, atau WebP yang valid.`);
    if ((ext==="png"&&!isPng)||((ext==="jpg"||ext==="jpeg")&&!isJpeg)||(ext==="webp"&&!isWebp)) throw new Error(`${file.name}: ekstensi file tidak cocok dengan isi gambarnya.`);
    if ((file.type==="image/png"&&!isPng)||(file.type==="image/jpeg"&&!isJpeg)||(file.type==="image/webp"&&!isWebp)) throw new Error(`${file.name}: tipe file tidak cocok dengan isi gambarnya.`);
  }
}
async function compressImageFile(file, alreadyValidated = false) {
  if(!alreadyValidated)await validateImageFiles([file],1);
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();reader.onerror=()=>reject(new Error("Foto tidak dapat dibaca."));
    reader.onload=()=>{const img=new Image();img.onerror=()=>reject(new Error("File tidak dapat dibuka sebagai gambar."));img.onload=()=>{
      if(!img.width||!img.height||img.width*img.height>40000000)return reject(new Error("Resolusi gambar terlalu besar untuk diproses."));
      let maxDimension=1280;let data="";
      for(let resize=0;resize<6;resize++){
        const scale=Math.min(1,maxDimension/Math.max(img.width,img.height));const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
        const ctx=canvas.getContext("2d");if(!ctx)return reject(new Error("Browser tidak dapat memproses foto."));ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
        for(const quality of [0.82,0.72,0.62,0.52,0.42]){data=canvas.toDataURL("image/jpeg",quality);if(data.length<=IMAGE_DATA_URL_LIMIT)return resolve(data);}
        maxDimension=Math.round(maxDimension*0.78);
      }
      reject(new Error("Foto belum bisa dikompres ke ukuran aman. Coba gambar lain atau kurangi resolusinya."));
    };img.src=reader.result;};reader.readAsDataURL(file);
  });
}
async function compressImageFiles(files, maxCount = IMAGE_MAX_COUNT) {
  await validateImageFiles(files,maxCount);
  return Promise.all(files.map(file=>compressImageFile(file,true)));
}

function initImpactCounters() {
  const strip = document.getElementById("impact-stats");
  if (!strip) return;
  let animated = false;
  const runAnim = () => {
    if (animated) return;
    animated = true;
    strip.querySelectorAll(".impact-num").forEach((node) => {
      const target = Number(node.dataset.count) || 0;
      const suffix = node.dataset.suffix || "";
      const duration = 950;
      const start = performance.now();
      function step(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = Math.round(target * eased);
        node.textContent = val.toLocaleString("id-ID") + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        runAnim();
        io.disconnect();
      }
    }, { threshold: 0.25 });
    io.observe(strip);
  } else {
    runAnim();
  }
}

function renderFundSummary() {
  const box = document.getElementById("fund-summary-box");
  if (!box) return;
  box.classList.toggle("hidden", state.programTab !== "fundraising");
  if (state.programTab !== "fundraising") return;

  const totalTarget = state.fundraising.reduce((s, f) => s + (Number(f.target) || 0), 0);
  const totalRaised = state.fundraising.reduce((s, f) => s + (Number(f.raised) || 0), 0);
  const pct = totalTarget > 0 ? Math.min(100, Math.round((totalRaised / totalTarget) * 100)) : 0;

  const circumference = 2 * Math.PI * 48;
  const offset = circumference - (circumference * Math.max(pct, totalRaised > 0 ? 3 : 0)) / 100;
  const arc = document.getElementById("fund-donut-arc");
  if (arc) {
    arc.setAttribute("stroke-dasharray", circumference.toFixed(2));
    arc.setAttribute("stroke-dashoffset", offset.toFixed(2));
  }

  document.getElementById("fund-total-pct").textContent = `${pct}%`;
  document.getElementById("fund-total-raised").textContent = rupiah(totalRaised);
  document.getElementById("fund-total-meta").textContent =
    `terkumpul dari target ${rupiah(totalTarget)} pada ${state.fundraising.length} program aktif SAM.`;

  const pills = document.getElementById("fund-mini-bars");
  pills.replaceChildren();
  for (const f of state.fundraising) {
    const shortCode = f.id.toUpperCase();
    pills.appendChild(el("span", "fund-mini-pill", `${shortCode}: ${rupiah(f.raised)}`));
  }
}


function slugifyText(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || `masjid-${Date.now()}`;
}

async function hashPreviewCredential(slug, password) {
  const payload = new TextEncoder().encode(`${slug}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", payload);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function getActiveTenant() {
  return state.tenants.find((t) => t.slug === state.activeTenantSlug) || state.tenants[0];
}

function renderQRISPattern(seedText) {
  const svg = document.getElementById("qris-svg-preview");
  if (!svg) return;
  const ns = "http://www.w3.org/2000/svg";
  svg.replaceChildren();
  const bg = document.createElementNS(ns, "rect");
  bg.setAttribute("width", "120");
  bg.setAttribute("height", "120");
  bg.setAttribute("fill", "#ffffff");
  svg.appendChild(bg);

  let hash = 0;
  for (let i = 0; i < seedText.length; i++) {
    hash = ((hash << 5) - hash + seedText.charCodeAt(i)) | 0;
  }

  const size = 12;
  const cell = 10;
  const isFinder = (r, c) =>
    (r < 3 && c < 3) || (r < 3 && c >= size - 3) || (r >= size - 3 && c < 3);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      let dark = false;
      if (isFinder(r, c)) {
        dark = !(r === 1 && c === 1) && !(r === 1 && c === size - 2) && !(r === size - 2 && c === 1);
      } else {
        const bit = Math.abs((hash + r * 31 + c * 17) % 5);
        dark = bit < 2;
      }
      if (dark) {
        const rect = document.createElementNS(ns, "rect");
        rect.setAttribute("x", String(c * cell + 2));
        rect.setAttribute("y", String(r * cell + 2));
        rect.setAttribute("width", String(cell - 2));
        rect.setAttribute("height", String(cell - 2));
        rect.setAttribute("rx", "1.5");
        rect.setAttribute("fill", "#1c1613");
        svg.appendChild(rect);
      }
    }
  }
}

function renderTenantHub() {
  const select = document.getElementById("tenant-select");
  if (!select || !state.tenants.length) return;
  const tenant = getActiveTenant();
  state.activeTenantSlug = tenant.slug;

  select.replaceChildren();
  for (const t of state.tenants) {
    const opt = document.createElement("option");
    opt.value = t.slug;
    opt.textContent = `${t.name} (${t.city})`;
    select.appendChild(opt);
  }
  select.value = tenant.slug;

  document.getElementById("tenant-url-display").textContent = `https://silaturahimantarmasjid.org/m/${tenant.slug}`;
  const sitePreviewLink = document.getElementById("tenant-site-preview-link");
  if (sitePreviewLink) sitePreviewLink.href = `/m/${encodeURIComponent(tenant.slug)}`;
  const tenantPortalLink = document.getElementById("tenant-dkm-login-link");
  if (tenantPortalLink) tenantPortalLink.href = `index.html?login=dkm&username=${encodeURIComponent(tenant.samId || tenant.slug)}`;
  document.getElementById("tenant-city-badge").textContent = tenant.city;
  const samIdEl = document.getElementById("tenant-sam-id");
  if (samIdEl) samIdEl.textContent = `ID: ${tenant.samId || "SAM0000001"}`;
  const scoreEl = document.getElementById("tenant-score-badge");
  if (scoreEl) scoreEl.textContent = tenant.grade || "Grade A • ★★★★★";
  const brandRow = document.getElementById("tenant-branding-badges");
  if (brandRow) {
    brandRow.replaceChildren();
    for (const b of (tenant.brandings || [])) {
      brandRow.appendChild(el("span", "branding-pill", b));
    }
  }
  document.getElementById("tenant-name").textContent = tenant.name;
  document.getElementById("tenant-tagline").textContent = tenant.tagline;
  document.getElementById("tenant-address").textContent = tenant.address;
  document.getElementById("tenant-dkm").textContent = `Admin DKM: ${tenant.dkm}`;
  const mapsLink = document.getElementById("tenant-maps-link");
  if (mapsLink) mapsLink.href = tenant.mapsUrl || `https://maps.google.com/?q=${encodeURIComponent(tenant.address)}`;

  document.getElementById("tenant-panel-feed").classList.toggle("hidden", state.tenantTab !== "feed");
  document.getElementById("tenant-panel-fundraising").classList.toggle("hidden", state.tenantTab !== "fundraising");
  document.getElementById("tenant-panel-store").classList.toggle("hidden", state.tenantTab !== "store");
  const dkmPanel = document.getElementById("tenant-panel-dkm");
  if (dkmPanel) dkmPanel.classList.toggle("hidden", state.tenantTab !== "dkm");

  const feedList = document.getElementById("tenant-feed-list");
  feedList.replaceChildren();
  for (const post of tenant.posts) {
    const card = el("article", "tenant-post-card");
    const head = el("div", "tenant-post-head");
    head.append(el("strong", "", post.author), el("span", "", post.date));
    const body = el("p", "", post.body);
    const foot = el("div", "tenant-post-foot");
    const likeBtn = el("button", "btn-like-post", `❤ Aamiin / Dukung (${post.likes || 0})`);
    likeBtn.type = "button";
    likeBtn.addEventListener("click", () => {
      post.likes = (post.likes || 0) + 1;
      saveStorage(KEYS.TENANTS, state.tenants);
      renderTenantHub();
    });
    const shareBtn = el("button", "btn-copy", "Bagikan");
    shareBtn.type = "button";
    shareBtn.addEventListener("click", () => {
      shareContent(tenant.name, `[${tenant.name}] ${post.body}`);
    });
    foot.append(likeBtn, shareBtn);
    card.append(head, body, foot);
    feedList.appendChild(card);
  }

  const fundGrid = document.getElementById("tenant-fund-grid");
  fundGrid.replaceChildren();
  for (const item of tenant.fundraising) {
    const pct = item.target > 0 ? Math.min(100, Math.round((item.raised / item.target) * 100)) : 0;
    const card = el("article", "program-card");
    if(item.images?.length)card.append(buildProgramMedia(item,"wakaf","accent-emerald"));
    const track = el("div", "progress-track");
    const fill = el("div", "progress-fill");
    fill.style.width = `${Math.max(pct, item.raised > 0 ? 6 : 0)}%`;
    track.appendChild(fill);
    const stats = el("div", "program-stats", `Terkumpul ${rupiah(item.raised)} dari ${rupiah(item.target)} (${pct}%)`);
    const btn = el("button", "btn btn-primary btn-sm btn-full", "Sedekah ke Masjid Ini");
    btn.type = "button";
    btn.addEventListener("click", () => {
      openDonateModal(item.id, null, { type: "tenant", tenantSlug: tenant.slug, itemId: item.id, title: `${item.title} — ${tenant.name}` });
    });
    card.append(...(item.images?.length?[]:[buildVisualBar(item.badge, "wakaf", "accent-emerald", "program-badge")]), el("h3", "", item.title), el("p", "", item.desc), track, stats, btn);
    fundGrid.appendChild(card);
  }

  const storeGrid = document.getElementById("tenant-store-grid");
  storeGrid.replaceChildren();
  for (const prod of tenant.products) {
    const card = el("article", "program-card");
    if(prod.images?.length)card.append(buildProgramMedia(prod,"cart","accent-amber"));
    const btn = el("button", "btn btn-primary btn-sm btn-full", "Pesan via DKM Masjid");
    btn.type = "button";
    btn.addEventListener("click", () => {
      openWA(`Assalamu'alaikum ${tenant.dkm} (${tenant.name}), saya tertarik memesan *${prod.title}* (${rupiah(prod.price)}) dari katalog website masjid di Portal SAM.`);
    });
    card.append(...(prod.images?.length?[]:[buildVisualBar(prod.badge, "cart", "accent-amber", "program-badge")]), el("h3", "", prod.title), el("p", "", prod.desc), el("div", "program-price", rupiah(prod.price)), btn);
    storeGrid.appendChild(card);
  }

  const dkmList = document.getElementById("tenant-dkm-list");
  if (dkmList) {
    dkmList.replaceChildren();
    const members = tenant.dkmMembers || [{ role: "Ketua DKM", name: tenant.dkm, phone: tenant.wa }];
    for (const m of members) {
      const item = el("div", "dkm-item");
      const left = el("div", "");
      left.append(el("strong", "", m.name), el("span", "", m.role));
      item.append(left, el("span", "tenant-city-pill", m.phone || "-"));
      dkmList.appendChild(item);
    }
  }

  const progList = document.getElementById("tenant-program-list");
  if (progList) {
    progList.replaceChildren();
    const progs = tenant.dkmPrograms || [{ title: "Kajian Pekanan & Pemberdayaan Jamaah", schedule: "Setiap Pekan", status: "Berjalan" }];
    for (const p of progs) {
      const item = el("div", "dkm-item");
      const left = el("div", "");
      left.append(el("strong", "", p.title), el("span", "", p.schedule));
      item.append(left, el("span", "branding-pill", p.status || "Berjalan"));
      progList.appendChild(item);
    }
  }
}

function openWA(msg) {
  window.open(`https://wa.me/${WA_ADMIN}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
}

async function fetchPrayerTimes() {
  const tvLoc = document.getElementById("tv-live-loc");
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 7000);
  if (tvLoc) tvLoc.textContent = `LIVE • Jadwal Sholat ${state.cityName}`;
  try {
    const url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(state.cityName)}&country=Indonesia&method=20`;
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error("API fail");
    const json = await res.json();
    const t = json.data.timings;
    state.prayerTimes = {
      Subuh: t.Fajr.slice(0, 5),
      Dzuhur: t.Dhuhr.slice(0, 5),
      Ashar: t.Asr.slice(0, 5),
      Maghrib: t.Maghrib.slice(0, 5),
      Isya: t.Isha.slice(0, 5)
    };
  } catch {
    state.prayerTimes = { ...FALLBACK_PRAYERS };
  } finally {
    clearTimeout(timeout);
  }
  renderPrayerClock();
}

function getLocalCityNow() {
  const now = new Date();
  return new Date(now.getTime() + (now.getTimezoneOffset() * 60000) + state.tzOffset * 3600000);
}

function syncPrayerCells(container, cellClass, entries, nextName) {
  if (container.children.length !== entries.length) {
    container.replaceChildren();
    for (const [name, str] of entries) {
      const cell = el("div", `${cellClass}${name === nextName ? " is-next" : ""}`);
      cell.dataset.prayer = name;
      cell.append(el("span", "", name), el("strong", "", str));
      container.appendChild(cell);
    }
    return;
  }
  entries.forEach(([name, str], idx) => {
    const cell = container.children[idx];
    cell.classList.toggle("is-next", name === nextName);
    cell.children[0].textContent = name;
    cell.children[1].textContent = str;
  });
}

function renderPrayerClock() {
  const wib = getLocalCityNow();
  const pad = (n) => String(n).padStart(2, "0");
  const clockStr = `${pad(wib.getHours())}:${pad(wib.getMinutes())}:${pad(wib.getSeconds())}`;
  document.getElementById("live-clock").textContent = `${clockStr} ${state.tzLabel}`;
  document.getElementById("tv-clock").textContent = clockStr;
  document.getElementById("tv-mini-clock").textContent = `${clockStr} ${state.tzLabel}`;

  const dateFmt = wib.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  document.getElementById("tv-date-str").textContent = dateFmt;

  const curSec = wib.getHours() * 3600 + wib.getMinutes() * 60 + wib.getSeconds();
  const entries = Object.entries(state.prayerTimes);
  let nextName = entries[0][0];
  let diffSec = 0;
  let found = false;

  for (const [name, str] of entries) {
    const [h, m] = str.split(":").map(Number);
    const sec = h * 3600 + m * 60;
    if (sec > curSec) {
      nextName = name;
      diffSec = sec - curSec;
      found = true;
      break;
    }
  }
  if (!found) {
    const [h, m] = entries[0][1].split(":").map(Number);
    diffSec = (24 * 3600 - curSec) + (h * 3600 + m * 60);
  }

  const hrs = Math.floor(diffSec / 3600);
  const mins = Math.floor((diffSec % 3600) / 60);
  const secs = diffSec % 60;
  const cdText = `Menuju ${nextName}: ${hrs}j ${mins}m ${secs}d`;
  document.getElementById("next-prayer-countdown").textContent = cdText;
  document.getElementById("tv-next-badge").textContent = cdText;

  syncPrayerCells(document.getElementById("prayer-times-grid"), "prayer-cell", entries, nextName);
  syncPrayerCells(document.getElementById("tv-prayer-bar"), "tv-cell", entries, nextName);
}

function mapServerHomeNews(row) {
  const images=Array.isArray(row.images)?row.images:[];
  return { id:`home-news-${row.id}`,serverId:Number(row.id),title:row.title,category:row.category||"Berita",date:row.created_at?new Date(row.created_at.replace(" ","T")).toLocaleDateString("id-ID"):"",excerpt:row.summary||String(row.body||"").slice(0,320),body:row.body||"",sourceUrl:row.source_url||row.sourceUrl||"",thumb:images[0]||"",images };
}
function mapServerHomeProgram(row) {
  return { id:`home-program-${row.id}`,serverId:Number(row.id),replacesDefaultId:row.replacesDefaultId||null,badge:row.category||"Program SAM",title:row.title,target:Number(row.target_amount??row.targetAmount)||0,raised:Number(row.raised_amount??row.raised)||0,cta:"Dukung Program",desc:row.body,images:Array.isArray(row.images)?row.images:[] };
}
function mapServerCatalogItem(row) {
  const contentType=row.content_type||row.type;
  const common={id:`home-${contentType}-${row.id}`,serverId:Number(row.id),replacesDefaultId:row.replacesDefaultId||null,badge:row.category||"SAM",title:row.title,desc:row.body,images:Array.isArray(row.images)?row.images:[]};
  const amount=Number(row.target_amount??row.targetAmount)||0;
  return contentType==="product"?{...common,price:amount}:{...common,price:amount,fee:amount?rupiah(amount):"Seikhlasnya",trainer:row.author||""};
}
async function loadHomeContent() {
  try {
    const {items,replacedDefaultIds=[]}=await SAMAPI.get("home/content");
    state.replacedHomeDefaults=replacedDefaultIds;
    state.news=[...items.filter((row)=>row.content_type==="news").map((row)=>({...mapServerHomeNews(row),replacesDefaultId:row.replacesDefaultId||null})),...structuredClone(DEFAULT_NEWS).filter((row)=>!replacedDefaultIds.includes(row.id))];
    state.fundraising=[...items.filter((row)=>row.content_type==="fundraising").map(mapServerHomeProgram),...structuredClone(DEFAULT_FUNDRAISING).filter((row)=>!replacedDefaultIds.includes(row.id))];
    state.products=[...items.filter((row)=>row.content_type==="product").map(mapServerCatalogItem),...structuredClone(ECOMMERCE).filter((row)=>!replacedDefaultIds.includes(row.id))];
    state.courses=[...items.filter((row)=>row.content_type==="elearning").map(mapServerCatalogItem),...structuredClone(ELEARNING).filter((row)=>!replacedDefaultIds.includes(row.id))];
    renderNews();renderPrograms();
  } catch { state.news=structuredClone(DEFAULT_NEWS);state.fundraising=structuredClone(DEFAULT_FUNDRAISING);state.products=structuredClone(ECOMMERCE);state.courses=structuredClone(ELEARNING);renderNews();renderPrograms(); }
}

async function loadPublicMosqueDirectory(){try{const {tenants}=await SAMAPI.get("tenants");state.directoryTenants=Array.isArray(tenants)?tenants:[];renderMosques();}catch{/* Keep the curated directory preview when the public API is unavailable. */}}

function carouselVisibleCount() { return window.matchMedia("(max-width: 680px)").matches?1:window.matchMedia("(max-width: 1000px)").matches?2:4; }
function updateCarousel(track,previous,next,status,index,count,label) {
  if(!track||!previous||!next)return index;
  const visible=carouselVisibleCount();const maxIndex=Math.max(0,count-visible);index=Math.max(0,Math.min(index,maxIndex));
  const step=(track.firstElementChild?.getBoundingClientRect().width||0)+(parseFloat(getComputedStyle(track).gap)||0);
  track.style.transform=`translate3d(${-step*index}px,0,0)`;previous.hidden=index<=0;next.hidden=index>=maxIndex;
  if(status)status.textContent=count?`${label}: ${index+1}–${Math.min(index+visible,count)} dari ${count}`:`Belum ada ${label.toLowerCase()}`;
  return index;
}
function syncNewsCarousel() {
  if(state.newsFilter==="Video"){document.getElementById("news-carousel-prev").hidden=true;document.getElementById("news-carousel-next").hidden=true;return;}
  const list=state.newsFilter==="Semua"?state.news:state.news.filter((item)=>item.category===state.newsFilter);
  state.newsCarouselIndex=updateCarousel(document.getElementById("news-grid"),document.getElementById("news-carousel-prev"),document.getElementById("news-carousel-next"),document.getElementById("news-carousel-status"),state.newsCarouselIndex,list.length,"Berita");
}
function syncProgramCarousel() {
  const list=state.programTab==="ecommerce"?state.products:state.programTab==="elearning"?state.courses:state.fundraising;
  state.programCarouselIndex=updateCarousel(document.getElementById("program-stage"),document.getElementById("program-carousel-prev"),document.getElementById("program-carousel-next"),document.getElementById("program-carousel-status"),state.programCarouselIndex,list.length,"Program");
}
function renderNews() {
  const grid = document.getElementById("news-grid");
  const vGrid = document.getElementById("video-grid");
  const isVideo = state.newsFilter === "Video";
  grid.classList.toggle("hidden", isVideo);
  if (vGrid) vGrid.classList.toggle("hidden", !isVideo);
  if (isVideo) {
    document.getElementById("news-carousel-prev").hidden=true;document.getElementById("news-carousel-next").hidden=true;
    renderVideos();
    return;
  }

  grid.replaceChildren();
  const list = state.newsFilter === "Semua" ? state.news : state.news.filter((n) => n.category === state.newsFilter);

  if (!list.length) {
    state.newsCarouselIndex=0;syncNewsCarousel();
    grid.appendChild(el("p", "lead-text", "Belum ada kabar di kategori ini."));
    return;
  }
  for (const item of list) {
    const card = el("article", "news-card");
    const actions = el("div", "news-card-actions");

    const readBtn = el("button", "btn-text", "Lihat selengkapnya →");
    readBtn.type = "button";
    readBtn.addEventListener("click", () => {
      document.getElementById("detail-tag").textContent = item.category;
      document.getElementById("detail-title").textContent = item.title;
      document.getElementById("detail-meta").textContent = item.date;
      document.getElementById("detail-summary").textContent = item.excerpt||"";
      document.getElementById("detail-summary").classList.toggle("hidden",!item.excerpt);
      document.getElementById("detail-body").textContent = item.body||item.excerpt||"";
      const source=document.getElementById("detail-source");source.href=item.sourceUrl||"#";source.classList.toggle("hidden",!item.sourceUrl);
      renderDetailGallery(item.images || (item.thumb ? [item.thumb] : []), item.title);
      openModal("modal-news-detail");
    });

    const delBtn = el("button", "btn-delete-news", "Hapus");
    delBtn.type = "button";
    delBtn.addEventListener("click", async () => {
      if(!item.serverId)return showToast("Berita contoh tidak bisa dihapus.");
      try{await SAMAPI.delete(`admin/content/${encodeURIComponent(item.serverId)}`);}catch(error){return showToast(error.message);}
      state.news = state.news.filter((n) => n.id !== item.id);
      renderNews();
      showToast("Berita dihapus dari server");
    });

    const editBtn = el("button", "btn-edit-news", "Edit"); editBtn.type = "button";
    editBtn.addEventListener("click", () => {
      state.pendingNewsThumb="";state.editingNewsId=item.id;state.editingNewsImages=[];state.pendingNewsImages=[...(item.images||(item.thumb?[item.thumb]:[]))];state.pendingNewsImageBytes=state.pendingNewsImages.map(()=>0);
      document.getElementById("n-title").value=item.title||"";document.getElementById("n-cat").value=item.category||"Kopdar";document.getElementById("n-date").value=item.date||"";document.getElementById("n-excerpt").value=item.excerpt||"";document.getElementById("n-body").value=item.body||item.excerpt||"";document.getElementById("n-source").value=item.sourceUrl||"";document.getElementById("n-thumb").value="";renderNewsImagePreview();
      document.querySelector("#modal-add-news h3").textContent="Edit Berita";document.querySelector('#add-news-form [type="submit"]').textContent="Simpan Perubahan";openModal("modal-add-news");
    });
    const adminNewsActions=state.adminMode?[editBtn,...(item.serverId?[delBtn]:[])]:[];

    const shareBtn = el("button", "btn-share-soft", "Bagikan");
    shareBtn.type = "button";
    shareBtn.addEventListener("click", () => {
      shareContent(item.title, `Info SAM (${item.date}): ${item.title} — ${item.excerpt}`);
    });

    const rightActs = el("div", "ayat-actions");
    rightActs.append(shareBtn, ...adminNewsActions);
    actions.append(readBtn, rightActs);

    const nIcon = item.category === "Kopdar" ? "kopdar" : item.category === "Sosial" ? "sosial" : "kolaborasi";
    const nAccent = item.category === "Sosial" ? "accent-emerald" : item.category === "Kolaborasi" ? "accent-blue" : "";
    const cardImage=item.thumb||(item.images||[])[0];const hasPhoto=typeof cardImage==="string"&&cardImage.startsWith("data:image/");
    if(hasPhoto){
      const media=el("div","news-card-media");const thumbImg=document.createElement("img");thumbImg.src=cardImage;thumbImg.alt=item.title;thumbImg.className="news-thumb";thumbImg.loading="lazy";thumbImg.addEventListener("error",()=>{thumbImg.remove();media.prepend(el("span","image-load-fallback","Foto tidak dapat dimuat"));},{once:true});
      const meta=el("div","news-card-media-meta");meta.append(el("span","card-tag",item.category),el("span","news-card-media-date",item.date));media.append(thumbImg,meta);card.append(media);
    }else card.append(buildVisualBar(item.category,nIcon,nAccent,"card-tag"));
    card.append(
      el("h3", "", item.title),
      el("span", "news-date", item.date),
      el("p", "news-excerpt", item.excerpt),
      actions
    );
    grid.appendChild(card);
  }
  syncNewsCarousel();
}

function openHomeContentEditor(type,item=null) {
  state.editingFundId=item?.id||null;
  state.editingFundImages=item?.images||[];
  state.pendingProgramImages=[];
  const form=document.getElementById("add-program-form");form.reset();
  document.getElementById("p-type").value=type;
  document.getElementById("p-title").value=item?.title||"";
  document.getElementById("p-category").value=item?.badge||"";
  document.getElementById("p-desc").value=item?.desc||"";
  const feeValue=typeof item?.fee==="number"?item.fee:Number(String(item?.fee||"").replace(/\D/g,""))||0;
  document.getElementById("p-target").value=Number(item?.target??item?.price??feeValue)||0;
  document.getElementById("p-author").value=item?.trainer||"";
  document.getElementById("p-images").value="";
  renderHomeContentImagePreview(state.editingFundImages);
  updateHomeContentEditorType();
  document.querySelector("#modal-add-program h3").textContent=item?"Edit Konten":"Tambah Konten";
  document.querySelector('#add-program-form [type="submit"]').textContent=item?"Simpan Perubahan":"Terbitkan";
  openModal("modal-add-program");
}

function renderHomeContentImagePreview(images) {
  const preview=document.getElementById("p-images-preview");if(!preview)return;preview.replaceChildren();
  images.forEach((src,index)=>{const wrap=el("div","admin-image-preview-item");const image=document.createElement("img");image.src=src;image.alt=`Foto konten ${index+1}`;const remove=el("button","btn-delete-news","Hapus");remove.type="button";remove.addEventListener("click",()=>{const replacing=Boolean(document.getElementById("p-images").files.length);if(replacing)state.pendingProgramImages=state.pendingProgramImages.filter((_,i)=>i!==index);else state.editingFundImages=state.editingFundImages.filter((_,i)=>i!==index);renderHomeContentImagePreview(replacing?state.pendingProgramImages:state.editingFundImages);});wrap.append(image,remove);preview.append(wrap);});
}

function updateHomeContentEditorType() {
  const type=document.getElementById("p-type")?.value||"fundraising";
  const labels={fundraising:"Target dana (Rp)",product:"Harga produk (Rp)",elearning:"Biaya kelas (Rp)"};
  const title={fundraising:"Program E-Fundraising",product:"Produk E-Commerce",elearning:"Kelas E-Learning"};
  document.getElementById("p-value-label").textContent=labels[type]||labels.fundraising;
  document.getElementById("p-author-group").classList.toggle("hidden",type!=="elearning");
  document.querySelector("#modal-add-program .eyebrow").textContent=title[type]||title.fundraising;
}

function addHomeContentAdminActions(parent,item,type) {
  if(!state.adminMode)return;
  const edit=el("button","btn-edit-news","Edit");edit.type="button";edit.addEventListener("click",()=>openHomeContentEditor(type,item));parent.append(edit);
  if(item.serverId){const del=el("button","btn-delete-news","Hapus");del.type="button";del.addEventListener("click",async()=>{try{await SAMAPI.delete(`admin/content/${encodeURIComponent(item.serverId)}`);}catch(error){return showToast(error.message);}const key=type==="fundraising"?"fundraising":type==="product"?"products":"courses";state[key]=state[key].filter(entry=>entry.id!==item.id);renderPrograms();showToast("Konten dihapus dari website");});parent.append(del);}
}

function renderVideos() {
  const vGrid = document.getElementById("video-grid");
  if (!vGrid) return;
  vGrid.replaceChildren();
  for (const v of YOUTUBE_VIDEOS) {
    const card = el("article", "video-card");
    const frameWrap = el("div", "video-frame-wrap");
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${v.embedId}`;
    iframe.title = v.title;
    iframe.loading = "lazy";
    iframe.allowFullscreen = true;
    frameWrap.appendChild(iframe);

    const body = el("div", "video-card-body");
    body.append(el("span", "card-tag", "YouTube SAM"), el("h3", "", v.title), el("span", "news-date", v.date), el("p", "news-excerpt", v.desc));
    card.append(frameWrap, body);
    vGrid.appendChild(card);
  }
}

function renderDoaHarian() {
  const grid = document.getElementById("doa-grid");
  if (!grid) return;
  grid.replaceChildren();
  const q = (document.getElementById("doa-search")?.value || "").trim().toLowerCase();
  const items = DOA_HARIAN_LIST.filter((d) => !q || d.judul.toLowerCase().includes(q) || d.arti.toLowerCase().includes(q));
  if (!items.length) {
    grid.appendChild(el("p", "dalil-translation", "Doa tidak ditemukan."));
    return;
  }
  for (const d of items) {
    const card = el("article", "dalil-card");
    const foot = el("div", "dalil-foot");
    const copyBtn = el("button", "btn-copy", "Salin");
    copyBtn.type = "button";
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(`${d.judul}\n${d.arab}\n${d.latin}\n"${d.arti}" (${d.sumber})`);
        showToast("Doa disalin");
      } catch {
        showToast("Gagal menyalin");
      }
    });
    foot.append(el("span", "", `${d.judul} • ${d.sumber}`), copyBtn);
    card.append(el("p", "arabic-text", d.arab), el("p", "latin-text", d.latin), el("p", "dalil-translation", `"${d.arti}"`), foot);
    grid.appendChild(card);
  }
}

function renderPrograms() {
  renderFundSummary();
  const stage = document.getElementById("program-stage");
  stage.replaceChildren();

  if (state.programTab === "fundraising") {
    for (const item of state.fundraising) {
      const pct = item.target > 0 ? Math.min(100, Math.round((item.raised / item.target) * 100)) : 0;
      const card = el("article", "program-card");
      const fIcon = item.id === "gbq" ? "quran" : item.id === "gwm" ? "wakaf" : item.id === "gsz" ? "zakat" : "sosial";
      const fAccent = item.id === "gwm" ? "accent-emerald" : item.id === "gsz" ? "accent-amber" : "";
      if(item.images?.length)card.append(buildProgramMedia(item,fIcon,fAccent));
      const track = el("div", "progress-track");
      const fill = el("div", "progress-fill");
      fill.style.width = `${Math.max(pct, 3)}%`;
      track.appendChild(fill);

      const stats = el("div", "program-stats");
      stats.append(el("span", "", `Terkumpul: ${rupiah(item.raised)}`), el("span", "", `Target: ${rupiah(item.target)}`));

      const btnRow = el("div", "card-btn-row");
      const btn = el("button", "btn btn-primary btn-sm", item.cta);
      btn.type = "button";
      btn.addEventListener("click", () => openDonateModal(item.id));

      const shareFundBtn = el("button", "btn-share-soft", "Bagikan");
      shareFundBtn.type = "button";
      shareFundBtn.addEventListener("click", () => {
        shareContent(item.title, `Mari dukung ${item.title} di SAM (Target ${rupiah(item.target)}). ${item.desc}`);
      });
      btnRow.append(btn, shareFundBtn);
      addHomeContentAdminActions(btnRow,item,"fundraising");

      card.append(...(item.images?.length?[]:[buildVisualBar(item.badge, fIcon, fAccent, "program-badge")]), el("h3", "", item.title), el("p", "", item.desc), track, stats, btnRow);
      card.querySelector("h3")?.addEventListener("click", () => openProgramDetails(item));
      stage.appendChild(card);
    }
    syncProgramCarousel();
    return;
  }

  if (state.programTab === "ecommerce") {
    for (const prod of state.products) {
      const card = el("article", "program-card");
      if(prod.images?.length)card.append(buildProgramMedia(prod,"cart","accent-amber"));
      const btn = el("button", "btn btn-primary btn-sm btn-full", "+ Tambah ke Keranjang");
      btn.type = "button";
      btn.addEventListener("click", () => addToCart(prod));

      const pIcon = prod.id === "p2" ? "tv" : "cart";
      const pAccent = prod.id === "p2" ? "accent-blue" : "accent-amber";
      const title=el("h3","",prod.title);title.addEventListener("click",()=>openProgramDetails({...prod,badge:prod.badge,desc:prod.desc}));
      card.append(...(prod.images?.length?[]:[buildVisualBar(prod.badge, pIcon, pAccent, "program-badge")]),title,
        el("p", "", prod.desc),
        el("div", "program-price", rupiah(prod.price)),
        btn
      );
      addHomeContentAdminActions(card,prod,"product");
      stage.appendChild(card);
    }
    syncProgramCarousel();
    return;
  }

  for (const course of state.courses) {
    const card = el("article", "program-card");
    if(course.images?.length)card.append(buildProgramMedia(course,"learn","accent-blue"));
    const btn = el("button", "btn btn-primary btn-sm btn-full", "Daftar Sekarang");
    btn.type = "button";
    btn.addEventListener("click", () => {
      state.activeCourse = course;
      document.getElementById("course-modal-title").textContent = course.title;
      document.getElementById("course-modal-meta").textContent = `Trainer: ${course.trainer} • Biaya: ${course.fee}`;
      openModal("modal-course");
    });

    const title=el("h3","",course.title);title.addEventListener("click",()=>openProgramDetails({...course,badge:course.badge,desc:course.desc}));
    card.append(...(course.images?.length?[]:[buildVisualBar(course.badge, "learn", "accent-blue", "program-badge")]),title,
      el("p", "", course.desc),
      el("div", "program-stats", `Trainer: ${course.trainer}`),
      el("div", "program-price", typeof course.fee==="number"?rupiah(course.fee):course.fee),
      btn
    );
    addHomeContentAdminActions(card,course,"elearning");
    stage.appendChild(card);
  }
  syncProgramCarousel();
}

function renderDetailGallery(images, title = "Foto kegiatan") {
  const gallery = document.getElementById("detail-gallery");
  if (!gallery) return;
  gallery.replaceChildren();
  const valid=(images||[]).filter((image)=>typeof image==="string"&&image.startsWith("data:image/"));gallery.dataset.count=String(valid.length);
  valid.forEach((src, index) => {
    const frame=el("div","photo-detail-frame");const image=document.createElement("img");image.src=src;image.alt=`${title} · foto ${index+1}`;image.addEventListener("error",()=>{image.remove();frame.append(el("span","image-load-fallback","Foto ini tidak dapat dimuat"));},{once:true});frame.append(image);gallery.append(frame);
  });
}

function renderNewsImagePreview() {
  const preview=document.getElementById("n-images-preview");if(!preview)return;preview.replaceChildren();
  state.pendingNewsImages.forEach((src,index)=>{
    const item=el("div","admin-image-preview-item");const image=document.createElement("img");image.src=src;image.alt=`Foto berita ${index+1}`;
    const label=el("small","",index===0?"Foto sampul":"Foto pendukung");const remove=el("button","btn-delete-news","Hapus foto");remove.type="button";remove.addEventListener("click",()=>{state.pendingNewsImages.splice(index,1);state.pendingNewsImageBytes.splice(index,1);state.pendingNewsThumb=state.pendingNewsImages[0]||"";renderNewsImagePreview();});
    item.append(image,label,remove);preview.append(item);
  });
  preview.dataset.count=String(state.pendingNewsImages.length);
}

function openProgramDetails(item) {
  document.getElementById("program-detail-title").textContent = item.title;
  document.getElementById("program-detail-category").textContent = item.badge || "PROGRAM SAM";
  document.getElementById("program-detail-body").textContent = item.desc;
  renderProgramDetailGallery(item.images || [], item.title);
  openModal("modal-program-detail");
}

function renderProgramDetailGallery(images, title) {
  const gallery = document.getElementById("program-detail-gallery");
  if (!gallery) return;
  gallery.replaceChildren();
  images.forEach((src,index)=>{const frame=el("div","photo-detail-frame");const image=document.createElement("img");image.src=src;image.alt=`${title} · foto ${index+1}`;image.addEventListener("error",()=>{image.remove();frame.append(el("span","image-load-fallback","Foto ini tidak dapat dimuat"));},{once:true});frame.append(image);gallery.append(frame);});
}

function resetDonateSteps() {
  document.getElementById("donate-step-form").classList.remove("hidden");
  document.getElementById("donate-step-qris").classList.add("hidden");
  document.getElementById("donate-step-receipt").classList.add("hidden");
}

function openDonateModal(fundId, presetNominal, ctx) {
  resetDonateSteps();
  if (presetNominal && presetNominal >= 10000) {
    document.getElementById("d-amount").value = Math.round(presetNominal);
  }
  if (ctx && ctx.type === "tenant") {
    state.donateContext = ctx;
    document.getElementById("donate-scope-badge").textContent = "E-Fundraising Masjid • Rekening Terpusat SAM";
    document.getElementById("donate-program-title").textContent = ctx.title;
  } else {
    const item = state.fundraising.find((f) => f.id === fundId) || state.fundraising[0];
    state.activeDonateId = item.id;
    state.donateContext = { type: "global", tenantSlug: null, itemId: item.id, title: item.title };
    document.getElementById("donate-scope-badge").textContent = "E-Fundraising SAM • Auto-Settlement";
    document.getElementById("donate-program-title").textContent = item.title;
  }
  openModal("modal-donate");
}

function addToCart(prod) {
  const existing = state.cart.find((c) => c.id === prod.id);
  if (existing) existing.qty += 1;
  else state.cart.push({ ...prod, qty: 1 });
  saveStorage(KEYS.CART, state.cart);
  updateCartBadge();
  showToast(`${prod.title} masuk keranjang`);
}

function updateCartBadge() {
  const count = state.cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById("cart-count").textContent = String(count);
}

function calcCartShipping() {
  if (!state.cart.length) return 0;
  const cityVal = document.getElementById("ec-city")?.value || "Tangerang Selatan|12000";
  const courierVal = document.getElementById("ec-courier")?.value || "JNE REG|1";
  const baseFee = Number(cityVal.split("|")[1]) || 12000;
  const mult = Number(courierVal.split("|")[1]) || 1;
  return Math.round((baseFee * mult) / 1000) * 1000;
}

function renderCartModal() {
  const list = document.getElementById("cart-items-list");
  list.replaceChildren();
  if (!state.cart.length) {
    list.appendChild(el("p", "modal-desc", "Keranjang masih kosong. Pilih produk di tab E-Commerce."));
    const subEl = document.getElementById("cart-subtotal-price");
    const shipEl = document.getElementById("cart-shipping-price");
    if (subEl) subEl.textContent = rupiah(0);
    if (shipEl) shipEl.textContent = rupiah(0);
    document.getElementById("cart-total-price").textContent = rupiah(0);
    return;
  }

  let subtotal = 0;
  for (const item of state.cart) {
    subtotal += item.price * item.qty;
    const row = el("div", "cart-row");
    const info = el("div", "");
    if(item.images?.[0]?.startsWith("data:image/")){const image=document.createElement("img");image.src=item.images[0];image.alt=item.title;image.className="cart-item-thumb";row.append(image);}
    info.append(el("strong", "", item.title), el("div", "news-date", rupiah(item.price)));

    const qtyWrap = el("div", "cart-qty");
    const minus = el("button", "", "-");
    minus.type = "button";
    minus.addEventListener("click", () => changeCartQty(item.id, -1));
    const plus = el("button", "", "+");
    plus.type = "button";
    plus.addEventListener("click", () => changeCartQty(item.id, 1));

    qtyWrap.append(minus, el("strong", "", String(item.qty)), plus);
    row.append(info, qtyWrap);
    list.appendChild(row);
  }
  const shipping = calcCartShipping();
  const subEl = document.getElementById("cart-subtotal-price");
  const shipEl = document.getElementById("cart-shipping-price");
  if (subEl) subEl.textContent = rupiah(subtotal);
  if (shipEl) shipEl.textContent = rupiah(shipping);
  document.getElementById("cart-total-price").textContent = rupiah(subtotal + shipping);
}

function changeCartQty(id, delta) {
  const item = state.cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter((c) => c.id !== id);
  saveStorage(KEYS.CART, state.cart);
  updateCartBadge();
  renderCartModal();
}

function renderMosques() {
  const grid = document.getElementById("mosque-grid");
  grid.replaceChildren();
  const q = document.getElementById("mosque-search").value.trim().toLowerCase();
  const tag = document.getElementById("mosque-tag-filter").value;

  const liveTenants=state.directoryTenants.map((t)=>({slug:t.slug,name:t.name,area:[t.city,t.province].filter(Boolean).join(", ")||"Jaringan SAM",tag:"Anggota Jaringan SAM",branding:"",desc:t.tagline||"Website masjid dan informasi kegiatan dari DKM.",maps:t.mapsUrl||`https://maps.google.com/?q=${encodeURIComponent([t.name,t.address].filter(Boolean).join(" "))}`,cover:t.cover||"",siteUrl:`/m/${encodeURIComponent(t.slug)}`}));
  // Prefer the real directory. Curated preview entries appear only when the API is unavailable or empty.
  const directory = liveTenants.length ? liveTenants : MOSQUES;
  const filtered = directory.filter((m) => {
    const matchQ = !q || m.name.toLowerCase().includes(q) || m.area.toLowerCase().includes(q);
    const matchTag = tag === "Semua" || m.tag === tag || m.branding === tag;
    return matchQ && matchTag;
  });

  if (!filtered.length) {
    grid.appendChild(el("p", "lead-text", "Masjid tidak ditemukan. Coba kata kunci lain."));
    return;
  }

  for (const m of filtered) {
    const card = el("article", "mosque-card");
    if (m.cover) { const visual=el("div","mosque-card-visual");const photo=document.createElement("img");photo.src=m.cover;photo.alt=`Foto sampul ${m.name}`;photo.loading="lazy";photo.decoding="async";visual.append(photo);card.append(visual); }
    const link = el("a", "btn-text", "Buka di Google Maps →");
    link.href = m.maps;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const content=el("div","mosque-card-content");content.append(el("span", "card-tag", m.tag), el("h3", "", m.name), el("span", "news-date", m.area), el("p", "news-excerpt", m.desc));if(m.siteUrl){const siteLink=el("a","btn-text","Lihat website masjid →");siteLink.href=m.siteUrl;content.append(siteLink);}content.append(link);
    if(state.adminMode&&m.slug){
      const upload=document.createElement("input");upload.type="file";upload.accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp";upload.className="sr-only";upload.setAttribute("aria-label",`Pilih foto sampul ${m.name}`);
      const edit=el("button","btn btn-outline btn-sm","Ubah foto masjid");edit.type="button";edit.addEventListener("click",()=>upload.click());
      upload.addEventListener("change",async()=>{const file=upload.files?.[0];if(!file)return;edit.disabled=true;try{const cover=await compressImageFile(file);await SAMAPI.put(`tenants/${encodeURIComponent(m.slug)}/settings`,{cover});const tenant=state.directoryTenants.find(item=>item.slug===m.slug);if(tenant)tenant.cover=cover;renderMosques();showToast(`Foto ${m.name} diperbarui.`);}catch(error){edit.disabled=false;showToast(error.message||"Foto belum berhasil disimpan.");}finally{upload.value="";}});
      content.append(upload,edit);
    }
    card.append(content);
    grid.appendChild(card);
  }
}

function renderMBM() {
  const grid = document.getElementById("mbm-grid");
  grid.replaceChildren();
  const list = state.mbmFilter === "Semua" ? state.mbm : state.mbm.filter((m) => m.type === state.mbmFilter);

  for (const item of list) {
    const card = el("article", "mbm-card");
    const tagCls = item.type === "Berbagi" ? "card-tag tag-berbagi" : "card-tag tag-butuh";
    const tagTxt = item.type === "Berbagi" ? "Siap Berbagi" : "Butuh Bantuan";

    const btn = el("button", "btn-text", item.type === "Berbagi" ? "Ajukan Sinergi via WA →" : "Bantu Masjid Ini via WA →");
    btn.type = "button";
    btn.addEventListener("click", () => {
      openWA(`Assalamu'alaikum Admin SAM, saya tertarik menindaklanjuti papan Masjid Bantu Masjid:\n• Status: ${tagTxt}\n• Dari: ${item.masjid} (${item.loc})\n• Detail: ${item.desc}`);
    });

    card.append(el("span", tagCls, tagTxt), el("h3", "", item.masjid), el("span", "news-date", item.loc), el("p", "news-excerpt", item.desc), btn);
    grid.appendChild(card);
  }
}

function initKPI() {
  const wrap = document.getElementById("kpi-items");
  wrap.replaceChildren();
  for (const k of KPI_LIST) {
    const label = el("label", "kpi-item");
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.value = k.id;
    cb.addEventListener("change", updateKPIScore);
    const txt = el("div", "");
    txt.append(el("strong", "", k.title), el("span", "", k.desc));
    label.append(cb, txt);
    wrap.appendChild(label);
  }
  updateKPIScore();
}

function updateKPIScore() {
  const checked = document.querySelectorAll("#kpi-items input:checked").length;
  const pct = Math.round((checked / KPI_LIST.length) * 100);
  document.getElementById("kpi-score-num").textContent = `${pct}%`;

  let grade = "Grade C";
  let title = "Tahap Rintisan";
  let advice = "Direkomendasikan ikut Seminar Kemasjidan (SKI) dan program Masjid Bantu Masjid untuk penguatan fondasi DKM.";

  if (pct >= 80) {
    grade = "Grade A";
    title = "Masjid Makmur & Siap Berbagi";
    advice = "Luar biasa! Masjid Anda siap menjadi mentor kolaborasi bagi masjid sekitar melalui ekosistem SAM.";
  } else if (pct >= 50) {
    grade = "Grade B";
    title = "Masjid Berkembang";
    advice = "Pondasi sudah kuat! Tinggal akselerasi digitalisasi (Mode TV Masjid) dan penguatan program pemuda.";
  }

  document.getElementById("kpi-grade-badge").textContent = grade;
  document.getElementById("kpi-status-title").textContent = title;
  document.getElementById("kpi-advice").textContent = advice;
}

function calculateZakat() {
  const a = Number(document.getElementById("z-income").value) || 0;
  const b = Number(document.getElementById("z-bonus").value) || 0;
  const totalBase = a + b;
  const nisab = state.zakatMode === "profesi" ? 10625000 : 127500000;
  const badge = document.getElementById("z-nisab-status");

  if (totalBase <= 0) {
    state.zakatResult = 0;
    badge.textContent = "Masukkan nominal untuk menghitung";
    document.getElementById("z-total").textContent = rupiah(0);
    return;
  }

  if (totalBase >= nisab) {
    state.zakatResult = Math.round(totalBase * 0.025);
    badge.textContent = "Wajib Zakat (Mencapai Nisab)";
    document.getElementById("z-total").textContent = rupiah(state.zakatResult);
  } else {
    state.zakatResult = Math.round(totalBase * 0.025);
    badge.textContent = "Belum mencapai nisab — sangat dianjurkan Infak/Sedekah";
    document.getElementById("z-total").textContent = `${rupiah(state.zakatResult)} (Estimasi Infak 2,5%)`;
  }
}

function renderPillars() {
  const grid = document.getElementById("pillars-grid");
  grid.replaceChildren();
  for (const p of PILLARS) {
    const card = el("article", "pillar-card");
    card.append(el("span", "pillar-num", p.num), el("h4", "", p.title), el("p", "arabic-text", p.arabic), el("p", "pillar-ref", p.ref));
    grid.appendChild(card);
  }
}

async function initQuranDropdown() {
  const select = document.getElementById("quran-surah-select");
  try {
    const res = await fetch("https://equran.id/api/v2/surat");
    if (!res.ok) throw new Error("fail");
    const json = await res.json();
    select.replaceChildren();
    for (const s of json.data) {
      const opt = document.createElement("option");
      opt.value = String(s.nomor);
      opt.textContent = `${s.nomor}. ${s.namaLatin} (${s.jumlahAyat} Ayat)`;
      select.appendChild(opt);
    }
  } catch {
    // Tetap gunakan opsi fallback Al-Fatihah
  }
  renderSurahData(FALLBACK_SURAH_1);
}

let activeAyatAudio = null;

async function loadSelectedSurah() {
  const num = document.getElementById("quran-surah-select").value;
  const list = document.getElementById("quran-ayat-list");
  const loadMoreWrap = document.getElementById("quran-load-more-wrap");
  if (loadMoreWrap) loadMoreWrap.classList.add("hidden");
  list.replaceChildren(el("p", "dalil-translation", "Memuat ayat suci Al-Qur'an..."));

  try {
    const res = await fetch(`https://equran.id/api/v2/surat/${encodeURIComponent(num)}`);
    if (!res.ok) throw new Error("fail");
    const json = await res.json();
    state.currentSurahData = json.data;
    state.ayatLimit = 20;
    state.ayatQuery = "";
    document.getElementById("quran-ayat-search").value = "";
    renderSurahData(json.data);
  } catch {
    state.currentSurahData = FALLBACK_SURAH_1;
    state.ayatLimit = 20;
    renderSurahData(FALLBACK_SURAH_1);
    showToast("Mode offline — menampilkan surat bawaan");
  }
}

function renderSurahData(surah) {
  const showLatin = document.getElementById("toggle-latin").checked;
  const showInfo = document.getElementById("toggle-surah-info").checked;
  const infoBox = document.getElementById("quran-surah-info");
  infoBox.classList.toggle("hidden", !showInfo);
  infoBox.textContent = `${surah.namaLatin} (${surah.arti}) • Diturunkan di ${surah.tempatTurun} • ${surah.jumlahAyat} Ayat`;

  const audioBar = document.getElementById("quran-audio-bar");
  const audioEl = document.getElementById("quran-audio");
  const audioLabel = document.getElementById("quran-audio-label");
  const audioUrl = surah.audioFull ? (surah.audioFull["05"] || Object.values(surah.audioFull)[0]) : "";
  if (audioUrl) {
    audioBar.classList.remove("hidden");
    if (audioEl.dataset.src !== audioUrl) {
      audioEl.pause();
      audioEl.src = audioUrl;
      audioEl.dataset.src = audioUrl;
    }
    audioLabel.textContent = `Murottal QS. ${surah.namaLatin} — Syekh Misyari Rasyid Al-Afasi`;
  } else {
    audioBar.classList.add("hidden");
  }

  const list = document.getElementById("quran-ayat-list");
  list.replaceChildren();

  const q = state.ayatQuery.trim().toLowerCase();
  const filtered = q
    ? surah.ayat.filter((a) =>
        String(a.nomorAyat) === q ||
        (a.teksIndonesia && a.teksIndonesia.toLowerCase().includes(q)) ||
        (a.teksLatin && a.teksLatin.toLowerCase().includes(q))
      )
    : surah.ayat;

  if (!filtered.length) {
    list.appendChild(el("p", "dalil-translation", "Ayat tidak ditemukan di surat ini."));
    document.getElementById("quran-load-more-wrap").classList.add("hidden");
    return;
  }

  const ayatSlice = q ? filtered : filtered.slice(0, state.ayatLimit);
  for (const a of ayatSlice) {
    const card = el("article", "dalil-card");
    card.append(el("p", "arabic-text", a.teksArab));
    if (showLatin && a.teksLatin) card.append(el("p", "latin-text", a.teksLatin));
    card.append(el("p", "dalil-translation", a.teksIndonesia));

    const foot = el("div", "dalil-foot");
    const actWrap = el("div", "ayat-actions");

    const ayatAudioUrl = a.audio ? (a.audio["05"] || Object.values(a.audio)[0]) : "";
    if (ayatAudioUrl) {
      const playBtn = el("button", "btn-copy", "▶ Putar");
      playBtn.type = "button";
      playBtn.addEventListener("click", () => {
        if (activeAyatAudio) {
          activeAyatAudio.pause();
          activeAyatAudio = null;
        }
        const player = new Audio(ayatAudioUrl);
        activeAyatAudio = player;
        player.play().catch(() => showToast("Gagal memutar audio ayat"));
        showToast(`Memutar QS. ${surah.namaLatin} ayat ${a.nomorAyat}`);
      });
      actWrap.appendChild(playBtn);
    }

    const copyBtn = el("button", "btn-copy", "Salin");
    copyBtn.type = "button";
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(`${a.teksArab}
"${a.teksIndonesia}" (QS. ${surah.namaLatin}: ${a.nomorAyat})`);
        showToast("Ayat disalin");
      } catch {
        showToast("Gagal menyalin");
      }
    });
    const shareAyatBtn = el("button", "btn-copy", "Bagikan");
    shareAyatBtn.type = "button";
    shareAyatBtn.addEventListener("click", () => {
      shareContent(`QS. ${surah.namaLatin}: ${a.nomorAyat}`, `${a.teksArab}\n"${a.teksIndonesia}" (QS. ${surah.namaLatin}: ${a.nomorAyat})`);
    });
    actWrap.append(copyBtn, shareAyatBtn);
    foot.append(el("span", "", `QS. ${surah.namaLatin}: ${a.nomorAyat}`), actWrap);
    card.appendChild(foot);
    list.appendChild(card);
  }

  const loadMoreWrap = document.getElementById("quran-load-more-wrap");
  const loadMoreBtn = document.getElementById("btn-load-more-ayat");
  const remaining = filtered.length - ayatSlice.length;
  if (!q && remaining > 0) {
    loadMoreWrap.classList.remove("hidden");
    loadMoreBtn.textContent = `Muat Semua Ayat (${remaining} Ayat Tersisa)`;
  } else {
    loadMoreWrap.classList.add("hidden");
  }
}

function renderHadits() {
  const grid = document.getElementById("hadits-grid");
  grid.replaceChildren();
  const book = document.getElementById("hadits-book-select").value;
  const q = document.getElementById("hadits-search").value.trim().toLowerCase();

  const items = HADITS_DATA.filter((h) => {
    const matchB = book === "Semua" || h.book === book;
    const matchQ = !q || h.text.toLowerCase().includes(q) || h.book.toLowerCase().includes(q);
    return matchB && matchQ;
  });

  if (!items.length) {
    grid.appendChild(el("p", "dalil-translation", "Hadits dengan kata kunci tersebut tidak ditemukan."));
    return;
  }

  for (const h of items) {
    const card = el("article", "dalil-card");
    const foot = el("div", "dalil-foot");
    const copyBtn = el("button", "btn-copy", "Salin");
    copyBtn.type = "button";
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(`${h.arabic}\n"${h.text}" (${h.ref})`);
        showToast("Hadits disalin");
      } catch {
        showToast("Gagal menyalin");
      }
    });
    const shareHBtn = el("button", "btn-copy", "Bagikan");
    shareHBtn.type = "button";
    shareHBtn.addEventListener("click", () => {
      shareContent(h.ref, `${h.arabic}\n"${h.text}" (${h.book} • ${h.ref})`);
    });
    const hActs = el("div", "ayat-actions");
    hActs.append(copyBtn, shareHBtn);
    foot.append(el("span", "", `${h.book} • ${h.ref}`), hActs);
    card.append(el("p", "arabic-text", h.arabic), el("p", "dalil-translation", `"${h.text}"`), foot);
    grid.appendChild(card);
  }
}

function moveNavIndicator(link) {
  const indicator = document.getElementById("nav-indicator");
  if (!indicator || !link || window.innerWidth <= 900) return;
  indicator.style.width = `${link.offsetWidth}px`;
  indicator.style.transform = `translateX(${link.offsetLeft}px)`;
  indicator.style.opacity = "1";
}

function applySectionState(secEl) {
  const secId = secEl.dataset.section;
  const theme = secEl.dataset.headerTheme || "light";
  if (state.activeSection === secId && document.body.dataset.theme === theme) return;

  state.activeSection = secId;
  document.body.dataset.theme = theme;

  document.querySelectorAll(".bg-layer").forEach((l) => l.classList.toggle("active", l.dataset.bg === secId));

  let activeLink = null;
  document.querySelectorAll(".nav-link").forEach((link) => {
    const match = link.dataset.target === secId;
    link.classList.toggle("active", match);
    if (match) activeLink = link;
  });
  document.querySelectorAll(".mnav-item[data-target]").forEach((m) => {
    m.classList.toggle("active", m.dataset.target === secId);
  });

  moveNavIndicator(activeLink);
}

function initScrollEngine() {
  const header = document.getElementById("site-header");
  const sections = Array.from(document.querySelectorAll("section[data-section]"));
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  let ticking = false;

  function sync() {
    ticking = false;
    const vh = window.innerHeight;
    header.classList.toggle("at-top", window.scrollY < 30);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const pctScroll = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    const pBar = document.getElementById("scroll-progress-bar");
    if (pBar) pBar.style.width = `${pctScroll}%`;

    for (const node of reveals) {
      if (!node.classList.contains("is-visible") && node.getBoundingClientRect().top < vh * 0.94) {
        node.classList.add("is-visible");
      }
    }

    if (vh + window.scrollY >= document.documentElement.scrollHeight - 24) {
      applySectionState(sections[sections.length - 1]);
      return;
    }

    const probeY = vh * 0.45;
    let current = sections[0];
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= probeY) current = sec;
    }
    applySectionState(current);
  }

  function req() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(sync);
    }
  }

  window.addEventListener("scroll", req, { passive: true });
  window.addEventListener("resize", () => {
    moveNavIndicator(document.querySelector(".nav-link.active"));
    req();
  });

  sync();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => moveNavIndicator(document.querySelector(".nav-link.active")));
  }
}

let modalReturnFocus = null;

function openModal(id) {
  const b = document.getElementById("modal-backdrop");
  if (b.classList.contains("hidden")) modalReturnFocus = document.activeElement;
  b.classList.remove("hidden");
  b.setAttribute("aria-hidden", "false");
  b.querySelectorAll(".modal-box").forEach((m) => m.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

function closeModals() {
  const b = document.getElementById("modal-backdrop");
  const active = document.activeElement;
  const returnFocus = modalReturnFocus;
  modalReturnFocus = null;
  if (b.contains(active)) {
    if (returnFocus instanceof HTMLElement && returnFocus.isConnected) returnFocus.focus();
    else active.blur();
  }
  b.classList.add("hidden");
  b.setAttribute("aria-hidden", "true");
}

const TV_SLIDE_DURATION = 8500;
let tvState = {
  open: false,
  slide: 0,
  paused: false,
  quoteIdx: 0,
  newsIdx: 0,
  fundIdx: 0,
  timer: null
};

function populateTVDynamicSlides() {
  const quotes = [
    ...PILLARS.map((p) => ({ arabic: p.arabic, text: p.ref, ref: `${p.num} • ${p.title}` })),
    ...HADITS_DATA.map((h) => ({ arabic: h.arabic, text: h.text, ref: `${h.book} • ${h.ref}` }))
  ];
  const q = quotes[tvState.quoteIdx % quotes.length];
  document.getElementById("tv-quote-arabic").textContent = q.arabic;
  document.getElementById("tv-quote-text").textContent = `"${q.text}"`;
  document.getElementById("tv-quote-ref").textContent = q.ref;

  const newsItem = state.news[tvState.newsIdx % Math.max(1, state.news.length)] || DEFAULT_NEWS[0];
  document.getElementById("tv-news-cat").textContent = newsItem.category;
  document.getElementById("tv-news-title").textContent = newsItem.title;
  document.getElementById("tv-news-excerpt").textContent = newsItem.excerpt;
  document.getElementById("tv-news-date").textContent = newsItem.date;

  const fundItem = state.fundraising[tvState.fundIdx % Math.max(1, state.fundraising.length)] || DEFAULT_FUNDRAISING[0];
  const pct = fundItem.target > 0 ? Math.min(100, Math.round((fundItem.raised / fundItem.target) * 100)) : 0;
  document.getElementById("tv-fund-title").textContent = fundItem.title;
  document.getElementById("tv-fund-desc").textContent = fundItem.desc;
  document.getElementById("tv-fund-fill").style.width = `${Math.max(pct, 4)}%`;
  document.getElementById("tv-fund-raised").textContent = `Terkumpul: ${rupiah(fundItem.raised)}`;
  document.getElementById("tv-fund-target").textContent = `Target: ${rupiah(fundItem.target)}`;
}

function restartTVProgress() {
  const bar = document.getElementById("tv-progress-fill");
  bar.style.transition = "none";
  bar.style.width = "0%";
  if (tvState.paused || !tvState.open) return;
  void bar.offsetWidth;
  bar.style.transition = `width ${TV_SLIDE_DURATION}ms linear`;
  bar.style.width = "100%";
}

function switchTVSlide(nextIndex) {
  const ov = document.getElementById("tv-overlay");
  const panels = ov.querySelectorAll(".tv-slide");
  const prevIndex = tvState.slide;
  const target = ((nextIndex % panels.length) + panels.length) % panels.length;

  if (target === 1) tvState.quoteIdx += 1;
  if (target === 2) {
    tvState.newsIdx += 1;
    tvState.fundIdx += 1;
  }
  populateTVDynamicSlides();

  panels.forEach((p, idx) => {
    p.classList.remove("exiting");
    if (idx === prevIndex && prevIndex !== target) {
      p.classList.remove("active");
      p.classList.add("exiting");
      setTimeout(() => p.classList.remove("exiting"), 800);
    } else if (idx === target) {
      p.classList.add("active");
    } else {
      p.classList.remove("active");
    }
  });

  tvState.slide = target;
  ov.dataset.tvSlide = String(target);
  ov.querySelectorAll(".tv-dot").forEach((d) => {
    d.classList.toggle("active", Number(d.dataset.slide) === target);
  });

  scheduleTVNext();
}

function scheduleTVNext() {
  clearTimeout(tvState.timer);
  restartTVProgress();
  if (!tvState.open || tvState.paused) return;
  tvState.timer = setTimeout(() => switchTVSlide(tvState.slide + 1), TV_SLIDE_DURATION);
}

function openTVMode() {
  const ov = document.getElementById("tv-overlay");
  tvState.open = true;
  tvState.paused = false;
  document.getElementById("btn-tv-pause").textContent = "Jeda";
  populateTVDynamicSlides();
  ov.setAttribute("aria-hidden", "false");
  requestAnimationFrame(() => {
    ov.classList.add("is-open");
    switchTVSlide(0);
  });
  if (ov.requestFullscreen) ov.requestFullscreen().catch(() => {});
}

let iqomahInterval = null;
let iqomahRemaining = 0;

function stopIqomahSim() {
  clearInterval(iqomahInterval);
  iqomahInterval = null;
  const screen = document.getElementById("tv-iqomah-screen");
  if (screen) {
    screen.classList.add("hidden");
    screen.classList.remove("is-shaf");
  }
  if (tvState.open && !tvState.paused) scheduleTVNext();
}

function startIqomahSim(seconds) {
  clearInterval(iqomahInterval);
  clearTimeout(tvState.timer);
  iqomahRemaining = seconds;

  const screen = document.getElementById("tv-iqomah-screen");
  const kicker = document.getElementById("iqomah-kicker");
  const timerEl = document.getElementById("iqomah-timer");
  const headline = document.getElementById("iqomah-headline");
  const sub = document.getElementById("iqomah-sub");

  screen.classList.remove("hidden", "is-shaf");
  kicker.textContent = "HITUNG MUNDUR MENUJU IQOMAH";
  headline.textContent = "Persiapan Sholat Berjamaah";
  sub.textContent = "Mohon tenangkan suasana dan bersiap menempati shaf terdepan.";

  const renderTick = () => {
    const mins = Math.floor(iqomahRemaining / 60);
    const secs = iqomahRemaining % 60;
    timerEl.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };
  renderTick();

  iqomahInterval = setInterval(() => {
    iqomahRemaining -= 1;
    if (iqomahRemaining <= 0) {
      clearInterval(iqomahInterval);
      iqomahInterval = null;
      screen.classList.add("is-shaf");
      kicker.textContent = "WAKTU IQOMAH TELAH TIBA";
      timerEl.textContent = "SHOLAT";
      headline.textContent = "Luruskan & Rapatkan Shaf";
      sub.textContent = "Mohon matikan atau heningkan nada dering handphone demi kekhusyukan sholat berjamaah.";
      return;
    }
    renderTick();
  }, 1000);
}

function closeTVMode() {
  const ov = document.getElementById("tv-overlay");
  if (!tvState.open) return;
  tvState.open = false;
  clearTimeout(tvState.timer);
  stopIqomahSim();
  ov.classList.remove("is-open");
  ov.setAttribute("aria-hidden", "true");
  if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
}

function hydrateTexts() {
  const saved = loadStorage(KEYS.TEXT, {});
  document.querySelectorAll("[data-editable]").forEach((n) => {
    if (saved[n.dataset.editable]) n.textContent = saved[n.dataset.editable];
  });
}

function setAdminMode(active) {
  state.adminMode = active;
  document.body.classList.toggle("admin-mode", active);
  document.getElementById("admin-bar").classList.toggle("hidden", !active);
  const loginEntry = document.getElementById("btn-admin-login-trigger");
  if (loginEntry) loginEntry.textContent = active ? "Portal Admin" : "Login";
  const tenantRegister=document.getElementById("btn-open-register-tenant");if(tenantRegister)tenantRegister.textContent=active?"+ Tambah Masjid":"Login Relawan untuk Daftar Masjid";
  document.querySelectorAll("[data-editable]").forEach((n) => {
    n.contentEditable = active ? "true" : "false";
  });
  renderNews();renderPrograms();renderMosques();
}

function initPWA() {
  const isWeb = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
  if ("serviceWorker" in navigator && isWeb) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
  });

  document.getElementById("btn-install-app").addEventListener("click", async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
    } else {
      showToast("Buka via link HTTPS (Vercel) lalu pilih 'Add to Home Screen' di Chrome Android");
    }
  });
}

function initEvents() {
  document.getElementById("modal-backdrop").append(document.getElementById("modal-add-program"));
  document.querySelectorAll(".brand-logo").forEach((img) => {
    img.addEventListener("error", () => {
      img.classList.add("hidden");
      document.querySelector(".brand-fallback").classList.remove("hidden");
    });
  });

  const nav = document.getElementById("main-nav");
  const toggle = document.getElementById("btn-menu-toggle");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      moveNavIndicator(a);
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.getElementById("btn-tv-trigger").addEventListener("click", openTVMode);
  document.getElementById("btn-hero-tv").addEventListener("click", openTVMode);
  document.getElementById("btn-mobile-tv").addEventListener("click", openTVMode);
  document.getElementById("btn-close-tv").addEventListener("click", closeTVMode);

  document.getElementById("tv-slide-dots").addEventListener("click", (e) => {
    const dot = e.target.closest(".tv-dot");
    if (!dot) return;
    switchTVSlide(Number(dot.dataset.slide));
  });

  document.getElementById("btn-tv-pause").addEventListener("click", (e) => {
    tvState.paused = !tvState.paused;
    e.currentTarget.textContent = tvState.paused ? "Lanjut" : "Jeda";
    if (tvState.paused) {
      clearTimeout(tvState.timer);
      const bar = document.getElementById("tv-progress-fill");
      bar.style.transition = "none";
    } else {
      scheduleTVNext();
    }
  });

  document.getElementById("btn-cart-trigger").addEventListener("click", () => {
    renderCartModal();
    openModal("modal-cart");
  });

  document.getElementById("ec-city")?.addEventListener("change", renderCartModal);
  document.getElementById("ec-courier")?.addEventListener("change", renderCartModal);

  document.getElementById("cart-checkout-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!state.cart.length) return showToast("Keranjang masih kosong");
    const name = document.getElementById("ec-name").value.trim();
    const wa = document.getElementById("ec-wa").value.trim();
    const city = document.getElementById("ec-city").value.split("|")[0];
    const courier = document.getElementById("ec-courier").value.split("|")[0];
    const addr = document.getElementById("ec-address").value.trim();
    const subtotal = state.cart.reduce((s, c) => s + c.price * c.qty, 0);
    const shipping = calcCartShipping();
    const total = subtotal + shipping;
    try { const result=await SAMAPI.post("transactions/create",{module:"ecommerce",name,phone:wa,amount:total,details:{title:state.cart.map(c=>`${c.title} x${c.qty}`).join(", "),items:state.cart.map(c=>({title:c.title,quantity:c.qty,price:c.price})),address:addr,city,courier,shippingEstimate:shipping}}); state.cart=[];saveStorage(KEYS.CART,state.cart);updateCartBadge();closeModals();showToast(`Order ${result.reference} tercatat menunggu pembayaran. Ongkir dan pembayaran belum terverifikasi.`); } catch(error){showToast(error.message);} return;
    const orderNo = `E${String(Date.now()).slice(-7)}`;
    const lines = state.cart.map((c) => `• ${c.title} x${c.qty} = ${rupiah(c.price * c.qty)}`).join("\n");
    showToast(`Order ${orderNo} dibuat! Total ${rupiah(total)} (Preview)`);
    openWA(`Assalamu'alaikum Admin E-Commerce SAM,\nOrder Baru *${orderNo}*\n• Pemesan: ${name} (${wa})\n• Tujuan: ${addr}, ${city}\n• Kurir: ${courier}\n\n${lines}\n• Ongkir: ${rupiah(shipping)}\n• Total: *${rupiah(total)}*`);
    state.cart = [];
    saveStorage(KEYS.CART, state.cart);
    updateCartBadge();
    closeModals();
  });

  document.getElementById("news-filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    state.newsFilter = btn.dataset.filter;
    state.newsCarouselIndex = 0;
    document.querySelectorAll("#news-filters .pill").forEach((p) => p.classList.toggle("active", p === btn));
    renderNews();
  });
  document.getElementById("news-carousel-prev").addEventListener("click",(event)=>{if(state.newsCarouselIndex<=0)return;const button=event.currentTarget;state.newsCarouselIndex--;button.classList.add("is-pressed");setTimeout(()=>button.classList.remove("is-pressed"),360);syncNewsCarousel();});
  document.getElementById("news-carousel-next").addEventListener("click",(event)=>{const button=event.currentTarget;state.newsCarouselIndex++;button.classList.add("is-pressed");setTimeout(()=>button.classList.remove("is-pressed"),360);syncNewsCarousel();});
  document.getElementById("program-carousel-prev").addEventListener("click",(event)=>{if(state.programCarouselIndex<=0)return;const button=event.currentTarget;state.programCarouselIndex--;button.classList.add("is-pressed");setTimeout(()=>button.classList.remove("is-pressed"),360);syncProgramCarousel();});
  document.getElementById("program-carousel-next").addEventListener("click",(event)=>{const button=event.currentTarget;state.programCarouselIndex++;button.classList.add("is-pressed");setTimeout(()=>button.classList.remove("is-pressed"),360);syncProgramCarousel();});
  window.addEventListener("resize",()=>{syncNewsCarousel();syncProgramCarousel();});

  document.querySelector(".program-tabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    state.programTab = btn.dataset.tab;
    state.programCarouselIndex = 0;
    document.querySelectorAll(".program-tabs .tab-btn").forEach((t) => {
      t.classList.toggle("active", t === btn);
      t.setAttribute("aria-selected", String(t === btn));
    });
    renderPrograms();
  });

  document.getElementById("feature-tabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    state.featureTab = btn.dataset.ftab;
    document.querySelectorAll("#feature-tabs .pill").forEach((p) => p.classList.toggle("active", p === btn));
    document.querySelectorAll(".feature-panel").forEach((p) => p.classList.add("hidden"));
    document.getElementById(`panel-${state.featureTab}`).classList.remove("hidden");
  });

  document.getElementById("mosque-search").addEventListener("input", renderMosques);
  document.getElementById("mosque-tag-filter").addEventListener("change", renderMosques);

  document.getElementById("mbm-filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    state.mbmFilter = btn.dataset.mbm;
    document.querySelectorAll("#mbm-filters .pill").forEach((p) => p.classList.toggle("active", p === btn));
    renderMBM();
  });

  document.getElementById("btn-open-mbm").addEventListener("click", () => openModal("modal-mbm"));
  document.getElementById("mbm-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.mbm.unshift({
      id: `m-${Date.now()}`,
      type: document.getElementById("m-type").value,
      loc: document.getElementById("m-loc").value.trim(),
      masjid: document.getElementById("m-masjid").value.trim(),
      desc: document.getElementById("m-desc").value.trim()
    });
    saveStorage(KEYS.MBM, state.mbm);
    renderMBM();
    e.target.reset();
    closeModals();
    showToast("Berhasil ditambahkan ke papan Masjid Bantu Masjid");
  });

  document.getElementById("btn-send-kpi").addEventListener("click", () => {
    const score = document.getElementById("kpi-score-num").textContent;
    const grade = document.getElementById("kpi-grade-badge").textContent;
    openWA(`Assalamu'alaikum Admin SAM, hasil Cek Skor KPI Masjid kami adalah ${score} (${grade}). Kami ingin berkonsultasi untuk kolaborasi program kemasjidan.`);
  });

  document.getElementById("zakat-mode-tabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".mini-tab");
    if (!btn) return;
    state.zakatMode = btn.dataset.zmode;
    document.querySelectorAll("#zakat-mode-tabs .mini-tab").forEach((b) => b.classList.toggle("active", b === btn));
    document.getElementById("z-income-label").textContent = state.zakatMode === "profesi" ? "Penghasilan Bersih per Bulan (Rp)" : "Total Tabungan / Aset Mengendap 1 Tahun (Rp)";
    document.getElementById("z-bonus-label").textContent = state.zakatMode === "profesi" ? "Bonus / Pendapatan Lain (Rp)" : "Nilai Emas / Investasi Lain (Rp)";
    calculateZakat();
  });

  document.getElementById("z-income").addEventListener("input", calculateZakat);
  document.getElementById("z-bonus").addEventListener("input", calculateZakat);
  document.getElementById("btn-pay-zakat").addEventListener("click", () => {
    openDonateModal("gsz", state.zakatResult || 50000);
  });

  document.getElementById("dzikir-selector").addEventListener("click", (e) => {
    const btn = e.target.closest(".mini-tab");
    if (!btn) return;
    state.tasbihLabel = btn.dataset.dzikir;
    document.getElementById("tasbih-arabic").textContent = btn.dataset.arabic;
    document.querySelectorAll("#dzikir-selector .mini-tab").forEach((b) => b.classList.toggle("active", b === btn));
  });

  document.getElementById("btn-tasbih-tap").addEventListener("click", () => {
    state.tasbihCount += 1;
    document.getElementById("tasbih-count").textContent = String(state.tasbihCount);
    if (navigator.vibrate) navigator.vibrate(18);
    if (state.tasbihTarget > 0 && state.tasbihCount === state.tasbihTarget) {
      if (navigator.vibrate) navigator.vibrate([50, 40, 80]);
      showToast(`Alhamdulillah, target ${state.tasbihTarget}x ${state.tasbihLabel} tercapai`);
    }
  });

  document.getElementById("tasbih-target").addEventListener("change", (e) => {
    state.tasbihTarget = Number(e.target.value);
    document.getElementById("tasbih-target-label").textContent = state.tasbihTarget ? `Target ${state.tasbihTarget} • Ketuk` : "Tanpa Batas • Ketuk";
  });

  document.getElementById("btn-tasbih-reset").addEventListener("click", () => {
    state.tasbihCount = 0;
    document.getElementById("tasbih-count").textContent = "0";
  });

  document.getElementById("pustaka-mode-tabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    state.pustakaMode = btn.dataset.pmode;
    document.querySelectorAll("#pustaka-mode-tabs .tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
    document.getElementById("panel-quran").classList.toggle("hidden", state.pustakaMode !== "quran");
    document.getElementById("panel-hadits").classList.toggle("hidden", state.pustakaMode !== "hadits");
    const doaPanel = document.getElementById("panel-doa");
    if (doaPanel) doaPanel.classList.toggle("hidden", state.pustakaMode !== "doa");
  });

  document.getElementById("doa-search")?.addEventListener("input", renderDoaHarian);

  document.getElementById("city-select").addEventListener("change", (e) => {
    const [city, offset, label] = e.target.value.split("|");
    state.cityName = city;
    state.tzOffset = Number(offset);
    state.tzLabel = label;
    saveStorage(KEYS.CITY, e.target.value);
    fetchPrayerTimes();
    showToast(`Jadwal sholat dialihkan ke ${city}`);
  });

  document.getElementById("btn-load-surah").addEventListener("click", loadSelectedSurah);
  document.getElementById("quran-surah-select").addEventListener("change", loadSelectedSurah);
  document.getElementById("quran-ayat-search").addEventListener("input", (e) => {
    state.ayatQuery = e.target.value;
    renderSurahData(state.currentSurahData);
  });
  document.getElementById("btn-load-more-ayat").addEventListener("click", () => {
    state.ayatLimit = state.currentSurahData.ayat.length;
    renderSurahData(state.currentSurahData);
  });
  document.getElementById("toggle-latin").addEventListener("change", () => renderSurahData(state.currentSurahData));
  document.getElementById("toggle-surah-info").addEventListener("change", () => renderSurahData(state.currentSurahData));
  document.getElementById("hadits-book-select").addEventListener("change", renderHadits);
  document.getElementById("hadits-search").addEventListener("input", renderHadits);

  document.getElementById("donate-presets").addEventListener("click", (e) => {
    const btn = e.target.closest(".preset-btn");
    if (!btn) return;
    document.querySelectorAll("#donate-presets .preset-btn").forEach((b) => b.classList.toggle("active", b === btn));
    document.getElementById("d-amount").value = btn.dataset.amount;
  });

  document.getElementById("donate-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const amountApi = Number(document.getElementById("d-amount").value) || 0;
    const donorApi = document.getElementById("d-name").value.trim() || "Hamba Allah";
    const phone = document.getElementById("d-wa").value.trim().replace(/[^0-9]/g, "");
    try { const result=await SAMAPI.post("transactions/create",{module:"donation",name:donorApi,phone,amount:amountApi,slug:state.donateContext.tenantSlug||null,details:{title:state.donateContext.title||"Donasi SAM",method:document.getElementById("d-method").value}}); resetDonateSteps(); closeModals(); showToast(`Donasi ${result.reference} tercatat menunggu pembayaran. Gateway belum aktif.`); }
    catch(error){showToast(error.message);}
    return;
    const amount = Number(document.getElementById("d-amount").value) || 0;
    const method = document.getElementById("d-method").value;
    const donor = document.getElementById("d-name").value.trim() || "Hamba Allah";
    const waRaw = document.getElementById("d-wa").value.trim().replace(/[^0-9]/g, "");
    const waNormalized = waRaw.startsWith("0") ? "62" + waRaw.slice(1) : (waRaw.startsWith("62") ? waRaw : "62" + waRaw);
    const invCode = `INV-SAM-${String(Date.now()).slice(-6)}`;

    state.pendingInvoice = {
      invCode,
      amount,
      method,
      donor,
      waNumber: waNormalized,
      context: { ...state.donateContext }
    };

    document.getElementById("qris-inv-code").textContent = `${invCode} • ${method}`;
    document.getElementById("qris-amount-label").textContent = rupiah(amount);
    document.getElementById("qris-webhook-status").textContent = "Gateway belum terhubung. Jangan gunakan QR ini untuk transfer.";
    renderQRISPattern(`${invCode}-${amount}-${donor}`);

    document.getElementById("donate-step-form").classList.add("hidden");
    document.getElementById("donate-step-qris").classList.remove("hidden");
  });

  document.getElementById("btn-qris-back").addEventListener("click", resetDonateSteps);

  document.getElementById("btn-simulate-webhook-paid").addEventListener("click", () => {
    showToast("Pembayaran tidak dapat disimulasikan. Payment gateway belum aktif."); return;
    const inv = state.pendingInvoice;
    if (!inv) return;

    if (inv.context.type === "tenant") {
      const t = state.tenants.find((x) => x.slug === inv.context.tenantSlug);
      const tf = t && t.fundraising.find((x) => x.id === inv.context.itemId);
      if (tf) {
        tf.raised += inv.amount;
        saveStorage(KEYS.TENANTS, state.tenants);
        renderTenantHub();
      }
    } else {
      const targetItem = state.fundraising.find((f) => f.id === inv.context.itemId);
      if (targetItem) {
        targetItem.raised += inv.amount;
        renderPrograms();
      }
    }

    const receiptMsg =
      `Assalamu'alaikum *${inv.donor}*,\n\n` +
      `Jazakallahu khairan katsiran. Sedekah Anda telah *TERVERIFIKASI OTOMATIS* dan masuk ke *Rekening Resmi Yayasan SAM*:\n` +
      `• No. Bukti: *${inv.invCode}*\n` +
      `• Program: *${inv.context.title}*\n` +
      `• Nominal: *${rupiah(inv.amount)}* (${inv.method})\n\n` +
      `Semoga Allah membalas dengan pahala berlipat ganda, keberkahan rezeki, dan kesehatan keluarga. Aamiin.\n— *Silaturahim Antar Masjid (SAM)*`;

    inv.receiptMsg = receiptMsg;
    document.getElementById("wa-bubble-preview").textContent = receiptMsg;
    document.getElementById("donate-step-qris").classList.add("hidden");
    document.getElementById("donate-step-receipt").classList.remove("hidden");
    showToast("Webhook PAID diterima! Saldo bertambah & struk WA siap");
  });

  document.getElementById("btn-open-wa-receipt").addEventListener("click", () => {
    const inv = state.pendingInvoice;
    if (!inv || !inv.receiptMsg) return;
    const phone = inv.waNumber && inv.waNumber.length >= 9 ? inv.waNumber : WA_ADMIN;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(inv.receiptMsg)}`, "_blank", "noopener,noreferrer");
  });

  document.getElementById("course-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("c-name").value.trim();
    const wa = document.getElementById("c-wa")?.value.trim() || "-";
    const masjid = document.getElementById("c-masjid").value.trim();
    const method = document.getElementById("c-method")?.value || "Rekening";
    const c = state.activeCourse;
    try { const result=await SAMAPI.post("transactions/create",{module:"elearning",name,phone:wa,amount:Number(c.price||c.cost||50000),details:{title:c.title,trainer:c.trainer,mosque:masjid,method}});e.target.reset();closeModals();showToast(`Pendaftaran ${result.reference} tercatat menunggu pembayaran. Link kelas belum dikirim.`); } catch(error){showToast(error.message);} return;
    const orderNo = `TR${String(Date.now()).slice(-8)}`;
    showToast(`Pendaftaran ${orderNo} dibuat! Mengarahkan konfirmasi WA...`);
    openWA(`Assalamu'alaikum Admin E-Learning SAM,\nPendaftaran Training *${orderNo}*:\n• Kelas: ${c.title}\n• Trainer: ${c.trainer}\n• Nama: ${name} (${wa})\n• Asal Masjid: ${masjid}\n• Metode: ${method}`);
    e.target.reset();
    closeModals();
  });

  function provisionMosqueAccount({ name, prov, city, kec, desa, dkm, wa, pass, address, tagline }) {
    const baseSlug = slugifyText(name);
    const slug = state.tenants.some((t) => t.slug === baseSlug) ? `${baseSlug}-${String(Date.now()).slice(-3)}` : baseSlug;
    const nextNum = state.tenants.length + 1;
    const samId = `SAM${String(nextNum).padStart(7, "0")}`;

    state.tenants.unshift({
      slug,
      samId,
      name,
      province: prov,
      city,
      address: address || `${kec || ""}, ${desa || ""}, ${city}`,
      dkm,
      wa: wa || WA_ADMIN,
      score: "0.0",
      grade: "Masjid Baru • ★",
      brandings: ["Jejaring SAM"],
      tagline: tagline || "Pusat Ibadah, Silaturahim, dan Pemberdayaan Jamaah.",
      mapsUrl: `https://maps.google.com/?q=${encodeURIComponent(name + " " + city)}`,
      dkmMembers: [{ role: "Admin / PIC DKM", name: dkm, phone: wa }],
      dkmPrograms: [{ title: "Program Kemakmuran Masjid", schedule: "Pekanan", status: "Aktif" }],
      posts: [
        { id: `tp-${Date.now()}`, author: `Admin DKM (${dkm})`, date: "Baru saja", likes: 1, body: `Website resmi ${name} kini aktif di silaturahimantarmasjid.org/m/${slug}.` }
      ],
      fundraising: [
        { id: `tf-${Date.now()}`, badge: "Operasional", title: `Infak Operasional & Dakwah ${name}`, target: 10000000, raised: 0, desc: "Dukungan kemakmuran masjid, kajian rutin, dan pelayanan jamaah." }
      ],
      products: [
        { id: `ts-${Date.now()}`, badge: "Katalog DKM", title: `Paket Berkah & UMKM ${name}`, price: 50000, desc: "Program pemberdayaan ekonomi jamaah masjid." }
      ]
    });

    state.activeTenantSlug = slug;
    state.tenantTab = "feed";
    saveStorage(KEYS.TENANTS, state.tenants);
    hashPreviewCredential(slug, pass).then((hash) => localStorage.setItem(`sam_preview_password_${slug}`, hash)).catch(() => {});
    renderTenantHub();

    const waMsg =
      `*REGISTRASI MASJID BARU SAM*\n\n` +
      `Assalamu'alaikum Warahmatullahi Wabarakatuh\n` +
      `Website Mandiri Masjid Anda sudah aktif!\n\n` +
      `*Nama Masjid:* ${name}\n` +
      `*Wilayah:* ${city}, ${prov}\n` +
      `*PIC:* ${dkm}\n\n` +
      `🌐 *Website Masjid Anda:*\nhttps://silaturahimantarmasjid.org/m/${slug}\n\n` +
      `🔐 *Akses Portal DKM:*\nhttps://silaturahimantarmasjid.org/?login=dkm&username=${samId}\n` +
      `*ID SAM:* ${samId}\n` +
      `*Password:* ${pass}\n\n` +
      `#TerusBergerakUntukAllah`;

    const credPreview = document.getElementById("wa-cred-preview");
    if (credPreview) {
      credPreview.textContent = waMsg;
      openModal("modal-wa-credential");
    }
    showToast(`Website /m/${slug} aktif! ID: ${samId}`);
  }

  document.querySelectorAll("[data-editable]").forEach((n) => {
    n.addEventListener("blur", () => {
      if (!state.adminMode) return;
      const saved = loadStorage(KEYS.TEXT, {});
      saved[n.dataset.editable] = n.textContent.trim();
      saveStorage(KEYS.TEXT, saved);
      showToast("Teks disimpan");
    });
  });

  const openLoginFor = () => {
    state.loginRole = "auto";
    document.getElementById("login-user-label").textContent = "Username, ID SAM, atau ID Relawan";
    const query = new URLSearchParams(location.search);
    document.getElementById("login-user").value = ["dkm", "admin", "volunteer"].includes(query.get("login")) ? query.get("username") || "" : "";
    document.getElementById("login-pass").value = "";
    document.getElementById("login-modal-desc").textContent = "Masuk dengan akun DKM, Admin SAM, atau ID Relawan. Sistem mengenali jenis akun secara otomatis.";
    document.getElementById("login-submit-btn").textContent = "Login";
    document.getElementById("login-error").classList.add("hidden");
    openModal("modal-login");
  };

  document.getElementById("btn-admin-login-trigger").addEventListener("click", () => {
    if (state.adminMode) window.location.href = "portal-admin.html";
    else openLoginFor();
  });

  const volunteerUrl="https://silaturahimantarmasjid.org/relawan/";
  document.getElementById("volunteer-official-link")?.replaceChildren(document.createTextNode(volunteerUrl));
  const volunteerPreviewUrl=document.getElementById("volunteer-preview-url");if(volunteerPreviewUrl)volunteerPreviewUrl.textContent=volunteerUrl.replace(/^https?:\/\//,"");
  document.getElementById("copy-volunteer-link")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(volunteerUrl);showToast("Link pendaftaran relawan disalin.");}catch{showToast(volunteerUrl);}});

  document.getElementById("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const username = document.getElementById("login-user").value.trim();
    const password = document.getElementById("login-pass").value;
    const error = document.getElementById("login-error");
    const submit = document.getElementById("login-submit-btn"); submit.disabled = true;
    try {
      const { user } = await SAMAPI.post("auth/login", { username, password, role: "auto" });
      closeModals();
      if (user.role === "dkm") window.location.href = `portal-masjid.html?slug=${encodeURIComponent(user.tenantSlug)}`;
      else if(user.role === "volunteer") { if(sessionStorage.getItem("sam_after_login")==="register-masjid"||new URLSearchParams(location.search).get("register-masjid")==="1"){sessionStorage.removeItem("sam_after_login");openModal("modal-register-tenant");}else window.location.href="/relawan/akun/"; }
      else { setAdminMode(true); window.scrollTo({ top: 0, behavior: "smooth" }); showToast("Mode Editor Admin SAM aktif"); }
    } catch (err) { error.textContent = err.message; error.classList.remove("hidden"); }
    finally { submit.disabled = false; }
  });

  document.getElementById("btn-logout-admin").addEventListener("click", () => {
    setAdminMode(false);
    SAMAPI.post("auth/logout", {}).catch(() => {});
    showToast("Keluar dari Mode Editor");
  });

  document.getElementById("btn-open-add-news").addEventListener("click", () => { state.editingNewsId=null;state.editingNewsImages=[];state.pendingNewsThumb="";state.pendingNewsImages=[];state.pendingNewsImageBytes=[];document.getElementById("add-news-form").reset();renderNewsImagePreview();document.querySelector("#modal-add-news h3").textContent="Tambah Berita Baru";document.querySelector('#add-news-form [type="submit"]').textContent="Publikasikan";openModal("modal-add-news"); });
  document.getElementById("btn-open-add-program").addEventListener("click", () => { const type=state.programTab==="ecommerce"?"product":state.programTab==="elearning"?"elearning":"fundraising";openHomeContentEditor(type); });
  document.getElementById("p-type").addEventListener("change",updateHomeContentEditorType);
  document.getElementById("p-images").addEventListener("change",async(e)=>{
    const files=Array.from(e.target.files||[]);if(!files.length)return;
    const submit=document.querySelector('#add-program-form [type="submit"]');submit.disabled=true;
    try{state.pendingProgramImages=await compressImageFiles(files);renderHomeContentImagePreview(state.pendingProgramImages);showToast(`${files.length} foto siap diunggah.`);}
    catch(error){state.pendingProgramImages=[];e.target.value="";renderHomeContentImagePreview([]);showToast(error.message||"Foto gagal diproses; coba JPEG, PNG, atau WebP.");}
    finally{submit.disabled=false;}
  });
  document.getElementById("n-thumb").addEventListener("change", async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const available=6-state.pendingNewsImages.length;
    if(files.length>available){e.target.value="";showToast(`Maksimal 6 foto total. Masih tersedia ${available} slot.`);return;}
    if(state.pendingNewsImageBytes.reduce((sum,size)=>sum+size,0)+files.reduce((sum,file)=>sum+file.size,0)>IMAGE_UPLOAD_LIMIT){e.target.value="";showToast("Total ukuran semua foto maksimal 50 MB.");return;}
    const submit=document.querySelector('#add-news-form [type="submit"]');submit.disabled=true;
    try {
      const compressed=await compressImageFiles(files,available);
      state.pendingNewsImages.push(...compressed);
      state.pendingNewsImageBytes.push(...files.map(file=>file.size));
      state.pendingNewsThumb = state.pendingNewsImages[0] || "";
      e.target.value="";renderNewsImagePreview();
      showToast(`${files.length} foto siap & terkompres otomatis`);
    } catch (error) {
      e.target.value = "";
      showToast(error.message || "Gagal memproses gambar");
    } finally { submit.disabled=false; }
  });

  document.getElementById("add-news-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const item={
      id: state.editingNewsId || `n-${Date.now()}`,
      title: document.getElementById("n-title").value.trim(),
      category: document.getElementById("n-cat").value,
      date: document.getElementById("n-date").value.trim() || new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" }),
      excerpt: document.getElementById("n-excerpt").value.trim(),
      body: document.getElementById("n-body").value.trim(),
      sourceUrl: document.getElementById("n-source").value.trim(),
      thumb: state.pendingNewsImages[0] || "",
      images: [...state.pendingNewsImages]
    };
    const previous=state.news.find((entry)=>entry.id===state.editingNewsId);const wasEditing=Boolean(state.editingNewsId&&previous?.serverId);
    let result;
    try { result=wasEditing?await SAMAPI.put(`admin/content/${encodeURIComponent(previous.serverId)}`,{type:"news",title:item.title,category:item.category,summary:item.excerpt,body:item.body,sourceUrl:item.sourceUrl,author:"Admin SAM",images:item.images}):await SAMAPI.post("admin/content",{type:"news",title:item.title,category:item.category,summary:item.excerpt,body:item.body,sourceUrl:item.sourceUrl,author:"Admin SAM",images:item.images,replacesDefaultId:previous?.replacesDefaultId||(!previous?.serverId?previous?.id:"")}); }
    catch(error){showToast(error.message);return;}
    const saved={...mapServerHomeNews({id:result.id,title:item.title,category:item.category,summary:item.excerpt,body:item.body,source_url:item.sourceUrl,created_at:new Date().toISOString(),images:item.images}),...(wasEditing?{date:previous.date}:{}),replacesDefaultId:result.replacedDefaultId||previous?.replacesDefaultId||null};
    if(wasEditing)state.news=state.news.map((entry)=>entry.id===previous.id?saved:entry);else{if(previous)state.news=state.news.filter((entry)=>entry.id!==previous.id);state.news.unshift(saved);state.newsCarouselIndex=0;}
    state.editingNewsId=null;state.editingNewsImages=[];
    state.pendingNewsThumb = ""; state.pendingNewsImages = [];state.pendingNewsImageBytes=[];
    renderNews();
    e.target.reset();
    document.querySelector("#modal-add-news h3").textContent="Tambah Berita Baru";document.querySelector('#add-news-form [type="submit"]').textContent="Publikasikan";
    closeModals();
    showToast(wasEditing?"Perubahan berita tersimpan di server":"Berita diterbitkan ke server");
  });

  document.getElementById("add-program-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const images=document.getElementById("p-images").files.length?state.pendingProgramImages:state.editingFundImages;
    const type=document.getElementById("p-type").value;const key=type==="fundraising"?"fundraising":type==="product"?"products":"courses";const list=state[key];
    const previous=list.find((entry)=>entry.id===state.editingFundId);const wasEditing=Boolean(state.editingFundId&&previous?.serverId);
    const payload={type,category:document.getElementById("p-category").value.trim(),title:document.getElementById("p-title").value.trim(),targetAmount:Number(document.getElementById("p-target").value)||0,body:document.getElementById("p-desc").value.trim(),author:type==="elearning"?document.getElementById("p-author").value.trim():"Admin SAM",images};
    const replacesDefaultId=previous?.replacesDefaultId||(!previous?.serverId?previous?.id:"");
    let result;try{result=wasEditing?await SAMAPI.put(`admin/content/${encodeURIComponent(previous.serverId)}`,payload):await SAMAPI.post("admin/content",{...payload,replacesDefaultId});}catch(error){showToast(error.message);return;}
    const serverRow={id:result.id,...payload,content_type:type,replacesDefaultId:result.replacedDefaultId||replacesDefaultId,raised_amount:previous?.raised||0,created_at:new Date().toISOString()};
    const item=type==="fundraising"?mapServerHomeProgram(serverRow):mapServerCatalogItem(serverRow);
    if(wasEditing)state[key]=list.map((entry)=>entry.id===previous.id?item:entry);else{if(previous)state[key]=list.filter((entry)=>entry.id!==previous.id);state[key].unshift(item);}
    state.editingFundId=null;state.editingFundImages=[];state.pendingProgramImages=[];
    renderPrograms(); e.target.reset();document.querySelector("#modal-add-program h3").textContent="Tambah Program";document.querySelector('#add-program-form [type="submit"]').textContent="Terbitkan";closeModals(); showToast(wasEditing?"Perubahan tersimpan di server":"Konten diterbitkan ke server");
  });

  document.getElementById("btn-export-json").addEventListener("click", () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      texts: loadStorage(KEYS.TEXT, {}),
      news: state.news,
      fundraising: state.fundraising,
      mbm: state.mbm,
      tenants: state.tenants
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sam-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Backup JSON berhasil diunduh");
  });

  document.getElementById("btn-import-json").addEventListener("click", () => {
    document.getElementById("admin-import-file").click();
  });

  document.getElementById("admin-import-file").addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (parsed.texts && typeof parsed.texts === "object") saveStorage(KEYS.TEXT, parsed.texts);
      if (Array.isArray(parsed.mbm)) { state.mbm = parsed.mbm; saveStorage(KEYS.MBM, state.mbm); }
      if (Array.isArray(parsed.tenants)) { state.tenants = parsed.tenants; saveStorage(KEYS.TENANTS, state.tenants); renderTenantHub(); }
      state.tenants = loadStorage(KEYS.TENANTS, DEFAULT_TENANTS);
  renderTenantHub();
  hydrateTexts();
      renderNews();
      renderPrograms();
      renderMBM();
      showToast("Backup lokal dipulihkan. Berita dan program server tidak berubah.");
    } catch {
      showToast("File JSON tidak valid");
    }
    e.target.value = "";
  });

  document.getElementById("btn-font-dec").addEventListener("click", () => applyFontStep(state.fontStep - 1, true));
  document.getElementById("btn-font-inc").addEventListener("click", () => applyFontStep(state.fontStep + 1, true));

  document.getElementById("btn-tv-iqomah").addEventListener("click", () => startIqomahSim(10));
  document.getElementById("btn-iqomah-demo10").addEventListener("click", () => startIqomahSim(10));
  document.getElementById("btn-iqomah-real10").addEventListener("click", () => startIqomahSim(600));
  document.getElementById("btn-iqomah-back").addEventListener("click", stopIqomahSim);

  window.addEventListener("online", () => { updateOfflineBanner(); showToast("Kembali online"); });

  document.getElementById("tenant-select").addEventListener("change", (e) => {
    state.activeTenantSlug = e.target.value;
    renderTenantHub();
  });

  document.getElementById("btn-copy-tenant-url").addEventListener("click", async () => {
    const urlText = document.getElementById("tenant-url-display").textContent;
    try {
      await navigator.clipboard.writeText(urlText);
      showToast("Link website masjid disalin");
    } catch {
      showToast("Gagal menyalin link");
    }
  });

  document.querySelectorAll("[data-ttab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-ttab]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.tenantTab = btn.dataset.ttab;
      renderTenantHub();
    });
  });

  document.getElementById("tenant-post-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const tenant = getActiveTenant();
    const author = document.getElementById("tenant-post-author").value.trim();
    const body = document.getElementById("tenant-post-body").value.trim();
    const todayStr = new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });

    tenant.posts.unshift({ id: `tp-${Date.now()}`, author, date: todayStr, likes: 1, body });
    saveStorage(KEYS.TENANTS, state.tenants);

    e.target.reset();
    renderTenantHub();
    showToast("Konsep feed disimpan di browser ini; belum diterbitkan ke server.");
  });

  const requestMosqueRegistration=async()=>{if(state.adminMode){openModal("modal-register-tenant");return;}try{const {user}=await SAMAPI.get("auth/me");if(user?.role==="volunteer"){openModal("modal-register-tenant");return;}if(user){showToast("Pengajuan masjid tersedia untuk akun relawan SAM.");return;}}catch{}sessionStorage.setItem("sam_after_login","register-masjid");openLoginFor();};
  document.getElementById("btn-open-register-tenant").addEventListener("click", requestMosqueRegistration);
  document.getElementById("register-tenant-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form=e.currentTarget,button=form.querySelector('[type="submit"]'); button.disabled=true;
    try { const payload={name:document.getElementById("rt-name").value.trim(),province:document.getElementById("rt-provinsi").value,city:document.getElementById("rt-city").value,district:document.getElementById("rt-kecamatan").value,village:document.getElementById("rt-desa").value,contactName:document.getElementById("rt-dkm").value.trim(),phone:document.getElementById("rt-wa").value.trim().replace(/[^0-9]/g,""),password:document.getElementById("rt-pass").value,address:document.getElementById("rt-address").value.trim(),tagline:document.getElementById("rt-tagline").value.trim()};const result=await SAMAPI.post(state.adminMode?"admin/tenants":"register",payload);form.reset();closeModals();alert(`Pendaftaran tersimpan dan menunggu verifikasi. ID: ${result.credentials.username}\nPassword: ${result.credentials.password}${result.whatsappSent?"\nKredensial sudah dikirim melalui WhatsApp.":"\nWhatsApp belum terkirim; simpan kredensial ini."}`);if(state.adminMode)loadPublicMosqueDirectory(); } catch(err){alert(err.message);} finally{button.disabled=false;}
  });

  const bindSlugLive = (inputId, previewId) => {
    document.getElementById(inputId)?.addEventListener("input", (e) => {
      const s = slugifyText(e.target.value || "masjid-anda");
      const target = document.getElementById(previewId);
      if (target) target.textContent = `silaturahimantarmasjid.org/m/${s}`;
    });
  };
  bindSlugLive("rt-name", "rt-slug-preview");

  document.getElementById("btn-tenant-tv").addEventListener("click", () => {
    const tenant = getActiveTenant();
    const tvLoc = document.getElementById("tv-live-loc");
    if (tvLoc) tvLoc.textContent = `LIVE • ${tenant.name} (${tenant.city})`;
    openTVMode();
  });

  window.addEventListener("offline", () => { updateOfflineBanner(); showToast("Mode Offline aktif"); });

  document.getElementById("btn-reset-demo").addEventListener("click", () => {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
    location.reload();
  });

  document.getElementById("modal-backdrop").addEventListener("click", (e) => {
    if (e.target.id === "modal-backdrop" || e.target.hasAttribute("data-close-modal")) closeModals();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModals();
      closeTVMode();
    }
  });
  const requestedLogin = new URLSearchParams(location.search).get("login");
  if (requestedLogin === "dkm" || requestedLogin === "admin") openLoginFor(requestedLogin === "dkm" ? "masjid" : "admin");
}

async function initRegionSelectors() {
  for (const prefix of ["rt"]) {
    const province=document.getElementById(`${prefix}-provinsi`),city=document.getElementById("rt-city"),district=document.getElementById(`${prefix}-kecamatan`),village=document.getElementById(`${prefix}-desa`);
    if(!province||!city||!district||!village) continue;
    const fill=(select,items,label)=>{select.replaceChildren(new Option(label,""));items.forEach(item=>select.add(new Option(item.name,String(item.id))));};
    const reset=(select,label)=>fill(select,[],label);
    try {
      const {items}=await SAMAPI.get("regions?level=provinces");fill(province,items,"Pilih Provinsi...");
    } catch(error) { reset(province,"Database wilayah belum siap");province.disabled=true;showToast("Daftar wilayah perlu koneksi database lama");continue; }
    reset(city,"Pilih provinsi terlebih dahulu");reset(district,"Pilih kota/kabupaten terlebih dahulu");reset(village,"Pilih kecamatan terlebih dahulu");
    city.disabled=district.disabled=village.disabled=true;
    province.addEventListener("change",async()=>{
      reset(city,"Memuat kota/kabupaten...");reset(district,"Pilih kota/kabupaten terlebih dahulu");reset(village,"Pilih kecamatan terlebih dahulu");city.disabled=district.disabled=village.disabled=true;
      if(!province.value)return;
      try{const result=await SAMAPI.get(`regions?level=cities&parent=${encodeURIComponent(province.value)}`);fill(city,result.items,"Pilih Kota/Kabupaten...");city.disabled=false;}
      catch(error){reset(city,"Gagal memuat wilayah");showToast(error.message);}
    });
    city.addEventListener("change",async()=>{
      reset(district,"Memuat kecamatan...");reset(village,"Pilih kecamatan terlebih dahulu");district.disabled=village.disabled=true;if(!city.value)return;
      try{const result=await SAMAPI.get(`regions?level=districts&parent=${encodeURIComponent(city.value)}`);fill(district,result.items,"Pilih Kecamatan...");district.disabled=false;}
      catch(error){reset(district,"Gagal memuat wilayah");showToast(error.message);}
    });
    district.addEventListener("change",async()=>{
      reset(village,"Memuat desa/kelurahan...");village.disabled=true;if(!district.value)return;
      try{const result=await SAMAPI.get(`regions?level=villages&parent=${encodeURIComponent(district.value)}`);fill(village,result.items,"Pilih Desa/Kelurahan...");village.disabled=false;}
      catch(error){reset(village,"Gagal memuat wilayah");showToast(error.message);}
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (!localStorage.getItem(KEYS.TENANTS)) saveStorage(KEYS.TENANTS, state.tenants);
  const savedCity = loadStorage(KEYS.CITY, null);
  const cityEl = document.getElementById("city-select");
  if (savedCity && cityEl && Array.from(cityEl.options).some((o) => o.value === savedCity)) {
    cityEl.value = savedCity;
    const [c, o, l] = savedCity.split("|");
    state.cityName = c;
    state.tzOffset = Number(o);
    state.tzLabel = l;
  }
  const fy = document.getElementById("footer-year");
  if (fy) fy.textContent = String(new Date().getFullYear());
  const savedFont = loadStorage(KEYS.FONT, 0);
  if (typeof savedFont === "number") applyFontStep(savedFont, false);
  updateOfflineBanner();
  initSplashScreen();
  initImpactCounters();
  hydrateTexts();
  updateCartBadge();
  initRegionSelectors();
  renderNews();
  renderPrograms();
  renderMosques();
  loadPublicMosqueDirectory();
  renderMBM();
  renderTenantHub();
  initKPI();
  renderPillars();
  initQuranDropdown();
  renderHadits();
  renderDoaHarian();
  initScrollEngine();
  initPWA();
  initEvents();
  loadHomeContent();
  SAMAPI.get("auth/me").then(({user}) => {
    if(user?.role === "admin") setAdminMode(true);
    if(new URLSearchParams(location.search).get("register-masjid")==="1") { if(user?.role==="volunteer")openModal("modal-register-tenant");else showToast("Pengajuan masjid hanya tersedia untuk relawan SAM."); }
    if(user?.role==="admin"&&new URLSearchParams(location.search).get("add-masjid")==="1")openModal("modal-register-tenant");
  }).catch(() => {if(new URLSearchParams(location.search).get("register-masjid")==="1"){sessionStorage.setItem("sam_after_login","register-masjid");openLoginFor();}});
  renderPrayerClock();
  fetchPrayerTimes();
  setInterval(renderPrayerClock, 1000);
});
