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
      title: "Unscroll — Doomscroll Blocker",
      tag: "Rust · Flutter", color: "#00B4AB", date: "Nov 2026",
      url: "https://github.com/fathirramadhan-web/unscroll", cta: "View on GitHub →",
      img: "assets/projects/unscroll.png",
      desc: "Privacy-first offline Android app (Flutter, Riverpod, Rust FFI, Kotlin AccessibilityService) that detects short-video feeds on Reels, Shorts, TikTok, and X with SHA-256 on-device deduplication, Mood Engine, and Mindful Check-in / Hard Block modes.",
    },
    {
      title: "Pdfin — Offline PDF & Image Studio",
      tag: "Rust · Android", color: "#dea584", date: "Nov 2026",
      url: "https://github.com/fathirramadhan-web/Pdfin", cta: "View on GitHub →",
      img: "assets/projects/pdfin.png",
      desc: "100% offline PDF and image studio for Android WebView and desktop web powered by a Rust Native engine and Material 3 UI. Features 30 integrated tools (merge, split, compress, OCR, digital sign, Office/HTML conversion), built-in viewer, tool chaining, and local IndexedDB vault.",
    },
    {
      title: "VERA — Vehicle Expense Assistant",
      tag: "Flutter · Rust", color: "#00B4AB", date: "Nov 2026",
      url: "https://github.com/fathirramadhan-web/vera", cta: "View on GitHub →",
      img: "assets/projects/vera.png",
      desc: "Offline-first Android vehicle management assistant built with Flutter and Rust (SQLite FFI). Includes a multi-vehicle garage (car/motorcycle), 8 integrated tracking modules (fuel, service, parts, odometer, tax), bilingual ID/EN support, and the Motto local/OpenRouter assistant.",
    },
    {
      title: "MIRA — Document to Markdown",
      tag: "Python · Desktop", color: "#3572A5", date: "Nov 2026",
      url: "https://github.com/fathirramadhan-web/MIRA", cta: "View on GitHub →",
      img: "assets/projects/mira.png",
      desc: "Markdown Ingest Read Arrange — offline-first Windows desktop app built on MarkItDown and bundled Tesseract OCR (Indonesian, English, Javanese, Sundanese, Arabic). Converts PDFs, Office docs, scans, audio, and YouTube links to editable Markdown with interactive mind maps.",
    },
    {
      title: "DEWI — Web Demo Screencast Engine",
      tag: "TypeScript · CDP", color: "#3178c6", date: "Nov 2026",
      url: "https://github.com/fathirramadhan-web/DEWI", cta: "View on GitHub →",
      img: "assets/projects/dewi.png",
      desc: "Demo Engine for Web Interaction — Windows-native Playwright + CDP screencast engine recording narrated 1080p 60fps web app walkthroughs with smooth cursor motion, dynamic CSS zoom-ins, shortcut hints, 2x retina stills, and offline Windows SAPI voice-over.",
    },
    {
      title: "Clipperin — AI Video Clipping",
      tag: "Python · FastAPI", color: "#3572A5", date: "Nov 2026",
      url: "https://github.com/fathirramadhan-web/clipperin", cta: "View on GitHub →",
      img: "assets/projects/clipperin.png",
      desc: "Local AI video clipping tool & downloader for YouTube, Reels, and TikTok. Runs completely locally with a Python FastAPI backend and a lightweight zero-build web frontend.",
    },
    {
      title: "Latview — AI Career Platform",
      tag: "Full-Stack · AI", color: "#3178c6", date: "Apr 2026",
      url: null, cta: "Private Repository",
      img: "assets/projects/latview.png",
      desc: "AI career platform (Next.js 16, React 19, TypeScript, Supabase) for LaTeX CV generation, mock interviews with text-to-speech, skill assessments, and application tracking. Features Google Gemini primary + OpenAI fallback, Upstash Redis rate limiting, CSRF protection, Zod v4, and Vitest.",
    },
    {
      title: "browser-qa-agent — Browser QA Agent",
      tag: "Python · Playwright", color: "#3572A5", date: "Sep 2026",
      url: "https://github.com/fathirramadhan-web/browser-qa-agent", cta: "View on GitHub →",
      img: "assets/projects/browser-qa-agent.png",
      desc: "Automated E2E browser QA agent built with Python, Playwright, and LLMs. Performs same-domain crawling, pre-auth flows, form fuzzing, interactive UI inspection, HTTP/console error tracking, and produces Markdown defect reports with screenshot evidence.",
    },
    {
      title: "SubLive — In-Browser Whisper PWA",
      tag: "JavaScript · AI", color: "#f1e05a", date: "Nov 2026",
      url: "https://github.com/fathirramadhan-web/SubLive", cta: "View on GitHub →",
      img: "assets/projects/sublive.png",
      desc: "Client-side progressive web app generating automatic video subtitles using Whisper via Transformers.js inside Web Workers. Processes local files or captured browser tab audio (getDisplayMedia) with multi-language support and .srt export with zero backend.",
    },
    {
      title: "SIMASET — Asset Management System",
      tag: "Laravel · MySQL", color: "#4F5D95", date: "Feb 2026",
      url: "https://github.com/fathirramadhan-web/Simaset", cta: "View on GitHub →",
      img: "assets/projects/simaset.png",
      desc: "Government asset management system (Laravel 10, MySQL, PHPSpreadsheet) built for Diskominfo Kabupaten Cirebon. Multi-role access (Administrator, Officer, Employee), master data, end-to-end borrowing workflow, Excel import/export, and statistics dashboard.",
    },
  ],

  // Repos already shown in "featured" or non-project repos get hidden from the GitHub feed
  featuredRepoNames: [
    "unscroll",
    "Pdfin",
    "vera",
    "MIRA",
    "DEWI",
    "clipperin",
    "browser-qa-agent",
    "SubLive",
    "Simaset",
    "fathirramadhan-web",
    "tes",
    "rina",
    "Troopers",
    "Riana",
    "monitor-lco",
    "Monitoring-LCO",
    "lco-monitor",
  ],

  // Shown if the GitHub API can't be reached
  fallbackRepos: [
    {
      name: "fraud-detection", language: "Python", stargazers_count: 0,
      html_url: "https://github.com/fathirramadhan-web/fraud-detection",
      description: "Credit card fraud detection: logreg, random forest, isolation forest + XGBoost with Streamlit UI.",
    },
    {
      name: "house-price-prediction", language: "Python", stargazers_count: 0,
      html_url: "https://github.com/fathirramadhan-web/house-price-prediction",
      description: "House price prediction (Jakarta) — linear regression, random forest, gradient boosting; Streamlit + FastAPI.",
    },
    {
      name: "telco-churn-prediction", language: "Python", stargazers_count: 0,
      html_url: "https://github.com/fathirramadhan-web/telco-churn-prediction",
      description: "Telco customer churn prediction: EDA, baseline + Optuna tuning, Streamlit UI.",
    },
    {
      name: "frenbot", language: "Python", stargazers_count: 0,
      html_url: "https://github.com/fathirramadhan-web/frenbot",
      description: "Python-based tool for managing Smartfren accounts via Telegram Bot, CLI, and MCP Server.",
    },
    {
      name: "FindMyJob", language: "Python", stargazers_count: 0,
      html_url: "https://github.com/fathirramadhan-web/FindMyJob",
      description: "Job application automation pipeline with CV analysis, Playwright search, and spreadsheet scoring.",
    },
    {
      name: "portfolio", language: "CSS", stargazers_count: 0,
      html_url: "https://github.com/fathirramadhan-web/portfolio",
      description: "Personal portfolio website — Persona 5 style.",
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
    { group: "AI · LLM · Autonomous Agents", items: [
      ["LLM & Prompt Engineering", 88],
      ["Autonomous Agents · Playwright", 86],
      ["RAG · Hybrid Retrieval (BM25 + FastEmbed)", 85],
      ["Multi-Provider LLM Fallback & Orchestration", 86],
      ["Machine Learning · Scikit-learn · XGBoost", 85],
      ["Feature Engineering · SMOTE/ADASYN · SHAP", 80],
    ]},
    { group: "Web · Mobile · Native", items: [
      ["Next.js · React 19 · App Router", 88],
      ["TypeScript · JavaScript", 88],
      ["FastAPI · Python", 85],
      ["Flutter · Dart · Rust (FFI)", 82],
      ["Laravel · PHP", 80],
      ["HTML · CSS · Tailwind CSS · GSAP", 88],
      ["Supabase · Neon PostgreSQL · SQLite · MySQL", 84],
    ]},
    { group: "Engineering · QA · Tools", items: [
      ["Git & GitHub · Worktrees", 86],
      ["Pytest · Vitest · Automated Testing", 83],
      ["Manual Testing · Test Case Design", 90],
      ["Docker · Vercel · Cloudflare R2", 80],
      ["FFmpeg · Inngest", 76],
      ["Postman · Figma", 82],
    ]},
    { group: "Soft Skills", items: [
      ["Problem Solving & Root-Cause Debugging", 90],
      ["Communication & Teamwork", 88],
      ["Eagerness to Learn", 92],
      ["Time Management", 84],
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
      img: "assets/certificates/python.png",
    },
    {
      title: "Belajar Dasar Visualisasi Data",
      issuer: "Dicoding Indonesia",
      date: "Apr 2024",
      color: "#f1e05a",
      url: "https://dicoding.com/certificates/QLZ97800DP5D",
      img: "assets/certificates/visualisasi.png",
    },
    {
      title: "Belajar Dasar Pemrograman JavaScript",
      issuer: "Dicoding Indonesia",
      date: "Apr 2024",
      color: "#f1e05a",
      url: "https://dicoding.com/certificates/JMZV323NOPN9",
      img: "assets/certificates/javascript.png",
    },
    {
      title: "Belajar Dasar Data Science",
      issuer: "Dicoding Indonesia",
      date: "Apr 2025",
      color: "#3572A5",
      url: "https://dicoding.com/certificates/53XED967RPRN",
      img: "assets/certificates/datascience.png",
    },
    {
      title: "Belajar Dasar AI",
      issuer: "Dicoding Indonesia",
      date: "Apr 2025",
      color: "#e60012",
      url: "https://dicoding.com/certificates/RVZKW5N0MZD5",
      img: "assets/certificates/ai.png",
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
