/* =====================================================================
   MODEL — the data and state of the app. Never touches the DOM.
   Edit your content here: featured projects, skills, image overrides.
   ===================================================================== */

const Model = {

  githubUser: "fathirramadhan-web",

  // Where the contact form delivers (via formsubmit.co relay)
  contactEmail: "fathirhidayahramadhan@gmail.com",

  // App state (read/written by the Controller, displayed by the View)
  state: {
    screen: "home",        // which screen is showing
    menuIndex: 0,          // selected item on the home menu
    reposLoaded: false,
    skillsBuilt: false,
    certsBuilt: false,
  },

  // ---- Featured projects (hand-written, shown above the GitHub feed) ----
  featured: [
    {
      title: "TARA — Android Test Automation",
      tag: "Rust · Appium 2", color: "#dea584",
      url: "https://github.com/fathirramadhan-web/Tara", cta: "View on GitHub →",
      desc: "Rust (Tokio, Axum, embedded SQLite) + React 19 Appium 2 Android automation command center and CLI. Features live XML/WebView inspector (roxmltree), Virtual Android Simulator, HTML/JUnit/Allure reports, and Moneyku E2E validation (6/6 suites in 41.46s, 16 defects surfaced).",
    },
    {
      title: "AVIA — AI Affiliate Video Studio",
      tag: "Rust · Remotion", color: "#dea584",
      url: "https://github.com/fathirramadhan-web/avia", cta: "View on GitHub →",
      desc: "AI affiliate video intelligence and production studio (Rust Axum, Tokio, SQLx, 22-table PostgreSQL) automating 15-pt research, 14-format scripting, Indonesian TTS, and Remotion v4 9:16 rendering with AES-256-GCM encryption and human-in-the-loop approval.",
    },
    {
      title: "GasKarir — AI Career Prep Suite",
      tag: "Next.js · Supabase", color: "#3178c6",
      url: "https://github.com/fathirramadhan-web/Gaskarir", cta: "View on GitHub →",
      desc: "Next.js 16 + React 19 + TypeScript (strict) + Supabase (16 RLS tables) AI career platform with ATS CV analyzer, LaTeX/DOCX CV builder, TTS/STT mock interviews, 142-item Assessment Prep, JobSpy tracker, OpenRouter/Gemini fallback, double-submit CSRF, Upstash Redis rate limiting, Zod v4, and Vitest.",
    },
    {
      title: "Rameen — Japanese & JLPT App",
      tag: "Flutter · Rust FFI", color: "#00B4AB",
      url: "https://github.com/fathirramadhan-web/Rameen", cta: "View on GitHub →",
      desc: "Offline Japanese & JLPT (N5–N1) mastery app (Flutter, Dart, Rust FFI rameen_core, optional Gemini) with Rust SM-2 spaced repetition, cross-script fuzzy search, 180-pt scaled mock exams, arcade games, and dual-mode AI roleplay tutor.",
    },
    {
      title: "Kapibrew — Pomodoro & 2.5D Studio",
      tag: "Flutter · Rust FFI", color: "#00B4AB",
      url: "https://github.com/fathirramadhan-web/kapibrew", cta: "View on GitHub →",
      desc: "Offline-first Pomodoro, matcha bakery & 2.5D room studio (Flutter, Dart, Rust FFI kapibrew_core, Kotlin UsageStatsManager) with native Android Deep Focus app blocking, procedural 10-track Rust WAV ambient mixer, and heatmap analytics.",
    },
    {
      title: "SakuLink — Offline Link Organizer",
      tag: "Flutter · Rust FFI", color: "#00B4AB",
      url: "https://github.com/fathirramadhan-web/sakulink", cta: "View on GitHub →",
      desc: "Offline link organizer & desk companion (Flutter, Dart, Rust FFI sakulink_core with 21 C-ABI exports, Kotlin ACTION_SEND/SAF/AudioTrack) featuring atomic JSON storage, canonical URL deduplication, bounded OpenGraph scraping, and an 8-mood Canvas mascot.",
    },
    {
      title: "Sepurku — KRL & GAPEKA Assistant",
      tag: "Flutter · Rust FFI", color: "#00B4AB",
      url: "https://github.com/fathirramadhan-web/Sepurku", cta: "View on GitHub →",
      desc: "Indonesian rail travel assistant for KRL Commuter Line & Intercity GAPEKA (Flutter, Dart, Rust FFI sepurku_core, flutter_map, Supabase) with 237 stations / 175 services, live interpolated corridor maps, and GPS Anti-Bablas arrival alerts.",
    },
    {
      title: "Moneyku — Finance & Moku AI",
      tag: "Flutter · Rust FFI", color: "#00B4AB",
      url: "https://github.com/fathirramadhan-web/Moneyku", cta: "View on GitHub →",
      desc: "Offline-first personal, couple, and business finance tracker (Flutter, Dart, Rust FFI moneyku_core, <10 MB split-ABI APK) with 5-pillar health scoring, multi-workspace approvals, receipt OCR text parser, and local Moku AI Q&A.",
    },
    {
      title: "RINA — Desktop SSH Client",
      tag: "Rust · Tauri 2", color: "#dea584",
      url: "https://github.com/fathirramadhan-web/rina", cta: "View on GitHub →",
      desc: "Cross-platform SSH desktop client pairing a 4-crate Rust workspace (Tauri 2, russh, rusqlite, Axum) with React 19 + xterm.js WebGL. Supports split PTY sessions, SFTP transfers, port forwarding, and an Argon2id + XChaCha20-Poly1305 zero-knowledge vault.",
    },
    {
      title: "Pdfin — Offline PDF & Image Studio",
      tag: "Rust · Android", color: "#dea584",
      url: "https://github.com/fathirramadhan-web/Pdfin", cta: "View on GitHub →",
      desc: "100% offline PDF & image studio for Android WebView (JNI) and desktop web powered by a Rust Axum/Tokio engine and Material 3 SPA. Packs 30 chained tools (merge, split, compress, OCR, sign, protect, Office/HTML/MD conversion), built-in viewer, and IndexedDB vault.",
    },
    {
      title: "Unscroll — Doomscroll Blocker",
      tag: "Flutter · Rust FFI", color: "#00B4AB",
      url: "https://github.com/fathirramadhan-web/unscroll", cta: "View on GitHub →",
      desc: "100% offline Android doomscroll blocker (Flutter, Riverpod, Rust FFI unscroll_core, Kotlin AccessibilityService) targeting short-video feeds on Reels, Shorts, TikTok, and X with SHA-256 rewatch deduplication, Mood Engine, and Check-in / Hard Block overlays.",
    },
    {
      title: "Clipperin — AI Video Studio & MCP",
      tag: "Python · FastAPI", color: "#3572A5",
      url: "https://github.com/fathirramadhan-web/clipperin", cta: "View on GitHub →",
      desc: "Local AI video clipping studio & media downloader (Python, FastAPI, Whisper, FFmpeg, yt-dlp) for YouTube, Reels, and TikTok featuring LLM moment ranking (OpenAI/Gemini with heuristic fallback), face-detect dynamic zoom, auto-subtitles, and an MCP stdio server.",
    },
  ],

  // Repos already shown in "featured" or non-project repos get hidden from the GitHub feed
  featuredRepoNames: [
    "Tara",
    "avia",
    "Gaskarir",
    "Rameen",
    "kapibrew",
    "sakulink",
    "Sepurku",
    "Moneyku",
    "rina",
    "Pdfin",
    "unscroll",
    "clipperin",
    "fathirramadhan-web",
    "tes",
    "Troopers",
    "Riana",
    "monitor-lco",
    "Monitoring-LCO",
    "lco-monitor",
  ],

  // Shown if the GitHub API can't be reached
  fallbackRepos: [
    {
      name: "vera", language: "Dart", stargazers_count: 0,
      html_url: "https://github.com/fathirramadhan-web/vera",
      description: "VERA — Offline-first vehicle expense, maintenance, fuel & odometer assistant (Flutter + 18-table Rust SQLite FFI + ML Kit OCR).",
    },
    {
      name: "MIRA", language: "Python", stargazers_count: 0,
      html_url: "https://github.com/fathirramadhan-web/MIRA",
      description: "Markdown Ingest Read Arrange — offline Windows desktop app turning PDFs, Office docs, OCR scans, audio & YouTube into Markdown.",
    },
    {
      name: "DEWI", language: "TypeScript", stargazers_count: 0,
      html_url: "https://github.com/fathirramadhan-web/DEWI",
      description: "Demo Engine for Web Interaction — Playwright + CDP screencast engine for 1080p60 narrated web app walkthroughs.",
    },
    {
      name: "browser-qa-agent", language: "Python", stargazers_count: 0,
      html_url: "https://github.com/fathirramadhan-web/browser-qa-agent",
      description: "Autonomous E2E browser QA agent exploring live web apps and generating severity-ranked Markdown defect reports with screenshots.",
    },
    {
      name: "SubLive", language: "JavaScript", stargazers_count: 0,
      html_url: "https://github.com/fathirramadhan-web/SubLive",
      description: "Zero-backend PWA running Whisper via Transformers.js in Web Workers for real-time local & tab-audio .srt subtitles.",
    },
    {
      name: "Aksaraku", language: "TypeScript", stargazers_count: 0,
      html_url: "https://github.com/fathirramadhan-web/Aksaraku",
      description: "Medium-style poetry & writing platform (Next.js App Router, React 19, TypeScript, GSAP) with JSON file store.",
    },
    {
      name: "fraud-detection", language: "Python", stargazers_count: 0,
      html_url: "https://github.com/fathirramadhan-web/fraud-detection",
      description: "Credit card fraud detection: LogReg, Random Forest, Isolation Forest & Optuna-tuned XGBoost with SHAP & Streamlit UI.",
    },
    {
      name: "house-price-prediction", language: "Python", stargazers_count: 0,
      html_url: "https://github.com/fathirramadhan-web/house-price-prediction",
      description: "Jakarta house price prediction — Optuna XGBoost regression, SHAP diagnostics, FastAPI + Streamlit.",
    },
    {
      name: "telco-churn-prediction", language: "Python", stargazers_count: 0,
      html_url: "https://github.com/fathirramadhan-web/telco-churn-prediction",
      description: "Telco customer churn prediction: EDA, baseline + Optuna tuning, SHAP explainability & Streamlit UI.",
    },
    {
      name: "frenbot", language: "Python", stargazers_count: 0,
      html_url: "https://github.com/fathirramadhan-web/frenbot",
      description: "Smartfren account automation across Telegram Bot, Terminal CLI, and MCP Server with OTP session caching.",
    },
    {
      name: "FindMyJob", language: "Python", stargazers_count: 0,
      html_url: "https://github.com/fathirramadhan-web/FindMyJob",
      description: "CV-driven job discovery & relevance scoring pipeline with Playwright crawling and Google Sheets/Excel sync.",
    },
    {
      name: "Simaset", language: "HTML", stargazers_count: 0,
      html_url: "https://github.com/fathirramadhan-web/Simaset",
      description: "SIMASET — Laravel 10 + MySQL asset management system for Diskominfo Kabupaten Cirebon.",
    },
    {
      name: "portfolio", language: "CSS", stargazers_count: 0,
      html_url: "https://github.com/fathirramadhan-web/portfolio",
      description: "Persona 5-inspired interactive web portfolio built with vanilla MVC JavaScript & GitHub API.",
    },
  ],

  // Optional thumbnail overrides: repo name → image path.
  // Anything not listed is looked up at assets/projects/<RepoName>.png
  projectImages: {
    // "DownloadGuard": "assets/projects/downloadguard.png",
  },

  langColors: {
    JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5",
    PHP: "#4F5D95", CSS: "#663399", HTML: "#e34c26",
    Dart: "#00B4AB", Rust: "#dea584",
    "Jupyter Notebook": "#DA5B0B", MATLAB: "#e16737", Java: "#b07219", C: "#555", "C++": "#f34b7d",
  },

  // ---- Skills screen ----
  skills: [
    { group: "AI · LLM · ML · Agents", items: [
      ["LLM & Hybrid RAG (FastEmbed + BM25)", 88],
      ["MCP Servers & Multi-Provider Fallback", 86],
      ["Autonomous Agents · Playwright · CDP", 87],
      ["Machine Learning · Scikit-learn · XGBoost", 85],
      ["Optuna Tuning · SHAP Explainability", 82],
      ["Whisper · Remotion v4 · FFmpeg", 84],
    ]},
    { group: "Systems · Mobile · Full-Stack", items: [
      ["Rust (Axum · Tokio · Tauri 2 · FFI · SQLite)", 86],
      ["Flutter · Dart · Kotlin Android Bridges", 85],
      ["Next.js 16 · React 19 · TypeScript · JS", 88],
      ["Python · FastAPI · PHP · Laravel 10", 86],
      ["PostgreSQL (Supabase) · SQLite · MySQL", 85],
      ["Docker · Zod v4 · Upstash Redis", 82],
    ]},
    { group: "QA Automation & Tooling", items: [
      ["Appium 2 (UiAutomator2) · ADB", 86],
      ["Playwright · pytest · Vitest", 85],
      ["Live XML/WebView Inspection · JUnit/Allure", 84],
      ["Manual FUT · Test Case Design & Bug Triage", 90],
      ["Git & GitHub · Worktrees · CI/CD", 86],
    ]},
    { group: "Soft Skills", items: [
      ["Communication & Teamwork", 88],
      ["Attention to Detail", 90],
      ["Documentation & Reporting", 88],
      ["Time Management", 85],
      ["Eagerness to Learn", 92],
    ]},
  ],

  // ---- Certificates screen ----
  certificates: [
    {
      title: "Memulai Pemrograman dengan Python",
      issuer: "Dicoding Indonesia",
      date: "Apr 2024",
      color: "#3178c6",
      url: "https://dicoding.com/certificates/RVZKR4YE4PD5",
    },
    {
      title: "Belajar Dasar Visualisasi Data",
      issuer: "Dicoding Indonesia",
      date: "Apr 2024",
      color: "#f1e05a",
      url: "https://dicoding.com/certificates/QLZ97800DP5D",
    },
    {
      title: "Belajar Dasar Pemrograman JavaScript",
      issuer: "Dicoding Indonesia",
      date: "Apr 2024",
      color: "#f1e05a",
      url: "https://dicoding.com/certificates/JMZV323NOPN9",
    },
    {
      title: "Belajar Dasar Data Science",
      issuer: "Dicoding Indonesia",
      date: "Apr 2025",
      color: "#3572A5",
      url: "https://dicoding.com/certificates/53XED967RPRN",
    },
    {
      title: "Belajar Dasar AI",
      issuer: "Dicoding Indonesia",
      date: "Apr 2025",
      color: "#e60012",
      url: "https://dicoding.com/certificates/RVZKW5N0MZD5",
    },
    {
      title: "TOEFL Prediction Test — Score 580",
      issuer: "Central Course (Kampung Inggris Pare)",
      date: "Oct 2026",
      color: "#1a5276",
      url: "assets/certificates/toefl.pdf",
    },
  ],

  // ---- Data fetching ----
  async fetchRepos() {
    const skip = new Set(this.featuredRepoNames.map(n => n.toLowerCase()));
    try {
      const res = await fetch(
        `https://api.github.com/users/${this.githubUser}/repos?per_page=100&sort=updated`
      );
      if (!res.ok) throw new Error(res.status);
      const repos = (await res.json()).filter(r => !r.fork && !skip.has(r.name.toLowerCase()));
      return { repos, live: true };
    } catch {
      return { repos: this.fallbackRepos.filter(r => !skip.has(r.name.toLowerCase())), live: false };
    }
  },
};
