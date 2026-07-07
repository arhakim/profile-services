-- ─────────────────────────────────────────────────────────────────────────────
-- ar-hakim.com portfolio — seed data
-- Run AFTER 001_schema.sql in Supabase SQL Editor
-- ─────────────────────────────────────────────────────────────────────────────

-- ── services ──────────────────────────────────────────────────────────────────

INSERT INTO services (id, sort_order, popular, icon_name, name_en, name_id, description_en, description_id, duration, price_display, tagline_en, tagline_id, long_desc_en, long_desc_id, includes_en, includes_id, suitable_en, suitable_id, deliverables_en, deliverables_id) VALUES
('company-profile', 1, TRUE, 'Globe',
 'Company Profile Website', 'Company Profile Website',
 'Professional website for your business — landing page, multi-page, SEO-ready, and mobile-friendly.',
 'Website profesional untuk bisnis lu — landing page, multi-page, SEO-ready, dan mobile-friendly.',
 '7–14 hari kerja', 'Mulai Rp 3.500.000',
 'A professional website that makes your business credible from the very first minute.',
 'Website profesional yang bikin bisnis lu keliatan credible dari menit pertama.',
 'A company profile website isn''t just an online brochure. Done right, it becomes a conversion tool — potential clients arrive, immediately understand who you are, what you offer, and why they should choose you.',
 'Company profile website bukan sekadar brosur online. Kalau digarap dengan benar, dia jadi alat konversi — calon klien datang, langsung tahu lu siapa, apa yang lu tawarkan, dan kenapa harus pilih lu.',
 '["Custom design (not off-the-shelf templates)","Responsive — optimal on all devices","On-page SEO: meta tags, sitemap, robots.txt","Integrated contact form (email / WhatsApp)","Google Analytics / Search Console setup","SSL & basic security hardening","Speed optimization (LCP < 2.5s)","Short guide on updating content"]',
 '["Desain custom (bukan template jadi)","Responsive — optimal di semua device","SEO on-page: meta tags, sitemap, robots.txt","Form kontak terintegrasi (email / WhatsApp)","Google Analytics / Search Console setup","SSL & basic security hardening","Speed optimization (LCP < 2.5 detik)","Dokumentasi singkat cara update konten"]',
 '["SMEs wanting to go online","Startups needing a credible landing page","Professionals / consultants building personal brand online","Institutions or communities needing an official profile"]',
 '["Bisnis UMKM yang mau go-online","Startup yang butuh landing page credible","Profesional / konsultan yang mau personal brand online","Instansi atau komunitas yang butuh profil resmi"]',
 '["Source code (GitHub repo or zip)","Deployed website on your domain","CMS login access (if using Headless CMS)","Content update documentation"]',
 '["Source code (repo GitHub atau zip)","Deployed website di domain lu","Login akses CMS (jika pakai Headless CMS)","Dokumentasi update konten"]'),

('custom-web-app', 2, TRUE, 'Code2',
 'Custom Web Application', 'Custom Web Application',
 'Custom web system for your business: CRM, internal dashboard, marketplace, or SaaS platform.',
 'Sistem web custom sesuai kebutuhan bisnis: CRM, dashboard internal, marketplace, atau platform SaaS.',
 'Tergantung scope', 'Mulai Rp 15.000.000',
 'A web system built to fit your business process — not forced into an existing template.',
 'Sistem web yang dibangun sesuai proses bisnis lu — bukan dipaksain masuk ke template yang ada.',
 'Custom web applications are right when your business needs something that off-the-shelf tools can''t solve: internal dashboards, management systems, marketplaces, SaaS platforms, or workflow automation.',
 'Custom web application cocok kalau bisnis lu butuh sesuatu yang tidak bisa diselesaikan dengan tools off-the-shelf: internal dashboard, sistem manajemen, marketplace, platform SaaS, atau workflow otomasi.',
 '["Discovery & requirements analysis","Database design & system architecture","Responsive UI/UX design","Backend + frontend development","Authentication & role-based access control","API design & documentation","Testing (unit + integration)","Deployment & CI/CD setup","Technical documentation"]',
 '["Discovery & requirements analysis","Desain database & arsitektur sistem","UI/UX design responsive","Development backend + frontend","Authentication & role-based access control","API design & dokumentasi","Testing (unit + integration)","Deployment & CI/CD setup","Dokumentasi teknis"]',
 '["Businesses with complex operational processes","Startups needing an MVP in limited time","Teams wanting to replace spreadsheet/manual tools","Institutions needing custom management systems"]',
 '["Bisnis dengan proses operasional yang kompleks","Startup yang butuh MVP dalam waktu terbatas","Tim yang mau ganti tools spreadsheet/manual ke sistem proper","Instansi yang butuh sistem manajemen custom"]',
 '["Complete source code + Git repo","API documentation (Swagger / Postman Collection)","Technical documentation (ERD, architecture)","Deployment & maintenance guide","All related service accounts & credentials"]',
 '["Source code lengkap + repo Git","Dokumentasi API (Swagger / Postman Collection)","Dokumentasi teknis (ERD, arsitektur)","Panduan deployment & maintenance","Akun & credential semua layanan terkait"]'),

