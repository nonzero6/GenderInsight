/**
 * Data untuk aplikasi GenderInsight
 * Data di-embed langsung untuk bisa dibuka tanpa server
 */

// Data Artikel
const ARTICLES_DATA = [
    {
        id: 1,
        title: "Memahami Kesetaraan Gender: Dasar-dasar Penting",
        content: "Kesetaraan gender adalah kondisi di mana semua individu memiliki hak, tanggung jawab, dan kesempatan yang sama, terlepas dari jenis kelamin mereka. Konsep ini mencakup kesetaraan dalam berbagai aspek kehidupan, termasuk pendidikan, pekerjaan, politik, dan kehidupan sosial. Kesetaraan gender bukan berarti laki-laki dan perempuan harus sama dalam segala hal, melainkan bahwa hak dan kesempatan mereka tidak boleh dibatasi oleh jenis kelamin.",
        category: "Dasar",
        author: "Tim GenderInsight",
        image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=60"
    },
    {
        id: 2,
        title: "Peran Gender dalam Dunia Kerja Modern",
        content: "Dunia kerja modern masih menghadapi tantangan kesenjangan gender, mulai dari kesenjangan upah hingga representasi di posisi kepemimpinan. Meskipun telah ada kemajuan signifikan, perempuan masih menghadapi hambatan struktural dan budaya. Artikel ini membahas pentingnya menciptakan lingkungan kerja yang inklusif, kebijakan yang mendukung kesetaraan, dan bagaimana organisasi dapat mengambil langkah konkret untuk mencapai kesetaraan gender di tempat kerja.",
        category: "Pekerjaan",
        author: "Tim GenderInsight",
        image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=800&q=60"
    },
    {
        id: 3,
        title: "Pendidikan dan Kesetaraan Gender: Membangun Masa Depan",
        content: "Pendidikan adalah kunci untuk mencapai kesetaraan gender. Akses yang setara terhadap pendidikan berkualitas memungkinkan semua individu untuk mengembangkan potensi mereka sepenuhnya. Namun, di banyak bagian dunia, anak perempuan masih menghadapi hambatan dalam mengakses pendidikan. Artikel ini mengeksplorasi pentingnya pendidikan untuk kesetaraan gender, tantangan yang dihadapi, dan strategi untuk memastikan bahwa semua anak memiliki kesempatan yang sama untuk belajar dan berkembang.",
        category: "Pendidikan",
        author: "Tim GenderInsight",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=60"
    },
    {
        id: 4,
        title: "Kesetaraan Gender dalam Politik dan Kepemimpinan",
        content: "Representasi perempuan dalam politik dan posisi kepemimpinan masih jauh dari ideal. Meskipun ada peningkatan dalam beberapa tahun terakhir, perempuan masih kurang terwakili di parlemen, kabinet, dan posisi eksekutif di banyak negara. Representasi yang lebih baik tidak hanya penting untuk keadilan, tetapi juga membawa perspektif yang berbeda dan kebijakan yang lebih inklusif. Artikel ini membahas pentingnya partisipasi politik perempuan dan langkah-langkah untuk meningkatkan representasi mereka.",
        category: "Politik",
        author: "Tim GenderInsight",
        image: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=800&q=60"
    },
    {
        id: 5,
        title: "Menghapus Stereotip Gender: Tantangan dan Solusi",
        content: "Stereotip gender adalah keyakinan yang terlalu disederhanakan tentang karakteristik, peran, dan perilaku yang diharapkan dari laki-laki dan perempuan. Stereotip ini dapat membatasi potensi individu dan memperkuat ketidaksetaraan. Dari mainan yang 'cocok untuk anak laki-laki' atau 'cocok untuk anak perempuan' hingga ekspektasi karir, stereotip gender hadir dalam banyak aspek kehidupan. Artikel ini membahas bagaimana kita dapat mengidentifikasi, menantang, dan menghapus stereotip gender untuk menciptakan masyarakat yang lebih adil dan inklusif.",
        category: "Sosial",
        author: "Tim GenderInsight",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=60"
    },

    {
    id: 6,
    title: "Death Note",
    content: "Seorang siswa jenius, Light Yagami, menemukan buku yang bisa membunuh siapa pun hanya dengan menulis nama mereka di dalamnya. Ia memutuskan menggunakan buku itu untuk “membersihkan dunia,” namun harus menghadapi detektif misterius bernama L.",
    category: "Mystery",
    author: "Tsugumi Ohba",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=60"
    }
];

