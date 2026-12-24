---
order: 3
popular: false
featured: true
icon: Server
name:
  en: "Server Migration & Setup"
  id: "Migrasi Server & Setup"
description:
  en: "Move from cPanel to VPS, setup NGINX/Caddy, SSL, and proper deployment configuration."
  id: "Pindah dari cPanel ke VPS, setup NGINX/Caddy, SSL, dan konfigurasi deployment yang benar."
duration: "2–5 hari kerja"
price: "Mulai Rp 1.750.000"
tagline:
  en: "Move from shared hosting to VPS with zero drama and minimal downtime."
  id: "Pindah dari shared hosting ke VPS tanpa downtime, tanpa drama."
longDescription:
  en: "Many businesses are stuck on cPanel because they fear the complex migration process. But with the right VPS setup, you get a much faster, more secure server at a more cost-efficient price long-term. I handle end-to-end: from auditing the old environment, setting up the new VPS, migrating data, to a smooth DNS cutover."
  id: "Banyak bisnis stuck di cPanel karena takut proses migrasi yang ribet. Padahal dengan setup VPS yang benar, lu dapat server yang jauh lebih cepat, lebih aman, dan biaya lebih efisien jangka panjang. Saya handle end-to-end: dari audit environment lama, setup VPS baru, migrasi data, sampai DNS cutover yang mulus."
includes:
  en:
    - "Audit existing environment (cPanel / old hosting)"
    - "New VPS setup (Ubuntu/Debian)"
    - "Web server configuration (NGINX or Caddy)"
    - "SSL/TLS setup with auto-renewal"
    - "PHP, MySQL/MariaDB, or required stack configuration"
    - "Database & files migration"
    - "DNS cutover with minimal downtime"
    - "Basic firewall setup (UFW / Fail2Ban)"
    - "Basic monitoring (UptimeRobot or similar)"
  id:
    - "Audit environment existing (cPanel / hosting lama)"
    - "Setup VPS baru (Ubuntu/Debian)"
    - "Konfigurasi web server (NGINX atau Caddy)"
    - "Setup SSL/TLS dengan auto-renewal"
    - "Konfigurasi PHP, MySQL/MariaDB, atau stack yang dibutuhkan"
    - "Migrasi database & files"
    - "DNS cutover dengan minimal downtime"
    - "Setup basic firewall (UFW / Fail2Ban)"
    - "Monitoring dasar (UptimeRobot atau sejenis)"
suitable:
  en:
    - "Websites starting to slow down on shared hosting"
    - "Apps needing full control over server environment"
    - "Businesses wanting long-term hosting cost efficiency"
    - "Teams wanting to learn VPS management going forward"
  id:
    - "Website yang sudah mulai lambat di shared hosting"
    - "Aplikasi yang butuh kontrol penuh atas server environment"
    - "Bisnis yang mau efisiensi biaya hosting jangka panjang"
    - "Tim yang mau belajar manage VPS sendiri ke depannya"
deliverables:
  en:
    - "VPS configured & live"
    - "Server setup documentation (services, ports, config locations)"
    - "SSH access + organized credentials"
    - "Routine maintenance checklist"
  id:
    - "VPS configured & live"
    - "Dokumentasi setup server (service, port, lokasi config)"
    - "Akses SSH + credential terorganisir"
    - "Checklist maintenance rutin"
process:
  - step: "01"
    title:
      en: "Audit & Planning"
      id: "Audit & Planning"
    description:
      en: "Review old environment: what apps are running, dependencies, database size, and potential compatibility issues."
      id: "Review environment lama: aplikasi apa yang jalan, dependencies, database size, dan potensi masalah kompatibilitas."
  - step: "02"
    title:
      en: "New VPS Setup"
      id: "Setup VPS Baru"
    description:
      en: "Server provisioning, basic hardening, install required stack, and web server configuration."
      id: "Provisioning server, hardening dasar, install stack yang dibutuhkan, dan konfigurasi web server."
  - step: "03"
    title:
      en: "Staging Migration"
      id: "Staging Migration"
    description:
      en: "App and data moved to new VPS, fully tested before DNS is moved."
      id: "Aplikasi dan data dipindah ke VPS baru, ditest lengkap sebelum DNS dipindah."
  - step: "04"
    title:
      en: "DNS Cutover"
      id: "DNS Cutover"
    description:
      en: "Pointing domain to new server with low TTL to minimize downtime. Active monitoring for the first 24 hours."
      id: "Pointing domain ke server baru dengan TTL rendah untuk minimize downtime. Monitoring aktif selama 24 jam pertama."
  - step: "05"
    title:
      en: "Handover & Documentation"
      id: "Handover & Dokumentasi"
    description:
      en: "Access handover, setup documentation, and explanation of basic VPS maintenance."
      id: "Serah terima akses, dokumentasi setup, dan penjelasan cara basic maintenance VPS."
pricing:
  - label:
      en: "Migration of 1 website / app"
      id: "Migrasi 1 website / aplikasi"
    price: "Rp 1.750.000"
    note:
      en: "cPanel to VPS, standard stack"
      id: "cPanel ke VPS, standard stack"
  - label:
      en: "Multiple site migration"
      id: "Migrasi multiple sites"
    price: "Rp 2.500.000+"
    note:
      en: "Depends on quantity and complexity"
      id: "Tergantung jumlah dan kompleksitas"
  - label:
      en: "VPS setup from scratch (no migration)"
      id: "Setup VPS from scratch (tanpa migrasi)"
    price: "Rp 1.250.000"
    note:
      en: "For new servers / initial deployment"
      id: "Untuk server baru / deployment awal"
faqs:
  - q:
      en: "Which VPS provider is recommended?"
      id: "VPS provider mana yang direkomendasikan?"
    a:
      en: "DigitalOcean, Vultr, Hetzner, or IDCloudHost for local. I can help choose the right spec for your budget and traffic."
      id: "DigitalOcean, Vultr, Hetzner, atau IDCloudHost untuk lokal. Saya bisa bantu pilih spec yang sesuai budget dan traffic."
  - q:
      en: "Is there a downtime risk during migration?"
      id: "Apakah ada risiko downtime saat migrasi?"
    a:
      en: "Downtime is kept minimal (usually < 30 minutes during DNS cutover). The process is carefully planned outside peak hours."
      id: "Downtime diusahakan minimal (biasanya < 30 menit saat DNS cutover). Prosesnya diplan matang di luar jam sibuk."
  - q:
      en: "I don't know Linux — can I still manage it myself?"
      id: "Saya tidak ngerti Linux, apakah bisa tetap manage sendiri?"
    a:
      en: "After handover, I'll explain the basic commands you need to know. For peace of mind, connect to the Maintenance & Retainer package."
      id: "Setelah handover, saya jelaskan perintah dasar yang perlu lu tahu. Kalau mau lebih tenang, sambung ke paket Maintenance & Retainer."
---