('migrasi-server', 3, FALSE, 'Server',
 'Server Migration & Setup', 'Migrasi Server & Setup',
 'Move from cPanel to VPS, setup NGINX/Caddy, SSL, and proper deployment configuration.',
 'Pindah dari cPanel ke VPS, setup NGINX/Caddy, SSL, dan konfigurasi deployment yang benar.',
 '2–5 hari kerja', 'Mulai Rp 1.750.000',
 'Move from shared hosting to VPS with zero drama and minimal downtime.',
 'Pindah dari shared hosting ke VPS tanpa downtime, tanpa drama.',
 'Many businesses are stuck on cPanel because they fear the complex migration process. But with the right VPS setup, you get a much faster, more secure server at a more cost-efficient price long-term.',
 'Banyak bisnis stuck di cPanel karena takut proses migrasi yang ribet. Padahal dengan setup VPS yang benar, lu dapat server yang jauh lebih cepat, lebih aman, dan biaya lebih efisien jangka panjang.',
 '["Audit existing environment (cPanel / old hosting)","New VPS setup (Ubuntu/Debian)","Web server configuration (NGINX or Caddy)","SSL/TLS setup with auto-renewal","PHP, MySQL/MariaDB configuration","Database & files migration","DNS cutover with minimal downtime","Basic firewall setup (UFW / Fail2Ban)","Basic monitoring (UptimeRobot or similar)"]',
 '["Audit environment existing (cPanel / hosting lama)","Setup VPS baru (Ubuntu/Debian)","Konfigurasi web server (NGINX atau Caddy)","Setup SSL/TLS dengan auto-renewal","Konfigurasi PHP, MySQL/MariaDB","Migrasi database & files","DNS cutover dengan minimal downtime","Setup basic firewall (UFW / Fail2Ban)","Monitoring dasar (UptimeRobot atau sejenis)"]',
 '["Websites starting to slow down on shared hosting","Apps needing full control over server environment","Businesses wanting long-term hosting cost efficiency","Teams wanting to learn VPS management going forward"]',
 '["Website yang sudah mulai lambat di shared hosting","Aplikasi yang butuh kontrol penuh atas server environment","Bisnis yang mau efisiensi biaya hosting jangka panjang","Tim yang mau belajar manage VPS sendiri ke depannya"]',
 '["VPS configured & live","Server setup documentation","SSH access + organized credentials","Routine maintenance checklist"]',
 '["VPS configured & live","Dokumentasi setup server","Akses SSH + credential terorganisir","Checklist maintenance rutin"]'),

('bug-fixing', 4, FALSE, 'ShieldCheck',
 'Bug Fixing & Security Audit', 'Bug Fixing & Security Audit',
 'Identify and fix bugs, security vulnerabilities, or slow performance in your web application.',
 'Identifikasi dan perbaiki bug, celah keamanan, atau performa lambat di aplikasi web lu.',
 '1–7 hari kerja', 'Mulai Rp 1.500.000',
 'Bugs don''t just annoy users — they damage your business reputation and revenue.',
 'Bug bukan cuma ganggu user — dia ganggu reputasi dan revenue bisnis lu.',
 'App error in production? Performance suddenly dropping? I help identify the root cause — not just patch the symptoms — and provide a clear report on what went wrong, why, and how to prevent it from happening again.',
 'Aplikasi lu error di production? Performa drop tiba-tiba? Saya bantu identifikasi root cause — bukan cuma tambal simptom — dan berikan laporan jelas tentang apa yang salah, kenapa, dan bagaimana mencegahnya terulang.',
 '["Code review and bug identification","Written root cause analysis","Bug fixes (per agreed scope)","Basic security audit (OWASP Top 10)","Check dependencies with active CVEs","SQL injection, XSS, CSRF exposure check","Performance profiling (if relevant)","Findings report & recommendations"]',
 '["Code review dan identifikasi bug","Root cause analysis tertulis","Perbaikan bug (sesuai scope yang disepakati)","Security audit dasar (OWASP Top 10)","Cek dependencies dengan CVE aktif","Cek SQL injection, XSS, CSRF exposure","Performance profiling (jika relevan)","Laporan temuan & rekomendasi"]',
 '["Apps that suddenly error after update / deploy","Teams wanting a second opinion before launch","Businesses concerned about application security","Websites needing a performance or security audit"]',
 '["Aplikasi yang tiba-tiba error setelah update / deploy","Tim yang mau second opinion sebelum launch","Bisnis yang khawatir soal keamanan aplikasi","Website yang performa atau keamanannya perlu diaudit"]',
 '["Audit report (PDF or Notion page)","Fix as PR / commit","Findings summary and follow-up recommendations"]',
 '["Laporan audit (PDF atau Notion page)","Fix dalam bentuk PR / commit","Ringkasan temuan dan rekomendasi lanjutan"]'),

('maintenance', 5, FALSE, 'RefreshCw',
 'Monthly Maintenance & Retainer', 'Maintenance & Retainer Bulanan',
 'Regular updates, monitoring, backup, and handling minor issues every month.',
 'Update rutin, monitoring, backup, dan penanganan isu kecil setiap bulan tanpa perlu kontrak panjang.',
 'Ongoing / bulanan', 'Mulai Rp 750.000/bulan',
 'An unmaintained website is like an uncleaned store — clients notice.',
 'Website yang tidak dirawat itu seperti toko yang tidak dibersihkan — klien noticed.',
 'After launch, many forget that websites need regular maintenance: updating dependencies, backing up data, monitoring uptime, and handling small issues before they become big problems.',
 'Setelah launch, banyak yang lupa bahwa website butuh perawatan rutin: update dependencies, backup data, monitoring uptime, dan penanganan isu kecil sebelum jadi masalah besar.',
 '["Monthly dependency & framework updates","Regular database & file backups","24/7 uptime monitoring (alert if down)","Handling minor issues (< 2 hours per issue)","Periodic security checks","Monthly report (uptime, issues handled, recommendations)","Faster response priority vs. new clients"]',
 '["Update dependencies & framework (bulanan)","Backup database & files rutin","Monitoring uptime 24/7 (alert jika down)","Penanganan isu minor (< 2 jam per isu)","Cek keamanan berkala","Laporan bulanan (uptime, isu yang ditangani, rekomendasi)","Prioritas respons lebih cepat vs. klien baru"]',
 '["Businesses without an internal tech team","E-commerce or applications that must always be up","Startups wanting to focus on business, not server management","Clients who just finished a development project with me"]',
 '["Bisnis yang tidak punya tim tech internal","Website e-commerce atau aplikasi yang harus selalu up","Startup yang mau fokus ke bisnis, bukan urusin server","Klien yang baru selesai project development bersama saya"]',
 '["Monthly maintenance report","Backup logs","Monitoring dashboard access (on request)"]',
 '["Laporan bulanan maintenance","Log backup","Akses monitoring dashboard (jika diminta)"]');