// Data Tokoh Inspiratif
const FIGURES_DATA = [
    {
        id: 1,
        name: "R.A. Kartini",
        biography: "Raden Adjeng Kartini adalah pahlawan nasional Indonesia yang dikenal sebagai pelopor emansipasi perempuan Indonesia. Lahir pada 21 April 1879 di Jepara, Kartini memperjuangkan hak perempuan untuk mendapatkan pendidikan yang setara dengan laki-laki. Melalui surat-suratnya yang kemudian dibukukan dengan judul 'Habis Gelap Terbitlah Terang', Kartini menyuarakan pentingnya pendidikan bagi perempuan dan menentang tradisi yang membatasi hak-hak perempuan. Perjuangannya menginspirasi banyak perempuan Indonesia untuk memperjuangkan kesetaraan gender.",
        achievements: "Pelopor emansipasi perempuan Indonesia, pendiri sekolah untuk perempuan, penulis yang menginspirasi gerakan kesetaraan gender",
        country: "Indonesia",
        era: "1879-1904"
    },
    {
        id: 2,
        name: "Malala Yousafzai",
        biography: "Malala Yousafzai adalah aktivis pendidikan dan hak perempuan asal Pakistan yang menjadi penerima Nobel Perdamaian termuda pada usia 17 tahun. Lahir pada 12 Juli 1997, Malala mulai berbicara tentang hak pendidikan untuk anak perempuan sejak usia 11 tahun melalui blog anonim untuk BBC. Pada 2012, dia ditembak oleh Taliban karena aktivitasnya, tetapi selamat dan terus memperjuangkan hak pendidikan untuk semua anak. Melalui Malala Fund yang didirikannya, dia terus bekerja untuk memastikan bahwa semua anak perempuan memiliki akses ke pendidikan berkualitas selama 12 tahun.",
        achievements: "Penerima Nobel Perdamaian termuda, aktivis pendidikan global, pendiri Malala Fund",
        country: "Pakistan",
        era: "1997-sekarang"
    },
    {
        id: 3,
        name: "Ruth Bader Ginsburg",
        biography: "Ruth Bader Ginsburg adalah hakim agung Amerika Serikat yang dikenal sebagai pejuang kesetaraan gender dan hak-hak sipil. Lahir pada 15 Maret 1933, Ginsburg menghadapi diskriminasi gender sepanjang karir hukumnya, tetapi terus berjuang untuk kesetaraan. Sebagai hakim agung, dia menulis banyak opini penting yang memperluas hak-hak perempuan dan minoritas. Ginsburg dikenal karena pendekatannya yang sistematis dalam menantang undang-undang yang diskriminatif berdasarkan gender, membuka jalan bagi kemajuan kesetaraan gender di Amerika Serikat.",
        achievements: "Hakim Agung AS, pejuang kesetaraan gender, ikon hak-hak sipil",
        country: "Amerika Serikat",
        era: "1933-2020"
    },
    {
        id: 4,
        name: "Emmeline Pankhurst",
        biography: "Emmeline Pankhurst adalah pemimpin gerakan suffragette di Inggris yang memperjuangkan hak pilih untuk perempuan. Lahir pada 15 Juli 1858, Pankhurst mendirikan Women's Social and Political Union (WSPU) pada 1903, yang menggunakan taktik langsung dan kadang-kadang radikal untuk memperjuangkan hak pilih perempuan. Perjuangannya dan pengikutnya menghadapi penangkapan, penjara, dan bahkan pemogokan makan, tetapi akhirnya berhasil ketika Undang-Undang Representasi Rakyat 1918 memberikan hak pilih kepada sebagian besar perempuan di Inggris. Pankhurst diakui sebagai salah satu tokoh paling penting dalam sejarah perjuangan hak-hak perempuan.",
        achievements: "Pemimpin gerakan suffragette, pendiri WSPU, memperjuangkan hak pilih perempuan",
        country: "Inggris",
        era: "1858-1928"
    },
    {
        id: 5,
        name: "Chimamanda Ngozi Adichie",
        biography: "Chimamanda Ngozi Adichie adalah penulis dan aktivis feminis Nigeria yang dikenal karena karya-karyanya yang membahas isu gender, ras, dan identitas. Lahir pada 15 September 1977, Adichie menjadi terkenal melalui novel-novelnya seperti 'Half of a Yellow Sun' dan 'Americanah', serta esai feminisnya 'We Should All Be Feminists' yang diadaptasi dari TED Talk-nya yang viral. Adichie menggunakan platformnya untuk membahas pentingnya feminisme dan kesetaraan gender, khususnya dalam konteks Afrika dan diaspora Afrika. Karyanya menginspirasi banyak orang di seluruh dunia untuk memikirkan kembali konsep gender dan kesetaraan.",
        achievements: "Penulis pemenang penghargaan, aktivis feminis, pembicara TED yang berpengaruh",
        country: "Nigeria",
        era: "1977-sekarang"
    }
];

// Data Kuis
const QUIZ_QUESTIONS = [
    {
        question: "Apa yang dimaksud dengan kesetaraan gender?",
        options: [
            "Laki-laki dan perempuan harus sama dalam segala hal",
            "Semua individu memiliki hak, tanggung jawab, dan kesempatan yang sama terlepas dari jenis kelamin",
            "Perempuan harus memiliki hak lebih dari laki-laki",
            "Hanya laki-laki yang boleh memimpin"
        ],
        correctAnswer: 1
    },
    {
        question: "Mengapa kesetaraan gender penting dalam dunia kerja?",
        options: [
            "Karena perempuan lebih pintar dari laki-laki",
            "Karena menciptakan lingkungan kerja yang inklusif dan meningkatkan produktivitas",
            "Karena laki-laki tidak bisa bekerja dengan baik",
            "Karena itu adalah tren"
        ],
        correctAnswer: 1
    },
    {
        question: "Siapa tokoh Indonesia yang dikenal sebagai pelopor emansipasi perempuan?",
        options: [
            "Cut Nyak Dien",
            "R.A. Kartini",
            "Dewi Sartika",
            "Martha Christina Tiahahu"
        ],
        correctAnswer: 1
    },
    {
        question: "Apa yang dimaksud dengan stereotip gender?",
        options: [
            "Keyakinan yang benar tentang karakteristik laki-laki dan perempuan",
            "Keyakinan yang terlalu disederhanakan tentang karakteristik, peran, dan perilaku yang diharapkan dari laki-laki dan perempuan",
            "Hukum yang mengatur tentang gender",
            "Konsep yang tidak ada dalam masyarakat"
        ],
        correctAnswer: 1
    },
    {
        question: "Mengapa pendidikan penting untuk mencapai kesetaraan gender?",
        options: [
            "Karena hanya perempuan yang perlu berpendidikan",
            "Karena pendidikan memungkinkan semua individu mengembangkan potensi mereka sepenuhnya",
            "Karena laki-laki tidak perlu pendidikan",
            "Karena pendidikan tidak penting untuk kesetaraan gender"
        ],
        correctAnswer: 1
    }
];

