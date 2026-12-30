---
order: 3
popular: false
featured: true
icon: Server
name:
  en: "Server Migration & Setup"
  id: "Migrasi Server & Setup"
description:
  en: "Move from cPanel to a VPS, with NGINX, SSL, and deployment configured properly."
  id: "Pindah dari cPanel ke VPS, lengkap dengan setup NGINX, SSL, dan konfigurasi deployment yang benar."
duration: 
  en: "2-5 working days"
  id: "2-5 hari kerja"
price: 
  en: "Start from Rp 1.750.000"
  id: "Mulai Rp 1.750.000"
tagline:
  en: "Move from shared hosting to a VPS with as little downtime as possible."
  id: "Pindah dari shared hosting ke VPS dengan downtime seminimal mungkin."
longDescription:
  en: "Many businesses stay on cPanel because the migration sounds risky. With a properly configured VPS, though, you get a faster, more secure server at a lower cost over time. I take it end to end: auditing the old environment, setting up the new VPS, moving the data, and handling the DNS cutover."
  id: "Banyak bisnis bertahan di cPanel karena khawatir proses migrasinya ribet. Padahal dengan setup VPS yang benar, Anda mendapat server yang lebih cepat, lebih aman, dan lebih hemat biaya dalam jangka panjang. Saya kerjakan dari awal sampai akhir: audit environment lama, setup VPS baru, migrasi data, sampai DNS cutover yang mulus."
includes:
  en:
    - "Audit of the existing environment (cPanel or old hosting)"
    - "New VPS setup (Ubuntu/Debian)"
    - "Web server configuration (NGINX or Apache)"
    - "SSL/TLS setup with auto-renewal"
    - "PHP, MySQL/MariaDB, or the stack you need"
    - "Database and file migration"
    - "DNS cutover with minimal downtime"
    - "Basic firewall setup (UFW / Fail2Ban)"
    - "Basic monitoring (UptimeRobot or similar)"
  id:
    - "Audit environment lama (cPanel atau hosting lama)"
    - "Setup VPS baru (Ubuntu/Debian)"
    - "Konfigurasi web server (NGINX atau Apache)"
    - "Setup SSL/TLS dengan auto-renewal"
    - "Konfigurasi PHP, MySQL/MariaDB, atau stack yang dibutuhkan"
    - "Migrasi database dan file"
    - "DNS cutover dengan downtime minimal"
    - "Setup firewall dasar (UFW / Fail2Ban)"
    - "Monitoring dasar (UptimeRobot atau sejenis)"
suitable:
  en:
    - "Sites starting to feel slow on shared hosting"
    - "Apps that need full control over the server environment"
    - "Businesses that want lower hosting costs in the long run"
    - "Teams that want to learn to manage the VPS themselves"
  id:
    - "Website yang mulai terasa lambat di shared hosting"
    - "Aplikasi yang butuh kontrol penuh atas server environment"
    - "Bisnis yang menginginkan biaya hosting lebih hemat jangka panjang"
    - "Tim yang ingin belajar mengelola VPS-nya sendiri"
deliverables:
  en:
    - "VPS configured and live"
    - "Server setup documentation (services, ports, config locations)"
    - "SSH access and organized credentials"
    - "Routine maintenance checklist"
  id:
    - "VPS terkonfigurasi dan live"
    - "Dokumentasi setup server (service, port, lokasi config)"
    - "Akses SSH dan credential yang terorganisir"
    - "Checklist maintenance rutin"
process:
  - step: "01"
    title:
      en: "Audit & Planning"
      id: "Audit & Planning"
    description:
      en: "I review the old environment: which apps run there, their dependencies, database size, and any compatibility issues to watch for."
      id: "Saya review environment lama: aplikasi apa yang berjalan, dependency-nya, ukuran database, dan potensi masalah kompatibilitas."
  - step: "02"
    title:
      en: "New VPS Setup"
      id: "Setup VPS Baru"
    description:
      en: "Server provisioning, basic hardening, installing the required stack, and configuring the web server."
      id: "Provisioning server, hardening dasar, install stack yang dibutuhkan, dan konfigurasi web server."
  - step: "03"
    title:
      en: "Staging Migration"
      id: "Staging Migration"
    description:
      en: "The app and its data move to the new VPS and get fully tested before DNS is touched."
      id: "Aplikasi dan datanya dipindah ke VPS baru, lalu diuji menyeluruh sebelum DNS diubah."
  - step: "04"
    title:
      en: "DNS Cutover"
      id: "DNS Cutover"
    description:
      en: "The domain points to the new server with a low TTL to keep downtime short. I keep an eye on it for the first 24 hours."
      id: "Domain diarahkan ke server baru dengan TTL rendah agar downtime singkat. Saya pantau selama 24 jam pertama."
  - step: "05"
    title:
      en: "Handover & Documentation"
      id: "Handover & Dokumentasi"
    description:
      en: "Access is handed over, setup is documented, and I walk you through basic VPS maintenance."
      id: "Serah terima akses, dokumentasi setup, dan penjelasan cara maintenance VPS dasar."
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
      id: "Migrasi beberapa situs"
    price: "Rp 2.500.000+"
    note:
      en: "Depends on quantity and complexity"
      id: "Tergantung jumlah dan kompleksitas"
  - label:
      en: "VPS setup from scratch (no migration)"
      id: "Setup VPS from scratch (tanpa migrasi)"
    price: "Rp 1.250.000"
    note:
      en: "For new servers or an initial deployment"
      id: "Untuk server baru atau deployment awal"
faqs:
  - q:
      en: "Is there a downtime risk during migration?"
      id: "Apakah ada risiko downtime saat migrasi?"
    a:
      en: "Downtime is kept minimal, usually under 30 minutes during the DNS cutover. The work is planned carefully outside peak hours."
      id: "Downtime diusahakan minimal, biasanya di bawah 30 menit saat DNS cutover. Semuanya direncanakan di luar jam sibuk."
  - q:
      en: "I don't know Linux. Can I still manage it myself?"
      id: "Saya tidak paham Linux, apakah tetap bisa mengelolanya sendiri?"
    a:
      en: "After handover I'll explain the basic commands you need. If you'd rather not think about it, connect to the Maintenance & Retainer package."
      id: "Setelah handover saya jelaskan perintah dasar yang perlu Anda tahu. Kalau ingin lebih tenang, sambungkan ke paket Maintenance & Retainer."
---