-- ── service_process_steps ─────────────────────────────────────────────────────

INSERT INTO service_process_steps (service_id, step_label, title_en, title_id, description_en, description_id, sort_order) VALUES
('company-profile','01','Brief & Discovery','Brief & Discovery','We discuss business goals, target audience, visual references, and content you have. 30–60 min via video call or chat.','Kita diskusi tujuan bisnis, target audience, referensi visual, dan konten yang lu punya. 30–60 menit via video call atau chat.',1),
('company-profile','02','Wireframe & Proposal','Wireframe & Proposal','I send the page structure and final cost estimate within 1–2 business days after the brief.','Saya kirim struktur halaman dan estimasi biaya final dalam 1–2 hari kerja setelah brief.',2),
('company-profile','03','UI Design','Desain UI','Design mockup sent for review. You can request 2 revisions before moving to development.','Mockup desain dikirim untuk review. Lu bisa request revisi 2x sebelum masuk ke development.',3),
('company-profile','04','Development & QA','Development & QA','Build on staging — you can check progress in real-time. All functions tested across browsers and devices.','Build di staging environment — lu bisa cek progress real-time. Semua fungsi ditest lintas browser dan device.',4),
('company-profile','05','Launch & Handover','Launch & Handover','Deploy to your domain, DNS setup, and a quick walkthrough on managing content. 30-day bug warranty.','Deploy ke domain lu, setup DNS, dan walkthrough singkat cara manage konten. Garansi bug 30 hari.',5),
('custom-web-app','01','Discovery & Scoping','Discovery & Scoping','We map all business needs, user roles, and priority features. Output: PRD and cost estimate.','Kita mapping semua kebutuhan bisnis, user roles, dan fitur prioritas. Output: PRD dan estimasi biaya.',1),
('custom-web-app','02','Architecture Design','Desain Arsitektur','Database schema, API contract, and tech stack determined here. You can review before a single line of code is written.','Database schema, API contract, dan tech stack ditentukan di sini. Lu bisa review sebelum satu baris kode pun ditulis.',2),
('custom-web-app','03','UI/UX Design','UI/UX Design','Wireframe → mockup → interactive prototype. Revisions until you''re comfortable before development starts.','Wireframe → mockup → prototype interaktif. Revisi sampai lu nyaman sebelum masuk development.',3),
('custom-web-app','04','Iterative Development','Development Iteratif','Build per module/sprint. Each sprint has a progress demo — you know exactly where the project stands.','Build per modul/sprint. Setiap sprint ada demo progress — lu tahu persis di mana posisi project.',4),
('custom-web-app','05','QA & UAT','QA & UAT','Thorough testing + User Acceptance Testing with your team before launch.','Testing menyeluruh + User Acceptance Testing bersama tim lu sebelum launch.',5),
('custom-web-app','06','Launch & Handover','Launch & Handover','Deploy to production, user onboarding, complete documentation, and 30-day post-launch support.','Deploy ke production, onboarding user, dokumentasi lengkap, dan support 30 hari post-launch.',6),
('migrasi-server','01','Audit & Planning','Audit & Planning','Review old environment: apps running, dependencies, database size, and potential compatibility issues.','Review environment lama: aplikasi apa yang jalan, dependencies, database size, dan potensi masalah kompatibilitas.',1),
('migrasi-server','02','New VPS Setup','Setup VPS Baru','Server provisioning, basic hardening, install required stack, and web server configuration.','Provisioning server, hardening dasar, install stack yang dibutuhkan, dan konfigurasi web server.',2),
('migrasi-server','03','Staging Migration','Staging Migration','App and data moved to new VPS, fully tested before DNS is moved.','Aplikasi dan data dipindah ke VPS baru, ditest lengkap sebelum DNS dipindah.',3),
('migrasi-server','04','DNS Cutover','DNS Cutover','Pointing domain to new server with low TTL to minimize downtime. Active monitoring for the first 24 hours.','Pointing domain ke server baru dengan TTL rendah untuk minimize downtime. Monitoring aktif selama 24 jam pertama.',4),
('migrasi-server','05','Handover & Docs','Handover & Dokumentasi','Access handover, setup documentation, and explanation of basic VPS maintenance.','Serah terima akses, dokumentasi setup, dan penjelasan cara basic maintenance VPS.',5),
('bug-fixing','01','Intake & Access','Intake & Akses','You explain the bug or security concern. I request the access needed.','Lu jelaskan bug atau concern keamanan yang ada. Saya minta akses code atau environment yang diperlukan.',1),
('bug-fixing','02','Investigation','Investigasi','Reproduce the bug, trace root cause, and identify all affected points.','Reproduce bug, trace root cause, dan identifikasi semua titik yang terdampak.',2),
('bug-fixing','03','Findings Report','Laporan Temuan','I send a report: what was found, risk level, and recommended fixes.','Saya kirim laporan berisi: apa yang ditemukan, tingkat risiko, dan rekomendasi perbaikan.',3),
('bug-fixing','04','Fixing','Fixing','Fixes made in a separate branch, tested, then PR to your repo or deployed to staging.','Perbaikan dilakukan di branch terpisah, ditest, lalu PR ke repo lu atau langsung deploy ke staging.',4),
('bug-fixing','05','Verification','Verifikasi','Confirm bug resolved in all relevant environments before closing.','Konfirmasi bug resolved di semua environment yang relevan sebelum close.',5),
('maintenance','01','Onboarding','Onboarding','Initial audit of the application condition, access setup, and monitoring configuration.','Audit kondisi awal aplikasi, setup akses, dan konfigurasi monitoring. Satu kali di awal kontrak.',1),
('maintenance','02','Routine Maintenance','Maintenance Rutin','Updates, backups, and security checks done on schedule (usually start of month).','Update, backup, dan cek keamanan dilakukan sesuai jadwal (biasanya awal bulan).',2),
('maintenance','03','Issue Handling','Penanganan Isu','Report via WhatsApp or email, I respond in business hours and handle minor issues same day.','Lu lapor via WhatsApp atau email, saya respons dalam jam kerja dan handle isu minor dalam hari yang sama.',3),
('maintenance','04','Monthly Report','Laporan Bulanan','Summary of month''s activities: what was updated, issues handled, and recommendations.','Ringkasan aktivitas bulan berjalan: apa yang di-update, isu yang ditangani, dan rekomendasi.',4);

