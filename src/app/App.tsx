import { useState, useEffect, useRef, useCallback } from "react";
import { fetchAllPortfolioData, type DbService, type DbGlobalFaq, type DbLongTermService, type DbProject, type DbTestimonial, type DbExperience } from "../../lib/queries";
import {
  Globe, Code2, Server, ShieldCheck, RefreshCw, Users,
  ChevronDown, ChevronRight, MessageCircle, Menu, X,
  ArrowRight, ExternalLink, Clock, CheckCircle2, ArrowLeft,
  AlertCircle, Layers, Zap, Github, Download, Briefcase,
  MapPin, GraduationCap, Calendar, BookOpen, Building2,
  TrendingUp, Star, Tag, Link, Mail, Send, Linkedin,
  Sun, Moon, Monitor,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Lang    = "en" | "id";
type Theme   = "light" | "dark" | "system";
type ViewState = "home" | "services" | "about" | "experience" | "projects" | "contact" | { type: "service-detail"; id: string };
type BL      = { en: string; id: string };          // bilingual string
type BLA     = { en: string[]; id: string[] };      // bilingual string array

// ─── Translations ─────────────────────────────────────────────────────────────

const T = {
  en: {
    // nav
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.project": "Project",
    "nav.services": "Services",
    "nav.contact": "Contact",
    // common
    "badge.available": "Available for new projects",
    "btn.freeConsult": "Free 15-min Consultation",
    "btn.viewPortfolio": "View Portfolio",
    "btn.viewDetail": "View details",
    "btn.chatWhatsapp": "Chat via WhatsApp",
    "btn.discuss": "Discuss requirements",
    "btn.viewServices": "View Services",
    "btn.downloadResume": "Download Resume",
    "btn.bookWhatsapp": "Book via WhatsApp",
    "btn.freeConsultShort": "Free Consultation",
    "btn.backToServices": "Back to all services",
    "badge.popular": "Popular",
    "badge.active": "Active",
    "badge.confidential": "Confidential — NDA",
    "badge.recommended": "Recommended",
    "badge.featured": "Featured",
    "label.startingPrice": "Starting price",
    "label.estTime": "Estimated time",
    "label.duration": "Duration",
    "label.pricingOptions": "Pricing Options",
    "label.perMonth": "Per Month",
    "label.perTask": "Per Feature / Task",
    "label.global": "Global",
    "label.local": "Local",
    "label.livesite": "Live Site",
    "label.repo": "Repo",
    "label.result": "Result",
    "label.challenge": "Challenge",
    "label.techFull": "Full Tech Stack",
    "label.whatDone": "What was done",
    "label.techstack": "Tech stack",
    "label.consultFree": "Free Consultation",
    "label.location": "Location",
    "label.locationValue": "Jakarta, Indonesia",
    "label.locationNote": "Remote-friendly. Open to clients from anywhere.",
    "label.hours": "Working Hours",
    "label.hoursValue": "Mon – Fri, 09:00–18:00 WIB",
    "label.hoursNote": "Saturday available for urgent. Sunday off.",
    "label.responseTime": "Response Time",
    "label.responseWA": "WhatsApp: 1–2 hours",
    "label.responseEmail": "Email: max 1 business day.",
    // home
    "home.heroTitle": "Web Development & Engineering Services",
    "home.heroSub": "Help your business and team have a website that works — fast, secure, and built to grow. 15+ years of fullstack experience, from startups to government agencies.",
    "home.servicesTitle": "Service Packages",
    "home.servicesDesc": "Choose what fits your needs, or let's talk — we can work it out.",
    "home.longtermTitle": "Long-term Engagement",
    "home.longtermDesc": "For more strategic or ongoing needs.",
    "home.pricingOptions": "Pricing Options",
    "home.chatDiscuss": "Chat to discuss",
    "home.hireTitle": "Hire via Platform",
    "home.hireDesc": "Prefer hiring through a platform with escrow and structured contracts? I'm listed on several platforms below.",
    "home.faqTitle": "Common Questions",
    "home.faqDesc": "Things often asked before starting a collaboration.",
    "home.ctaTitle": "Not sure which package fits?",
    "home.ctaDesc": "No need to commit right away — tell me your needs, we'll have a quick chat, and I'll recommend the best solution.",
    // service detail
    "svc.includes": "What's Included",
    "svc.suitableFor": "Suitable For",
    "svc.notSuitable": "Less suitable if",
    "svc.process": "How It Works",
    "svc.deliverables": "What You Receive",
    "svc.pricing": "Pricing Breakdown",
    "svc.pricingNote": "Prices below are estimates. Final price is confirmed after briefing and scoping.",
    "svc.faq": "FAQ —",
    "svc.otherServices": "Other Services",
    "svc.interestedTitle": "Interested in this package?",
    "svc.interestedDesc": "Start with a free 15-minute consultation — no commitment. I'll help check if this package fits your needs.",
    "svc.consultFree": "Free Consultation",
    // about
    "about.label": "About",
    "about.role": "Fullstack Web Developer",
    "about.bio1": "I'm a fullstack web developer with 15+ years of experience building and maintaining web applications — from simple landing pages to enterprise systems used by thousands of users every day.",
    "about.bio2": "My career started in the era of plain PHP and jQuery, evolved through various technology shifts, and now I primarily work with Laravel, Vue, React, and Node.js. I believe good code isn't just code that runs — it's code that's easy to understand, modify, and maintain by the team going forward.",
    "about.bio3": "Beyond development, I often serve as a technical advisor for startups and SMEs — helping them choose the right stack, design scalable architecture, and build a solid technical foundation from the start.",
    "about.statsYears": "Years of experience",
    "about.statsProjects": "Projects completed",
    "about.statsClients": "Clients & teams",
    "about.statsLangs": "Core languages",
    "about.techTitle": "Tech Stack",
    "about.educationTitle": "Education",
    "about.ctaTitle": "Interested in working together?",
    "about.ctaDesc": "See the available services or consult directly — free 15 minutes, no commitment.",
    // experience
    "exp.label": "Professional Track Record",
    "exp.title": "Experience",
    "exp.desc": "15+ years in web development — from junior developer at an enterprise company, senior at a software house, to eventually choosing the independent path as a freelancer and consultant.",
    "exp.careerYears": "Years of career",
    "exp.careerCompanies": "Companies",
    "exp.careerProjects": "Projects completed",
    "exp.careerFreelance": "Started freelancing",
    "exp.whatDone": "What was done",
    "exp.techStack": "Tech stack",
    "exp.collapse": "Collapse",
    "exp.skillsTitle": "Cross-Career Skills",
    "exp.ctaTitle": "Need a developer with this track record?",
    "exp.ctaDesc": "See the available services or discuss your project directly.",
    // projects
    "proj.label": "Portfolio",
    "proj.title": "Projects",
    "proj.desc": "A selection of completed projects — from enterprise-scale web applications, marketplaces, to infrastructure migrations. Some projects are confidential and client details cannot be disclosed.",
    "proj.displayed": "projects shown",
    "proj.showDetail": "View challenge & process",
    "proj.hideDetail": "Hide details",
    "proj.ndaNote": "Some projects are not shown here due to NDAs or client confidentiality agreements. If you need specific references for a domain or technology, feel free to ask during a consultation.",
    "proj.ctaTitle": "Have a similar project in mind?",
    "proj.ctaDesc": "I'm open for discussion — new projects, continuations, or projects that need a technical second opinion.",
    // contact
    "contact.label": "Contact",
    "contact.title": "Let's work together.",
    "contact.desc": "Have a project, question, or just want a technical discussion? Pick the channel that's most comfortable for you — I'll reply as soon as I can.",
    "contact.freeConsultTitle": "Not sure where to start?",
    "contact.freeConsultDesc": "Book a 15-minute session — free, no pitch, no commitment. We'll discuss your needs, and I'll help determine the most sensible technical and budgetary next steps.",
    "contact.platformTitle": "Freelance Platforms",
    "contact.platformDesc": "Prefer hiring through a platform with escrow and structured contracts?",
    // footer
    "footer.role": "Fullstack Web Developer",
    "footer.copyright": "All rights reserved.",
  },
  id: {
    "nav.about": "Tentang",
    "nav.experience": "Pengalaman",
    "nav.project": "Proyek",
    "nav.services": "Layanan",
    "nav.contact": "Kontak",
    "badge.available": "Tersedia untuk project baru",
    "btn.freeConsult": "Konsultasi Gratis 15 Menit",
    "btn.viewPortfolio": "Lihat Portofolio",
    "btn.viewDetail": "Lihat detail",
    "btn.chatWhatsapp": "Chat via WhatsApp",
    "btn.discuss": "Diskusi kebutuhan",
    "btn.viewServices": "Lihat Layanan",
    "btn.downloadResume": "Download Resume",
    "btn.bookWhatsapp": "Book via WhatsApp",
    "btn.freeConsultShort": "Konsultasi Gratis",
    "btn.backToServices": "Kembali ke semua layanan",
    "badge.popular": "Populer",
    "badge.active": "Aktif",
    "badge.confidential": "Confidential — NDA",
    "badge.recommended": "Direkomendasikan",
    "badge.featured": "Featured",
    "label.startingPrice": "Harga mulai",
    "label.estTime": "Estimasi waktu",
    "label.duration": "Durasi",
    "label.pricingOptions": "Pilihan Harga",
    "label.perMonth": "Per Bulan",
    "label.perTask": "Per Fitur / Task",
    "label.global": "Global",
    "label.local": "Lokal",
    "label.livesite": "Live Site",
    "label.repo": "Repo",
    "label.result": "Hasil",
    "label.challenge": "Tantangan",
    "label.techFull": "Tech Stack Lengkap",
    "label.whatDone": "Yang dikerjakan",
    "label.techstack": "Tech stack",
    "label.consultFree": "Konsultasi Gratis",
    "label.location": "Lokasi",
    "label.locationValue": "Jakarta, Indonesia",
    "label.locationNote": "Remote-friendly. Terbuka untuk klien dari mana saja.",
    "label.hours": "Jam Kerja",
    "label.hoursValue": "Senin – Jumat, 09.00–18.00 WIB",
    "label.hoursNote": "Sabtu tersedia untuk urgent. Minggu off.",
    "label.responseTime": "Waktu Respons",
    "label.responseWA": "WhatsApp: 1–2 jam",
    "label.responseEmail": "Email: maksimal 1 hari kerja.",
    "home.heroTitle": "Jasa Pembuatan & Pengembangan Web",
    "home.heroSub": "Bantu bisnis dan tim lu punya website yang works — cepat, aman, dan gampang dikembangin ke depannya. 15+ tahun pengalaman fullstack, dari startup sampai instansi pemerintah.",
    "home.servicesTitle": "Paket Jasa",
    "home.servicesDesc": "Pilih yang paling sesuai kebutuhan, atau ceritakan dulu — bisa kami diskusikan.",
    "home.longtermTitle": "Engagement Jangka Panjang",
    "home.longtermDesc": "Untuk kebutuhan yang lebih strategis atau berkelanjutan.",
    "home.pricingOptions": "Pilihan Harga",
    "home.chatDiscuss": "Chat untuk diskusi",
    "home.hireTitle": "Hire via Platform",
    "home.hireDesc": "Lebih nyaman hire lewat platform dengan sistem escrow dan kontrak terstruktur? Saya terdaftar di beberapa platform berikut.",
    "home.faqTitle": "Pertanyaan Umum",
    "home.faqDesc": "Hal-hal yang sering ditanyakan sebelum mulai kerja sama.",
    "home.ctaTitle": "Masih bingung paket mana yang cocok?",
    "home.ctaDesc": "Nggak perlu langsung beli — ceritakan dulu kebutuhan lu, kita diskusi singkat, dan saya bantu rekomendasikan solusi terbaik.",
    "svc.includes": "Yang Termasuk",
    "svc.suitableFor": "Cocok untuk",
    "svc.notSuitable": "Kurang cocok jika",
    "svc.process": "Alur Pengerjaan",
    "svc.deliverables": "Yang Lu Terima",
    "svc.pricing": "Rincian Harga",
    "svc.pricingNote": "Harga di bawah adalah estimasi awal. Harga final dikonfirmasi setelah brief dan scoping.",
    "svc.faq": "FAQ —",
    "svc.otherServices": "Layanan Lainnya",
    "svc.interestedTitle": "Tertarik dengan paket ini?",
    "svc.interestedDesc": "Mulai dengan konsultasi gratis 15 menit — tidak perlu komitmen. Saya bantu cek apakah paket ini cocok untuk kebutuhan lu.",
    "svc.consultFree": "Konsultasi Gratis",
    "about.label": "Tentang",
    "about.role": "Fullstack Web Developer",
    "about.bio1": "Saya seorang fullstack web developer dengan 15+ tahun pengalaman membangun dan memaintain aplikasi web — dari landing page sederhana sampai sistem enterprise yang dipakai ribuan pengguna setiap hari.",
    "about.bio2": "Karir saya dimulai di era PHP murni dan jQuery, berkembang melalui berbagai shift teknologi, dan sekarang bekerja terutama dengan Laravel, Vue, React, dan Node.js. Saya percaya bahwa kode yang baik bukan hanya yang berjalan, tapi yang gampang dipahami, dimodifikasi, dan dipelihara oleh tim ke depannya.",
    "about.bio3": "Selain development, saya kerap berperan sebagai technical advisor untuk startup dan UMKM — membantu mereka memilih stack yang tepat, mendesain arsitektur yang scalable, dan membangun pondasi teknis yang kuat sejak awal.",
    "about.statsYears": "Tahun pengalaman",
    "about.statsProjects": "Project selesai",
    "about.statsClients": "Klien & tim",
    "about.statsLangs": "Bahasa pemrograman utama",
    "about.techTitle": "Tech Stack",
    "about.educationTitle": "Pendidikan",
    "about.ctaTitle": "Tertarik untuk kerja sama?",
    "about.ctaDesc": "Lihat layanan yang tersedia atau langsung konsultasi — gratis 15 menit, tanpa komitmen.",
    "exp.label": "Rekam Jejak Profesional",
    "exp.title": "Experience",
    "exp.desc": "15+ tahun mengerjakan web development — dari junior developer di perusahaan enterprise, menjadi senior di software house, sampai akhirnya memilih jalan independent sebagai freelancer dan consultant.",
    "exp.careerYears": "Tahun karir",
    "exp.careerCompanies": "Perusahaan",
    "exp.careerProjects": "Project selesai",
    "exp.careerFreelance": "Mulai freelance",
    "exp.whatDone": "Yang dikerjakan",
    "exp.techStack": "Tech stack",
    "exp.collapse": "Sembunyikan",
    "exp.skillsTitle": "Keahlian Lintas Karir",
    "exp.ctaTitle": "Butuh developer dengan track record ini?",
    "exp.ctaDesc": "Lihat layanan yang tersedia atau langsung diskusi tentang kebutuhan project lu.",
    "proj.label": "Portofolio",
    "proj.title": "Projects",
    "proj.desc": "Pilihan project yang pernah dikerjakan — dari web application skala enterprise, marketplace, hingga migrasi infrastruktur. Beberapa project bersifat confidential dan tidak bisa ditampilkan detail kliennya.",
    "proj.displayed": "project ditampilkan",
    "proj.showDetail": "Lihat tantangan & proses",
    "proj.hideDetail": "Sembunyikan detail",
    "proj.ndaNote": "Beberapa project tidak ditampilkan di sini karena terikat NDA atau perjanjian kerahasiaan dengan klien. Jika lu butuh referensi lebih spesifik untuk domain atau teknologi tertentu, bisa tanyakan langsung via konsultasi.",
    "proj.ctaTitle": "Ada project serupa yang ingin lu kerjakan?",
    "proj.ctaDesc": "Saya terbuka untuk diskusi — baik project baru, lanjutan, maupun yang butuh second opinion teknis.",
    "contact.label": "Kontak",
    "contact.title": "Let's work together.",
    "contact.desc": "Punya project, pertanyaan, atau sekadar mau diskusi teknis? Pilih channel yang paling nyaman buat lu — saya akan balas secepat yang saya bisa.",
    "contact.freeConsultTitle": "Belum yakin mau mulai dari mana?",
    "contact.freeConsultDesc": "Book sesi 15 menit — gratis, tanpa pitch, tanpa komitmen. Kita bahas kebutuhan lu, dan saya bantu menentukan langkah yang paling masuk akal secara teknis dan budget.",
    "contact.platformTitle": "Platform Freelance",
    "contact.platformDesc": "Lebih nyaman hire lewat platform dengan sistem escrow dan kontrak terstruktur?",
    "footer.role": "Fullstack Web Developer",
    "footer.copyright": "All rights reserved.",
  },
} as const;

type TKey = keyof typeof T.en;
const makeT = (lang: Lang) => (key: TKey) => T[lang][key] as string;
const bl = (v: BL, lang: Lang) => v[lang];
const bla = (v: BLA, lang: Lang) => v[lang];

// ─── Theme ────────────────────────────────────────────────────────────────────

function applyTheme(theme: Theme) {
  const dark =
    theme === "dark" ||
    (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
}

// ─── Data ─────────────────────────────────────────────────────────────────────

interface ServiceCard {
  id: string;
  icon: React.ReactNode;
  name: BL;
  description: BL;
  duration: string;
  price: string;
  popular?: boolean;
}

interface ServiceDetail {
  id: string;
  tagline: BL;
  longDescription: BL;
  includes: BLA;
  process: { step: string; title: BL; description: BL }[];
  suitable: BLA;
  notSuitable?: BLA;
  deliverables: BLA;
  pricing: { label: BL; price: string; note?: BL }[];
  faqs: { q: BL; a: BL }[];
}

interface LongTermCard {
  icon: React.ReactNode;
  name: BL;
  description: BL;
  details: BLA;
  pricing: { label: BL; price: string; note?: BL }[];
}

interface FaqItem { question: BL; answer: BL }

interface WorkExperience {
  company: string;
  role: BL;
  type: "Full-time" | "Freelance" | "Contract" | "Part-time";
  period: string;
  duration: BL;
  location: string;
  current?: boolean;
  summary: BL;
  highlights: BLA;
  tech: string[];
}

type ProjectCategory = "All" | "Web Application" | "Website" | "DevOps";
interface Project {
  id: string;
  title: string;
  client: BL;
  year: string;
  category: Exclude<ProjectCategory, "All">;
  featured?: boolean;
  description: BL;
  challenge: BL;
  result: BL;
  tech: string[];
  image: string;
  imageAlt: string;
  liveUrl?: string;
  repoUrl?: string;
  confidential?: boolean;
}

const serviceDetails: Record<string, ServiceDetail> = {
  "company-profile": {
    id: "company-profile",
    tagline: {
      en: "A professional website that makes your business credible from the very first minute.",
      id: "Website profesional yang bikin bisnis lu keliatan credible dari menit pertama.",
    },
    longDescription: {
      en: "A company profile website isn't just an online brochure. Done right, it becomes a conversion tool — potential clients arrive, immediately understand who you are, what you offer, and why they should choose you. I build from design, development, to go-live with an SEO-friendly, easily maintainable approach.",
      id: "Company profile website bukan sekadar brosur online. Kalau digarap dengan benar, dia jadi alat konversi — calon klien datang, langsung tahu lu siapa, apa yang lu tawarkan, dan kenapa harus pilih lu. Saya bangun dari desain, development, sampai go-live dengan pendekatan yang SEO-friendly dan gampang di-maintain ke depannya.",
    },
    includes: {
      en: ["Custom design (not off-the-shelf templates)", "Responsive — optimal on all devices", "On-page SEO: meta tags, sitemap, robots.txt", "Integrated contact form (email / WhatsApp)", "Google Analytics / Search Console setup", "SSL & basic security hardening", "Speed optimization (LCP < 2.5s)", "Short guide on updating content"],
      id: ["Desain custom (bukan template jadi)", "Responsive — optimal di semua device", "SEO on-page: meta tags, sitemap, robots.txt", "Form kontak terintegrasi (email / WhatsApp)", "Google Analytics / Search Console setup", "SSL & basic security hardening", "Speed optimization (LCP < 2.5 detik)", "Dokumentasi singkat cara update konten"],
    },
    process: [
      { step: "01", title: { en: "Brief & Discovery", id: "Brief & Discovery" }, description: { en: "We discuss business goals, target audience, visual references, and content you have. 30–60 min via video call or chat.", id: "Kita diskusi tujuan bisnis, target audience, referensi visual, dan konten yang lu punya. 30–60 menit via video call atau chat." } },
      { step: "02", title: { en: "Wireframe & Proposal", id: "Wireframe & Proposal" }, description: { en: "I send the page structure and final cost estimate within 1–2 business days after the brief.", id: "Saya kirim struktur halaman dan estimasi biaya final dalam 1–2 hari kerja setelah brief." } },
      { step: "03", title: { en: "UI Design", id: "Desain UI" }, description: { en: "Design mockup sent for review. You can request 2 revisions before moving to development.", id: "Mockup desain dikirim untuk review. Lu bisa request revisi 2x sebelum masuk ke development." } },
      { step: "04", title: { en: "Development & QA", id: "Development & QA" }, description: { en: "Build on staging — you can check progress in real-time. All functions tested across browsers and devices.", id: "Build di staging environment — lu bisa cek progress real-time. Semua fungsi ditest lintas browser dan device." } },
      { step: "05", title: { en: "Launch & Handover", id: "Launch & Handover" }, description: { en: "Deploy to your domain, DNS setup, and a quick walkthrough on managing content. 30-day bug warranty.", id: "Deploy ke domain lu, setup DNS, dan walkthrough singkat cara manage konten. Garansi bug 30 hari." } },
    ],
    suitable: {
      en: ["SMEs wanting to go online", "Startups needing a credible landing page", "Professionals / consultants building personal brand online", "Institutions or communities needing an official profile"],
      id: ["Bisnis UMKM yang mau go-online", "Startup yang butuh landing page credible", "Profesional / konsultan yang mau personal brand online", "Instansi atau komunitas yang butuh profil resmi"],
    },
    deliverables: {
      en: ["Source code (GitHub repo or zip)", "Deployed website on your domain", "CMS login access (if using Headless CMS)", "Content update documentation"],
      id: ["Source code (repo GitHub atau zip)", "Deployed website di domain lu", "Login akses CMS (jika pakai Headless CMS)", "Dokumentasi update konten"],
    },
    pricing: [
      { label: { en: "Landing Page (1 page)", id: "Landing Page (1 halaman)" }, price: "Rp 3.500.000", note: { en: "Great for campaigns or single products", id: "Cocok untuk campaign atau produk tunggal" } },
      { label: { en: "Company Profile (3–5 pages)", id: "Company Profile (3–5 halaman)" }, price: "Rp 5.500.000", note: { en: "Home, About, Services, Portfolio, Contact", id: "Home, About, Services, Portfolio, Contact" } },
      { label: { en: "Multi-page + Blog / CMS", id: "Multi-page + Blog / CMS" }, price: "Rp 8.000.000+", note: { en: "With content management system", id: "Dengan sistem manajemen konten" } },
    ],
    faqs: [
      { q: { en: "Do I need to prepare content beforehand?", id: "Apakah saya perlu siapkan konten duluan?" }, a: { en: "Basic content (text and logo) should be ready before we start. For photos, I can recommend or use quality stock photos.", id: "Konten dasar (teks dan logo) sebaiknya sudah siap sebelum mulai. Untuk foto, saya bisa bantu rekomendasi atau pakai stock photo berkualitas." } },
      { q: { en: "What technology is used?", id: "Teknologi apa yang dipakai?" }, a: { en: "Depends on needs. Can use Next.js / Nuxt for high performance, or WordPress / VitePress if you need an easily self-managed CMS.", id: "Tergantung kebutuhan. Bisa pakai Next.js / Nuxt untuk performa tinggi, atau WordPress / VitePress kalau lu butuh CMS yang mudah dikelola sendiri." } },
      { q: { en: "Can I request a design similar to a specific website?", id: "Bisa request desain mirip website tertentu?" }, a: { en: "You can use it as a reference, but I don't copy-paste designs. The result will be original and tailored to your business identity.", id: "Bisa jadikan referensi, tapi saya tidak copy-paste desain. Hasilnya tetap original dan disesuaikan dengan identitas bisnis lu." } },
    ],
  },
  "custom-web-app": {
    id: "custom-web-app",
    tagline: {
      en: "A web system built to fit your business process — not forced into an existing template.",
      id: "Sistem web yang dibangun sesuai proses bisnis lu — bukan dipaksain masuk ke template yang ada.",
    },
    longDescription: {
      en: "Custom web applications are right when your business needs something that off-the-shelf tools can't solve: internal dashboards, management systems, marketplaces, SaaS platforms, or workflow automation. I start from understanding the business process, then move to system design and development — not the other way around.",
      id: "Custom web application cocok kalau bisnis lu butuh sesuatu yang tidak bisa diselesaikan dengan tools off-the-shelf: internal dashboard, sistem manajemen, marketplace, platform SaaS, atau workflow otomasi. Saya akan mulai dari pemahaman proses bisnis, baru masuk ke desain sistem dan development — bukan sebaliknya.",
    },
    includes: {
      en: ["Discovery & requirements analysis", "Database design & system architecture", "Responsive UI/UX design", "Backend + frontend development", "Authentication & role-based access control", "API design & documentation", "Testing (unit + integration)", "Deployment & CI/CD setup", "Technical documentation"],
      id: ["Discovery & requirements analysis", "Desain database & arsitektur sistem", "UI/UX design responsive", "Development backend + frontend", "Authentication & role-based access control", "API design & dokumentasi", "Testing (unit + integration)", "Deployment & CI/CD setup", "Dokumentasi teknis"],
    },
    process: [
      { step: "01", title: { en: "Discovery & Scoping", id: "Discovery & Scoping" }, description: { en: "We map all business needs, user roles, and priority features. Output: Product Requirements Document (PRD) and cost estimate.", id: "Kita mapping semua kebutuhan bisnis, user roles, dan fitur prioritas. Output: Product Requirements Document (PRD) dan estimasi biaya." } },
      { step: "02", title: { en: "Architecture Design", id: "Desain Arsitektur" }, description: { en: "Database schema, API contract, and tech stack determined here. You can review before a single line of code is written.", id: "Database schema, API contract, dan tech stack ditentukan di sini. Lu bisa review sebelum satu baris kode pun ditulis." } },
      { step: "03", title: { en: "UI/UX Design", id: "UI/UX Design" }, description: { en: "Wireframe → mockup → interactive prototype. Revisions until you're comfortable before development starts.", id: "Wireframe → mockup → prototype interaktif. Revisi sampai lu nyaman sebelum masuk development." } },
      { step: "04", title: { en: "Iterative Development", id: "Development Iteratif" }, description: { en: "Build per module/sprint. Each sprint has a progress demo — you know exactly where the project stands.", id: "Build per modul/sprint. Setiap sprint ada demo progress — lu tahu persis di mana posisi project." } },
      { step: "05", title: { en: "QA & UAT", id: "QA & UAT" }, description: { en: "Thorough testing + User Acceptance Testing with your team before launch.", id: "Testing menyeluruh + User Acceptance Testing bersama tim lu sebelum launch." } },
      { step: "06", title: { en: "Launch & Handover", id: "Launch & Handover" }, description: { en: "Deploy to production, user onboarding, complete documentation, and 30-day post-launch support.", id: "Deploy ke production, onboarding user, dokumentasi lengkap, dan support 30 hari post-launch." } },
    ],
    suitable: {
      en: ["Businesses with complex operational processes", "Startups needing an MVP in limited time", "Teams wanting to replace spreadsheet/manual tools with a proper system", "Institutions needing custom management systems"],
      id: ["Bisnis dengan proses operasional yang kompleks", "Startup yang butuh MVP dalam waktu terbatas", "Tim yang mau ganti tools spreadsheet/manual ke sistem proper", "Instansi yang butuh sistem manajemen custom"],
    },
    notSuitable: {
      en: ["Just needs a simple website (use the Company Profile package)", "Very limited budget with no scope flexibility"],
      id: ["Butuh website sederhana (pakai paket Company Profile)", "Budget sangat terbatas tanpa fleksibilitas scope"],
    },
    deliverables: {
      en: ["Complete source code + Git repo", "API documentation (Swagger / Postman Collection)", "Technical documentation (ERD, architecture)", "Deployment & maintenance guide", "All related service accounts & credentials"],
      id: ["Source code lengkap + repo Git", "Dokumentasi API (Swagger / Postman Collection)", "Dokumentasi teknis (ERD, arsitektur)", "Panduan deployment & maintenance", "Akun & credential semua layanan terkait"],
    },
    pricing: [
      { label: { en: "MVP / Prototype", id: "MVP / Prototype" }, price: "Rp 15.000.000+", note: { en: "Core features, 1 user role, 4–6 weeks", id: "Fitur core, 1 user role, 4–6 minggu" } },
      { label: { en: "Full Application", id: "Full Application" }, price: "Rp 30.000.000+", note: { en: "Multi-role, API integrations, 8–12 weeks", id: "Multi-role, integrasi API, 8–12 minggu" } },
      { label: { en: "Enterprise / Scale", id: "Enterprise / Scale" }, price: "By scope", note: { en: "Discuss requirements first", id: "Diskusi kebutuhan dulu" } },
    ],
    faqs: [
      { q: { en: "What if requirements change mid-project?", id: "Bagaimana kalau kebutuhan berubah di tengah jalan?" }, a: { en: "That's normal. We handle it through change requests — I explain the impact on time and cost before proceeding. No surprises on the final invoice.", id: "Wajar terjadi. Kita manage lewat change request — saya jelaskan dampak ke waktu dan biaya sebelum lanjut. Tidak ada kejutan di invoice akhir." } },
      { q: { en: "What tech stack is typically used?", id: "Tech stack apa yang biasa dipakai?" }, a: { en: "Backend: Laravel, Node.js (Express/Fastify), or Go. Frontend: Vue 3, React, or Nuxt/Next. Database: PostgreSQL, MySQL, or Redis. Can be adjusted to your team's stack.", id: "Backend: Laravel, Node.js (Express/Fastify), atau Go. Frontend: Vue 3, React, atau Nuxt/Next. Database: PostgreSQL, MySQL, atau Redis. Bisa disesuaikan dengan stack tim lu." } },
      { q: { en: "Can maintenance continue after completion?", id: "Apakah bisa lanjut maintenance setelah selesai?" }, a: { en: "Yes. There's a Monthly Maintenance & Retainer package that can continue directly after handover.", id: "Bisa. Ada paket Maintenance & Retainer Bulanan yang bisa langsung disambung setelah handover." } },
    ],
  },
  "migrasi-server": {
    id: "migrasi-server",
    tagline: {
      en: "Move from shared hosting to VPS with zero drama and minimal downtime.",
      id: "Pindah dari shared hosting ke VPS tanpa downtime, tanpa drama.",
    },
    longDescription: {
      en: "Many businesses are stuck on cPanel because they fear the complex migration process. But with the right VPS setup, you get a much faster, more secure server at a more cost-efficient price long-term. I handle end-to-end: from auditing the old environment, setting up the new VPS, migrating data, to a smooth DNS cutover.",
      id: "Banyak bisnis stuck di cPanel karena takut proses migrasi yang ribet. Padahal dengan setup VPS yang benar, lu dapat server yang jauh lebih cepat, lebih aman, dan biaya lebih efisien jangka panjang. Saya handle end-to-end: dari audit environment lama, setup VPS baru, migrasi data, sampai DNS cutover yang mulus.",
    },
    includes: {
      en: ["Audit existing environment (cPanel / old hosting)", "New VPS setup (Ubuntu/Debian)", "Web server configuration (NGINX or Caddy)", "SSL/TLS setup with auto-renewal", "PHP, MySQL/MariaDB, or required stack configuration", "Database & files migration", "DNS cutover with minimal downtime", "Basic firewall setup (UFW / Fail2Ban)", "Basic monitoring (UptimeRobot or similar)"],
      id: ["Audit environment existing (cPanel / hosting lama)", "Setup VPS baru (Ubuntu/Debian)", "Konfigurasi web server (NGINX atau Caddy)", "Setup SSL/TLS dengan auto-renewal", "Konfigurasi PHP, MySQL/MariaDB, atau stack yang dibutuhkan", "Migrasi database & files", "DNS cutover dengan minimal downtime", "Setup basic firewall (UFW / Fail2Ban)", "Monitoring dasar (UptimeRobot atau sejenis)"],
    },
    process: [
      { step: "01", title: { en: "Audit & Planning", id: "Audit & Planning" }, description: { en: "Review old environment: what apps are running, dependencies, database size, and potential compatibility issues.", id: "Review environment lama: aplikasi apa yang jalan, dependencies, database size, dan potensi masalah kompatibilitas." } },
      { step: "02", title: { en: "New VPS Setup", id: "Setup VPS Baru" }, description: { en: "Server provisioning, basic hardening, install required stack, and web server configuration.", id: "Provisioning server, hardening dasar, install stack yang dibutuhkan, dan konfigurasi web server." } },
      { step: "03", title: { en: "Staging Migration", id: "Staging Migration" }, description: { en: "App and data moved to new VPS, fully tested before DNS is moved.", id: "Aplikasi dan data dipindah ke VPS baru, ditest lengkap sebelum DNS dipindah." } },
      { step: "04", title: { en: "DNS Cutover", id: "DNS Cutover" }, description: { en: "Pointing domain to new server with low TTL to minimize downtime. Active monitoring for the first 24 hours.", id: "Pointing domain ke server baru dengan TTL rendah untuk minimize downtime. Monitoring aktif selama 24 jam pertama." } },
      { step: "05", title: { en: "Handover & Documentation", id: "Handover & Dokumentasi" }, description: { en: "Access handover, setup documentation, and explanation of basic VPS maintenance.", id: "Serah terima akses, dokumentasi setup, dan penjelasan cara basic maintenance VPS." } },
    ],
    suitable: {
      en: ["Websites starting to slow down on shared hosting", "Apps needing full control over server environment", "Businesses wanting long-term hosting cost efficiency", "Teams wanting to learn VPS management going forward"],
      id: ["Website yang sudah mulai lambat di shared hosting", "Aplikasi yang butuh kontrol penuh atas server environment", "Bisnis yang mau efisiensi biaya hosting jangka panjang", "Tim yang mau belajar manage VPS sendiri ke depannya"],
    },
    deliverables: {
      en: ["VPS configured & live", "Server setup documentation (services, ports, config locations)", "SSH access + organized credentials", "Routine maintenance checklist"],
      id: ["VPS configured & live", "Dokumentasi setup server (service, port, lokasi config)", "Akses SSH + credential terorganisir", "Checklist maintenance rutin"],
    },
    pricing: [
      { label: { en: "Migration of 1 website / app", id: "Migrasi 1 website / aplikasi" }, price: "Rp 1.750.000", note: { en: "cPanel to VPS, standard stack", id: "cPanel ke VPS, standard stack" } },
      { label: { en: "Multiple site migration", id: "Migrasi multiple sites" }, price: "Rp 2.500.000+", note: { en: "Depends on quantity and complexity", id: "Tergantung jumlah dan kompleksitas" } },
      { label: { en: "VPS setup from scratch (no migration)", id: "Setup VPS from scratch (tanpa migrasi)" }, price: "Rp 1.250.000", note: { en: "For new servers / initial deployment", id: "Untuk server baru / deployment awal" } },
    ],
    faqs: [
      { q: { en: "Which VPS provider is recommended?", id: "VPS provider mana yang direkomendasikan?" }, a: { en: "DigitalOcean, Vultr, Hetzner, or IDCloudHost for local. I can help choose the right spec for your budget and traffic.", id: "DigitalOcean, Vultr, Hetzner, atau IDCloudHost untuk lokal. Saya bisa bantu pilih spec yang sesuai budget dan traffic." } },
      { q: { en: "Is there a downtime risk during migration?", id: "Apakah ada risiko downtime saat migrasi?" }, a: { en: "Downtime is kept minimal (usually < 30 minutes during DNS cutover). The process is carefully planned outside peak hours.", id: "Downtime diusahakan minimal (biasanya < 30 menit saat DNS cutover). Prosesnya diplan matang di luar jam sibuk." } },
      { q: { en: "I don't know Linux — can I still manage it myself?", id: "Saya tidak ngerti Linux, apakah bisa tetap manage sendiri?" }, a: { en: "After handover, I'll explain the basic commands you need to know. For peace of mind, connect to the Maintenance & Retainer package.", id: "Setelah handover, saya jelaskan perintah dasar yang perlu lu tahu. Kalau mau lebih tenang, sambung ke paket Maintenance & Retainer." } },
    ],
  },
  "bug-fixing": {
    id: "bug-fixing",
    tagline: {
      en: "Bugs don't just annoy users — they damage your business reputation and revenue.",
      id: "Bug bukan cuma ganggu user — dia ganggu reputasi dan revenue bisnis lu.",
    },
    longDescription: {
      en: "App error in production? Performance suddenly dropping? Security vulnerability found? I help identify the root cause — not just patch the symptoms — and provide a clear report on what went wrong, why, and how to prevent it from happening again.",
      id: "Aplikasi lu error di production? Performa drop tiba-tiba? Ada celah keamanan yang ditemukan? Saya bantu identifikasi root cause — bukan cuma tambal simptom — dan berikan laporan jelas tentang apa yang salah, kenapa, dan bagaimana mencegahnya terulang.",
    },
    includes: {
      en: ["Code review and bug identification", "Written root cause analysis", "Bug fixes (per agreed scope)", "Basic security audit (OWASP Top 10)", "Check dependencies with active CVEs", "SQL injection, XSS, CSRF exposure check", "Performance profiling (if relevant)", "Findings report & recommendations"],
      id: ["Code review dan identifikasi bug", "Root cause analysis tertulis", "Perbaikan bug (sesuai scope yang disepakati)", "Security audit dasar (OWASP Top 10)", "Cek dependencies dengan CVE aktif", "Cek SQL injection, XSS, CSRF exposure", "Performance profiling (jika relevan)", "Laporan temuan & rekomendasi"],
    },
    process: [
      { step: "01", title: { en: "Intake & Access", id: "Intake & Akses" }, description: { en: "You explain the bug or security concern. I request access to code or environment needed (staging / read-only production).", id: "Lu jelaskan bug atau concern keamanan yang ada. Saya minta akses code atau environment yang diperlukan (staging / production read-only)." } },
      { step: "02", title: { en: "Investigation", id: "Investigasi" }, description: { en: "Reproduce the bug, trace root cause, and identify all affected points.", id: "Reproduce bug, trace root cause, dan identifikasi semua titik yang terdampak." } },
      { step: "03", title: { en: "Findings Report", id: "Laporan Temuan" }, description: { en: "I send a report containing: what was found, risk level (for security issues), and recommended fixes.", id: "Saya kirim laporan berisi: apa yang ditemukan, tingkat risiko (untuk security issue), dan rekomendasi perbaikan." } },
      { step: "04", title: { en: "Fixing", id: "Fixing" }, description: { en: "Fixes made in a separate branch, tested, then PR to your repo or directly deployed to staging.", id: "Perbaikan dilakukan di branch terpisah, ditest, lalu PR ke repo lu atau langsung deploy ke staging." } },
      { step: "05", title: { en: "Verification", id: "Verifikasi" }, description: { en: "Confirm bug resolved in all relevant environments before closing.", id: "Konfirmasi bug resolved di semua environment yang relevan sebelum close." } },
    ],
    suitable: {
      en: ["Apps that suddenly error after update / deploy", "Teams wanting a second opinion before launch", "Businesses concerned about application security", "Websites needing a performance or security audit"],
      id: ["Aplikasi yang tiba-tiba error setelah update / deploy", "Tim yang mau second opinion sebelum launch", "Bisnis yang khawatir soal keamanan aplikasi", "Website yang performa atau keamanannya perlu diaudit"],
    },
    deliverables: {
      en: ["Audit report (PDF or Notion page)", "Fix as PR / commit", "Findings summary and follow-up recommendations"],
      id: ["Laporan audit (PDF atau Notion page)", "Fix dalam bentuk PR / commit", "Ringkasan temuan dan rekomendasi lanjutan"],
    },
    pricing: [
      { label: { en: "Bug fixing (1–3 bugs, clear scope)", id: "Bug fixing (1–3 bug, scope jelas)" }, price: "Rp 1.500.000", note: { en: "Estimated 1–3 business days", id: "Estimasi 1–3 hari kerja" } },
      { label: { en: "Basic security audit", id: "Security audit dasar" }, price: "Rp 2.500.000", note: { en: "OWASP Top 10 review + report", id: "Review OWASP Top 10 + laporan" } },
      { label: { en: "Investigation + audit + fixing", id: "Investigasi + audit + fixing" }, price: "Rp 3.500.000+", note: { en: "End-to-end, depends on complexity", id: "End-to-end, tergantung kompleksitas" } },
    ],
    faqs: [
      { q: { en: "What if there are more bugs than expected?", id: "Bagaimana kalau bug-nya lebih banyak dari yang dikira?" }, a: { en: "I'll inform you in the findings report before fixing starts. You can choose which to prioritize based on budget.", id: "Saya informasikan di laporan temuan sebelum fixing dimulai. Lu bisa pilih mana yang mau diprioritaskan sesuai budget." } },
      { q: { en: "Is my application data safe?", id: "Apakah data aplikasi saya aman?" }, a: { en: "I work on a least-privilege principle — only requesting access that's truly necessary. Can also set up in staging if more comfortable.", id: "Saya kerja dengan prinsip least privilege — hanya minta akses yang benar-benar perlu. Bisa juga setup di staging environment kalau lebih nyaman." } },
      { q: { en: "Can you handle bugs in unfamiliar stacks?", id: "Apakah bisa handle bug di stack yang tidak familiar?" }, a: { en: "Depends. I'm strong in PHP/Laravel, Node.js, Vue, React, and their ecosystem. Outside that, I'll be honest if I can't handle it well.", id: "Tergantung. Saya kuat di PHP/Laravel, Node.js, Vue, React, dan ekosistemnya. Di luar itu, saya akan jujur kalau tidak bisa handle dengan baik." } },
    ],
  },
  "maintenance": {
    id: "maintenance",
    tagline: {
      en: "An unmaintained website is like an uncleaned store — clients notice.",
      id: "Website yang tidak dirawat itu seperti toko yang tidak dibersihkan — klien noticed.",
    },
    longDescription: {
      en: "After launch, many forget that websites need regular maintenance: updating dependencies, backing up data, monitoring uptime, and handling small issues before they become big problems. This retainer package ensures your application stays healthy without you having to worry about managing it yourself.",
      id: "Setelah launch, banyak yang lupa bahwa website butuh perawatan rutin: update dependencies, backup data, monitoring uptime, dan penanganan isu kecil sebelum jadi masalah besar. Paket retainer ini memastikan aplikasi lu tetap sehat tanpa lu harus pusing ngurusin sendiri.",
    },
    includes: {
      en: ["Monthly dependency & framework updates", "Regular database & file backups", "24/7 uptime monitoring (alert if down)", "Handling minor issues (< 2 hours per issue)", "Periodic security checks", "Monthly report (uptime, issues handled, recommendations)", "Faster response priority vs. new clients"],
      id: ["Update dependencies & framework (bulanan)", "Backup database & files rutin", "Monitoring uptime 24/7 (alert jika down)", "Penanganan isu minor (< 2 jam per isu)", "Cek keamanan berkala", "Laporan bulanan (uptime, isu yang ditangani, rekomendasi)", "Prioritas respons lebih cepat vs. klien baru"],
    },
    process: [
      { step: "01", title: { en: "Onboarding", id: "Onboarding" }, description: { en: "Initial audit of the application condition, access setup, and monitoring configuration. One-time at contract start.", id: "Audit kondisi awal aplikasi, setup akses, dan konfigurasi monitoring. Satu kali di awal kontrak." } },
      { step: "02", title: { en: "Routine Maintenance", id: "Maintenance Rutin" }, description: { en: "Updates, backups, and security checks done on schedule (usually start of month).", id: "Update, backup, dan cek keamanan dilakukan sesuai jadwal (biasanya awal bulan)." } },
      { step: "03", title: { en: "Issue Handling", id: "Penanganan Isu" }, description: { en: "Report via WhatsApp or email, I respond in business hours and handle minor issues same day.", id: "Lu lapor via WhatsApp atau email, saya respons dalam jam kerja dan handle isu minor dalam hari yang sama." } },
      { step: "04", title: { en: "Monthly Report", id: "Laporan Bulanan" }, description: { en: "Summary of month's activities: what was updated, issues handled, and recommendations.", id: "Ringkasan aktivitas bulan berjalan: apa yang di-update, isu yang ditangani, dan rekomendasi." } },
    ],
    suitable: {
      en: ["Businesses without an internal tech team", "E-commerce or applications that must always be up", "Startups wanting to focus on business, not server management", "Clients who just finished a development project with me"],
      id: ["Bisnis yang tidak punya tim tech internal", "Website e-commerce atau aplikasi yang harus selalu up", "Startup yang mau fokus ke bisnis, bukan urusin server", "Klien yang baru selesai project development bersama saya"],
    },
    deliverables: {
      en: ["Monthly maintenance report", "Backup logs", "Monitoring dashboard access (on request)"],
      id: ["Laporan bulanan maintenance", "Log backup", "Akses monitoring dashboard (jika diminta)"],
    },
    pricing: [
      { label: { en: "Basic — 1 small app", id: "Basic — 1 aplikasi kecil" }, price: "Rp 750.000/bulan", note: { en: "Update + backup + monitoring", id: "Update + backup + monitoring" } },
      { label: { en: "Standard — medium app", id: "Standard — aplikasi medium" }, price: "Rp 1.500.000/bulan", note: { en: "Basic + issue priority + detailed report", id: "Basic + prioritas isu + laporan detail" } },
      { label: { en: "Premium — multiple apps / e-commerce", id: "Premium — multiple apps / e-commerce" }, price: "Rp 2.500.000+/bulan", note: { en: "Full coverage, < 4 hour response", id: "Full coverage, respons < 4 jam" } },
    ],
    faqs: [
      { q: { en: "What's the minimum contract period?", id: "Apakah kontrak minimal berapa bulan?" }, a: { en: "Minimum 3 months. After that, can continue month-to-month or stop with 1 month notice.", id: "Minimal 3 bulan. Setelah itu bisa lanjut bulan ke bulan atau berhenti dengan notice 1 bulan sebelumnya." } },
      { q: { en: "What if an issue requires more than 2 hours?", id: "Bagaimana kalau isu yang muncul butuh lebih dari 2 jam?" }, a: { en: "I'll inform you first. Large issues outside retainer scope are handled at a separately agreed rate — nothing can be charged unilaterally.", id: "Saya informasikan duluan. Isu besar di luar scope retainer dikerjakan dengan rate terpisah yang disepakati — tidak ada yang bisa dicharge sepihak." } },
      { q: { en: "Can I start a retainer without a previous development project?", id: "Apakah bisa mulai retainer tanpa project development sebelumnya?" }, a: { en: "Yes. But an onboarding audit is needed first to understand your system condition, usually a one-time setup fee of Rp 500,000.", id: "Bisa. Tapi perlu onboarding audit dulu untuk pahami kondisi sistem lu, biasanya satu kali biaya setup Rp 500.000." } },
    ],
  },
};

const services: ServiceCard[] = [
  { id: "company-profile", icon: <Globe size={22} />, name: { en: "Company Profile Website", id: "Company Profile Website" }, description: { en: "Professional website for your business — landing page, multi-page, SEO-ready, and mobile-friendly.", id: "Website profesional untuk bisnis lu — landing page, multi-page, SEO-ready, dan mobile-friendly." }, duration: "7–14 hari kerja", price: "Mulai Rp 3.500.000", popular: true },
  { id: "custom-web-app", icon: <Code2 size={22} />, name: { en: "Custom Web Application", id: "Custom Web Application" }, description: { en: "Custom web system for your business: CRM, internal dashboard, marketplace, or SaaS platform.", id: "Sistem web custom sesuai kebutuhan bisnis: CRM, dashboard internal, marketplace, atau platform SaaS." }, duration: "Tergantung scope", price: "Mulai Rp 15.000.000", popular: true },
  { id: "migrasi-server", icon: <Server size={22} />, name: { en: "Server Migration & Setup", id: "Migrasi Server & Setup" }, description: { en: "Move from cPanel to VPS, setup NGINX/Caddy, SSL, and proper deployment configuration.", id: "Pindah dari cPanel ke VPS, setup NGINX/Caddy, SSL, dan konfigurasi deployment yang benar." }, duration: "2–5 hari kerja", price: "Mulai Rp 1.750.000" },
  { id: "bug-fixing", icon: <ShieldCheck size={22} />, name: { en: "Bug Fixing & Security Audit", id: "Bug Fixing & Security Audit" }, description: { en: "Identify and fix bugs, security vulnerabilities, or slow performance in your web application.", id: "Identifikasi dan perbaiki bug, celah keamanan, atau performa lambat di aplikasi web lu." }, duration: "1–7 hari kerja", price: "Mulai Rp 1.500.000" },
  { id: "maintenance", icon: <RefreshCw size={22} />, name: { en: "Monthly Maintenance & Retainer", id: "Maintenance & Retainer Bulanan" }, description: { en: "Regular updates, monitoring, backup, and handling minor issues every month.", id: "Update rutin, monitoring, backup, dan penanganan isu kecil setiap bulan tanpa perlu kontrak panjang." }, duration: "Ongoing / bulanan", price: "Mulai Rp 750.000/bulan" },
];

const longTermServices: LongTermCard[] = [
  {
    icon: <Users size={24} />,
    name: { en: "Dedicated Developer / Team Extension", id: "Dedicated Developer / Team Extension" },
    description: { en: "Need an extra developer for a sprint or medium-term project? I can join as part of your team — remote, flexible, and communicative.", id: "Butuh developer tambahan untuk sprint atau proyek jangka menengah? Saya bisa masuk sebagai bagian dari tim lu — remote, flexible, dan komunikatif." },
    details: {
      en: ["Part-time ~20 hours/week", "Standup & sprint planning", "Code review & pair programming", "Flexible per module or per month"],
      id: ["Part-time ~20 jam/minggu", "Standup & sprint planning", "Code review & pair programming", "Fleksibel per modul atau per bulan"],
    },
    pricing: [
      { label: { en: "Per Month", id: "Per Bulan" }, price: "Rp 6.000.000", note: { en: "Part-time ~20 hrs/week", id: "Part-time ~20 jam/minggu" } },
      { label: { en: "Per Feature / Task", id: "Per Fitur / Task" }, price: "Rp 500.000+", note: { en: "Based on hour estimate", id: "Tergantung estimasi jam" } },
    ],
  },
];

const globalFaqs: FaqItem[] = [
  { question: { en: "How long does an average project take?", id: "Berapa lama pengerjaan rata-rata sebuah project?" }, answer: { en: "Depends on complexity. A company profile usually takes 7–14 business days. A custom web application can be 4–12 weeks depending on scope and features. After an initial discussion, I'll give a more specific timeline estimate before we start.", id: "Tergantung kompleksitas. Company profile biasanya selesai dalam 7–14 hari kerja. Custom web application bisa 4–12 minggu tergantung scope dan jumlah fitur. Setelah diskusi awal, saya akan beri estimasi timeline yang lebih spesifik sebelum kita mulai." } },
  { question: { en: "What's the payment system?", id: "Bagaimana sistem pembayarannya?" }, answer: { en: "Generally 50% upfront as a deposit, 50% when the project is complete before handover. For large or long-term projects, it can be split per milestone. Payment via bank transfer or e-wallet.", id: "Umumnya 50% di awal sebagai tanda jadi, 50% saat project selesai sebelum handover. Untuk project besar atau jangka panjang, bisa dicicil per milestone. Pembayaran via transfer bank atau e-wallet." } },
  { question: { en: "Can I request custom features or designs outside the package?", id: "Apakah bisa request fitur atau desain custom di luar paket?" }, answer: { en: "Yes. The packages above are a starting point — everything is adjustable. Tell me your needs first via a 15-min consultation, then I'll create a more specific proposal with transparent pricing.", id: "Bisa. Paket di atas adalah starting point — semua bisa disesuaikan. Ceritakan kebutuhan lu dulu lewat konsultasi 15 menit, nanti saya buatkan proposal yang lebih spesifik dengan harga yang transparan." } },
  { question: { en: "Is there a warranty after the project is complete?", id: "Ada garansi setelah project selesai?" }, answer: { en: "Yes. All projects come with a 30-day bug-fixing warranty after handover for bugs originating from my work — not due to content changes or third-party updates.", id: "Ya. Semua project mendapat garansi bug fixing 30 hari setelah handover untuk bug yang bersumber dari pekerjaan saya — bukan karena perubahan konten atau update pihak ketiga." } },
  { question: { en: "Can you work alongside our internal team?", id: "Bisa kerja bareng tim internal kami?" }, answer: { en: "Absolutely. I'm used to joining as a contractor or extended team — following the team's workflow, attending standups, and communicating via Slack/Notion/tools you already use.", id: "Tentu. Saya terbiasa masuk sebagai contractor atau extended team — mengikuti workflow tim, hadir di standup, dan berkomunikasi lewat Slack/Notion/tools yang sudah lu pakai." } },
];

const navLinks = [
  { labelKey: "nav.about" as TKey,      view: "about"      as const },
  { labelKey: "nav.experience" as TKey, view: "experience" as const },
  { labelKey: "nav.project" as TKey,    view: "projects"   as const },
  { labelKey: "nav.services" as TKey,   view: "services"   as const },
  { labelKey: "nav.contact" as TKey,    view: "contact"    as const },
];

const platforms = [
  { name: "Upwork",          href: "https://upwork.com",         flag: "global" as const },
  { name: "Sribulancer",     href: "https://sribulancer.com",    flag: "local"  as const },
  { name: "Projects.co.id",  href: "https://projects.co.id",    flag: "local"  as const },
  { name: "Fastwork",        href: "https://fastwork.id",        flag: "local"  as const },
];

const techStack = [
  { category: { en: "Backend", id: "Backend" },           items: ["Laravel", "Node.js", "Go", "PHP", "Express", "Fastify"] },
  { category: { en: "Frontend", id: "Frontend" },         items: ["Vue 3", "React", "Nuxt", "Next.js", "Tailwind CSS", "TypeScript"] },
  { category: { en: "Database", id: "Database" },         items: ["PostgreSQL", "MySQL", "Redis", "MongoDB"] },
  { category: { en: "DevOps & Tools", id: "DevOps & Tools" }, items: ["Linux/VPS", "NGINX", "Docker", "CI/CD", "Git", "Cloudflare"] },
];

const education = [
  { degree: { en: "Bachelor of Informatics Engineering", id: "Sarjana Teknik Informatika" }, institution: "Universitas Budi Luhur", location: "Jakarta", period: "2005 – 2009", description: { en: "Informatics Engineering program focused on software engineering and information systems.", id: "Program studi Teknik Informatika dengan fokus pada rekayasa perangkat lunak dan sistem informasi." }, highlights: { en: ["Thesis: Web-based Management Information System", "Active in campus programming community"], id: ["Skripsi: Sistem Informasi Manajemen Berbasis Web", "Aktif di komunitas pemrograman kampus"] } },
  { degree: { en: "Senior High School — Science", id: "SMA Jurusan IPA" }, institution: "SMA Negeri 1 Jakarta", location: "Jakarta", period: "2002 – 2005", description: { en: "", id: "" }, highlights: { en: [], id: [] } },
];

const experiences: WorkExperience[] = [
  { company: "Freelance & Independent Consultant", role: { en: "Fullstack Web Developer & Technical Consultant", id: "Fullstack Web Developer & Konsultan Teknis" }, type: "Freelance", period: "2018 – Sekarang", duration: { en: "7 years", id: "7 tahun" }, location: "Remote, Jakarta", current: true, summary: { en: "Handling web development projects and technical consulting for clients across various industries: startups, SMEs, digital agencies, and government agencies. From company profiles to medium-scale web application systems.", id: "Mengerjakan project web development dan konsultasi teknis untuk klien dari berbagai industri: startup, UMKM, agency digital, hingga instansi pemerintah. Mulai dari company profile hingga sistem web application skala menengah." }, highlights: { en: ["Handled 40+ projects for Indonesian and international clients", "Built internal management systems for local government agencies", "Helped 3 local startups build MVP from scratch to launch", "Migrated dozens of websites from shared hosting to VPS", "Served as technical advisor for non-technical teams in stack decisions"], id: ["Menangani 40+ project untuk klien Indonesia dan internasional", "Membangun sistem manajemen internal untuk instansi pemerintah daerah", "Membantu 3 startup lokal membangun MVP dari nol hingga launch", "Migrasi infrastruktur puluhan website dari shared hosting ke VPS", "Menjadi technical advisor untuk tim non-teknis dalam pengambilan keputusan stack"] }, tech: ["Laravel", "Vue 3", "React", "Node.js", "PostgreSQL", "Docker", "NGINX", "Tailwind CSS"] },
  { company: "PT Solusi Digital Nusantara", role: { en: "Senior Fullstack Developer", id: "Senior Fullstack Developer" }, type: "Full-time", period: "2015 – 2018", duration: { en: "3 years", id: "3 tahun" }, location: "Jakarta", summary: { en: "Joined as senior developer at a software house serving corporate clients. Led development of several ERP system modules and internal portals for manufacturing and retail companies.", id: "Bergabung sebagai senior developer di perusahaan software house yang melayani klien korporat. Memimpin pengembangan beberapa modul sistem ERP dan portal internal untuk perusahaan manufaktur dan retail." }, highlights: { en: ["Lead developer for a web-based ERP system used by 200+ employees", "Built real-time financial reporting module integrated with third-party APIs", "Mentored 3 junior developers in Laravel and Vue best practices", "Refactored legacy plain PHP codebase to a more maintainable MVC architecture", "Reduced main dashboard page load time from 8 seconds to under 1.5 seconds"], id: ["Lead developer untuk sistem ERP berbasis web yang digunakan 200+ karyawan", "Membangun modul laporan keuangan real-time terintegrasi dengan API pihak ketiga", "Mentoring 3 junior developer dalam best practices Laravel dan Vue", "Refactor legacy codebase PHP murni ke arsitektur MVC yang lebih maintainable", "Reduksi waktu load halaman dashboard utama dari 8 detik ke under 1.5 detik"] }, tech: ["Laravel", "Vue.js", "jQuery", "MySQL", "Redis", "Apache", "Bootstrap"] },
  { company: "CV Kreasi Media Digital", role: { en: "Web Developer", id: "Web Developer" }, type: "Full-time", period: "2012 – 2015", duration: { en: "3 years", id: "3 tahun" }, location: "Jakarta", summary: { en: "Worked at a web development agency focused on SME and medium-scale clients. Fully responsible for front-end and back-end development from brief to handover.", id: "Bekerja di agency web development yang fokus pada klien UMKM dan skala menengah. Bertanggung jawab penuh atas pengembangan front-end dan back-end project dari brief hingga handover." }, highlights: { en: ["Built 30+ company profile and e-commerce websites for SME clients", "Developed an online ordering system for a local food business", "First to implement a Git workflow in a team that previously had no version control", "Improved average project PageSpeed score from 45 to 80+"], id: ["Membangun 30+ website company profile dan e-commerce untuk klien UMKM", "Mengembangkan sistem pemesanan online untuk usaha kuliner lokal", "Pertama kali mengimplementasikan workflow Git di tim yang sebelumnya tanpa version control", "Meningkatkan PageSpeed score rata-rata project dari 45 ke 80+"] }, tech: ["PHP", "CodeIgniter", "WordPress", "MySQL", "JavaScript", "jQuery", "CSS3"] },
  { company: "PT Infokom Elektrindo", role: { en: "Junior Web Developer", id: "Junior Web Developer" }, type: "Full-time", period: "2009 – 2012", duration: { en: "3 years", id: "3 tahun" }, location: "Jakarta", summary: { en: "My first position as a professional developer after graduating. Worked at an IT company serving enterprise clients, mainly in telecommunications and banking.", id: "Posisi pertama saya sebagai developer profesional setelah lulus kuliah. Bekerja di perusahaan IT yang melayani klien enterprise, terutama di sektor telekomunikasi dan perbankan." }, highlights: { en: ["Developed and maintained internal portals for 3 banking clients", "Involved in a team developing a web-based helpdesk ticketing system", "Learned enterprise web security standards (encryption, audit logs, session management)", "First experience working in a formal SDLC methodology with a 10+ person team"], id: ["Mengembangkan dan memaintain portal internal untuk 3 klien perbankan", "Terlibat dalam tim pengembangan sistem ticketing helpdesk berbasis web", "Belajar standar keamanan web di lingkungan enterprise (enkripsi, audit log, session management)", "Pertama kali bekerja dalam metodologi SDLC formal dengan tim 10+ orang"] }, tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "Dreamweaver", "SVN"] },
];

const projectCategories: { key: ProjectCategory; en: string; id: string }[] = [
  { key: "All",             en: "All",             id: "Semua"          },
  { key: "Web Application", en: "Web Application", id: "Web Application" },
  { key: "Website",         en: "Website",         id: "Website"        },
  { key: "DevOps",          en: "DevOps",          id: "DevOps"         },
];

const projects: Project[] = [
  { id: "siap", title: "Sistem Informasi Administrasi Publik", client: { en: "Local Government Agency", id: "Instansi Pemerintah Daerah" }, year: "2023", category: "Web Application", featured: true, description: { en: "A web-based citizen administration portal replacing manual queue processes at the office. Citizens can submit documents, check status, and receive notifications — without visiting in person.", id: "Portal layanan administrasi warga berbasis web yang menggantikan proses manual antri di kantor. Warga bisa ajukan dokumen, cek status, dan terima notifikasi — tanpa datang langsung." }, challenge: { en: "The old system was entirely manual and paper-based. Needed to migrate 5 years of historical data while training non-technical staff.", id: "Sistem lama sepenuhnya manual dan berbasis kertas. Butuh migrasi data histori 5 tahun sekaligus pelatihan staf non-teknis." }, result: { en: "Document processing time dropped from an average of 7 business days to 2. 1,200+ citizens registered in the first month.", id: "Waktu proses pengajuan turun dari rata-rata 7 hari kerja menjadi 2 hari. 1.200+ warga terdaftar di bulan pertama." }, tech: ["Laravel", "Vue 3", "PostgreSQL", "NGINX", "Redis", "Tailwind CSS"], image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&h=560&fit=crop&auto=format", imageAlt: "Analytics dashboard", confidential: true },
  { id: "warungku", title: "WarungKu — Platform E-Commerce UMKM", client: { en: "Local Startup", id: "Startup Lokal" }, year: "2022", category: "Web Application", featured: true, description: { en: "A marketplace exclusively for local SME products with multi-vendor features, inventory management, and local payment gateway integration (Midtrans). Built from MVP to production.", id: "Marketplace khusus produk UMKM lokal dengan fitur multi-vendor, manajemen stok, dan integrasi payment gateway lokal (Midtrans). Dibangun dari MVP hingga versi produksi." }, challenge: { en: "The team had no technical background. The entire process from product discovery, wireframes, to deployment was done iteratively with the founders.", id: "Tim tidak punya background teknis. Seluruh proses dari product discovery, wireframe, hingga deployment dikerjakan bersama founder secara iteratif." }, result: { en: "MVP launched in 10 weeks. 80+ vendors joined in the first month with Month 3 GMV reaching Rp 120 million.", id: "MVP diluncurkan dalam 10 minggu. 80+ vendor bergabung di bulan pertama dengan GMV bulan ketiga mencapai Rp 120 juta." }, tech: ["Laravel", "Vue 3", "MySQL", "Redis", "Midtrans API", "Tailwind CSS", "Docker"], image: "https://images.unsplash.com/photo-1539278383962-a7774385fa02?w=900&h=560&fit=crop&auto=format", imageAlt: "E-commerce platform", liveUrl: "#" },
  { id: "analytics-dashboard", title: "Internal Analytics & Reporting Dashboard", client: { en: "Retail Company (Confidential)", id: "Perusahaan Retail (Confidential)" }, year: "2023", category: "Web Application", description: { en: "A real-time internal dashboard for monitoring sales KPIs, inventory, and branch performance. Data sourced from 3 different systems integrated through a custom API layer.", id: "Dashboard internal real-time untuk monitoring KPI penjualan, stok, dan performa cabang. Data bersumber dari 3 sistem berbeda yang diintegrasikan lewat API layer custom." }, challenge: { en: "Three data sources with different formats and unsynchronized update frequencies. Needed a lightweight yet reliable data pipeline architecture.", id: "Tiga sumber data dengan format berbeda dan update frekuensi yang tidak sinkron. Butuh arsitektur data pipeline yang ringan namun reliable." }, result: { en: "Management team can see consolidated reports in seconds — previously took 2 hours of manual compilation each morning.", id: "Tim manajemen bisa lihat laporan konsolidasi dalam hitungan detik — sebelumnya butuh 2 jam rekap manual tiap pagi." }, tech: ["React", "Node.js", "PostgreSQL", "Redis", "Chart.js", "REST API"], image: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=900&h=560&fit=crop&auto=format", imageAlt: "Real-time analytics dashboard", confidential: true },
  { id: "orderin", title: "OrderIn — Sistem Pemesanan Restoran", client: { en: "Restaurant Chain (5 branches)", id: "Jaringan Restoran (5 cabang)" }, year: "2021", category: "Web Application", description: { en: "A web-based online ordering system for dine-in and takeaway customers. Integrated with the kitchen via a real-time kitchen display system (KDS).", id: "Sistem pemesanan online berbasis web untuk pelanggan meja dan takeaway. Terintegrasi dengan dapur melalui tampilan kitchen display system (KDS) real-time." }, challenge: { en: "Internet connection at some branches was unstable. Needed an offline-first mechanism so transactions wouldn't be lost when the connection dropped.", id: "Koneksi internet di beberapa cabang tidak stabil. Harus ada mekanisme offline-first agar transaksi tidak hilang saat koneksi putus." }, result: { en: "Used at 5 branches with an average of 300+ transactions/day. Zero data loss in 18 months of operation.", id: "Digunakan di 5 cabang dengan rata-rata 300+ transaksi/hari. Zero data loss selama 18 bulan operasional." }, tech: ["Laravel", "Vue 3", "MySQL", "Pusher", "PWA", "Tailwind CSS"], image: "https://images.unsplash.com/photo-1556742205-e10c9486e506?w=900&h=560&fit=crop&auto=format", imageAlt: "Restaurant ordering system", liveUrl: "#" },
  { id: "compro-agency", title: "Company Profile — Design Agency", client: { en: "Creative Studio", id: "Creative Studio" }, year: "2024", category: "Website", description: { en: "Modern company profile website for a design studio with an interactive portfolio, smooth transition animations, and high performance. Optimized for a strong first impression.", id: "Website company profile modern untuk studio desain dengan portofolio interaktif, animasi transisi halus, dan performa tinggi. Dioptimasi untuk kesan pertama yang kuat." }, challenge: { en: "The client had high visual expectations with references from international studios. Had to balance aesthetics with page speed.", id: "Klien punya ekspektasi visual tinggi dengan referensi dari studio-studio internasional. Harus balance antara estetika dan page speed." }, result: { en: "Lighthouse score 95+. Bounce rate dropped 40% vs. old website. Client received 3 new inquiries from the website in the first week.", id: "Lighthouse score 95+. Bounce rate turun 40% dibanding website lama. Klien mendapat 3 inquiry baru dari website di minggu pertama." }, tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Sanity CMS", "Vercel"], image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&h=560&fit=crop&auto=format", imageAlt: "Company profile website", liveUrl: "#", repoUrl: "#" },
  { id: "vps-migration", title: "Migrasi & Hardening Infrastruktur VPS", client: { en: "Local E-Commerce (Confidential)", id: "E-Commerce Lokal (Confidential)" }, year: "2022", category: "DevOps", description: { en: "Migration of 12 websites and 4 web applications from shared cPanel to 2 separate VPSes with load balancing, SSL automation, and scheduled backup systems.", id: "Migrasi 12 website dan 4 aplikasi web dari shared cPanel ke 2 VPS terpisah dengan load balancing, SSL automation, dan sistem backup terjadwal." }, challenge: { en: "Total downtime had to be under 30 minutes for all properties. Some applications used old PHP versions not directly compatible.", id: "Total downtime harus di bawah 30 menit untuk semua properti. Beberapa aplikasi menggunakan PHP versi lama yang tidak kompatibel langsung." }, result: { en: "Actual total downtime: 18 minutes. Hosting costs dropped 60%. Average response time improved 3x after migration.", id: "Total downtime aktual: 18 menit. Biaya hosting turun 60%. Response time rata-rata meningkat 3x lipat setelah migrasi." }, tech: ["Ubuntu 22.04", "NGINX", "Caddy", "Docker", "Certbot", "UFW", "Fail2Ban", "Bash"], image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&h=560&fit=crop&auto=format", imageAlt: "Server infrastructure", confidential: true },
];

const contactChannels = (lang: Lang) => [
  { icon: <MessageCircle size={20} />, label: "WhatsApp", description: { en: "Fastest response. Great for quick questions or chatting before deciding.", id: "Respons paling cepat. Cocok untuk diskusi singkat atau tanya-tanya dulu." }, action: { en: "Chat Now", id: "Chat Sekarang" }, href: "https://wa.me/6281234567890", primary: true, note: { en: "Usually replies within 1–2 hours during business hours", id: "Biasanya balas dalam 1–2 jam di jam kerja" } },
  { icon: <Mail size={20} />, label: "Email", description: { en: "For formal inquiries, project briefs, or detailed questions that need attachments.", id: "Untuk inquiry formal, brief project, atau pertanyaan detail yang butuh lampiran." }, action: { en: "Send Email", id: "Kirim Email" }, href: "mailto:andri@ar-hakim.com", primary: false, note: { en: "andri@ar-hakim.com", id: "andri@ar-hakim.com" } },
  { icon: <Send size={20} />, label: "Telegram", description: { en: "Chat alternative if you're more comfortable on Telegram.", id: "Alternatif chat jika lu lebih nyaman di Telegram." }, action: { en: "Open Telegram", id: "Buka Telegram" }, href: "https://t.me/arhakim", primary: false, note: "@arhakim" },
  { icon: <Linkedin size={20} />, label: "LinkedIn", description: { en: "For professional connections, references, or if you're an HR / recruiter.", id: "Untuk koneksi profesional, referensi, atau kalau lu HR / recruiter." }, action: { en: "View Profile", id: "Lihat Profil" }, href: "https://linkedin.com/in/arhakim", primary: false, note: "linkedin.com/in/arhakim" },
].map(ch => ({ ...ch, description: ch.description[lang], action: ch.action[lang], note: typeof ch.note === "object" ? ch.note[lang] : ch.note }));

const skillGroups = (lang: Lang) => [
  { title: { en: "Web Development", id: "Web Development" }, items: { en: ["Fullstack: from database design to UI", "REST API design & documentation", "Performance optimization & profiling", "Legacy code refactoring & modernization"], id: ["Fullstack: dari desain database hingga UI", "REST API design & dokumentasi", "Performance optimization & profiling", "Legacy code refactoring & modernisasi"] } },
  { title: { en: "DevOps & Infrastructure", id: "DevOps & Infrastruktur" }, items: { en: ["Linux VPS setup & hardening", "Web server: NGINX, Caddy, Apache", "CI/CD pipeline with GitHub Actions", "Docker & container deployment"], id: ["Setup & hardening VPS Linux", "Web server: NGINX, Caddy, Apache", "CI/CD pipeline dengan GitHub Actions", "Docker & container deployment"] } },
  { title: { en: "Collaboration & Leadership", id: "Kolaborasi & Leadership" }, items: { en: ["Mentoring junior developers", "Technical scoping & project estimation", "Working in agile/sprint teams", "Technical communication to non-technical stakeholders"], id: ["Mentoring junior developer", "Technical scoping & estimasi proyek", "Kerja dalam tim agile/sprint", "Komunikasi teknis ke non-teknis"] } },
].map(g => ({ title: g.title[lang], items: g.items[lang] }));

// ─── Testimonials data ────────────────────────────────────────────────────────

const testimonials = [
  {
    name: "Rizky Firmansyah",
    role: { en: "Co-founder, WarungKu", id: "Co-founder, WarungKu" },
    avatar: "RF",
    rating: 5,
    quote: {
      en: "Andri joined us when we were still sketching wireframes on paper. Within 10 weeks we had a real product live with 80+ vendors. He doesn't just write code — he thinks about the business problem first.",
      id: "Andri masuk waktu kami masih sketsa wireframe di kertas. Dalam 10 minggu kami punya produk live dengan 80+ vendor. Dia tidak sekadar nulis kode — dia mikirin masalah bisnis duluan.",
    },
  },
  {
    name: "Dra. Siti Rahayu, M.Si",
    role: { en: "Head of Public Services Division, Local Government", id: "Kepala Divisi Layanan Publik, Pemerintah Daerah" },
    avatar: "SR",
    rating: 5,
    quote: {
      en: "We were worried that a digital system would be too complicated for our staff. Andri took the time to train our team and simplified flows we didn't even realize were unnecessarily complex. The result exceeded expectations.",
      id: "Kami khawatir sistem digital akan terlalu rumit untuk staf kami. Andri meluangkan waktu melatih tim dan menyederhanakan alur yang ternyata tidak perlu serumit itu. Hasilnya melebihi ekspektasi.",
    },
  },
  {
    name: "Bagas Wicaksono",
    role: { en: "CTO, Digital Agency", id: "CTO, Digital Agency" },
    avatar: "BW",
    rating: 5,
    quote: {
      en: "We brought Andri in as team extension for a critical sprint. His code quality, communication, and ability to ramp up fast on our existing codebase made him feel like a permanent member of the team.",
      id: "Kami hire Andri sebagai team extension untuk sprint kritis. Kualitas kode, komunikasi, dan kemampuannya ramp up cepat di codebase kami membuatnya terasa seperti anggota tim tetap.",
    },
  },
];

// ─── Counter hook ─────────────────────────────────────────────────────────────

function useCounter(target: number, duration = 1600) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setStarted(true); }, { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let frame = 0;
    const totalFrames = Math.round(duration / 16);
    const timer = setInterval(() => {
      frame++;
      const eased = 1 - Math.pow(1 - frame / totalFrames, 3);
      setCount(Math.round(eased * target));
      if (frame >= totalFrames) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);

  return { count, ref };
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar({ onLogoClick, onNavigate, currentView, lang, setLang, theme, setTheme }: {
  onLogoClick: () => void;
  onNavigate: (v: ViewState) => void;
  currentView: ViewState;
  lang: Lang; setLang: (l: Lang) => void;
  theme: Theme; setTheme: (t: Theme) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = makeT(lang);

  const isActive = (view: string | null) => {
    if (view === "home") return currentView === "home";
    if (view === "services") return currentView === "services" || (typeof currentView === "object" && currentView.type === "service-detail");
    return currentView === view;
  };

  const handleNav = (view: ViewState | null) => {
    if (view) onNavigate(view);
    setMenuOpen(false);
  };

  const themeIcons: Record<Theme, React.ReactNode> = {
    light:  <Sun size={14} />,
    dark:   <Moon size={14} />,
    system: <Monitor size={14} />,
  };
  const nextTheme: Record<Theme, Theme> = { light: "dark", dark: "system", system: "light" };

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <nav className="max-w-6xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        <button onClick={onLogoClick} className="font-mono text-sm font-medium text-foreground tracking-tight shrink-0">
          ar-hakim<span className="text-primary">.com</span>
        </button>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1 flex-1">
          {navLinks.map((link) => (
            <li key={link.labelKey}>
              <button onClick={() => handleNav(link.view)} className={`px-3 py-1.5 rounded-md text-sm transition-colors ${isActive(link.view) ? "text-primary font-medium bg-accent" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`}>
                {t(link.labelKey)}
              </button>
            </li>
          ))}
        </ul>

        {/* Controls */}
        <div className="hidden md:flex items-center gap-1 shrink-0">
          {/* Lang toggle */}
          <button onClick={() => setLang(lang === "en" ? "id" : "en")} className="px-2.5 py-1.5 rounded-md text-xs font-mono font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors border border-border">
            {lang === "en" ? "ID" : "EN"}
          </button>
          {/* Theme toggle */}
          <button onClick={() => setTheme(nextTheme[theme])} className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors" title={theme}>
            {themeIcons[theme]}
          </button>
        </div>

        <button className="md:hidden p-1.5 rounded-md text-muted-foreground hover:bg-muted transition-colors" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-background px-5 py-3 space-y-1">
          {navLinks.map((link) => (
            <button key={link.labelKey} onClick={() => handleNav(link.view)} className={`w-full text-left block px-3 py-2 rounded-md text-sm transition-colors ${isActive(link.view) ? "text-primary font-medium bg-accent" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`}>
              {t(link.labelKey)}
            </button>
          ))}
          <div className="flex items-center gap-2 pt-3 border-t border-border">
            <button onClick={() => setLang(lang === "en" ? "id" : "en")} className="px-3 py-1.5 rounded-md text-xs font-mono font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors border border-border">
              {lang === "en" ? "Bahasa Indonesia" : "English"}
            </button>
            <button onClick={() => setTheme(nextTheme[theme])} className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors border border-border capitalize">
              {themeIcons[theme]} {theme}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

// ─── Shared: HireSection ──────────────────────────────────────────────────────

function HireSection({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  return (
    <section className="border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="flex flex-col lg:flex-row lg:items-start lg:gap-16 gap-8">
          <div className="lg:w-72 shrink-0">
            <div className="flex items-center gap-2 mb-3">
              <Briefcase size={15} className="text-primary" />
              <span className="text-xs font-mono font-medium text-primary uppercase tracking-wider">{t("home.hireTitle")}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">{t("home.hireTitle")}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{t("home.hireDesc")}</p>
          </div>
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {platforms.map((p) => (
              <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 px-4 py-3.5 rounded-lg border border-border bg-card hover:border-primary/30 hover:bg-muted/40 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-md bg-muted flex items-center justify-center shrink-0">
                    <ExternalLink size={13} className="text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{p.name}</span>
                </div>
                <span className={`text-[10px] font-mono font-medium px-2 py-0.5 rounded-full shrink-0 ${p.flag === "global" ? "bg-accent text-primary border border-primary/15" : "bg-muted text-muted-foreground border border-border"}`}>
                  {p.flag === "global" ? t("label.global") : t("label.local")}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Home page ────────────────────────────────────────────────────────────────

function Hero({ lang, onServiceClick }: { lang: Lang; onServiceClick: (id: string) => void }) {
  const t = makeT(lang);
  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-14 sm:pt-20 sm:pb-18">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-primary text-xs font-mono font-medium mb-6 border border-primary/10">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />{t("badge.available")}
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold text-foreground leading-tight tracking-tight mb-4">{t("home.heroTitle")}</h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8">{t("home.heroSub")}</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <a href="#" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
            {t("btn.freeConsult")} <ArrowRight size={15} />
          </a>
          <button onClick={() => onServiceClick("company-profile")} className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md border border-border text-foreground text-sm font-medium hover:bg-muted transition-colors">
            {t("btn.viewPortfolio")} <ExternalLink size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}

function ServicePackages({ lang, onDetailClick, serviceCards: dbServiceCards = services }: { lang: Lang; onDetailClick: (id: string) => void; serviceCards?: ServiceCard[] }) {
  const t = makeT(lang);
  return (
    <section className="border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="mb-10">
          <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-2">{t("home.servicesTitle")}</h2>
          <p className="text-sm text-muted-foreground">{t("home.servicesDesc")}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {dbServiceCards.map((svc) => (
            <div key={svc.id} className={`relative flex flex-col p-5 rounded-lg border transition-shadow hover:shadow-sm ${svc.popular ? "border-primary/30 bg-card ring-1 ring-primary/10" : "border-border bg-card"}`}>
              {svc.popular && <span className="absolute top-4 right-4 px-2 py-0.5 rounded-full bg-accent text-primary text-[11px] font-mono font-medium border border-primary/15">{t("badge.popular")}</span>}
              <div className={`w-9 h-9 rounded-md flex items-center justify-center mb-4 ${svc.popular ? "bg-accent text-primary" : "bg-muted text-muted-foreground"}`}>{svc.icon}</div>
              <h3 className="text-[15px] font-semibold text-foreground mb-1 pr-12">{bl(svc.name, lang)}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">{bl(svc.description, lang)}</p>
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><Clock size={12} /><span>{svc.duration}</span></div>
                <div className="text-sm font-semibold text-foreground">{svc.price}</div>
              </div>
              <button onClick={() => onDetailClick(svc.id)} className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors mt-auto ${svc.popular ? "text-primary hover:text-primary/80" : "text-muted-foreground hover:text-foreground"}`}>
                {t("btn.viewDetail")} <ArrowRight size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LongTermEngagement({ lang, longTermServices: dbLongTermServices = longTermServices }: { lang: Lang; longTermServices?: LongTermCard[] }) {
  const t = makeT(lang);
  const item = dbLongTermServices[0];
  return (
    <section className="border-t border-border bg-secondary">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="mb-10">
          <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-2">{t("home.longtermTitle")}</h2>
          <p className="text-sm text-muted-foreground">{t("home.longtermDesc")}</p>
        </div>
        <div className="rounded-lg border border-border bg-card">
          <div className="flex flex-col lg:flex-row lg:divide-x divide-border">
            <div className="flex-1 p-6 sm:p-8">
              <div className="w-10 h-10 rounded-md bg-accent text-primary flex items-center justify-center mb-5">{item.icon}</div>
              <h3 className="text-base font-semibold text-foreground mb-2">{bl(item.name, lang)}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">{bl(item.description, lang)}</p>
              <ul className="space-y-2 mb-6">
                {bla(item.details, lang).map((d) => (
                  <li key={d} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle2 size={13} className="text-primary shrink-0" />{d}
                  </li>
                ))}
              </ul>
              <a href="#" className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80 transition-colors">
                {t("btn.discuss")} <ArrowRight size={12} />
              </a>
            </div>
            <div className="lg:w-80 p-6 sm:p-8 flex flex-col gap-4">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">{t("home.pricingOptions")}</p>
              {item.pricing.map((p, i) => (
                <div key={i} className={`p-4 rounded-lg border ${i === 0 ? "border-primary/25 bg-accent/40" : "border-border bg-secondary"}`}>
                  <p className="text-xs font-medium text-muted-foreground mb-1">{bl(p.label, lang)}</p>
                  <p className="text-lg font-semibold text-foreground">{p.price}</p>
                  {p.note && <p className="text-xs text-muted-foreground mt-1">{bl(p.note, lang)}</p>}
                </div>
              ))}
              <a href="https://wa.me/62" className="mt-2 w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
                <MessageCircle size={14} /> {t("home.chatDiscuss")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GlobalFaq({ lang, globalFaqs: dbGlobalFaqs = globalFaqs }: { lang: Lang; globalFaqs?: FaqItem[] }) {
  const t = makeT(lang);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <section className="border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="max-w-2xl">
          <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-2">{t("home.faqTitle")}</h2>
          <p className="text-sm text-muted-foreground mb-10">{t("home.faqDesc")}</p>
          <div className="space-y-2">
            {dbGlobalFaqs.map((faq, i) => (
              <div key={i} className="border border-border rounded-lg overflow-hidden">
                <button className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-foreground hover:bg-muted transition-colors" onClick={() => setOpenIndex(openIndex === i ? null : i)}>
                  <span>{bl(faq.question, lang)}</span>
                  <ChevronDown size={16} className={`shrink-0 text-muted-foreground transition-transform duration-200 ${openIndex === i ? "rotate-180" : ""}`} />
                </button>
                {openIndex === i && (
                  <div className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed border-t border-border bg-secondary">
                    <div className="pt-3">{bl(faq.answer, lang)}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CtaBanner({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  return (
    <section className="border-t border-border bg-accent">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16 text-center">
        <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-2">{t("home.ctaTitle")}</h2>
        <p className="text-sm text-muted-foreground mb-7 max-w-lg mx-auto leading-relaxed">{t("home.ctaDesc")}</p>
        <a href="https://wa.me/62" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
          <MessageCircle size={16} /> {t("btn.chatWhatsapp")}
        </a>
      </div>
    </section>
  );
}

// ─── Service Detail Page ──────────────────────────────────────────────────────

function ServiceDetailPage({ id, lang, onBack, onOtherService, serviceCards: dbServiceCards = services, serviceDetails: dbServiceDetails = serviceDetails }: { id: string; lang: Lang; onBack: () => void; onOtherService: (id: string) => void; serviceCards?: ServiceCard[]; serviceDetails?: Record<string, ServiceDetail> }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const t = makeT(lang);
  const detail = dbServiceDetails[id];
  const card = dbServiceCards.find((s) => s.id === id)!;
  const otherServices = dbServiceCards.filter((s) => s.id !== id);
  if (!detail || !card) return null;

  return (
    <div>
      <div className="border-b border-border bg-secondary">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-3 flex items-center gap-2 text-xs text-muted-foreground">
          <button onClick={onBack} className="hover:text-foreground transition-colors">{t("nav.services")}</button>
          <ChevronRight size={12} />
          <span className="text-foreground font-medium">{bl(card.name, lang)}</span>
        </div>
      </div>

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <button onClick={onBack} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft size={14} /> {t("btn.backToServices")}
          </button>
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
            <div className="max-w-2xl">
              <div className={`w-11 h-11 rounded-lg flex items-center justify-center mb-5 ${card.popular ? "bg-accent text-primary" : "bg-muted text-muted-foreground"}`}>{card.icon}</div>
              {card.popular && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent text-primary text-xs font-mono font-medium border border-primary/15 mb-4"><span className="w-1.5 h-1.5 rounded-full bg-primary" />{t("badge.popular")}</span>}
              <h1 className="text-2xl sm:text-3xl font-semibold text-foreground leading-tight tracking-tight mb-3">{bl(card.name, lang)}</h1>
              <p className="text-base text-muted-foreground leading-relaxed mb-4">{bl(detail.tagline, lang)}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{bl(detail.longDescription, lang)}</p>
            </div>
            <div className="shrink-0 w-full lg:w-72 border border-border rounded-lg bg-card p-5 space-y-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">{t("label.startingPrice")}</p>
                <p className="text-lg font-semibold text-foreground">{card.price}</p>
              </div>
              <div className="border-t border-border pt-4">
                <p className="text-xs text-muted-foreground mb-1">{t("label.estTime")}</p>
                <div className="flex items-center gap-1.5 text-sm text-foreground font-medium">
                  <Clock size={13} className="text-muted-foreground" />{card.duration}
                </div>
              </div>
              <div className="border-t border-border pt-4 space-y-2">
                <a href="#" className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
                  {t("svc.consultFree")} <ArrowRight size={14} />
                </a>
                <a href="https://wa.me/62" className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-border text-foreground text-sm font-medium hover:bg-muted transition-colors">
                  <MessageCircle size={14} /> {t("btn.chatWhatsapp")}
                </a>
              </div>
              <p className="text-[11px] text-muted-foreground text-center pt-1">{t("label.consultFree")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <div className="flex items-center gap-2 mb-6"><Layers size={16} className="text-primary" /><h2 className="text-base font-semibold text-foreground">{t("svc.includes")}</h2></div>
              <ul className="space-y-3">
                {bla(detail.includes, lang).map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground"><CheckCircle2 size={15} className="text-primary shrink-0 mt-0.5" />{item}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-8">
              <div>
                <div className="flex items-center gap-2 mb-4"><Zap size={16} className="text-primary" /><h2 className="text-base font-semibold text-foreground">{t("svc.suitableFor")}</h2></div>
                <ul className="space-y-2">
                  {bla(detail.suitable, lang).map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground"><span className="w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0 mt-1.5" />{item}</li>
                  ))}
                </ul>
              </div>
              {detail.notSuitable && (
                <div>
                  <div className="flex items-center gap-2 mb-4"><AlertCircle size={16} className="text-muted-foreground" /><h2 className="text-base font-semibold text-foreground">{t("svc.notSuitable")}</h2></div>
                  <ul className="space-y-2">
                    {bla(detail.notSuitable, lang).map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground"><span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40 shrink-0 mt-1.5" />{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-secondary">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <h2 className="text-base font-semibold text-foreground mb-8">{t("svc.process")}</h2>
          <div className="space-y-0">
            {detail.process.map((step, i) => (
              <div key={step.step} className="flex gap-5 sm:gap-8">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full border-2 border-primary/30 bg-accent text-primary flex items-center justify-center text-xs font-mono font-semibold shrink-0">{step.step}</div>
                  {i < detail.process.length - 1 && <div className="w-px flex-1 bg-border my-1" />}
                </div>
                <div className={`pb-8 flex-1 ${i === detail.process.length - 1 ? "pb-0" : ""}`}>
                  <h3 className="text-sm font-semibold text-foreground mb-1">{bl(step.title, lang)}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{bl(step.description, lang)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <h2 className="text-base font-semibold text-foreground mb-6">{t("svc.deliverables")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {bla(detail.deliverables, lang).map((d) => (
              <div key={d} className="flex items-center gap-3 px-4 py-3 rounded-md border border-border bg-card text-sm text-foreground">
                <CheckCircle2 size={14} className="text-primary shrink-0" />{d}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-secondary">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <h2 className="text-base font-semibold text-foreground mb-2">{t("svc.pricing")}</h2>
          <p className="text-sm text-muted-foreground mb-8">{t("svc.pricingNote")}</p>
          <div className="space-y-3 max-w-2xl">
            {detail.pricing.map((p, i) => (
              <div key={i} className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-4 rounded-lg border ${i === 0 ? "border-primary/25 bg-card ring-1 ring-primary/10" : "border-border bg-card"}`}>
                <div>
                  <p className="text-sm font-medium text-foreground">{bl(p.label, lang)}</p>
                  {p.note && <p className="text-xs text-muted-foreground mt-0.5">{bl(p.note, lang)}</p>}
                </div>
                <p className="text-sm font-semibold text-foreground whitespace-nowrap">{p.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <div className="max-w-2xl">
            <h2 className="text-base font-semibold text-foreground mb-6">{t("svc.faq")} {bl(card.name, lang)}</h2>
            <div className="space-y-2">
              {detail.faqs.map((faq, i) => (
                <div key={i} className="border border-border rounded-lg overflow-hidden">
                  <button className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-foreground hover:bg-muted transition-colors" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span>{bl(faq.q, lang)}</span>
                    <ChevronDown size={16} className={`shrink-0 text-muted-foreground transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  {openFaq === i && <div className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed border-t border-border bg-secondary"><div className="pt-3">{bl(faq.a, lang)}</div></div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <HireSection lang={lang} />

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <h2 className="text-base font-semibold text-foreground mb-6">{t("svc.otherServices")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {otherServices.map((s) => (
              <button key={s.id} onClick={() => onOtherService(s.id)} className="text-left flex flex-col gap-3 p-4 rounded-lg border border-border bg-card hover:border-primary/30 hover:shadow-sm transition-all group">
                <div className="w-8 h-8 rounded-md bg-muted text-muted-foreground flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-colors">{s.icon}</div>
                <div>
                  <p className="text-sm font-medium text-foreground mb-0.5">{bl(s.name, lang)}</p>
                  <p className="text-xs text-muted-foreground">{s.price}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">{t("btn.viewDetail")} <ArrowRight size={11} /></span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-accent">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16 text-center">
          <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-2">{t("svc.interestedTitle")}</h2>
          <p className="text-sm text-muted-foreground mb-7 max-w-md mx-auto leading-relaxed">{t("svc.interestedDesc")}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#" className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
              {t("svc.consultFree")} <ArrowRight size={15} />
            </a>
            <a href="https://wa.me/62" className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md border border-border bg-background text-foreground text-sm font-medium hover:bg-muted transition-colors">
              <MessageCircle size={15} /> {t("btn.chatWhatsapp")}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── Services Page (detail layanan) ──────────────────────────────────────────

function ServicesPage({ lang, onDetailClick, serviceCards, longTermServices: dbLongTermServices, globalFaqs: dbGlobalFaqs }: { lang: Lang; onDetailClick: (id: string) => void; serviceCards?: ServiceCard[]; longTermServices?: LongTermCard[]; globalFaqs?: FaqItem[] }) {
  const t = makeT(lang);
  return (
    <>
      {/* Page header */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-10 sm:pt-16">
          <div className="flex items-center gap-2 mb-4">
            <Briefcase size={15} className="text-primary" />
            <span className="text-xs font-mono font-medium text-primary uppercase tracking-wider">{t("nav.services")}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight mb-3">{t("home.servicesTitle")}</h1>
          <p className="text-sm text-muted-foreground max-w-xl leading-relaxed">{t("home.servicesDesc")}</p>
        </div>
      </section>
      <ServicePackages lang={lang} onDetailClick={onDetailClick} serviceCards={serviceCards} />
      <LongTermEngagement lang={lang} longTermServices={dbLongTermServices} />
      <HireSection lang={lang} />
      <GlobalFaq lang={lang} globalFaqs={dbGlobalFaqs} />
      <CtaBanner lang={lang} />
    </>
  );
}

// ─── Home / Landing Page ──────────────────────────────────────────────────────

function StatCounter({ value, suffix = "", label, delay = 0 }: { value: number; suffix?: string; label: string; delay?: number }) {
  const { count, ref } = useCounter(value, 1600 + delay);
  return (
    <div ref={ref} className="text-center sm:text-left">
      <p className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight tabular-nums">
        {count}{suffix}
      </p>
      <p className="text-xs text-muted-foreground mt-1">{label}</p>
    </div>
  );
}

function HomePage({ lang, onNavigate, projects: dbProjects = projects, testimonials: dbTestimonials = testimonials }: { lang: Lang; onNavigate: (v: ViewState) => void; projects?: Project[]; testimonials?: ReturnType<typeof mapTestimonial>[] }) {
  const t = makeT(lang);

  const copy = {
    en: {
      greeting:    "Hey, I'm",
      name:        "Andri Rahman Hakim",
      role:        "Fullstack Web Developer",
      tagline:     "I build web products that actually work — fast, secure, and built to last.",
      sub:         "15+ years of experience across startups, SMEs, agencies, and government institutions. Based in Jakarta, available worldwide.",
      ctaPrimary:  "Let's Talk",
      ctaSecondary:"View My Work",
      statsLabel:  "By the numbers",
      statYears:   "Years of experience",
      statProjects:"Projects delivered",
      statClients: "Clients served",
      statTech:    "Technologies used",
      whatTitle:   "What I Do",
      whatDesc:    "From idea to deployment — I cover the full stack.",
      featuredTitle: "Featured Work",
      featuredDesc:  "A handful of projects across different industries and challenges.",
      viewAllProj:   "View all projects →",
      testimonialTitle: "What Clients Say",
      openTitle:    "Currently open for new projects",
      openDesc:     "Looking for a reliable developer for your next project? Let's start with a free 15-minute consultation.",
      openBtn:      "Start a conversation",
      viewServices: "Explore services →",
    },
    id: {
      greeting:    "Halo, saya",
      name:        "Andri Rahman Hakim",
      role:        "Fullstack Web Developer",
      tagline:     "Saya bangun produk web yang benar-benar bekerja — cepat, aman, dan tahan lama.",
      sub:         "15+ tahun pengalaman lintas startup, UMKM, agency, dan instansi pemerintah. Berbasis di Jakarta, terbuka untuk klien di mana saja.",
      ctaPrimary:  "Mulai Bicara",
      ctaSecondary:"Lihat Karya",
      statsLabel:  "Dalam angka",
      statYears:   "Tahun pengalaman",
      statProjects:"Project selesai",
      statClients: "Klien yang dilayani",
      statTech:    "Teknologi yang dikuasai",
      whatTitle:   "Yang Saya Kerjakan",
      whatDesc:    "Dari ide sampai deployment — saya cover keseluruhan stack.",
      featuredTitle: "Karya Pilihan",
      featuredDesc:  "Beberapa project lintas industri dan tantangan berbeda.",
      viewAllProj:   "Lihat semua project →",
      testimonialTitle: "Kata Klien",
      openTitle:    "Sedang terbuka untuk project baru",
      openDesc:     "Cari developer yang bisa diandalkan untuk project berikutnya? Mulai dengan konsultasi gratis 15 menit.",
      openBtn:      "Mulai percakapan",
      viewServices: "Jelajahi layanan →",
    },
  }[lang];

  const serviceHighlights = [
    { icon: <Globe size={20} />, label: { en: "Company Profile", id: "Company Profile" }, desc: { en: "Professional sites that convert", id: "Website yang mengkonversi" } },
    { icon: <Code2 size={20} />, label: { en: "Web Application", id: "Web Application" }, desc: { en: "Custom systems built to scale", id: "Sistem custom yang scalable" } },
    { icon: <Server size={20} />, label: { en: "Server & DevOps", id: "Server & DevOps" }, desc: { en: "VPS setup, migration, CI/CD", id: "Setup VPS, migrasi, CI/CD" } },
    { icon: <ShieldCheck size={20} />, label: { en: "Security Audit", id: "Security Audit" }, desc: { en: "Bug fixing & OWASP review", id: "Bug fixing & review OWASP" } },
    { icon: <RefreshCw size={20} />, label: { en: "Maintenance", id: "Maintenance" }, desc: { en: "Monthly retainer & monitoring", id: "Retainer bulanan & monitoring" } },
    { icon: <Users size={20} />, label: { en: "Team Extension", id: "Team Extension" }, desc: { en: "Dedicated dev, part-time flex", id: "Developer dedicated, fleksibel" } },
  ];

  const featuredProjects = dbProjects.filter((p) => p.featured);

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative border-b border-border overflow-hidden">
        {/* subtle grid bg */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:48px_48px] opacity-40" />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-20 pb-20 sm:pt-28 sm:pb-28">
          <div className="max-w-3xl">
            {/* availability pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent text-primary text-xs font-mono font-medium mb-8 border border-primary/15">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              {t("badge.available")}
            </div>

            <p className="text-sm text-muted-foreground font-mono mb-2">{copy.greeting}</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground leading-[1.1] tracking-tight mb-4">
              {copy.name}
            </h1>
            <p className="text-lg sm:text-xl text-primary font-medium mb-4">{copy.role}</p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl mb-3">{copy.tagline}</p>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xl mb-10">{copy.sub}</p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onNavigate("contact")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                {copy.ctaPrimary} <ArrowRight size={15} />
              </button>
              <button
                onClick={() => onNavigate("projects")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md border border-border text-foreground text-sm font-medium hover:bg-muted transition-colors"
              >
                {copy.ctaSecondary} <ExternalLink size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="border-b border-border bg-secondary">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <p className="text-xs font-mono font-medium text-muted-foreground uppercase tracking-wider mb-8">{copy.statsLabel}</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-12">
            <StatCounter value={15} suffix="+" label={copy.statYears} delay={0} />
            <StatCounter value={80} suffix="+" label={copy.statProjects} delay={100} />
            <StatCounter value={30} suffix="+" label={copy.statClients} delay={200} />
            <StatCounter value={20} suffix="+" label={copy.statTech} delay={300} />
          </div>
        </div>
      </section>

      {/* ── What I Do ── */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-1">{copy.whatTitle}</h2>
              <p className="text-sm text-muted-foreground">{copy.whatDesc}</p>
            </div>
            <button
              onClick={() => onNavigate("services")}
              className="text-xs font-medium text-primary hover:text-primary/80 transition-colors shrink-0"
            >
              {copy.viewServices}
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {serviceHighlights.map((s, i) => (
              <button
                key={i}
                onClick={() => onNavigate("services")}
                className="group text-left flex gap-4 p-4 rounded-lg border border-border bg-card hover:border-primary/30 hover:shadow-sm transition-all"
              >
                <div className="w-9 h-9 rounded-md bg-muted text-muted-foreground flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-primary transition-colors">
                  {s.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{s.label[lang]}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-snug">{s.desc[lang]}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Projects ── */}
      <section className="border-b border-border bg-secondary">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-1">{copy.featuredTitle}</h2>
              <p className="text-sm text-muted-foreground">{copy.featuredDesc}</p>
            </div>
            <button
              onClick={() => onNavigate("projects")}
              className="text-xs font-medium text-primary hover:text-primary/80 transition-colors shrink-0"
            >
              {copy.viewAllProj}
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {featuredProjects.map((proj) => (
              <article key={proj.id} className="group flex flex-col border border-border rounded-lg overflow-hidden bg-card hover:shadow-md transition-shadow">
                <div className="relative overflow-hidden bg-muted aspect-[16/9]">
                  <img src={proj.image} alt={proj.imageAlt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
                  <div className="absolute inset-0 bg-foreground/5 group-hover:bg-foreground/0 transition-colors" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-0.5 rounded-md bg-background/90 backdrop-blur-sm text-foreground text-[11px] font-mono font-medium border border-border/50">{proj.category}</span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-0.5 rounded-md bg-primary/90 backdrop-blur-sm text-primary-foreground text-[11px] font-mono font-medium flex items-center gap-1"><Star size={9} /> {t("badge.featured")}</span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-[11px] text-muted-foreground font-medium mb-1">{bl(proj.client, lang)}</p>
                  <h3 className="text-[15px] font-semibold text-foreground mb-2">{proj.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{bl(proj.description, lang)}</p>
                  <div className="px-3 py-2.5 rounded-md bg-secondary border border-border mb-4">
                    <p className="text-[11px] font-mono font-medium text-muted-foreground uppercase tracking-wide mb-1">{t("label.result")}</p>
                    <p className="text-xs text-foreground leading-relaxed">{bl(proj.result, lang)}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tech.slice(0, 4).map((tech) => (
                      <span key={tech} className="px-2 py-0.5 rounded text-[11px] bg-muted text-muted-foreground border border-border font-medium">{tech}</span>
                    ))}
                    {proj.tech.length > 4 && <span className="px-2 py-0.5 rounded text-[11px] bg-muted text-muted-foreground border border-border">+{proj.tech.length - 4}</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-10">{copy.testimonialTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {dbTestimonials.map((tm) => (
              <div key={tm.name} className="flex flex-col p-5 rounded-lg border border-border bg-card">
                {/* stars */}
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: tm.rating }).map((_, i) => (
                    <Star key={i} size={13} className="text-primary fill-primary" />
                  ))}
                </div>
                <blockquote className="text-sm text-muted-foreground leading-relaxed flex-1 mb-5">
                  "{tm.quote[lang]}"
                </blockquote>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-9 h-9 rounded-full bg-accent text-primary flex items-center justify-center text-xs font-semibold shrink-0">
                    {tm.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{tm.name}</p>
                    <p className="text-xs text-muted-foreground">{tm.role[lang]}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Open to work CTA ── */}
      <section className="bg-accent">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background/70 text-primary text-xs font-mono font-medium mb-4 border border-primary/15">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                {copy.openTitle}
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-2">{copy.openDesc}</h2>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                onClick={() => onNavigate("contact")}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                {copy.openBtn} <ArrowRight size={15} />
              </button>
              <button
                onClick={() => onNavigate("services")}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md border border-border bg-background text-foreground text-sm font-medium hover:bg-muted transition-colors"
              >
                {t("btn.viewServices")} <ExternalLink size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── About Page ───────────────────────────────────────────────────────────────

function AboutPage({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  const stats = [
    { value: "15+", label: t("about.statsYears") },
    { value: "80+", label: t("about.statsProjects") },
    { value: "30+", label: t("about.statsClients") },
    { value: "2",   label: t("about.statsLangs") },
  ];
  return (
    <div>
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-12 sm:pt-16 sm:pb-14">
          <div className="flex flex-col lg:flex-row lg:items-start lg:gap-14 gap-10">
            <div className="shrink-0">
              <div className="w-24 h-24 rounded-xl bg-muted border border-border flex items-center justify-center text-3xl font-semibold text-muted-foreground select-none">AR</div>
            </div>
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight mb-1">Andri Rahman Hakim</h1>
              <p className="text-sm text-muted-foreground mb-1">{t("about.role")}</p>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-6"><MapPin size={12} /><span>{t("label.locationValue")}</span></div>
              <div className="space-y-3 text-sm text-muted-foreground leading-relaxed max-w-2xl">
                <p>{t("about.bio1")}</p>
                <p>{t("about.bio2")}</p>
                <p>{t("about.bio3")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-secondary">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-border border border-border rounded-lg overflow-hidden bg-card">
            {stats.map((s) => (
              <div key={s.label} className="px-6 py-5">
                <p className="text-2xl font-semibold text-foreground tracking-tight">{s.value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <h2 className="text-base font-semibold text-foreground mb-8">{t("about.techTitle")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {techStack.map((group) => (
              <div key={group.category.en}>
                <p className="text-xs font-mono font-medium text-muted-foreground uppercase tracking-wider mb-3">{bl(group.category, lang)}</p>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span key={item} className="px-2.5 py-1 rounded-md bg-muted text-xs text-foreground font-medium border border-border">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-secondary">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <div className="flex items-center gap-2 mb-8"><GraduationCap size={16} className="text-primary" /><h2 className="text-base font-semibold text-foreground">{t("about.educationTitle")}</h2></div>
          <div className="max-w-2xl space-y-0">
            {education.map((edu, i) => (
              <div key={edu.institution} className="flex gap-5 sm:gap-8">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full border-2 border-primary/30 bg-accent text-primary flex items-center justify-center shrink-0">
                    {i === 0 ? <GraduationCap size={14} /> : <BookOpen size={14} />}
                  </div>
                  {i < education.length - 1 && <div className="w-px flex-1 bg-border my-1 min-h-8" />}
                </div>
                <div className={`flex-1 ${i < education.length - 1 ? "pb-8" : "pb-0"}`}>
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-1">
                    <h3 className="text-sm font-semibold text-foreground">{bl(edu.degree, lang)}</h3>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0"><Calendar size={11} /><span className="font-mono">{edu.period}</span></div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-2">
                    <span className="font-medium text-foreground/80">{edu.institution}</span>
                    <span>·</span>
                    <div className="flex items-center gap-1"><MapPin size={10} />{edu.location}</div>
                  </div>
                  {bl(edu.description, lang) && <p className="text-sm text-muted-foreground leading-relaxed mb-3">{bl(edu.description, lang)}</p>}
                  {bla(edu.highlights, lang).length > 0 && (
                    <ul className="space-y-1">
                      {bla(edu.highlights, lang).map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs text-muted-foreground"><span className="w-1 h-1 rounded-full bg-primary/50 shrink-0 mt-1.5" />{h}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-accent">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16 text-center">
          <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-2">{t("about.ctaTitle")}</h2>
          <p className="text-sm text-muted-foreground mb-7 max-w-md mx-auto leading-relaxed">{t("about.ctaDesc")}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#" className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
              {t("btn.viewServices")} <ArrowRight size={15} />
            </a>
            <a href="https://wa.me/62" className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md border border-border bg-background text-foreground text-sm font-medium hover:bg-muted transition-colors">
              <MessageCircle size={15} /> {t("btn.chatWhatsapp")}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── Experience Page ──────────────────────────────────────────────────────────

function ExperiencePage({ lang, experiences: dbExperiences = experiences }: { lang: Lang; experiences?: WorkExperience[] }) {
  const t = makeT(lang);
  const [expandedId, setExpandedId] = useState<string | null>(dbExperiences[0]?.company ?? null);
  const careerStats = [
    { value: "15+", label: t("exp.careerYears") },
    { value: "4",   label: t("exp.careerCompanies") },
    { value: "80+", label: t("exp.careerProjects") },
    { value: "2018",label: t("exp.careerFreelance") },
  ];
  return (
    <div>
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-12 sm:pt-16 sm:pb-14">
          <div className="flex items-center gap-2 mb-4"><TrendingUp size={15} className="text-primary" /><span className="text-xs font-mono font-medium text-primary uppercase tracking-wider">{t("exp.label")}</span></div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight mb-3">{t("exp.title")}</h1>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">{t("exp.desc")}</p>
        </div>
      </section>

      <section className="border-b border-border bg-secondary">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-border border border-border rounded-lg overflow-hidden bg-card">
            {careerStats.map((s) => (
              <div key={s.label} className="px-6 py-5">
                <p className="text-2xl font-semibold text-foreground tracking-tight">{s.value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <div className="flex flex-col lg:flex-row lg:gap-16 gap-8">
            <div className="lg:w-56 shrink-0">
              <p className="text-xs font-mono font-medium text-muted-foreground uppercase tracking-wider mb-3">Timeline</p>
              <nav className="flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0">
                {dbExperiences.map((exp) => (
                  <button key={exp.company} onClick={() => setExpandedId(expandedId === exp.company ? null : exp.company)} className={`shrink-0 text-left px-3 py-2 rounded-md text-xs transition-colors ${expandedId === exp.company ? "bg-accent text-primary font-medium" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`}>
                    <span className="block font-mono text-[10px] mb-0.5 opacity-60">{exp.period.split("–")[0].trim()}</span>
                    <span className="block leading-tight">{exp.company.length > 28 ? exp.company.slice(0, 26) + "…" : exp.company}</span>
                  </button>
                ))}
              </nav>
            </div>

            <div className="flex-1 space-y-0">
              {dbExperiences.map((exp, i) => {
                const isOpen = expandedId === exp.company;
                const isLast = i === dbExperiences.length - 1;
                return (
                  <div key={exp.company} className="flex gap-5 sm:gap-8">
                    <div className="flex flex-col items-center">
                      <button onClick={() => setExpandedId(isOpen ? null : exp.company)} className={`w-9 h-9 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${exp.current ? "border-primary bg-accent text-primary" : isOpen ? "border-primary/40 bg-accent/60 text-primary" : "border-border bg-card text-muted-foreground hover:border-primary/30"}`}>
                        <Building2 size={15} />
                      </button>
                      {!isLast && <div className={`w-px flex-1 my-1 min-h-6 transition-colors ${isOpen ? "bg-primary/20" : "bg-border"}`} />}
                    </div>
                    <div className={`flex-1 ${isLast ? "pb-0" : "pb-6"}`}>
                      <button className="w-full text-left group" onClick={() => setExpandedId(isOpen ? null : exp.company)}>
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-1">
                          <h3 className="text-[15px] font-semibold text-foreground group-hover:text-primary transition-colors">{bl(exp.role, lang)}</h3>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {exp.current && <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent border border-primary/15 text-primary text-[10px] font-mono font-medium"><span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />{t("badge.active")}</span>}
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-medium border bg-muted text-muted-foreground border-border">{exp.type}</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                          <span className="font-medium text-foreground/80">{exp.company}</span>
                          <span className="flex items-center gap-1"><MapPin size={10} />{exp.location}</span>
                          <span className="flex items-center gap-1"><Calendar size={10} />{exp.period}</span>
                          <span className="font-mono text-muted-foreground/70">({bl(exp.duration, lang)})</span>
                        </div>
                      </button>
                      {isOpen && (
                        <div className="mt-4 space-y-5">
                          <p className="text-sm text-muted-foreground leading-relaxed">{bl(exp.summary, lang)}</p>
                          <div>
                            <p className="text-xs font-medium text-foreground mb-2">{t("exp.whatDone")}</p>
                            <ul className="space-y-2">
                              {bla(exp.highlights, lang).map((h) => (
                                <li key={h} className="flex items-start gap-2.5 text-sm text-muted-foreground"><CheckCircle2 size={13} className="text-primary shrink-0 mt-0.5" />{h}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-xs font-medium text-foreground mb-2">{t("exp.techStack")}</p>
                            <div className="flex flex-wrap gap-1.5">
                              {exp.tech.map((tech) => (
                                <span key={tech} className="px-2.5 py-1 rounded-md bg-muted border border-border text-xs text-foreground font-medium">{tech}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-secondary">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <div className="flex items-center gap-2 mb-8"><Zap size={15} className="text-primary" /><h2 className="text-base font-semibold text-foreground">{t("exp.skillsTitle")}</h2></div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {skillGroups(lang).map((group) => (
              <div key={group.title} className="p-5 rounded-lg border border-border bg-card">
                <p className="text-sm font-semibold text-foreground mb-3">{group.title}</p>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed"><span className="w-1 h-1 rounded-full bg-primary/50 shrink-0 mt-1.5" />{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-accent">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16 text-center">
          <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-2">{t("exp.ctaTitle")}</h2>
          <p className="text-sm text-muted-foreground mb-7 max-w-md mx-auto leading-relaxed">{t("exp.ctaDesc")}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#" className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
              {t("btn.viewServices")} <ArrowRight size={15} />
            </a>
            <a href="/resume-andri-rahman-hakim.pdf" download className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md border border-border bg-background text-foreground text-sm font-medium hover:bg-muted transition-colors">
              <Download size={15} /> {t("btn.downloadResume")}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── Projects Page ────────────────────────────────────────────────────────────

function ProjectCard({ project, lang }: { project: Project; lang: Lang }) {
  const t = makeT(lang);
  return (
    <article className="group flex flex-col border border-border rounded-lg overflow-hidden bg-card hover:shadow-md transition-shadow">
      <div className="relative overflow-hidden bg-muted aspect-[16/9]">
        <img src={project.image} alt={project.imageAlt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
        <div className="absolute inset-0 bg-foreground/5 group-hover:bg-foreground/0 transition-colors" />
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="px-2 py-0.5 rounded-md bg-background/90 backdrop-blur-sm text-foreground text-[11px] font-mono font-medium border border-border/50">{project.category}</span>
          {project.featured && <span className="px-2 py-0.5 rounded-md bg-primary/90 backdrop-blur-sm text-primary-foreground text-[11px] font-mono font-medium flex items-center gap-1"><Star size={9} /> {t("badge.featured")}</span>}
        </div>
        <div className="absolute top-3 right-3">
          <span className="px-2 py-0.5 rounded-md bg-background/90 backdrop-blur-sm text-muted-foreground text-[11px] font-mono border border-border/50">{project.year}</span>
        </div>
      </div>
      <div className="flex flex-col flex-1 p-5">
        <div className="mb-1">
          <p className="text-[11px] text-muted-foreground font-medium mb-1">{bl(project.client, lang)}</p>
          <h3 className="text-[15px] font-semibold text-foreground leading-snug">{project.title}</h3>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed mt-2 mb-4 flex-1">{bl(project.description, lang)}</p>
        <div className="px-3 py-2.5 rounded-md bg-secondary border border-border mb-4">
          <p className="text-[11px] font-mono font-medium text-muted-foreground uppercase tracking-wide mb-1">{t("label.result")}</p>
          <p className="text-xs text-foreground leading-relaxed">{bl(project.result, lang)}</p>
        </div>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.slice(0, 5).map((tech) => (
            <span key={tech} className="px-2 py-0.5 rounded text-[11px] bg-muted text-muted-foreground border border-border font-medium">{tech}</span>
          ))}
          {project.tech.length > 5 && <span className="px-2 py-0.5 rounded text-[11px] bg-muted text-muted-foreground border border-border">+{project.tech.length - 5}</span>}
        </div>
        <div className="flex items-center gap-3 pt-4 border-t border-border">
          {project.confidential ? (
            <span className="text-xs text-muted-foreground flex items-center gap-1.5"><ShieldCheck size={12} /> {t("badge.confidential")}</span>
          ) : (
            <>
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80 transition-colors"><Link size={12} /> {t("label.livesite")}</a>}
              {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"><Github size={12} /> {t("label.repo")}</a>}
            </>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectsPage({ lang, projects: dbProjects = projects }: { lang: Lang; projects?: Project[] }) {
  const t = makeT(lang);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = activeCategory === "All" ? dbProjects : dbProjects.filter((p) => p.category === activeCategory);
  const counts = { All: dbProjects.length, "Web Application": dbProjects.filter((p) => p.category === "Web Application").length, Website: dbProjects.filter((p) => p.category === "Website").length, DevOps: dbProjects.filter((p) => p.category === "DevOps").length };

  return (
    <div>
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-12 sm:pt-16 sm:pb-14">
          <div className="flex items-center gap-2 mb-4"><Tag size={15} className="text-primary" /><span className="text-xs font-mono font-medium text-primary uppercase tracking-wider">{t("proj.label")}</span></div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight mb-3">{t("proj.title")}</h1>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">{t("proj.desc")}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-2xl font-semibold text-foreground">{dbProjects.length}</p>
              <p className="text-xs text-muted-foreground">{t("proj.displayed")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-secondary sticky top-14 z-40">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex items-center gap-1 overflow-x-auto py-3">
            {projectCategories.map((cat) => (
              <button key={cat.key} onClick={() => setActiveCategory(cat.key)} className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${activeCategory === cat.key ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`}>
                {cat[lang]}
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${activeCategory === cat.key ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{counts[cat.key]}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((project) => (
              <div key={project.id}>
                <ProjectCard project={project} lang={lang} />
                <div className="mt-2">
                  <button onClick={() => setExpandedId(expandedId === project.id ? null : project.id)} className="w-full flex items-center justify-between px-4 py-2.5 rounded-md border border-border bg-secondary text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                    <span>{expandedId === project.id ? t("proj.hideDetail") : t("proj.showDetail")}</span>
                    <ChevronDown size={13} className={`transition-transform duration-200 ${expandedId === project.id ? "rotate-180" : ""}`} />
                  </button>
                  {expandedId === project.id && (
                    <div className="mt-1 px-4 py-4 rounded-md border border-border bg-card space-y-3">
                      <div>
                        <p className="text-[11px] font-mono font-medium text-muted-foreground uppercase tracking-wide mb-1.5">{t("label.challenge")}</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{bl(project.challenge, lang)}</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-mono font-medium text-muted-foreground uppercase tracking-wide mb-1.5">{t("label.techFull")}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((tech) => <span key={tech} className="px-2 py-0.5 rounded text-[11px] bg-muted text-foreground border border-border font-medium">{tech}</span>)}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8">
          <div className="flex items-start gap-3 max-w-2xl">
            <ShieldCheck size={16} className="text-muted-foreground shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground leading-relaxed">{t("proj.ndaNote")}</p>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-accent">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16 text-center">
          <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-2">{t("proj.ctaTitle")}</h2>
          <p className="text-sm text-muted-foreground mb-7 max-w-md mx-auto leading-relaxed">{t("proj.ctaDesc")}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#" className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
              {t("btn.freeConsultShort")} <ArrowRight size={15} />
            </a>
            <a href="https://wa.me/62" className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md border border-border bg-background text-foreground text-sm font-medium hover:bg-muted transition-colors">
              <MessageCircle size={15} /> {t("btn.chatWhatsapp")}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── Contact Page ─────────────────────────────────────────────────────────────

function ContactPage({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  const channels = contactChannels(lang);
  return (
    <div>
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-14 sm:pt-20 sm:pb-16">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-primary text-xs font-mono font-medium mb-6 border border-primary/10">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />{t("badge.available")}
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight leading-tight mb-4">{t("contact.title")}</h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{t("contact.desc")}</p>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {channels.map((ch) => (
              <div key={ch.label} className={`flex flex-col p-5 rounded-lg border transition-shadow hover:shadow-sm ${ch.primary ? "border-primary/30 ring-1 ring-primary/10 bg-card" : "border-border bg-card"}`}>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className={`w-10 h-10 rounded-md flex items-center justify-center shrink-0 ${ch.primary ? "bg-accent text-primary" : "bg-muted text-muted-foreground"}`}>{ch.icon}</div>
                  {ch.primary && <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-accent text-primary border border-primary/15">{t("badge.recommended")}</span>}
                </div>
                <p className="text-[15px] font-semibold text-foreground mb-1">{ch.label}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-1 flex-1">{ch.description}</p>
                <p className="text-xs text-muted-foreground font-mono mb-5">{ch.note}</p>
                <a href={ch.href} target={ch.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${ch.primary ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border border-border text-foreground hover:bg-muted"}`}>
                  {ch.action} <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-secondary">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="max-w-lg">
              <div className="flex items-center gap-2 mb-2"><Clock size={14} className="text-primary" /><p className="text-xs font-mono font-medium text-primary uppercase tracking-wider">{t("label.consultFree")}</p></div>
              <h2 className="text-base sm:text-lg font-semibold text-foreground mb-2">{t("contact.freeConsultTitle")}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{t("contact.freeConsultDesc")}</p>
            </div>
            <a href="https://wa.me/6281234567890?text=Halo%20Andri%2C%20saya%20mau%20booking%20konsultasi%20gratis%2015%20menit" target="_blank" rel="noopener noreferrer" className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
              <MessageCircle size={15} /> {t("btn.bookWhatsapp")}
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
          <div className="flex items-center gap-2 mb-2"><Briefcase size={14} className="text-primary" /><p className="text-xs font-mono font-medium text-primary uppercase tracking-wider">{t("contact.platformTitle")}</p></div>
          <p className="text-sm text-muted-foreground mb-7 max-w-lg">{t("contact.platformDesc")}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {platforms.map((p) => (
              <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-3 px-4 py-3.5 rounded-lg border border-border bg-card hover:border-primary/30 hover:bg-muted/40 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-md bg-muted flex items-center justify-center shrink-0"><ExternalLink size={12} className="text-muted-foreground group-hover:text-primary transition-colors" /></div>
                  <span className="text-sm font-medium text-foreground">{p.name}</span>
                </div>
                <span className="text-[10px] font-mono text-muted-foreground border border-border px-1.5 py-0.5 rounded-full">{p.flag === "global" ? t("label.global") : t("label.local")}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-secondary">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { label: t("label.location"), value: t("label.locationValue"), note: t("label.locationNote") },
              { label: t("label.hours"), value: t("label.hoursValue"), note: t("label.hoursNote") },
              { label: t("label.responseTime"), value: t("label.responseWA"), note: t("label.responseEmail") },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-xs font-mono font-medium text-muted-foreground uppercase tracking-wider mb-2">{item.label}</p>
                <p className="text-sm text-foreground font-medium">{item.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer({ lang, onNavigate }: { lang: Lang; onNavigate: (v: ViewState) => void }) {
  const t = makeT(lang);
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <button onClick={() => onNavigate("home")} className="font-mono text-sm font-medium text-foreground">ar-hakim<span className="text-primary">.com</span></button>
            <p className="text-xs text-muted-foreground mt-1">Andri Rahman Hakim — {t("footer.role")}</p>
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <button key={link.labelKey} onClick={() => onNavigate(link.view)} className="text-xs text-muted-foreground hover:text-foreground transition-colors">{t(link.labelKey)}</button>
            ))}
          </nav>
        </div>
        <div className="mt-6 pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a href="https://github.com/arhakim" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
              <Github size={13} /> GitHub
            </a>
            <a href="https://gitlab.com/arhakim" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 0 1-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 0 1 4.82 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.49h8.1l2.44-7.49a.42.42 0 0 1 .11-.18.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.51L23 13.45a.84.84 0 0 1-.35.94z"/></svg>
              GitLab
            </a>
            <a href="/resume-andri-rahman-hakim.pdf" download className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
              <Download size={13} /> Resume
            </a>
          </div>
          <p className="text-xs text-muted-foreground font-mono">{t("label.locationValue")}</p>
        </div>
        <div className="mt-4">
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Andri Rahman Hakim. {t("footer.copyright")}</p>
        </div>
      </div>
    </footer>
  );
}

// ─── DB → App type mappers ────────────────────────────────────────────────────

function mapService(db: DbService): ServiceDetail {
  return {
    id: db.id,
    tagline:          { en: db.tagline_en,    id: db.tagline_id },
    longDescription:  { en: db.long_desc_en,  id: db.long_desc_id },
    includes:         { en: db.includes_en,   id: db.includes_id },
    suitable:         { en: db.suitable_en,   id: db.suitable_id },
    notSuitable:      db.not_suitable_en ? { en: db.not_suitable_en, id: db.not_suitable_id! } : undefined,
    deliverables:     { en: db.deliverables_en, id: db.deliverables_id },
    process: db.process_steps.map((s) => ({
      step: s.step_label,
      title:       { en: s.title_en,       id: s.title_id },
      description: { en: s.description_en, id: s.description_id },
    })),
    pricing: db.pricing_tiers.map((t) => ({
      label: { en: t.label_en, id: t.label_id },
      price: t.price,
      note:  t.note_en ? { en: t.note_en, id: t.note_id! } : undefined,
    })),
    faqs: db.faqs.map((f) => ({
      q: { en: f.question_en, id: f.question_id },
      a: { en: f.answer_en,   id: f.answer_id },
    })),
  };
}

function mapServiceCard(db: DbService): ServiceCard {
  const iconMap: Record<string, React.ReactNode> = {
    Globe:       <Globe size={22} />,
    Code2:       <Code2 size={22} />,
    Server:      <Server size={22} />,
    ShieldCheck: <ShieldCheck size={22} />,
    RefreshCw:   <RefreshCw size={22} />,
  };
  return {
    id:          db.id,
    icon:        iconMap[db.icon_name] ?? <Globe size={22} />,
    name:        { en: db.name_en,        id: db.name_id },
    description: { en: db.description_en, id: db.description_id },
    duration:    db.duration,
    price:       db.price_display,
    popular:     db.popular,
  };
}

function mapFaq(db: DbGlobalFaq): FaqItem {
  return {
    question: { en: db.question_en, id: db.question_id },
    answer:   { en: db.answer_en,   id: db.answer_id },
  };
}

function mapLongTerm(db: DbLongTermService): LongTermCard {
  return {
    icon:        <Users size={24} />,
    name:        { en: db.name_en,        id: db.name_id },
    description: { en: db.description_en, id: db.description_id },
    details:     { en: db.details_en,     id: db.details_id },
    pricing: db.pricing.map((p) => ({
      label: { en: p.label_en, id: p.label_id },
      price: p.price,
      note:  p.note_en ? { en: p.note_en, id: p.note_id! } : undefined,
    })),
  };
}

function mapProject(db: DbProject): Project {
  return {
    id:             db.id,
    title:          db.title,
    client:         { en: db.client_en,      id: db.client_id },
    year:           db.year,
    category:       db.category as Project["category"],
    featured:       db.featured,
    description:    { en: db.description_en,  id: db.description_id },
    challenge:      { en: db.challenge_en,    id: db.challenge_id },
    result:         { en: db.result_en,       id: db.result_id },
    tech:           db.tech,
    image:          db.image_url  ?? "",
    imageAlt:       db.image_alt  ?? "",
    liveUrl:        db.live_url   ?? undefined,
    repoUrl:        db.repo_url   ?? undefined,
    confidential:   db.is_confidential,
  };
}

function mapTestimonial(db: DbTestimonial) {
  return {
    name:   db.name,
    role:   { en: db.role_en, id: db.role_id },
    avatar: db.avatar_initials,
    rating: db.rating,
    quote:  { en: db.quote_en, id: db.quote_id },
  };
}

function mapExperience(db: DbExperience): WorkExperience {
  return {
    company:         db.company,
    role:            { en: db.role_en,       id: db.role_id },
    type:            db.employment_type as WorkExperience["type"],
    period:          db.period,
    duration:        { en: db.duration_en,   id: db.duration_id },
    location:        db.location,
    current:         db.is_current,
    summary:         { en: db.summary_en,    id: db.summary_id },
    highlights:      { en: db.highlights_en, id: db.highlights_id },
    tech:            db.tech,
  };
}

// ─── usePortfolioData ─────────────────────────────────────────────────────────

interface PortfolioData {
  serviceCards:    ServiceCard[];
  serviceDetails:  Record<string, ServiceDetail>;
  globalFaqs:      FaqItem[];
  longTermServices:LongTermCard[];
  projects:        Project[];
  testimonials:    ReturnType<typeof mapTestimonial>[];
  experiences:     WorkExperience[];
  loaded:          boolean;
}

function usePortfolioData(): PortfolioData {
  const [data, setData] = useState<PortfolioData>({
    serviceCards:     services,
    serviceDetails:   serviceDetails,
    globalFaqs:       globalFaqs,
    longTermServices: longTermServices,
    projects:         projects,
    testimonials:     testimonials,
    experiences:      experiences,
    loaded:           false,
  });

  useEffect(() => {
    fetchAllPortfolioData().then((db) => {
      if (!db.services.length) return; // schema not set up yet — keep fallback
      setData({
        serviceCards:     db.services.map(mapServiceCard),
        serviceDetails:   Object.fromEntries(db.services.map((s) => [s.id, mapService(s)])),
        globalFaqs:       db.globalFaqs.map(mapFaq),
        longTermServices: db.longTermServices.map(mapLongTerm),
        projects:         db.projects.map(mapProject),
        testimonials:     db.testimonials.map(mapTestimonial),
        experiences:      db.experiences.map(mapExperience),
        loaded:           true,
      });
    }).catch(() => { /* keep fallback data on network error */ });
  }, []);

  return data;
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [view, setView]      = useState<ViewState>("home");
  const [lang, setLangState] = useState<Lang>(() => (localStorage.getItem("lang") as Lang) || "id");
  const [theme, setThemeState] = useState<Theme>(() => (localStorage.getItem("theme") as Theme) || "system");

  const db = usePortfolioData();

  const setLang  = (l: Lang)  => { setLangState(l);  localStorage.setItem("lang",  l);  };
  const setTheme = (th: Theme) => { setThemeState(th); localStorage.setItem("theme", th); };

  useEffect(() => { applyTheme(theme); }, [theme]);

  useEffect(() => {
    if (theme !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => applyTheme("system");
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [theme]);

  const navigate    = (v: ViewState) => { setView(v); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const goToDetail  = (id: string)   => navigate({ type: "service-detail", id });
  const goHome      = ()             => navigate("home");

  return (
    <div className="min-h-screen bg-background" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar onLogoClick={goHome} onNavigate={navigate} currentView={view} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
      <main>
        {view === "home"     && <HomePage lang={lang} onNavigate={navigate} projects={db.projects} testimonials={db.testimonials} />}
        {view === "services" && <ServicesPage lang={lang} onDetailClick={goToDetail} serviceCards={db.serviceCards} longTermServices={db.longTermServices} globalFaqs={db.globalFaqs} />}
        {view === "about"    && <AboutPage lang={lang} />}
        {view === "experience" && <ExperiencePage lang={lang} experiences={db.experiences} />}
        {view === "projects"   && <ProjectsPage lang={lang} projects={db.projects} />}
        {view === "contact"    && <ContactPage lang={lang} />}
        {typeof view === "object" && view.type === "service-detail" && (
          <ServiceDetailPage id={view.id} lang={lang} onBack={goHome} onOtherService={goToDetail}
            serviceCards={db.serviceCards} serviceDetails={db.serviceDetails} />
        )}
      </main>
      <Footer lang={lang} onNavigate={navigate} />
    </div>
  );
}
