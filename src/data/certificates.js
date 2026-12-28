const certificates = [
  {
    id: 1,
    title: "HTML Essentials",
    issuer: "Cisco Networking Academy",
    date: "",
    file: "documents/certificates/HTML_Essentials_certificate_najla.pdf",
    category: "Frontend"
  },
  {
    id: 2,
    title: "JavaScript Essentials 1",
    issuer: "Cisco Networking Academy",
    date: "",
    file: "documents/certificates/JavaScript_Essentials_1_.pdf",
    category: "Frontend"
  },
  {
    id: 3,
    title: "JavaScript Essentials 2",
    issuer: "Cisco Networking Academy",
    date: "",
    file: "documents/certificates/JavaScript_Essentials_2.pdf",
    category: "Frontend"
  },
  {
    id: 4,
    title: "React Dasar",
    issuer: "Progate",
    date: "",
    file: "documents/certificates/Completion Certificate for React Dasar.pdf",
    category: "Frontend"
  },
  {
    id: 5,
    title: "JavaScript Dasar",
    issuer: "Progate",
    date: "",
    file: "documents/certificates/Completion Certificate for JavaScript Dasar.pdf",
    category: "Frontend"
  },
  {
    id: 6,
    title: "CSS Dasar",
    issuer: "Progate",
    date: "",
    file: "documents/certificates/Completion Certificate for CSS Dasar.pdf",
    category: "Frontend"
  },
  {
    id: 7,
    title: "C++ Dasar",
    issuer: "Progate",
    date: "",
    file: "documents/certificates/Completion Certificate for C++ Dasar.pdf",
    category: "Programming"
  },
  {
    id: 8,
    title: "Intro to Coding",
    issuer: "Progate",
    date: "",
    file: "documents/certificates/Completion Certificate for Intro to Coding.pdf",
    category: "Programming"
  },
  {
    id: 9,
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy",
    date: "10 Jul 2026",
    file: "documents/certificates/Python_Essentials_1_certificate_najla.pdf",
    category: "Programming"
  },
  {
    id: 10,
    title: "Course Dicoding",
    issuer: "Dicoding Indonesia",
    date: "",
    file: "documents/certificates/sertifikat_course_dicoding_1.pdf",
    category: "Programming"
  },
  {
    id: 11,
    title: "Belajar Dasar Pemrograman JavaScript",
    issuer: "Dicoding Indonesia",
    date: "01 September 2026",
    file: "documents/certificates/sertifikat_course_Dicoding_JavaScript-1.pdf",
    category: "Programming"
  },
  {
    id: 12,
    name: "Najla Haura Mumtazah",
    title: "Belajar Membuat Front-End Web untuk Pemula",
    issuer: "Dicoding Indonesia",
    date: "21 September 2026",
    file: "documents/certificates/sertifikat_course_Belajar Frontend Web Untuk Pemula.pdf",
    category: "Programming"
  },
  {
    id: 13,
    title: "Persiapan Karier: Membangun Perjalanan Karier dan Kehidupan",
    issuer: "Skillvul",
    date: "21 October 2026",
    file: "documents/certificates/Certificate for Persiapan Karir_ Membangun Perjalanan Karir dan Kehidupan.pdf",
    category: "Career"
  },
  {
    id: 14,
    title: "Digital Marketing: Kunci Sukses di Era Digital",
    issuer: "Skillvul",
    date: "",
    file: "documents/certificates/Certificate for Digital Marketing_ Kunci Sukses di Era Digital.pdf",
    category: "Career"
  },
  {
    id: 15,
    title: "Kesetaraan Gender: Perspektif & Praktik di Tempat Kerja",
    issuer: "Skillvul",
    date: "",
    file: "documents/certificates/Certificate for Kesetaraan Gender_ Perspektif & Praktik di Tempat Kerja.pdf",
    category: "Career"
  },
  {
    id: 16,
    title: "Memulai Perjalanan: Mengapa Literasi AI Itu Penting",
    issuer: "Skillvul",
    date: "",
    file: "documents/certificates/Certificate for Memulai Perjalanan_ Mengapa Literasi AI Itu Penting.pdf",
    category: "Career"
  },
  {
    id: 17,
    title: "Belajar Dasar Git untuk Developer",
    issuer: "Dicoding Indonesia",
    date: "",
    file: "documents/certificates/sertifikat_Belajar Dasar Git untuk Developer-1.pdf",
    category: "Programming"
  },
  {
    id: 18,
    title: "Belajar Dasar Manajemen Proyek",
    issuer: "Dicoding Indonesia",
    date: "",
    file: "documents/certificates/sertifikat_Belajar Dasar Manajemen Proyek-1.pdf",
    category: "Career"
  },
  {
    id: 19,
    title: "Belajar Prinsip Pemrograman SOLID",
    issuer: "Dicoding Indonesia",
    date: "",
    file: "documents/certificates/sertifikat_Belajar Prinsip Pemrograman SOLID-1.pdf",
    category: "Programming"
  },
  {
    id: 20,
    title: "Memulai Pemrograman Dengan C",
    issuer: "Dicoding Indonesia",
    date: "",
    file: "documents/certificates/sertifikat_Memulai Pemrograman Dengan C-1.pdf",
    category: "Programming"
  },
  {
    id: 21,
    title: "Memulai Pemrograman Dengan Java",
    issuer: "Dicoding Indonesia",
    date: "",
    file: "documents/certificates/sertifikat_Memulai Pemrograman Dengan Java-1.pdf",
    category: "Programming"
  },
  {
    id: 22,
    title: "Akselerasi Karier dan Produktivitas dengan Gemini",
    issuer: "Dicoding Indonesia",
    date: "26 Desember 2026",
    file: "documents/certificates/sertifikat_Akselerasi Karier & Produktivitas dengan Gemini-1.pdf",
    category: "Career",
    validUntil: "26 Desember 2029",
    verificationId: "JLX1KVK3GP72",
    verificationUrl: "https://www.dicoding.com/certificates/JLX1KVK3GP72"
  },
  {
    id: 23,
    title: "Spec-Driven Development dengan Kiro",
    issuer: "Dicoding Indonesia",
    date: "23 Desember 2026",
    file: "documents/certificates/sertifikat_Spec-Driven_Development dengan kiro-1.pdf",
    category: "Programming",
    validUntil: "23 Desember 2029",
    verificationId: "NVP7WNQ34ZR0",
    verificationUrl: "https://www.dicoding.com/certificates/NVP7WNQ34ZR0"
  },
  {
    id: 24,
    title: "Pelatihan MS. Office (Excel & Word)",
    issuer: "SMK IT Assalam Karawang",
    date: "2 Mei 2025",
    file: "documents/certificates/sertifikat_pelatihan_excel&word_smk.pdf",
    category: "Career",
    period: "22–30 April 2025",
    certificateNumber: "22024740074946052011"
  },
  {
    id: 25,
    title: "Ngoding Asik di Bulan Ramadhan: Kupas Tuntas VS Code untuk Programmer Pemula!",
    issuer: "Trainer Bootcamp (Nu'man Nasyar MZ)",
    date: "24–27 Maret 2025",
    file: "documents/certificates/sertifikat_bootcamp_coding2025.pdf",
    category: "Programming"
  },
  {
    id: 26,
    title: "Deep Dive into VSCode for Aspiring Developers (Challenge Cleared)",
    issuer: "Mentor Bootcamp (Nu'man Nasyar MZ)",
    date: "24–27 Maret 2025",
    file: "documents/certificates/sertifikat_tugasBootacmp_coding.pdf",
    category: "Programming"
  },
  {
    id: 27,
    title: "Memulai Pemrograman dengan Dart",
    issuer: "Dicoding Indonesia",
    date: "26 Desember 2026",
    file: "documents/certificates/sertifikat_Memulai Pemrograman dengan Dart-1.pdf",
    category: "Programming",
    validUntil: "26 Desember 2029",
    verificationId: "1RXYDW7LMXVM",
    verificationUrl: "https://www.dicoding.com/certificates/1RXYDW7LMXVM"
  }
];

export default certificates;