-- ── service_pricing_tiers ─────────────────────────────────────────────────────

INSERT INTO service_pricing_tiers (service_id, label_en, label_id, price, note_en, note_id, sort_order) VALUES
('company-profile','Landing Page (1 page)','Landing Page (1 halaman)','Rp 3.500.000','Great for campaigns or single products','Cocok untuk campaign atau produk tunggal',1),
('company-profile','Company Profile (3–5 pages)','Company Profile (3–5 halaman)','Rp 5.500.000','Home, About, Services, Portfolio, Contact','Home, About, Services, Portfolio, Contact',2),
('company-profile','Multi-page + Blog / CMS','Multi-page + Blog / CMS','Rp 8.000.000+','With content management system','Dengan sistem manajemen konten',3),
('custom-web-app','MVP / Prototype','MVP / Prototype','Rp 15.000.000+','Core features, 1 user role, 4–6 weeks','Fitur core, 1 user role, 4–6 minggu',1),
('custom-web-app','Full Application','Full Application','Rp 30.000.000+','Multi-role, API integrations, 8–12 weeks','Multi-role, integrasi API, 8–12 minggu',2),
('custom-web-app','Enterprise / Scale','Enterprise / Scale','By scope','Discuss requirements first','Diskusi kebutuhan dulu',3),
('migrasi-server','Migration of 1 website / app','Migrasi 1 website / aplikasi','Rp 1.750.000','cPanel to VPS, standard stack','cPanel ke VPS, standard stack',1),
('migrasi-server','Multiple site migration','Migrasi multiple sites','Rp 2.500.000+','Depends on quantity and complexity','Tergantung jumlah dan kompleksitas',2),
('migrasi-server','VPS setup from scratch','Setup VPS from scratch (tanpa migrasi)','Rp 1.250.000','For new servers / initial deployment','Untuk server baru / deployment awal',3),
('bug-fixing','Bug fixing (1–3 bugs, clear scope)','Bug fixing (1–3 bug, scope jelas)','Rp 1.500.000','Estimated 1–3 business days','Estimasi 1–3 hari kerja',1),
('bug-fixing','Basic security audit','Security audit dasar','Rp 2.500.000','OWASP Top 10 review + report','Review OWASP Top 10 + laporan',2),
('bug-fixing','Investigation + audit + fixing','Investigasi + audit + fixing','Rp 3.500.000+','End-to-end, depends on complexity','End-to-end, tergantung kompleksitas',3),
('maintenance','Basic — 1 small app','Basic — 1 aplikasi kecil','Rp 750.000/bulan','Update + backup + monitoring','Update + backup + monitoring',1),
('maintenance','Standard — medium app','Standard — aplikasi medium','Rp 1.500.000/bulan','Basic + issue priority + detailed report','Basic + prioritas isu + laporan detail',2),
('maintenance','Premium — multiple apps / e-commerce','Premium — multiple apps / e-commerce','Rp 2.500.000+/bulan','Full coverage, < 4 hour response','Full coverage, respons < 4 jam',3);

-- ── service_faqs ──────────────────────────────────────────────────────────────

