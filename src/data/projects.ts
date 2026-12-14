export type ProjectCategory = "Full-Stack" | "Web Application" | "Information System" | "Utility";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  stack: string[];
  accent: "blue" | "purple" | "green";
  role: string;
  problem: string;
  solution: string;
  features: string[];
  implementation: string;
  learning: string;
  demoUrl?: string;
  repositoryUrl?: string;
  previewImage?: string;
};

export const projects: Project[] = [
  {
    slug: "osis-election",
    title: "Sistem Pemilihan Ketua OSIS",
    category: "Information System",
    summary: "Website pemilihan ketua OSIS untuk menampilkan proses pemilihan dan mengelola data kandidat.",
    stack: ["PHP", "MySQL"],
    accent: "blue",
    demoUrl: "https://pilketos-tamsis.vercel.app/",
    previewImage: "/images/projects/pilketos-preview.png",
    role: "[Tambahkan peran dan kontribusi Anda]",
    problem: "[Jelaskan kebutuhan yang mendorong proyek ini]",
    solution: "Website pemilihan ketua OSIS untuk menampilkan proses pemilihan dan mengelola data kandidat.",
    features: ["Menampilkan proses pemilihan", "Mengelola data kandidat"],
    implementation: "Dibangun menggunakan PHP dan MySQL. [Tambahkan detail implementasi yang akurat]",
    learning: "[Tambahkan tantangan dan hal yang Anda pelajari]",
  },
  {
    slug: "cashier-system",
    title: "Cashier System",
    category: "Full-Stack",
    summary: "Sistem kasir berbasis web untuk manajemen produk dan transaksi penjualan.",
    stack: ["PHP", "[Database belum dicantumkan]"],
    accent: "green",
    demoUrl: "https://cashier-system-ochre.vercel.app/",
    role: "[Tambahkan peran dan kontribusi Anda]",
    problem: "[Jelaskan kebutuhan yang mendorong proyek ini]",
    solution: "Sistem kasir berbasis web untuk manajemen produk dan transaksi penjualan.",
    features: ["Manajemen produk", "Transaksi penjualan"],
    implementation: "Dibangun menggunakan PHP. [Tambahkan detail implementasi yang akurat]",
    learning: "[Tambahkan tantangan dan hal yang Anda pelajari]",
  },
  {
    slug: "ebook-for-women",
    title: "E-Book for Women",
    category: "Web Application",
    summary: "Platform e-book yang ditujukan untuk perempuan dengan fokus pada pengalaman membaca dan konten digital.",
    stack: ["[Tambahkan teknologi yang digunakan]"],
    accent: "purple",
    demoUrl: "https://dear-adara-eight.vercel.app/",
    role: "[Tambahkan peran dan kontribusi Anda]",
    problem: "[Jelaskan kebutuhan yang mendorong proyek ini]",
    solution: "Platform e-book yang ditujukan untuk perempuan dengan fokus pada pengalaman membaca dan konten digital.",
    features: ["Pengalaman membaca", "Penyajian konten digital"],
    implementation: "[Tambahkan detail implementasi yang akurat]",
    learning: "[Tambahkan tantangan dan hal yang Anda pelajari]",
  },
  {
    slug: "student-portal",
    title: "Student Information Portal",
    category: "Information System",
    summary: "Portal informasi peserta didik sebagai media penyampaian informasi dan pengumuman.",
    stack: ["[Tambahkan teknologi yang digunakan]"],
    accent: "blue",
    demoUrl: "https://portofolio-portal-informasi-peserta-seven.vercel.app/",
    previewImage: "/images/projects/student-portal-preview.png",
    role: "[Tambahkan peran dan kontribusi Anda]",
    problem: "[Jelaskan kebutuhan yang mendorong proyek ini]",
    solution: "Portal informasi peserta didik sebagai media penyampaian informasi dan pengumuman.",
    features: ["Informasi peserta didik", "Pengumuman"],
    implementation: "[Tambahkan detail implementasi yang akurat]",
    learning: "[Tambahkan tantangan dan hal yang Anda pelajari]",
  },
  {
    slug: "organization-website",
    title: "HIMOM JKT Raya",
    category: "Web Application",
    summary: "Website organisasi HIMOM JKT Raya.",
    stack: ["[Tambahkan teknologi yang digunakan]"],
    accent: "green",
    demoUrl: "https://himomjktraya.vercel.app/",
    role: "[Tambahkan peran dan kontribusi Anda]",
    problem: "[Jelaskan kebutuhan yang mendorong proyek ini]",
    solution: "Website profil organisasi untuk menampilkan identitas, program kerja, dan dokumentasi.",
    features: ["Identitas organisasi", "Program kerja", "Dokumentasi"],
    implementation: "[Tambahkan detail implementasi yang akurat]",
    learning: "[Tambahkan tantangan dan hal yang Anda pelajari]",
  },
  {
    slug: "name-checker",
    title: "Name Checker",
    category: "Utility",
    summary: "Aplikasi untuk melakukan pengecekan nama berdasarkan layanan yang didukung.",
    stack: ["[Tambahkan teknologi yang digunakan]"],
    accent: "purple",
    demoUrl: "https://portofolio-app-name-checker.vercel.app/",
    role: "[Tambahkan peran dan kontribusi Anda]",
    problem: "[Jelaskan kebutuhan yang mendorong proyek ini]",
    solution: "Aplikasi untuk melakukan pengecekan nama berdasarkan layanan yang didukung.",
    features: ["Pengecekan nama pada layanan yang didukung"],
    implementation: "[Tambahkan detail implementasi yang akurat]",
    learning: "[Tambahkan tantangan dan hal yang Anda pelajari]",
  },
  {
    slug: "cofai-space",
    title: "CofAI Space",
    category: "Web Application",
    summary: "Website CofAI Space.",
    stack: ["[Tambahkan teknologi yang digunakan]"],
    accent: "blue",
    demoUrl: "https://cofaispace.vercel.app/",
    role: "[Tambahkan peran dan kontribusi Anda]",
    problem: "[Jelaskan kebutuhan yang mendorong proyek ini]",
    solution: "Website CofAI Space.",
    features: ["[Tambahkan fitur yang tersedia]"],
    implementation: "[Tambahkan detail implementasi yang akurat]",
    learning: "[Tambahkan tantangan dan hal yang Anda pelajari]",
  },
  {
    slug: "ospk-sman-sage",
    title: "OSPK SMAN SAGE",
    category: "Web Application",
    summary: "Website OSPK SMAN SAGE.",
    stack: ["[Tambahkan teknologi yang digunakan]"],
    accent: "green",
    demoUrl: "https://ospksmansage-3kla.vercel.app/",
    role: "[Tambahkan peran dan kontribusi Anda]",
    problem: "[Jelaskan kebutuhan yang mendorong proyek ini]",
    solution: "Website OSPK SMAN SAGE.",
    features: ["[Tambahkan fitur yang tersedia]"],
    implementation: "[Tambahkan detail implementasi yang akurat]",
    learning: "[Tambahkan tantangan dan hal yang Anda pelajari]",
  },
];

export const filters = ["All", "Full-Stack", "Web Application", "Information System", "Utility"] as const;