INSERT INTO service_faqs (service_id, question_en, question_id, answer_en, answer_id, sort_order) VALUES
('company-profile','Do I need to prepare content beforehand?','Apakah saya perlu siapkan konten duluan?','Basic content (text and logo) should be ready before we start. For photos, I can recommend or use quality stock photos.','Konten dasar (teks dan logo) sebaiknya sudah siap sebelum mulai. Untuk foto, saya bisa bantu rekomendasi atau pakai stock photo berkualitas.',1),
('company-profile','What technology is used?','Teknologi apa yang dipakai?','Depends on needs. Can use Next.js / Nuxt for high performance, or WordPress / VitePress if you need an easily self-managed CMS.','Tergantung kebutuhan. Bisa pakai Next.js / Nuxt untuk performa tinggi, atau WordPress / VitePress kalau lu butuh CMS yang mudah dikelola sendiri.',2),
('company-profile','Can I request a design similar to a specific website?','Bisa request desain mirip website tertentu?','You can use it as a reference, but I don''t copy-paste designs. The result will be original and tailored to your business identity.','Bisa jadikan referensi, tapi saya tidak copy-paste desain. Hasilnya tetap original dan disesuaikan dengan identitas bisnis lu.',3),
('custom-web-app','What if requirements change mid-project?','Bagaimana kalau kebutuhan berubah di tengah jalan?','That''s normal. We handle it through change requests — I explain the impact on time and cost before proceeding. No surprises on the final invoice.','Wajar terjadi. Kita manage lewat change request — saya jelaskan dampak ke waktu dan biaya sebelum lanjut. Tidak ada kejutan di invoice akhir.',1),
('custom-web-app','What tech stack is typically used?','Tech stack apa yang biasa dipakai?','Backend: Laravel, Node.js, or Go. Frontend: Vue 3, React, or Nuxt/Next. Database: PostgreSQL, MySQL, or Redis.','Backend: Laravel, Node.js, atau Go. Frontend: Vue 3, React, atau Nuxt/Next. Database: PostgreSQL, MySQL, atau Redis.',2),
('custom-web-app','Can maintenance continue after completion?','Apakah bisa lanjut maintenance setelah selesai?','Yes. There''s a Monthly Maintenance & Retainer package that can continue directly after handover.','Bisa. Ada paket Maintenance & Retainer Bulanan yang bisa langsung disambung setelah handover.',3),
('migrasi-server','Which VPS provider is recommended?','VPS provider mana yang direkomendasikan?','DigitalOcean, Vultr, Hetzner, or IDCloudHost for local. I can help choose the right spec for your budget and traffic.','DigitalOcean, Vultr, Hetzner, atau IDCloudHost untuk lokal. Saya bisa bantu pilih spec yang sesuai budget dan traffic.',1),
('migrasi-server','Is there a downtime risk during migration?','Apakah ada risiko downtime saat migrasi?','Downtime is kept minimal (usually < 30 minutes during DNS cutover). The process is carefully planned outside peak hours.','Downtime diusahakan minimal (biasanya < 30 menit saat DNS cutover). Prosesnya diplan matang di luar jam sibuk.',2),
('migrasi-server','I don''t know Linux — can I still manage it myself?','Saya tidak ngerti Linux, apakah bisa tetap manage sendiri?','After handover, I''ll explain the basic commands you need to know. For peace of mind, connect to the Maintenance & Retainer package.','Setelah handover, saya jelaskan perintah dasar yang perlu lu tahu. Kalau mau lebih tenang, sambung ke paket Maintenance & Retainer.',3),
('bug-fixing','What if there are more bugs than expected?','Bagaimana kalau bug-nya lebih banyak dari yang dikira?','I''ll inform you in the findings report before fixing starts. You can choose which to prioritize based on budget.','Saya informasikan di laporan temuan sebelum fixing dimulai. Lu bisa pilih mana yang mau diprioritaskan sesuai budget.',1),
('bug-fixing','Is my application data safe?','Apakah data aplikasi saya aman?','I work on a least-privilege principle — only requesting access that''s truly necessary.','Saya kerja dengan prinsip least privilege — hanya minta akses yang benar-benar perlu.',2),
('bug-fixing','Can you handle bugs in unfamiliar stacks?','Apakah bisa handle bug di stack yang tidak familiar?','Depends. I''m strong in PHP/Laravel, Node.js, Vue, React. Outside that, I''ll be honest if I can''t handle it well.','Tergantung. Saya kuat di PHP/Laravel, Node.js, Vue, React. Di luar itu, saya akan jujur kalau tidak bisa handle dengan baik.',3),
('maintenance','What''s the minimum contract period?','Apakah kontrak minimal berapa bulan?','Minimum 3 months. After that, can continue month-to-month or stop with 1 month notice.','Minimal 3 bulan. Setelah itu bisa lanjut bulan ke bulan atau berhenti dengan notice 1 bulan sebelumnya.',1),
('maintenance','What if an issue requires more than 2 hours?','Bagaimana kalau isu yang muncul butuh lebih dari 2 jam?','I''ll inform you first. Large issues outside retainer scope are handled at a separately agreed rate.','Saya informasikan duluan. Isu besar di luar scope retainer dikerjakan dengan rate terpisah yang disepakati.',2),
('maintenance','Can I start a retainer without a previous development project?','Apakah bisa mulai retainer tanpa project development sebelumnya?','Yes. But an onboarding audit is needed first, usually a one-time setup fee of Rp 500,000.','Bisa. Tapi perlu onboarding audit dulu untuk pahami kondisi sistem lu, biasanya satu kali biaya setup Rp 500.000.',3);

-- ── global_faqs ───────────────────────────────────────────────────────────────

INSERT INTO global_faqs (question_en, question_id, answer_en, answer_id, sort_order) VALUES
('How long does an average project take?','Berapa lama pengerjaan rata-rata sebuah project?','Depends on complexity. A company profile usually takes 7–14 business days. A custom web application can be 4–12 weeks depending on scope and features.','Tergantung kompleksitas. Company profile biasanya selesai dalam 7–14 hari kerja. Custom web application bisa 4–12 minggu tergantung scope dan jumlah fitur.',1),
('What''s the payment system?','Bagaimana sistem pembayarannya?','Generally 50% upfront as a deposit, 50% when the project is complete before handover. For large or long-term projects, it can be split per milestone. Payment via bank transfer or e-wallet.','Umumnya 50% di awal sebagai tanda jadi, 50% saat project selesai sebelum handover. Untuk project besar atau jangka panjang, bisa dicicil per milestone. Pembayaran via transfer bank atau e-wallet.',2),
('Can I request custom features or designs outside the package?','Apakah bisa request fitur atau desain custom di luar paket?','Yes. The packages above are a starting point — everything is adjustable. Tell me your needs first via a 15-min consultation, then I''ll create a more specific proposal with transparent pricing.','Bisa. Paket di atas adalah starting point — semua bisa disesuaikan. Ceritakan kebutuhan lu dulu lewat konsultasi 15 menit, nanti saya buatkan proposal yang lebih spesifik dengan harga yang transparan.',3),
('Is there a warranty after the project is complete?','Ada garansi setelah project selesai?','Yes. All projects come with a 30-day bug-fixing warranty after handover for bugs originating from my work — not due to content changes or third-party updates.','Ya. Semua project mendapat garansi bug fixing 30 hari setelah handover untuk bug yang bersumber dari pekerjaan saya — bukan karena perubahan konten atau update pihak ketiga.',4),
('Can you work alongside our internal team?','Bisa kerja bareng tim internal kami?','Absolutely. I''m used to joining as a contractor or extended team — following the team''s workflow, attending standups, and communicating via Slack/Notion/tools you already use.','Tentu. Saya terbiasa masuk sebagai contractor atau extended team — mengikuti workflow tim, hadir di standup, dan berkomunikasi lewat Slack/Notion/tools yang sudah lu pakai.',5);

-- ── long_term_services + pricing ──────────────────────────────────────────────

INSERT INTO long_term_services (id, sort_order, icon_name, name_en, name_id, description_en, description_id, details_en, details_id) VALUES
('dedicated-dev', 1, 'Users',
 'Dedicated Developer / Team Extension', 'Dedicated Developer / Team Extension',
 'Need an extra developer for a sprint or medium-term project? I can join as part of your team — remote, flexible, and communicative.',
 'Butuh developer tambahan untuk sprint atau proyek jangka menengah? Saya bisa masuk sebagai bagian dari tim lu — remote, flexible, dan komunikatif.',
 '["Part-time ~20 hours/week","Standup & sprint planning","Code review & pair programming","Flexible per module or per month"]',
 '["Part-time ~20 jam/minggu","Standup & sprint planning","Code review & pair programming","Fleksibel per modul atau per bulan"]');

INSERT INTO long_term_pricing (service_id, label_en, label_id, price, note_en, note_id, sort_order) VALUES
('dedicated-dev','Per Month','Per Bulan','Rp 6.000.000','Part-time ~20 hrs/week','Part-time ~20 jam/minggu',1),
('dedicated-dev','Per Feature / Task','Per Fitur / Task','Rp 500.000+','Based on hour estimate','Tergantung estimasi jam',2);

-- ── projects ──────────────────────────────────────────────────────────────────

INSERT INTO projects (id, sort_order, featured, category, title, year, client_en, client_id, description_en, description_id, challenge_en, challenge_id, result_en, result_id, tech, image_url, image_alt, live_url, is_confidential) VALUES
('siap', 1, TRUE, 'Web Application', 'Sistem Informasi Administrasi Publik', '2023',
 'Local Government Agency', 'Instansi Pemerintah Daerah',
 'A web-based citizen administration portal replacing manual queue processes at the office. Citizens can submit documents, check status, and receive notifications — without visiting in person.',
 'Portal layanan administrasi warga berbasis web yang menggantikan proses manual antri di kantor. Warga bisa ajukan dokumen, cek status, dan terima notifikasi — tanpa datang langsung.',
 'The old system was entirely manual and paper-based. Needed to migrate 5 years of historical data while training non-technical staff.',
 'Sistem lama sepenuhnya manual dan berbasis kertas. Butuh migrasi data histori 5 tahun sekaligus pelatihan staf non-teknis.',
 'Document processing time dropped from an average of 7 business days to 2. 1,200+ citizens registered in the first month.',
 'Waktu proses pengajuan turun dari rata-rata 7 hari kerja menjadi 2 hari. 1.200+ warga terdaftar di bulan pertama.',
 '["Laravel","Vue 3","PostgreSQL","NGINX","Redis","Tailwind CSS"]',
 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&h=560&fit=crop&auto=format',
 'Analytics dashboard', NULL, TRUE),

('warungku', 2, TRUE, 'Web Application', 'WarungKu — Platform E-Commerce UMKM', '2022',
 'Local Startup', 'Startup Lokal',
 'A marketplace exclusively for local SME products with multi-vendor features, inventory management, and local payment gateway integration (Midtrans). Built from MVP to production.',
 'Marketplace khusus produk UMKM lokal dengan fitur multi-vendor, manajemen stok, dan integrasi payment gateway lokal (Midtrans). Dibangun dari MVP hingga versi produksi.',
 'The team had no technical background. The entire process from product discovery, wireframes, to deployment was done iteratively with the founders.',
 'Tim tidak punya background teknis. Seluruh proses dari product discovery, wireframe, hingga deployment dikerjakan bersama founder secara iteratif.',
 'MVP launched in 10 weeks. 80+ vendors joined in the first month with Month 3 GMV reaching Rp 120 million.',
 'MVP diluncurkan dalam 10 minggu. 80+ vendor bergabung di bulan pertama dengan GMV bulan ketiga mencapai Rp 120 juta.',
 '["Laravel","Vue 3","MySQL","Redis","Midtrans API","Tailwind CSS","Docker"]',
 'https://images.unsplash.com/photo-1539278383962-a7774385fa02?w=900&h=560&fit=crop&auto=format',
 'E-commerce platform', '#', FALSE),

('analytics-dashboard', 3, FALSE, 'Web Application', 'Internal Analytics & Reporting Dashboard', '2023',
 'Retail Company (Confidential)', 'Perusahaan Retail (Confidential)',
 'A real-time internal dashboard for monitoring sales KPIs, inventory, and branch performance. Data sourced from 3 different systems integrated through a custom API layer.',
 'Dashboard internal real-time untuk monitoring KPI penjualan, stok, dan performa cabang. Data bersumber dari 3 sistem berbeda yang diintegrasikan lewat API layer custom.',
 'Three data sources with different formats and unsynchronized update frequencies. Needed a lightweight yet reliable data pipeline architecture.',
 'Tiga sumber data dengan format berbeda dan update frekuensi yang tidak sinkron. Butuh arsitektur data pipeline yang ringan namun reliable.',
 'Management team can see consolidated reports in seconds — previously took 2 hours of manual compilation each morning.',
 'Tim manajemen bisa lihat laporan konsolidasi dalam hitungan detik — sebelumnya butuh 2 jam rekap manual tiap pagi.',
 '["React","Node.js","PostgreSQL","Redis","Chart.js","REST API"]',
 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=900&h=560&fit=crop&auto=format',
 'Real-time analytics dashboard', NULL, TRUE),

('orderin', 4, FALSE, 'Web Application', 'OrderIn — Sistem Pemesanan Restoran', '2021',
 'Restaurant Chain (5 branches)', 'Jaringan Restoran (5 cabang)',
 'A web-based online ordering system for dine-in and takeaway customers. Integrated with the kitchen via a real-time kitchen display system (KDS).',
 'Sistem pemesanan online berbasis web untuk pelanggan meja dan takeaway. Terintegrasi dengan dapur melalui tampilan kitchen display system (KDS) real-time.',
 'Internet connection at some branches was unstable. Needed an offline-first mechanism so transactions wouldn''t be lost when the connection dropped.',
 'Koneksi internet di beberapa cabang tidak stabil. Harus ada mekanisme offline-first agar transaksi tidak hilang saat koneksi putus.',
 'Used at 5 branches with an average of 300+ transactions/day. Zero data loss in 18 months of operation.',
 'Digunakan di 5 cabang dengan rata-rata 300+ transaksi/hari. Zero data loss selama 18 bulan operasional.',
 '["Laravel","Vue 3","MySQL","Pusher","PWA","Tailwind CSS"]',
 'https://images.unsplash.com/photo-1556742205-e10c9486e506?w=900&h=560&fit=crop&auto=format',
 'Restaurant ordering system', '#', FALSE),

('compro-agency', 5, FALSE, 'Website', 'Company Profile — Design Agency', '2024',
 'Creative Studio', 'Creative Studio',
 'Modern company profile website for a design studio with an interactive portfolio, smooth transition animations, and high performance. Optimized for a strong first impression.',
 'Website company profile modern untuk studio desain dengan portofolio interaktif, animasi transisi halus, dan performa tinggi. Dioptimasi untuk kesan pertama yang kuat.',
 'The client had high visual expectations with references from international studios. Had to balance aesthetics with page speed.',
 'Klien punya ekspektasi visual tinggi dengan referensi dari studio-studio internasional. Harus balance antara estetika dan page speed.',
 'Lighthouse score 95+. Bounce rate dropped 40% vs. old website. Client received 3 new inquiries from the website in the first week.',
 'Lighthouse score 95+. Bounce rate turun 40% dibanding website lama. Klien mendapat 3 inquiry baru dari website di minggu pertama.',
 '["Next.js","Tailwind CSS","Framer Motion","Sanity CMS","Vercel"]',
 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&h=560&fit=crop&auto=format',
 'Company profile website', '#', FALSE),

('vps-migration', 6, FALSE, 'DevOps', 'Migrasi & Hardening Infrastruktur VPS', '2022',
 'Local E-Commerce (Confidential)', 'E-Commerce Lokal (Confidential)',
 'Migration of 12 websites and 4 web applications from shared cPanel to 2 separate VPSes with load balancing, SSL automation, and scheduled backup systems.',
 'Migrasi 12 website dan 4 aplikasi web dari shared cPanel ke 2 VPS terpisah dengan load balancing, SSL automation, dan sistem backup terjadwal.',
 'Total downtime had to be under 30 minutes for all properties. Some applications used old PHP versions not directly compatible.',
 'Total downtime harus di bawah 30 menit untuk semua properti. Beberapa aplikasi menggunakan PHP versi lama yang tidak kompatibel langsung.',
 'Actual total downtime: 18 minutes. Hosting costs dropped 60%. Average response time improved 3x after migration.',
 'Total downtime aktual: 18 menit. Biaya hosting turun 60%. Response time rata-rata meningkat 3x lipat setelah migrasi.',
 '["Ubuntu 22.04","NGINX","Caddy","Docker","Certbot","UFW","Fail2Ban","Bash"]',
 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&h=560&fit=crop&auto=format',
 'Server infrastructure', NULL, TRUE);

-- ── testimonials ──────────────────────────────────────────────────────────────

INSERT INTO testimonials (sort_order, name, role_en, role_id, avatar_initials, rating, quote_en, quote_id) VALUES
(1, 'Rizky Firmansyah', 'Co-founder, WarungKu', 'Co-founder, WarungKu', 'RF', 5,
 'Andri joined us when we were still sketching wireframes on paper. Within 10 weeks we had a real product live with 80+ vendors. He doesn''t just write code — he thinks about the business problem first.',
 'Andri masuk waktu kami masih sketsa wireframe di kertas. Dalam 10 minggu kami punya produk live dengan 80+ vendor. Dia tidak sekadar nulis kode — dia mikirin masalah bisnis duluan.'),
(2, 'Dra. Siti Rahayu, M.Si', 'Head of Public Services Division, Local Government', 'Kepala Divisi Layanan Publik, Pemerintah Daerah', 'SR', 5,
 'We were worried that a digital system would be too complicated for our staff. Andri took the time to train our team and simplified flows we didn''t even realize were unnecessarily complex. The result exceeded expectations.',
 'Kami khawatir sistem digital akan terlalu rumit untuk staf kami. Andri meluangkan waktu melatih tim dan menyederhanakan alur yang ternyata tidak perlu serumit itu. Hasilnya melebihi ekspektasi.'),
(3, 'Bagas Wicaksono', 'CTO, Digital Agency', 'CTO, Digital Agency', 'BW', 5,
 'We brought Andri in as team extension for a critical sprint. His code quality, communication, and ability to ramp up fast on our existing codebase made him feel like a permanent member of the team.',
 'Kami hire Andri sebagai team extension untuk sprint kritis. Kualitas kode, komunikasi, dan kemampuannya ramp up cepat di codebase kami membuatnya terasa seperti anggota tim tetap.');

-- ── experiences ───────────────────────────────────────────────────────────────

INSERT INTO experiences (sort_order, company, role_en, role_id, employment_type, period, duration_en, duration_id, location, is_current, summary_en, summary_id, highlights_en, highlights_id, tech) VALUES
(1, 'Freelance & Independent Consultant',
 'Fullstack Web Developer & Technical Consultant', 'Fullstack Web Developer & Konsultan Teknis',
 'Freelance', '2018 – Sekarang', '7 years', '7 tahun', 'Remote, Jakarta', TRUE,
 'Handling web development projects and technical consulting for clients across various industries: startups, SMEs, digital agencies, and government agencies.',
 'Mengerjakan project web development dan konsultasi teknis untuk klien dari berbagai industri: startup, UMKM, agency digital, hingga instansi pemerintah.',
 '["Handled 40+ projects for Indonesian and international clients","Built internal management systems for local government agencies","Helped 3 local startups build MVP from scratch to launch","Migrated dozens of websites from shared hosting to VPS","Served as technical advisor for non-technical teams in stack decisions"]',
 '["Menangani 40+ project untuk klien Indonesia dan internasional","Membangun sistem manajemen internal untuk instansi pemerintah daerah","Membantu 3 startup lokal membangun MVP dari nol hingga launch","Migrasi infrastruktur puluhan website dari shared hosting ke VPS","Menjadi technical advisor untuk tim non-teknis dalam pengambilan keputusan stack"]',
 '["Laravel","Vue 3","React","Node.js","PostgreSQL","Docker","NGINX","Tailwind CSS"]'),

(2, 'PT Solusi Digital Nusantara',
 'Senior Fullstack Developer', 'Senior Fullstack Developer',
 'Full-time', '2015 – 2018', '3 years', '3 tahun', 'Jakarta', FALSE,
 'Joined as senior developer at a software house serving corporate clients. Led development of several ERP system modules and internal portals.',
 'Bergabung sebagai senior developer di perusahaan software house yang melayani klien korporat. Memimpin pengembangan beberapa modul sistem ERP dan portal internal.',
 '["Lead developer for a web-based ERP system used by 200+ employees","Built real-time financial reporting module integrated with third-party APIs","Mentored 3 junior developers in Laravel and Vue best practices","Refactored legacy plain PHP codebase to a more maintainable MVC architecture","Reduced main dashboard page load time from 8 seconds to under 1.5 seconds"]',
 '["Lead developer untuk sistem ERP berbasis web yang digunakan 200+ karyawan","Membangun modul laporan keuangan real-time terintegrasi dengan API pihak ketiga","Mentoring 3 junior developer dalam best practices Laravel dan Vue","Refactor legacy codebase PHP murni ke arsitektur MVC yang lebih maintainable","Reduksi waktu load halaman dashboard utama dari 8 detik ke under 1.5 detik"]',
 '["Laravel","Vue.js","jQuery","MySQL","Redis","Apache","Bootstrap"]'),

(3, 'CV Kreasi Media Digital',
 'Web Developer', 'Web Developer',
 'Full-time', '2012 – 2015', '3 years', '3 tahun', 'Jakarta', FALSE,
 'Worked at a web development agency focused on SME and medium-scale clients. Fully responsible for front-end and back-end development from brief to handover.',
 'Bekerja di agency web development yang fokus pada klien UMKM dan skala menengah. Bertanggung jawab penuh atas pengembangan front-end dan back-end project dari brief hingga handover.',
 '["Built 30+ company profile and e-commerce websites for SME clients","Developed an online ordering system for a local food business","First to implement a Git workflow in a team that previously had no version control","Improved average project PageSpeed score from 45 to 80+"]',
 '["Membangun 30+ website company profile dan e-commerce untuk klien UMKM","Mengembangkan sistem pemesanan online untuk usaha kuliner lokal","Pertama kali mengimplementasikan workflow Git di tim yang sebelumnya tanpa version control","Meningkatkan PageSpeed score rata-rata project dari 45 ke 80+"]',
 '["PHP","CodeIgniter","WordPress","MySQL","JavaScript","jQuery","CSS3"]'),

(4, 'PT Infokom Elektrindo',
 'Junior Web Developer', 'Junior Web Developer',
 'Full-time', '2009 – 2012', '3 years', '3 tahun', 'Jakarta', FALSE,
 'My first position as a professional developer after graduating. Worked at an IT company serving enterprise clients, mainly in telecommunications and banking.',
 'Posisi pertama saya sebagai developer profesional setelah lulus kuliah. Bekerja di perusahaan IT yang melayani klien enterprise, terutama di sektor telekomunikasi dan perbankan.',
 '["Developed and maintained internal portals for 3 banking clients","Involved in a team developing a web-based helpdesk ticketing system","Learned enterprise web security standards (encryption, audit logs, session management)","First experience working in a formal SDLC methodology with a 10+ person team"]',
 '["Mengembangkan dan memaintain portal internal untuk 3 klien perbankan","Terlibat dalam tim pengembangan sistem ticketing helpdesk berbasis web","Belajar standar keamanan web di lingkungan enterprise (enkripsi, audit log, session management)","Pertama kali bekerja dalam metodologi SDLC formal dengan tim 10+ orang"]',
 '["PHP","MySQL","HTML","CSS","JavaScript","Dreamweaver","SVN"]');
