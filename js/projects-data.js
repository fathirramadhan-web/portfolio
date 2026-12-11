/* =====================================================================
   PROJECTS DATA — Featured engineering dossiers for Fathir Hidayah Ramadhan
   Exposes window.PORTFOLIO_PROJECTS (ordered project catalog).
   Consumed by index.html project cards and case-study.html?slug=<slug>.
   ===================================================================== */

window.PORTFOLIO_PROJECTS = [
  {
    slug: "tara",
    title: "TARA — Test Android Releases Automatically",
    shortTitle: "TARA",

    role: "QA Automation Developer",
    category: "tools",
    cover: "assets/projects/tara/cover.png",
    tags: ["Rust", "Appium 2", "QA Automation"],
    desc: "Builds and runs Android regression tests with Appium. Testers can inspect live screens, review device logs, and export test reports.",
    lede: "A native Rust automation studio and CLI that drives Appium 2 (UiAutomator2) and ADB over W3C WebDriver to author, inspect, and report Android E2E test suites.",
    linkLabel: "GitHub Repository",
    linkUrl: "https://github.com/fathirramadhan-web/Tara",
    facts: {

      stack: "Rust, Tokio, Axum, SQLite, Appium 2, ADB",
      link: "https://github.com/fathirramadhan-web/Tara"
    },
    context: "Manual Android regression testing across fast-moving release cycles slowed down verification and left flaky selector failures buried in opaque logs. TARA was built to replace fragmented test scripts with a self-contained, native Rust command center that combines visual test authoring, live device inspection, and multi-format reporting. On a real production run against Moneyku, it executed 6/6 E2E suites in 41.46s and surfaced 16 defects.",
    responsibilities: [
      "Designed the Tokio parallel execution engine and Appium 2 W3C WebDriver client using native reqwest over UiAutomator2 and ADB.",
      "Built an Axum REST and WebSocket command center with a visual test builder and real-time device telemetry.",
      "Implemented the live XML and WebView inspector backed by roxmltree with ranked locator suggestions.",
      "Created the Virtual Android Simulator, APK vault, and logcat streaming toolkit for reproducible debugging.",
      "Shipped Standalone HTML, JUnit XML, and Allure JSON report generators plus an embedded rusqlite persistence store."
    ],
    architecture: "TARA is structured around a Rust workspace pairing a Tokio async execution engine with an Axum HTTP/WebSocket server and an embedded rusqlite database. A native reqwest-based W3C WebDriver client speaks directly to Appium 2 UiAutomator2 alongside ADB device bridges. The UI layer connects to the Axum backend for the visual test builder, live XML/WebView inspector (using roxmltree and ranked locator scoring), Virtual Android Simulator, and APK vault. Test runs flow into dedicated report generators that export Standalone HTML, JUnit XML, and Allure JSON artifacts.",
    stack: ["Rust", "Tokio", "Axum", "Appium 2", "W3C WebDriver", "ADB", "rusqlite", "roxmltree", "reqwest", "REST / WebSocket", "Allure / JUnit", "React 19"],
    archFlow: ["React 19 Command Center", "Axum REST / WebSocket", "Tokio Test Engine", "Appium 2 / ADB Client", "Embedded SQLite & Reports"],
    challenges: [
      "Flaky Android selectors caused frequent false negatives during E2E runs. Combining roxmltree-based live XML and WebView inspection with ranked locator scoring let engineers pick stable selectors before tests reached CI.",
      "Coordinating multiple Appium 2 sessions and ADB commands without blocking execution required isolating the Tokio parallel scheduler from device I/O and embedding SQLite telemetry locally. The resulting engine validated Moneyku in 41.46s with 6/6 suites passing and 16 defects surfaced in a single run."
    ],
    gallery: [
      { src: "assets/projects/tara/cover.png", caption: "TARA Command Center architecture overview" }
    ],
    galleryLayout: "3",
    galleryMedia: "cover",
    repoUrl: "https://github.com/fathirramadhan-web/Tara"
  },
  {
    slug: "avia",
    title: "AVIA — AI Affiliate Video Intelligence & Automation Studio",
    shortTitle: "AVIA",

    role: "Full-Stack Developer",
    category: "web",
    cover: "assets/projects/avia/cover.png",
    tags: ["Rust", "Axum 0.8", "Remotion v4"],
    desc: "Helps creators research affiliate products, review scripts, and render narrated videos in Indonesian.",
    lede: "An end-to-end affiliate video intelligence and production studio built as a single Rust SSR binary with PostgreSQL, human-in-the-loop approvals, and Remotion v4 vertical rendering.",
    linkLabel: "GitHub Repository",
    linkUrl: "https://github.com/fathirramadhan-web/avia",
    facts: {

      stack: "Rust, Axum 0.8, SQLx, PostgreSQL, Remotion v4",
      link: "https://github.com/fathirramadhan-web/avia"
    },
    context: "Producing compliant short-form affiliate videos at scale demands structured product research, scripted variation, consistent Indonesian voiceovers, and strict editorial safeguards before anything goes live. AVIA automates the workflow from 15-point product research to vertical 1080x1920 rendering while requiring explicit human approval before scheduling. Honesty guardrails keep scripts grounded in observable product facts rather than fabricated claims.",
    responsibilities: [
      "Architected the single SSR Rust/Axum 0.8 binary (`avia-rs`) backed by SQLx and a normalized 22-table PostgreSQL schema.",
      "Modeled 15 TikTok Shop categories, 15-point research pipelines, and a script engine spanning 14 formats, 10 angles, and 6 styles.",
      "Integrated Indonesian TTS generation with Remotion v4 9:16 (1080x1920, 30fps) video rendering pipelines.",
      "Implemented AES-256-GCM secret encryption, TikTok OAuth v2 PKCE, and idempotent publish scheduling.",
      "Enforced human-in-the-loop approval states (`pending_approval` -> `approved`/`rejected`) and honesty guardrails (`hands_on` vs `research_based`, anti-overclaim, zero fake metrics)."
    ],
    architecture: "AVIA compiles into a single server-side rendered Rust binary (`avia-rs`) using Axum 0.8, Tokio, and SQLx over a 22-table PostgreSQL database. Job orchestration runs 15-point product research across 15 TikTok Shop categories and feeds a script generator covering 14 formats, 10 angles, and 6 styles. Indonesian TTS audio and scene specs travel into a Remotion v4 pipeline rendering 9:16 1080x1920 30fps video. Sensitive credentials are sealed with AES-256-GCM, while an editorial approval gate (`pending_approval` -> `approved`/`rejected`) and idempotent schedules govern TikTok OAuth v2 PKCE publishing.",
    stack: ["Rust", "Axum 0.8", "Tokio", "SQLx", "PostgreSQL", "Remotion v4", "TikTok Shop API", "Indonesian TTS", "AES-256-GCM", "OAuth 2 PKCE", "SSR"],
    archFlow: ["TikTok Shop Research", "15-Pt Scoring Engine", "Script & ID TTS", "Remotion 9:16 Render", "Human Approval Gate", "Idempotent Publish"],
    challenges: [
      "Generative affiliate content often drifts into exaggerated performance claims or unverified metrics. AVIA solved this with structured `hands_on` vs `research_based` provenance tags, anti-overclaim filters, and a mandatory human-in-the-loop `pending_approval` state before publishing.",
      "Coordinating OAuth v2 PKCE credentials, audio/video render jobs, and multi-table state transitions in one deployable service required AES-256-GCM secret encryption, SQLx transactions across 22 PostgreSQL tables, and idempotent scheduling keys to prevent duplicate uploads."
    ],
    gallery: [
      { src: "assets/projects/avia/cover.png", caption: "AVIA Affiliate Video Intelligence Studio overview" }
    ],
    galleryLayout: "3",
    galleryMedia: "cover",
    repoUrl: "https://github.com/fathirramadhan-web/avia"
  },
  {
    slug: "gaskarir",
    title: "GasKarir — AI Career Prep Suite",
    shortTitle: "GasKarir",

    role: "Full-Stack Developer",
    category: "web",
    cover: "assets/projects/gaskarir/cover.png",
    tags: ["Next.js 16", "React 19", "Supabase"],
    desc: "Helps job seekers tailor their CVs, practise interviews, and track applications in one workspace.",
    lede: "A six-module AI career preparation platform built on Next.js 16 App Router, strict TypeScript, and Supabase that guides candidates from CV analysis to offer tracking.",
    linkLabel: "GitHub Repository",
    linkUrl: "https://github.com/fathirramadhan-web/Gaskarir",
    facts: {

      stack: "Next.js 16, React 19, TypeScript, Supabase",
      link: "https://github.com/fathirramadhan-web/Gaskarir"
    },
    context: "Job seekers juggle disjointed tools for CV formatting, ATS keyword checks, interview drilling, psychometric assessment prep, and job application tracking. GasKarir consolidates all six workflows into one authenticated suite with resilient AI routing and strict server-side validation. Supabase row-level security protects every candidate record per workspace.",
    responsibilities: [
      "Built the Next.js 16 App Router frontend in React 19 and strict TypeScript with a bento-grid module architecture.",
      "Implemented 16 RLS-protected Supabase tables and hardened auth flows with email verification and double-submit CSRF protection.",
      "Integrated the ATS CV analyzer, LaTeX/DOCX CV builder, TTS/STT mock interviews, and 142-item Assessment Prep engine.",
      "Wired the JobSpy job finder with AI match scoring and an end-to-end application tracker.",
      "Added OpenRouter/Gemini fallback routing, Upstash Redis rate limiting, Zod v4 schema validation, and Vitest unit test coverage."
    ],
    architecture: "GasKarir runs on Next.js 16 App Router with React 19 and strict TypeScript, backed by Supabase across 16 RLS-enabled tables. Feature routes bundle six core modules: ATS CV analyzer, LaTeX/DOCX CV builder, TTS/STT mock interviews, 142-item assessment prep, JobSpy job finder with AI match scoring, and job tracker. Server routes validate inputs with Zod v4, enforce double-submit CSRF tokens, and rate-limit requests via Upstash Redis. AI operations use OpenRouter with automatic Gemini fallback, verified by Vitest tests.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL RLS", "OpenRouter", "Gemini", "JobSpy", "Zod v4", "Upstash Redis", "TTS / STT", "Vitest"],
    archFlow: ["Next.js 16 App Router", "CSRF & Zod v4 Guard", "Upstash Rate Limiter", "OpenRouter / Gemini AI", "Supabase 16-Table RLS", "Vitest Suite"],
    challenges: [
      "Server actions and auth endpoints needed protection against duplicate submissions, abuse, and malformed payloads without hurting UX. Combining double-submit CSRF tokens, Zod v4 validation, and Upstash Redis rate limiting hardened mutations cleanly.",
      "Relying on a single LLM provider risked intermittent failures across CV analysis, mock interviews, and job matching. Implementing an OpenRouter-first routing layer with Gemini fallback kept all six modules responsive while Vitest tests guarded schema and parser contracts."
    ],
    gallery: [
      { src: "assets/projects/gaskarir/landing-hero.png", caption: "Landing page hero & value proposition" },
      { src: "assets/projects/gaskarir/landing-features.png", caption: "Six core modules in bento grid" },
      { src: "assets/projects/gaskarir/landing-workflow.png", caption: "End-to-end preparation workflow" },
      { src: "assets/projects/gaskarir/login.png", caption: "Authentication & email verification flow" }
    ],
    galleryLayout: "2",
    galleryMedia: "desktop",
    repoUrl: "https://github.com/fathirramadhan-web/Gaskarir"
  },
  {
    slug: "clipperin",
    title: "Clipperin — Local AI Video Clipping Studio & MCP Server",
    shortTitle: "Clipperin",

    role: "Python Developer",
    category: "tools",
    cover: "assets/projects/clipperin/cover.png",
    tags: ["Python", "FastAPI", "MCP Server"],
    desc: "Turns long videos into short clips using speech transcripts, suggested highlights, and automatic captions.",
    lede: "A local-first Python clipping workbench and Model Context Protocol (stdio) server that downloads media, ranks viral moments, renders captions, and manages assets in an atomic vault.",
    linkLabel: "GitHub Repository",
    linkUrl: "https://github.com/fathirramadhan-web/clipperin",
    facts: {

      stack: "Python, FastAPI, yt-dlp, Whisper, FFmpeg, MCP",
      link: "https://github.com/fathirramadhan-web/clipperin"
    },
    context: "Turning long-form source videos into polished vertical clips usually requires stitching cloud downloaders, transcription services, and brittle render scripts. Clipperin brings the entire pipeline onto the local machine with graceful fallbacks when external LLM keys are unavailable. It also exposes an MCP stdio server so agent workflows can trigger clipping directly.",
    responsibilities: [
      "Built the FastAPI backend and yt-dlp media ingestion pipeline feeding Whisper-compatible transcription.",
      "Implemented LLM moment ranking (OpenAI/Gemini) paired with deterministic heuristic fallback when no API key is set.",
      "Engineered the FFmpeg rendering pipeline with face-detection dynamic zoom and automatic subtitle styling.",
      "Designed the Media Vault with atomic `meta.json` writes and a resumable job registry supporting progress, cancel, retry, and recovery.",
      "Exposed an MCP stdio server for agentic automation and verified behavior with pytest and Playwright E2E tests."
    ],
    architecture: "Clipperin is a Python FastAPI studio whose pipeline ingests source media through yt-dlp and generates transcripts via Whisper-compatible speech-to-text. A ranking layer scores candidate segments with OpenAI or Gemini LLMs and automatically falls back to deterministic heuristics when offline or unconfigured. Selected clips enter an FFmpeg render stage with face-detect dynamic zoom and automatic subtitle styling. Outputs and metadata are committed atomically to the Media Vault (`meta.json`) alongside a fault-tolerant job registry and an MCP stdio server interface.",
    stack: ["Python", "FastAPI", "yt-dlp", "Whisper STT", "OpenAI", "Gemini", "FFmpeg", "Face Detection", "MCP stdio", "pytest", "Playwright"],
    archFlow: ["yt-dlp Ingest", "Whisper Transcript", "LLM / Heuristic Rank", "Face-Track Zoom", "FFmpeg + Subtitles", "Atomic Vault & MCP"],
    challenges: [
      "Long video transcodes and renders can crash mid-job or saturate local CPU. Designing a job registry with explicit progress, cancel, retry, and recovery states alongside atomic `meta.json` writes prevented corrupted vault entries and orphaned temp files.",
      "External LLM ranking cannot be assumed available on local workstations. Pairing OpenAI/Gemini scoring with a deterministic heuristic fallback ensured the clipping workflow stayed reliable offline while Playwright and pytest suites verified end-to-end regressions."
    ],
    gallery: [
      { src: "assets/projects/clipperin/cover.png", caption: "Clipperin Local AI Video Clipping Studio overview" }
    ],
    galleryLayout: "3",
    galleryMedia: "cover",
    repoUrl: "https://github.com/fathirramadhan-web/clipperin"
  },
  {
    slug: "rina",
    title: "RINA — Remote Interactive Network Access (Desktop SSH Client)",
    shortTitle: "RINA",

    role: "Desktop Application Developer",
    category: "desktop",
    cover: "assets/projects/rina/cover.png",
    tags: ["Rust", "Tauri 2", "React 19"],
    desc: "An SSH client for working across remote servers with split terminals, file transfers, and port forwarding.",
    lede: "A Rust-native desktop SSH client with split PTY sessions, SFTP, port forwarding, and an Argon2id + XChaCha20-Poly1305 zero-knowledge credential vault, synced via a self-hosted Axum server.",
    linkLabel: "GitHub Repository",
    linkUrl: "https://github.com/fathirramadhan-web/rina",
    facts: {

      stack: "Rust, Tauri 2, React 19, russh, Axum, PostgreSQL",
      link: "https://github.com/fathirramadhan-web/rina"
    },
    context: "System engineers juggle multiple hosts while wanting encrypted credential storage, interactive remote shells, file transfers, and tunnels in one secure desktop app. RINA solves this by separating system concerns into a 4-crate Rust workspace (core, ssh, sync, sync-server) fronted by Tauri 2 and React 19, with an optional self-hosted E2E sync server.",
    responsibilities: [
      "Authored the 4-crate Rust workspace (`core`, `ssh`, `sync`, `sync-server`) with Tauri 2 as the desktop shell.",
      "Integrated russh 0.65 pure-Rust async SSH for sessions, SFTP, and port forwarding with split PTY writer/reader pairs.",
      "Built the zero-knowledge credential vault using Argon2id (64MiB, t=3, p=4), HKDF-SHA256, and XChaCha20-Poly1305 with TOFU host-key verification.",
      "Implemented React 19/TypeScript/Vite UI via zustand and the WebGL xterm.js terminal.",
      "Designed optional self-hosted E2E sync using Axum 0.8, PostgreSQL, and JWT sessions."
    ],
    architecture: "RINA is organized as a Rust workspace with four crates: `core` for shared models and vault logic, `ssh` wrapping russh 0.65 async sessions plus SFTP and port forwarding, `sync` for optional end-to-end encrypted synchronization, and `sync-server` as a self-hosted Axum 0.8 + PostgreSQL + JWT backend. Tauri 2 hosts a React 19/TypeScript/Vite renderer using zustand and WebGL xterm.js. Secrets are protected by an Argon2id KDF and XChaCha20-Poly1305 AEAD, with TOFU verification for host keys, all persisted via rusqlite.",
    stack: ["Rust", "Tauri 2", "russh 0.65", "React 19", "TypeScript", "Vite", "zustand", "xterm.js WebGL", "rusqlite", "Argon2id", "XChaCha20-Poly1305", "Axum 0.8", "PostgreSQL", "JWT"],
    archFlow: ["Tauri 2 + React 19 UI", "russh Async SSH", "PTY / SFTP / Forward", "Vault (Argon2id + AEAD)", "Optional E2E Sync Server"],
    challenges: [
      "Encrypting host secrets locally without ever persisting master keys risked weak derivations. RINA binds vault material with Argon2id (64MiB, t=3, p=4), then HKDF-SHA256 derives an XChaCha20-Poly1305 key, keeping ciphertext useless without the passphrase.",
      "Mixing interactive PTYs, file transfers, and tunnels under one async SSH runtime can deadlock if reads and writes share a single path. Splitting the PTY into dedicated writer/reader queues per session kept terminal rendering fluid while russh handled backpressure independently."
    ],
    gallery: [
      { src: "assets/projects/rina/host-saved.png", caption: "Saved hosts sidebar and quick snippet/SFTP/forward toolbar" },
      { src: "assets/projects/rina/vault-locked.png", caption: "Vault passphrase unlock screen" },
      { src: "assets/projects/rina/terminal-pane.png", caption: "Multi-tab PTY terminal workspace" },
      { src: "assets/projects/rina/vault-recovery.png", caption: "One-time recovery key display" }
    ],
    galleryLayout: "2",
    galleryMedia: "desktop",
    repoUrl: "https://github.com/fathirramadhan-web/rina"
  },
  {
    slug: "rameen",
    title: "Rameen — Japanese Language & JLPT (N5–N1) Mastery App",
    shortTitle: "Rameen",

    role: "Mobile Application Developer",
    category: "mobile",
    cover: "assets/projects/rameen/cover.png",
    tags: ["Flutter", "Rust FFI", "SM-2"],
    desc: "Supports offline Japanese study with spaced repetition, vocabulary search, and JLPT practice exams.",
    lede: "A gamified, offline-first Japanese learning app (Flutter + Dart + Rust FFI) that pairs SM-2 spaced repetition with JLPT-scaled mock exams, a cross-script fuzzy search, and an AI roleplay tutor.",
    linkLabel: "GitHub Repository",
    linkUrl: "https://github.com/fathirramadhan-web/Rameen",
    facts: {

      stack: "Flutter, Dart, Rust FFI, SM-2, Gemini",
      link: "https://github.com/fathirramadhan-web/Rameen"
    },
    context: "Learning Japanese requires handling kana, kanji, vocabulary, and JLPT-style practice across every proficiency band while often working offline. Rameen combines native Rust scheduling logic compiled behind FFI with a playful six-tab Flutter app, from a Mt. Fuji climb map to a JLPT mock exam simulator. Optional Gemini powers AI roleplay conversation practice.",
    responsibilities: [
      "Built the Flutter/Dart app around a Rust FFI core (`rameen_core` compiled to `librameen_core.so`) for offline-first performance.",
      "Implemented Hiragana/Katakana <-> Romaji transliteration plus cross-script fuzzy search.",
      "Integrated rust SM-2 spaced repetition for word and grammar review scheduling.",
      "Designed official-style scaled JLPT mock exams and a 180-point scoring system across N5-N1.",
      "Created six primary tabs: Home (Mt. Fuji climb map), Library, Playground (radio + 3 arcade games), Talk (AI roleplay tutor), Mock Test simulator, and Profile (pixel avatar/stamps), with optional Gemini wiring."
    ],
    architecture: "Rameen separates UI from computational heavy lifting: a Flutter/Dart app renders six primary tabs while a Rust FFI core `rameen_core` (compiled to `librameen_core.so`) runs transliteration, fuzzy matching, SM-2 spaced repetition, and JLPT scoring. The app is fully offline-first with optional Gemini providing the Talk tab's roleplay tutor. Session and review state persists locally, keeping study possible without connectivity.",
    stack: ["Flutter", "Dart", "Rust FFI", "SM-2", "JLPT N5-N1", "Hiragana / Katakana", "Gemini", "Offline-first", "SQLite"],
    archFlow: ["Flutter 6-Tab UI", "Rust FFI Core", "SM-2 Scheduler", "Cross-Script Fuzzy Search", "JLPT Scaled Mock", "Optional Gemini Roleplay"],
    challenges: [
      "Japanese input and lookups are inherently fragmented by script boundaries. Implementing a Rust fuzzy-search engine over romaji, kana, and kanji forms lets users type in whichever script they know and still retrieve the right entry offline.",
      "Keeping review timing robust without a server required embedding SM-2 scheduling directly in Rust and persisting review logs locally, so streak history and due cards survive airplane mode and app restarts."
    ],
    gallery: [
      { src: "assets/projects/rameen/home.png", caption: "Home — sunset mountain climb progress map" },
      { src: "assets/projects/rameen/library.png", caption: "Library wordbooks & SM-2 flashcards" },
      { src: "assets/projects/rameen/talk.png", caption: "AI roleplay tutor" },
      { src: "assets/projects/rameen/mock_test.png", caption: "JLPT scaled mock exam simulator" }
    ],
    galleryLayout: "2",
    galleryMedia: "phone",
    repoUrl: "https://github.com/fathirramadhan-web/Rameen"
  },
  {
    slug: "kapibrew",
    title: "Kapibrew — Cozy Pomodoro Focus Timer & 2.5D Matcha Studio",
    shortTitle: "Kapibrew",

    role: "Mobile Application Developer",
    category: "mobile",
    cover: "assets/projects/kapibrew/cover.png",
    tags: ["Flutter", "Rust FFI", "Kotlin"],
    desc: "Pairs a Pomodoro timer with a virtual bakery. Users can block distracting apps during focus sessions and review their activity over time.",
    lede: "A playful, free pomodoro studio where a Rust-composed ambient soundtrack and a 2.5D room keep deep-focus sessions cozy, while native Kotlin blocks distracting apps.",
    linkLabel: "GitHub Repository",
    linkUrl: "https://github.com/fathirramadhan-web/kapibrew",
    facts: {

      stack: "Flutter, Rust FFI, Kotlin, UsageStatsManager",
      link: "https://github.com/fathirramadhan-web/kapibrew"
    },
    context: "Focus timers are often sterile and monetized, while distraction blocking requires OS-level integration. Kapibrew wraps a pomodoro core in a cozy 2.5D matcha studio with a Kapi companion, freely unlockable rooms, and a procedural ambient soundtrack generated in Rust. Native Kotlin enforces Deep Focus app blocking with exact alarms and restores focus via a JSON backup system.",
    responsibilities: [
      "Built the Flutter app with a Rust FFI core (`kapibrew_core`) handling ambient audio synthesis and session logic.",
      "Integrated Kotlin UsageStatsManager and native exact alarms for Android Deep Focus app blocking.",
      "Designed the 2.5D miniature studio with a Kapi companion, matcha baking, and a 6-slot Bakery Box.",
      "Implemented 13 room decor slots, 6 cases, 6 companions, and a procedural 10-track Rust WAV ambient mixer.",
      "Added fully free progression (zero subscriptions), JSON backup/restore, and EN/ID locales."
    ],
    architecture: "Kapibrew combines a Flutter/Dart UI with a Rust FFI core (`kapibrew_core`) that procedurally composes a 10-track WAV ambient mixer and manages focus-session state. Native Kotlin code supplies UsageStatsManager-powered Deep Focus app blocking and exact alarms, while a 2.5D studio scene presents the Kapi companion, matcha baking, and unlockables (13 decor slots, 6 cases, 6 companions, 6-slot Bakery Box). Progress persists via JSON backup, and the app stays 100% free with no subscriptions.",
    stack: ["Flutter", "Dart", "Rust FFI", "Kotlin", "UsageStatsManager", "Native Alarms", "2.5D UI", "JSON Backup", "EN / ID"],
    archFlow: ["Flutter Studio UI", "Rust FFI Audio + Focus", "Kotlin Deep-Focus Block", "Exact Alarms", "JSON Backup / Restore"],
    challenges: [
      "Deep focus requires blocking distracting apps at the OS level, which Flutter alone cannot enforce. A Kotlin AccessibilityService-style integration using UsageStatsManager and exact alarms provides the reliable blocking boundary, while the Rust core keeps audio generation lightweight across hundreds of sessions.",
      "Generating calming ambient music without shipping large audio assets called for a procedural composer in Rust that synthesizes up to 10 evolving WAV tracks in real time, keeping the APK small and the studio cozy."
    ],
    gallery: [
      { src: "assets/projects/kapibrew/home_studio.png", caption: "Cozy 2.5D home studio with Kapi companion" },
      { src: "assets/projects/kapibrew/focus_active.png", caption: "Active focus session — matcha whisking animation" },
      { src: "assets/projects/kapibrew/bakery_box.png", caption: "6-slot Bakery Box & fresh matcha rewards" },
      { src: "assets/projects/kapibrew/intro_comic.png", caption: "5-panel illustrated onboarding comic" }
    ],
    galleryLayout: "2",
    galleryMedia: "phone",
    repoUrl: "https://github.com/fathirramadhan-web/kapibrew"
  },
  {
    slug: "sakulink",
    title: "SakuLink — Offline-First Link Organizer & Desk Companion",
    shortTitle: "SakuLink",

    role: "Mobile Application Developer",
    category: "mobile",
    cover: "assets/projects/sakulink/cover.png",
    tags: ["Flutter", "Rust FFI", "OpenGraph"],
    desc: "Saves links from the Android share menu, removes duplicates, and organises bookmarks into offline collections.",
    lede: "A cozy, offline-first link manager that deduplicates canonical URLs, scrapes OpenGraph metadata with strict size and timeout bounds, and keeps a procedural mascot company across six switchable room backdrops.",
    linkLabel: "GitHub Repository",
    linkUrl: "https://github.com/fathirramadhan-web/sakulink",
    facts: {

      stack: "Flutter, Rust FFI, Kotlin, OpenGraph, SQLite",
      link: "https://github.com/fathirramadhan-web/sakulink"
    },
    context: "Bookmarking across apps and devices breeds duplicate or dead links while metadata previews often require heavy fetching. SakuLink centralizes saved links into an offline, atomic JSON store with canonical deduplication and bounded OpenGraph enrichment. A procedural Canvas mascot animates across six room backdrops, making organization feel like tending a tidy desk rather than filing data.",
    responsibilities: [
      "Built the Flutter app backed by a Rust FFI core (`sakulink_core`, 21 C-ABI exports, atomic JSON store) with Kotlin ACTION_SEND, SAF, and AudioTrack integration.",
      "Implemented canonical URL normalization covering `http`/`https`, `www.`, and trailing-slash variants before deduplication.",
      "Engineered bounded OpenGraph scraping: `8s` timeout, `262 KB` HTML cap, and `2 MB` image cap with cached thumbnails.",
      "Created the 8-mood procedural Canvas mascot that reacts across the UI and six switchable room backdrops.",
      "Designed two-level folder organization and EN/ID locale support with fully offline operation."
    ],
    architecture: "SakuLink uses a Flutter/Dart interface over a Rust FFI core (`sakulink_core` exposing 21 C-ABI exports) for canonicalization and an atomic JSON store, with Kotlin surfacing native share intents (ACTION_SEND), Storage Access Framework, and AudioTrack. Metadata enrichment performs bounded OpenGraph scraping capped at `8s` timeout, `262 KB` HTML, and `2 MB` images, then caches thumbnails. A procedural Canvas mascot plays an 8-mood animation loop across six room backdrops (Warm Studio, Morning Garden, Cafe Corner, Calm Coast, Night Sky, Reading Nook) and folders nest two levels deep.",
    stack: ["Flutter", "Dart", "Rust FFI", "Kotlin", "OpenGraph", "SQLite", "Canvas Animation", "EN / ID", "Offline-first"],
    archFlow: ["Share / ACTION_SEND", "Rust Canonical Dedup", "Bounded OpenGraph Scrape", "Thumbnail Cache", "Mascot Desk UI"],
    challenges: [
      "Saving the same link from different sources produced duplicates with variant prefixes. Normalizing protocol, `www.`, and trailing slashes in Rust before writing to the atomic JSON store eliminated silent fragmentation and kept lookups consistent.",
      "Fetching OpenGraph metadata over poor networks can stall the UI or balloon memory. Hard limits on the HTML (~262 KB) and image (~2 MB) size plus an 8-second timeout guarantee the organizer stays instant, with thumbnails cached for offline reuse."
    ],
    gallery: [
      { src: "assets/projects/sakulink/home.png", caption: "Home stage with interactive desk companion & quick link composer" },
      { src: "assets/projects/sakulink/scenes.png", caption: "6 switchable room backdrops" },
      { src: "assets/projects/sakulink/saved.png", caption: "Saved library & two-level collections" },
      { src: "assets/projects/sakulink/finds_deck.png", caption: "Fanned findings deck" }
    ],
    galleryLayout: "2",
    galleryMedia: "phone",
    repoUrl: "https://github.com/fathirramadhan-web/sakulink"
  },
  {
    slug: "sepurku",
    title: "Sepurku — Indonesian Rail Travel Assistant (KRL & GAPEKA 2026)",
    shortTitle: "Sepurku",

    role: "Mobile Application Developer",
    category: "mobile",
    cover: "assets/projects/sepurku/cover.png",
    tags: ["Flutter", "Rust FFI", "flutter_map"],
    desc: "Helps Indonesian rail passengers plan transfers, check offline timetables, and receive alerts before their stop.",
    lede: "An offline-first travel assistant for Indonesia's KRL Commuter Line and GAPEKA 2026 intercity rail, featuring deterministic timetables, transfer-hub evaluation, GPS arrival alerts, and an animated corridor map.",
    linkLabel: "GitHub Repository",
    linkUrl: "https://github.com/fathirramadhan-web/Sepurku",
    facts: {

      stack: "Flutter, Rust FFI, flutter_map, Supabase, GPS",
      link: "https://github.com/fathirramadhan-web/Sepurku"
    },
    context: "Navigating Indonesian rail requires juggling intercity GAPEKA schedules, KRL commuter timetables, transfer hubs, and the risk of missing stops. Sepurku bundles an offline GAPEKA 2026 dataset from DJKA with deterministic KRL schedules and GPS-based alerts so riders stay oriented even without coverage. It also offers optional Supabase OTP sync for cross-device trips.",
    responsibilities: [
      "Built the Flutter app with a Rust FFI core (`sepurku_core`) parsing offline GAPEKA 2026 DJKA JSON (237 stations, 175 services, 279 train runs).",
      "Modeled deterministic KRL timetables for Jabodetabek and the Yogyakarta-Solo-Palur corridor.",
      "Implemented transfer-hub evaluation across MRI/THB/DU/KPB/JNG/CTA with a Best Choice ranking.",
      "Integrated GPS plus manual progression for Anti-Bablas arrival alerts (1/2/3/5 stations before transfer/arrival) with local notifications, vibration, and alarm bell, plus Indonesian voice clips and TTS.",
      "Built the interactive `flutter_map` corridor map with interpolated train positions and optional Supabase 6-digit email OTP cloud sync with offline SharedPreferences fallback."
    ],
    architecture: "Sepurku loads a bundled GAPEKA 2026 DJKA dataset (237 stations, 175 services, 279 train runs) into a Rust FFI core (`sepurku_core`) that computes deterministic KRL timetables, evaluates transfer hubs, and scores Best Choice routes. GPS and manual station markers feed Anti-Bablas alerts delivered through local notifications, vibration, an alarm bell, and Indonesian voice/TTS. A `flutter_map` corridor renders animated train positions, while optional Supabase email-OTP cloud sync falls back to SharedPreferences offline.",
    stack: ["Flutter", "Dart", "Rust FFI", "flutter_map", "GPS", "Supabase OTP", "SharedPreferences", "GAPEKA 2026", "KRL"],
    archFlow: ["GAPEKA 2026 Dataset", "Rust Route Engine", "Best Choice Rank", "GPS / Manual Track", "Anti-Bablas Alerts", "Interactive Corridor Map"],
    challenges: [
      "Timetables must be correct even without connectivity, so the core parses and indexes the official DJKA dataset offline while evaluating deterministic KRL schedules for both Jabodetabek and the Yogyakarta-Solo-Palur corridor.",
      "Arrival alerts depend on knowing where a passenger is relative to upcoming stops. Fusing GPS fixes with manual progression and mapping them to 1/2/3/5-station thresholds lets the app warn with local notifications, vibration, and Indonesian voice clips without a server."
    ],
    gallery: [
      { src: "assets/projects/sepurku/beranda.png", caption: "Home & quick trip start" },
      { src: "assets/projects/sepurku/jadwal.png", caption: "Station departure board" },
      { src: "assets/projects/sepurku/cari_kereta.png", caption: "Intercity route search & Best Choice" },
      { src: "assets/projects/sepurku/peta.png", caption: "Interactive KRL & intercity corridor map" }
    ],
    galleryLayout: "2",
    galleryMedia: "phone",
    repoUrl: "https://github.com/fathirramadhan-web/Sepurku"
  },
  {
    slug: "moneyku",
    title: "Moneyku — Offline-First Finance Tracker & Moku AI",
    shortTitle: "Moneyku",

    role: "Mobile Application Developer",
    category: "mobile",
    cover: "assets/projects/moneyku/cover.png",
    tags: ["Flutter", "Rust FFI", "Moku AI"],
    desc: "Tracks personal, household, and business finances offline, with receipt scanning and spending reports.",
    lede: "A private, offline-first tracker supporting personal, couple, and business workspaces, with a 5-pillar health score, receipt OCR, no-spend streaks, and a fully local Moku AI assistant.",
    linkLabel: "GitHub Repository",
    linkUrl: "https://github.com/fathirramadhan-web/Moneyku",
    facts: {

      stack: "Flutter, Rust FFI, SQLite, Local AI, OCR",
      link: "https://github.com/fathirramadhan-web/Moneyku"
    },
    context: "Many finance apps assume connectivity and cloud accounts, so spending is analyzed remotely. Moneyku keeps every record on-device behind a PIN, supporting multiple workspaces and a 5-pillar health score with cashflow aggregation and receipt OCR. Its Moku assistant answers locally, preserving privacy while keeping the app under 10 MB for split-ABI builds.",
    responsibilities: [
      "Built the Flutter app with a Rust FFI core (`moneyku_core` exposing C ABI init/call/free_string) using an RwLock JSON store.",
      "Delivered a <10 MB split-ABI APK with no external server dependency.",
      "Implemented personal, couple, and business workspaces with a 5-pillar health score and cashflow aggregation.",
      "Integrated a receipt OCR text parser, Streak & No-Spend calendar, and a local Moku AI assistant.",
      "Applied the dual-tone Midnight Obsidian `#071311` + Elevated Sheet `#FFFFFF` + Emerald `#00E599` theme with 4 accent palettes and PIN lock."
    ],
    architecture: "Moneyku is a Flutter app driven by a Rust FFI core (`moneyku_core`) exposing C ABI init/call/free_string over an RwLock-guarded JSON store, keeping all data local and private. The app supports personal/couple/business workspaces, aggregates cashflow into a 5-pillar health score, and parses receipts through an embedded OCR text parser. Gamified Streak and No-Spend calendars accompany the local Moku AI assistant; the whole install targets a <10 MB split-ABI APK with optional PIN lock and a Midnight Obsidian / Emerald theme system.",
    stack: ["Flutter", "Dart", "Rust FFI", "SQLite", "Local AI", "OCR", "Receipt Parsing", "Dual-tone Theme", "PIN Lock"],
    archFlow: ["Flutter Workspace UI", "Rust FFI JSON Store", "5-Pillar Health Score", "Receipt OCR", "Moku Local AI", "Streak Calendar"],
    challenges: [
      "Guaranteeing privacy with a local AI assistant requires keeping inference and storage on-device. Running `moneyku_core` through a minimal C ABI over a RwLock JSON store lets Moku answer spending questions without ever sending data to a remote server.",
      "Budgeting across multiple personas normally implies shared cloud accounts. Modeling separate personal/couple/business workspaces and enforcing PIN lock reconciled a multi-user feel with strict offline confidentiality."
    ],
    gallery: [
      { src: "assets/projects/moneyku/01_beranda.png", caption: "Home dashboard & financial overview" },
      { src: "assets/projects/moneyku/04_laporan.png", caption: "Financial reports" },
      { src: "assets/projects/moneyku/05_streak_moku.png", caption: "Moku streak & companion mascot" },
      { src: "assets/projects/moneyku/09_moku_ai.png", caption: "Local Moku AI assistant Q&A" }
    ],
    galleryLayout: "2",
    galleryMedia: "phone",
    repoUrl: "https://github.com/fathirramadhan-web/Moneyku"
  },
  {
    slug: "pdfin",
    title: "Pdfin — 100% Offline PDF & Image Studio",
    shortTitle: "Pdfin",

    role: "Application Developer",
    category: "mobile web",
    cover: "assets/projects/pdfin/cover.png",
    tags: ["Rust", "Android JNI", "WebView"],
    desc: "Provides offline PDF editing on Android and in a desktop browser, including document merging, text recognition, and signing.",
    lede: "A 100% offline document workbench where a Rust Axum/Tokio engine and Android JNI bridge power 30 chained PDF and image tools inside a Material 3 WebView SPA with a built-in viewer.",
    linkLabel: "GitHub Repository",
    linkUrl: "https://github.com/fathirramadhan-web/Pdfin",
    facts: {

      stack: "Rust, Axum, Android JNI, WebView, IndexedDB",
      link: "https://github.com/fathirramadhan-web/Pdfin"
    },
    context: "Document tools often upload files to cloud servers or require a network, which is neither private nor usable in disconnected environments. Pdfin brings the complete toolchain on-device: a Rust Axum/Tokio engine embedded through an Android JNI bridge `PdfinAndroid`, surfaced in a Material 3 WebView SPA with an IndexedDB vault. All 30 tools chain together without repeated uploads.",
    responsibilities: [
      "Built the native Rust Axum/Tokio processing engine and the Android JNI bridge `PdfinAndroid` to the WebView.",
      "Implemented 30 integrated PDF and image tools spanning merge, split, compress, organize, convert (Office/HTML/Markdown/JPG), canvas edit, digital sign, protect/unlock, OCR, PDF/A, and crop.",
      "Built the in-app viewer with `/api/pdf/search-text`, thumbnails, and a night mode.",
      "Enabled tool chaining without re-upload through the Material 3 SPA and a 150 MB request limit.",
      "Designed the IndexedDB `PdfinVault` (Device Files, Processed, Scans, Favorites, Trash) with Light/Dark responsive styling."
    ],
    architecture: "Pdfin runs as a Rust Axum/Tokio native engine bridged to Android through the JNI component `PdfinAndroid`, which a Material 3 WebView SPA calls over local HTTP. The service exposes 30 composable PDF and image tools, a built-in viewer with text search endpoints, thumbnails, and night mode, and a 150 MB request limit. Long-lived artifacts and categories live in an IndexedDB store called `PdfinVault` (Device Files, Processed, Scans, Favorites, Trash), enabling chained operations entirely offline.",
    stack: ["Rust", "Axum", "Tokio", "Android JNI", "WebView", "Material 3", "IndexedDB", "SPA", "PDF / Office / Markdown", "OCR"],
    archFlow: ["Material 3 SPA", "JNI Bridge", "Rust Axum Engine", "30 Chained Tools", "PDF Viewer", "IndexedDB Vault"],
    challenges: [
      "Running large documents through multiple tools normally forces round-trips over the network. Binding the Rust engine through JNI and chaining tools client-side lets one upload feed consecutive operations, with a 150 MB request cap guarding memory.",
      "Searchable PDFs require indexable text even when the source is scanned. Exposing a search API and thumbnail renderer from the native core, alongside OCR and PDF/A conversion, keeps the on-device viewer truly self-sufficient."
    ],
    gallery: [
      { src: "assets/projects/pdfin/home.png", caption: "Pdfin home & local vault overview" },
      { src: "assets/projects/pdfin/tools.png", caption: "30 chained PDF & image tools" },
      { src: "assets/projects/pdfin/viewer.png", caption: "Built-in PDF viewer & text search" },
      { src: "assets/projects/pdfin/edit_pdf.png", caption: "Canvas PDF editor workspace" }
    ],
    galleryLayout: "2",
    galleryMedia: "phone",
    repoUrl: "https://github.com/fathirramadhan-web/Pdfin"
  },
  {
    slug: "unscroll",
    title: "Unscroll — Doomscroll Blocker & Mindful Break Companion",
    shortTitle: "Unscroll",

    role: "Android Application Developer",
    category: "mobile",
    cover: "assets/projects/unscroll/cover.png",
    tags: ["Flutter", "Rust FFI", "AccessibilityService"],
    desc: "Helps Android users limit short-video viewing with check-in prompts and optional feed blocking.",
    lede: "A 100% offline blocker that watches short-video feeds through a Kotlin AccessibilityService, fingerprints videos with SHA-256, and nudges mindful breaks via a Mood Engine and floating Counter Pill.",
    linkLabel: "GitHub Repository",
    linkUrl: "https://github.com/fathirramadhan-web/unscroll",
    facts: {

      stack: "Flutter, Riverpod, Rust FFI, Kotlin, AccessibilityService",
      link: "https://github.com/fathirramadhan-web/unscroll"
    },
    context: "Short-form feeds are engineered to keep thumbs swiping, leaving users unaware of time lost. Unscroll detects only short-video surfaces (Instagram Reels, TikTok, YouTube Shorts including ReVanced/RVX, Facebook Reels, X) and politely intervenes with a Check-in prompt or a Hard Block for the day. Everything runs offline with hash-based deduplication and a Mood Engine.",
    responsibilities: [
      "Built the Flutter/Riverpod client with a Rust FFI core (`unscroll_core`: SHA-256/FNV-1a hashing, mood evaluation CALM/TIRED/FRIED).",
      "Integrated a Kotlin AccessibilityService plus ForegroundService and RestartReceiver to observe short-video feeds.",
      "Detected only short-video platforms (Instagram Reels, TikTok, YouTube Shorts incl. ReVanced/RVX, Facebook Reels, X).",
      "Implemented a 40-item sliding ring buffer of SHA-256 video hashes to deduplicate rewatches without storing raw text.",
      "Engineered the draggable Floating Counter Pill, Check-in (\"Still worth it?\"), and Hard Block (\"Done for today\", auto-resets midnight) plus a +10 test swipes simulator, in EN/ID."
    ],
    architecture: "Unscroll layers a Kotlin AccessibilityService, ForegroundService, and RestartReceiver over a Flutter/Riverpod UI and a Rust FFI core (`unscroll_core`) that hashes feed content with SHA-256/FNV-1a and evaluates mood (CALM/TIRED/FRIED). A 40-item sliding ring buffer holds video fingerprints so rewatches are recognized without storing text. The draggable Floating Counter Pill exposes live scroll counts, while Check-in and Hard Block interventions gate further swiping until midnight or user confirmation, verified by a built-in +10-test-swipe simulator.",
    stack: ["Flutter", "Riverpod", "Rust FFI", "Kotlin", "AccessibilityService", "SHA-256", "ForegroundService", "EN / ID"],
    archFlow: ["Flutter Riverpod UI", "AccessibilityService Feed Watch", "Rust Hash + Mood Engine", "Ring Buffer Dedup", "Check-in / Hard Block"],
    challenges: [
      "Watching every feed would drain battery and privacy. Restricting detection to recognized short-video platforms and hashing only lightweight video fingerprints into a bounded 40-item ring buffer keeps the AccessibilityService cheap and private.",
      "Nudging users without nagging requires gradual intervention. Separating a low-friction Check-in from an escalating Hard Block (auto-resetting at midnight) preserves user autonomy while still stopping runaway scrolling."
    ],
    gallery: [
      { src: "assets/projects/unscroll/cover.png", caption: "Unscroll Mood Engine & Hard Block intervention preview" }
    ],
    galleryLayout: "3",
    galleryMedia: "cover",
    repoUrl: "https://github.com/fathirramadhan-web/unscroll"
  },
  {
    slug: "simaset",
    title: "SIMASET — Office Asset Management System",
    shortTitle: "SIMASET",

    role: "Web Developer Intern",
    category: "web",
    cover: "assets/projects/simaset/cover.png",
    tags: ["Laravel 10", "PHP 8.1", "MySQL"],
    desc: "Tracks office asset loans for Diskominfo Kabupaten Cirebon, from employee requests and approvals to returns and reporting.",
    lede: "A role-based office asset management system built on Laravel 10 and MySQL, managing stock, personnel, and a full borrowing lifecycle with Excel-based reporting.",
    linkLabel: "GitHub Repository",
    linkUrl: "https://github.com/fathirramadhan-web/Simaset",
    facts: {

      stack: "Laravel 10, PHP 8.1, MySQL, Blade, Vite",
      link: "https://github.com/fathirramadhan-web/Simaset"
    },
    context: "Offices typically track assets, borrowing, and personnel in spreadsheets with no central accountability or role separation. SIMASET centralizes them in a Laravel application with multi-role authentication, master data management, and transparent borrowing workflows. Excel import/export closes the gap with legacy record-keeping.",
    responsibilities: [
      "Built the Laravel 10 / PHP 8.1 application with Blade templating and a Vite build pipeline on MySQL.",
      "Implemented role-based authentication for Administrator, Petugas/Officer, and Pegawai/Employee profiles.",
      "Created master data modules for Barang/stock, Bidang, Jabatan, Pegawai, and Petugas.",
      "Developed the borrowing lifecycle (request -> validate -> return tracking) with role dashboards.",
      "Integrated PHPSpreadsheet-based Excel import/export reporting."
    ],
    architecture: "SIMASET is a Laravel 10 application on PHP 8.1 with Blade views, Vite-bundled assets, and a MySQL database. Role middleware federates Administrator, Petugas/Officer, and Pegawai/Employee dashboards, each scoped to its permissions. Master-data modules cover Barang/stock, Bidang, Jabatan, Pegawai, and Petugas, while the borrowing lifecycle moves requests through validate and return tracking states. PHPSpreadsheet powers Excel import/export reports for audits and handoffs.",
    stack: ["Laravel 10", "PHP 8.1", "MySQL", "Blade", "Vite", "PHPSpreadsheet", "Role-based Auth", "Bootstrap-style UI"],
    archFlow: ["Laravel 10 App", "Role Middleware", "Master Data Modules", "Borrowing Lifecycle", "Dashboards", "Excel Import/Export"],
    challenges: [
      "Mixing stock, personnel, and borrowing in one system creates complex permission boundaries. Multi-role middleware keeps Administrator, Petugas, and Pegawai views scoped while preserving a single ledger of asset truth.",
      "Legacy offices rely on spreadsheets, so locking data into the app would strand old records. Importing via PHPSpreadsheet and exporting department or period reports keeps the transition seamless and auditable."
    ],
    gallery: [
      { src: "assets/projects/simaset/cover.png", caption: "SIMASET role-based asset dashboard preview" }
    ],
    galleryLayout: "3",
    galleryMedia: "cover",
    repoUrl: "https://github.com/fathirramadhan-web/Simaset"
  },
  {
    "slug": "vera",
    "title": "VERA",
    "shortTitle": "VERA",
    "role": "Mobile Application Developer",
    "category": "mobile",
    "cover": "assets/projects/vera/cover.webp",
    "tags": [
      "Flutter",
      "Rust FFI",
      "SQLite"
    ],
    "desc": "Tracks vehicle expenses, service history, and fuel purchases on Android. Records stay on the device.",
    "lede": "VERA is an offline Android vehicle logbook that combines fuel, maintenance, expenses, documents, and reminders in a garage shared by the owner’s cars and motorcycles.",
    "linkLabel": "GitHub Repository",
    "linkUrl": "https://github.com/fathirramadhan-web/vera",
    "context": "A fuel receipt records a purchase, but cost per kilometre also depends on the vehicle and its odometer history. VERA keeps those records together. Selecting a vehicle changes the home screen, insights, and Motto assistant to that vehicle. Owners can start with a catalogue of 47 car models and 34 motorcycle models or enter their own.",
    "responsibilities": [
      "Built vehicle setup, switching, and history filters for a multi-vehicle garage.",
      "Implemented fuel and odometer entries, itemised servicing, taxes, expenses, and document records with attachments.",
      "Integrated receipt text recognition and QR scanning into the quick-entry menu.",
      "Connected vehicle-level summaries to distance, spending, fuel efficiency, and cost-per-kilometre views.",
      "Added local reminder scheduling, backup import and export, and CSV export."
    ],
    "architecture": "Flutter handles the garage, forms, and camera-assisted entry. A native interface passes named operations to the Rust core, which persists records in SQLite. Fuel logs, odometer readings, maintenance cost items, attachments, and reminders have dedicated tables. The same core serves the history editor and the insights screen, so a corrected entry is available to both.",
    "stack": [
      "Flutter",
      "Rust FFI",
      "SQLite"
    ],
    "archFlow": [
      "Vehicle selection",
      "Flutter entry form",
      "Rust native interface",
      "SQLite records",
      "Vehicle insights and reminders"
    ],
    "gallery": [
      {
        "src": "assets/projects/vera/preview.webp",
        "caption": "Garage overview"
      },
      {
        "src": "assets/projects/vera/detail.webp",
        "caption": "Vehicle records"
      }
    ],
    "galleryLayout": "2",
    "galleryMedia": "phone",
    "challenges": [
      "Switching from a car to a motorcycle should also switch the evidence behind an estimate. The active vehicle scopes the logs and summaries, keeping one vehicle’s fuel purchases out of another’s running costs.",
      "Reminders have both a stored state and a scheduled Android notification. VERA connects completion and reopening to local scheduling and uses Android receivers to handle notification delivery and device restarts."
    ]
  },
  {
    "slug": "sublive",
    "title": "SubLive",
    "shortTitle": "SubLive",
    "role": "Web Developer",
    "category": "tools",
    "cover": "assets/projects/sublive/cover.webp",
    "tags": [
      "JavaScript",
      "Whisper",
      "Web Workers"
    ],
    "desc": "Generates timestamped subtitles from a video or browser tab using speech recognition on the device.",
    "lede": "SubLive generates timed subtitles from a local media file or a shared browser tab. Whisper runs on the viewer’s device, and the transcript can be downloaded as an SRT file.",
    "linkLabel": "GitHub Repository",
    "linkUrl": "https://github.com/fathirramadhan-web/SubLive",
    "context": "A viewer may need captions for an existing recording or for audio already playing in a tab. Those sources have different timing requirements. A file can be decoded against a known playback timeline. A live tab supplies audio incrementally and requires the user to share its sound. SubLive supports both paths in the same browser interface.",
    "responsibilities": [
      "Implemented file playback and direct tab-audio capture through the browser’s display-sharing API.",
      "Converted audio to 16 kHz mono and buffered it into eight-second segments for recognition.",
      "Moved model loading and transcription into a Web Worker so the page can continue handling playback controls.",
      "Mapped timed segments back to the video and added fullscreen viewing and SRT export.",
      "Provided Tiny and Base model options for different device capacities."
    ],
    "architecture": "The main script manages input selection, buffering, subtitle display, and export. The worker loads the speech-recognition pipeline and sends timed text back to the page. The application shell uses a service worker, while the browser’s HTTP cache manages downloaded model weights. First use therefore needs a connection to fetch the model before local transcription can begin.",
    "stack": [
      "JavaScript",
      "Whisper",
      "Web Workers"
    ],
    "archFlow": [
      "File or shared tab",
      "16 kHz mono audio",
      "Eight-second buffer",
      "Whisper worker",
      "Timed captions",
      "SRT export"
    ],
    "challenges": [
      "On slower devices, model size affects both startup time and recognition speed. Tiny is approximately 40 MB and favours speed. Base is approximately 80 MB and offers a higher-accuracy option for difficult audio.",
      "Tab capture depends on what the browser can share. File input provides a usable path on browsers without tab-audio capture, including Safari on iPhone. Timed segments also let a viewer replay a recording with captions aligned to its playback position."
    ]
  },
  {
    "slug": "dewi",
    "title": "DEWI",
    "shortTitle": "DEWI",
    "role": "Developer Tools Engineer",
    "category": "tools",
    "cover": "assets/projects/dewi/cover.webp",
    "tags": [
      "TypeScript",
      "Playwright",
      "Chrome DevTools Protocol"
    ],
    "desc": "Records narrated browser walkthroughs on Windows, with cursor movements and zoom cues that follow the demonstration.",
    "lede": "DEWI turns scripted browser interactions into narrated software walkthroughs, producing a video, a poster frame, and high-resolution stills from the same scene.",
    "linkLabel": "GitHub Repository",
    "linkUrl": "https://github.com/fathirramadhan-web/DEWI",
    "context": "Recording a feature demonstration by hand makes small revisions expensive. A changed button can require repeating the actions, narration, cursor movement, and screenshots. DEWI defines the walkthrough as scenes that can be recorded again. Its included sample demonstrates the path from a running web app to a narrated 1080p video.",
    "responsibilities": [
      "Scripted browser interactions in Playwright and added cursor movement, zoom cues, and keyboard hints to make actions legible.",
      "Connected browser frame capture to FFmpeg for constant-frame-rate H.264 output.",
      "Supported offline Windows SAPI narration, optional Kokoro synthesis, and silent recording.",
      "Generated two-times-resolution still images, poster frames, a scene manifest, and an HTML gallery."
    ],
    "architecture": "Node.js runs the TypeScript scene definitions and Playwright drives Chromium. The Chrome DevTools Protocol supplies frames to the recording pipeline. The selected voice backend produces narration, and FFmpeg encodes each scene. When a run contains multiple scenes, DEWI can assemble the existing video streams into a complete tour.",
    "stack": [
      "TypeScript",
      "Playwright",
      "Chrome DevTools Protocol"
    ],
    "archFlow": [
      "Scene definition",
      "Playwright interaction",
      "Browser frame capture",
      "Narration and encoding",
      "Video, stills and gallery"
    ],
    "gallery": [
      {
        "src": "assets/projects/dewi/preview.webp",
        "caption": "Sample walkthrough poster"
      },
      {
        "src": "assets/projects/dewi/detail.webp",
        "caption": "Sample application after an interaction"
      }
    ],
    "galleryLayout": "2",
    "galleryMedia": "desktop",
    "challenges": [
      "Video and documentation stills describe the same interaction but need different visual detail. DEWI keeps cursor and shortcut cues in the demonstration and hides them for the high-resolution screenshots.",
      "A smooth cursor animation can still look uneven if frames arrive irregularly. The recorder emits constant-frame-rate video and includes a frame-pacing histogram check so the author can examine the capture before publishing."
    ]
  },
  {
    "slug": "aksaraku",
    "title": "Aksaraku",
    "shortTitle": "Aksaraku",
    "role": "Web Developer",
    "category": "web",
    "cover": "assets/projects/aksaraku/cover.webp",
    "tags": [
      "Next.js",
      "TypeScript",
      "GSAP"
    ],
    "desc": "Publishes Indonesian poetry with reader accounts, a searchable archive, and an editorial dashboard.",
    "lede": "Aksaraku is an Indonesian poetry publication built with Next.js. It connects a searchable archive and signed-in reading experience to a dashboard for an editor managing the collection.",
    "linkLabel": "GitHub Repository",
    "linkUrl": "https://github.com/fathirramadhan-web/Aksaraku",
    "context": "A returning reader may remember a poem by its subject or the year it appeared. Aksaraku provides label filters, search, and a chronological archive for those different starting points. The editor manages the same collection from a dashboard that supports drafts, publication, comment moderation, and readership statistics.",
    "responsibilities": [
      "Built public discovery pages for recent poems, a searchable catalogue, an author biography, and an archive organised by year.",
      "Implemented reader registration and sign-in for full poems and account-linked comments.",
      "Added editorial controls for drafting, revising, publishing, and removing poems and moderating discussion.",
      "Connected likes, read counts, estimated reading time, and popular-poem statistics to the reading and editorial views."
    ],
    "architecture": "Next.js App Router organises the public, reader, and administrator routes. The homepage uses GSAP for its introduction. Local JSON files persist the publication’s content and account data. Site identity settings feed shared interface elements, allowing the editor to change the publication name, tagline, or biography from the dashboard.",
    "stack": [
      "Next.js",
      "TypeScript",
      "GSAP"
    ],
    "archFlow": [
      "Editorial draft",
      "Published collection",
      "Search and archive",
      "Signed-in reading",
      "Discussion and moderation"
    ],
    "challenges": [
      "Discovery and reading have different access requirements. Visitors can browse the catalogue, while the full poem and attributed discussion sit behind reader sign-in. Editorial routes are reserved for the administrator.",
      "File-backed storage makes a small publication easy to run without a separate database service. It also makes persistent writable storage a deployment requirement for keeping new poems, comments, and settings across restarts."
    ]
  },
  {
    "slug": "mira",
    "title": "MIRA",
    "shortTitle": "MIRA",
    "role": "Desktop Application Developer",
    "category": "desktop",
    "cover": "assets/projects/mira/laptop-cover.webp",
    "tags": [
      "Python",
      "OCR",
      "Markdown"
    ],
    "desc": "Converts documents and scanned pages into editable Markdown on Windows. Readers can review, reorder, and merge the results locally.",
    "lede": "MIRA is an offline-first Windows workspace for turning mixed source documents into Markdown. Users control conversion order, inspect the extracted text, and choose individual files or a merged document.",
    "linkLabel": "GitHub Repository",
    "linkUrl": "https://github.com/fathirramadhan-web/MIRA",
    "context": "A research packet may include a Word document, a spreadsheet, and scanned pages. Each format needs a different extraction method, yet the final reading order still matters. MIRA makes the queue editable before conversion and exposes the assembled Markdown for correction before export.",
    "responsibilities": [
      "Built a drag-and-drop queue for files and folders with manual reordering and selection.",
      "Integrated MarkItDown for format conversion and bundled Tesseract OCR for scans in Indonesian, English, Javanese, Sundanese, and Arabic.",
      "Added editable Markdown previews and separate or merged output with a custom filename.",
      "Provided an optional Docling PDF engine for complex layouts and tables.",
      "Added editable mind maps derived from document structure, with HTML, PDF, PNG, and Markdown export."
    ],
    "architecture": "The desktop workflow starts with an ordered queue. Conversion follows the source format, using document extraction or OCR as appropriate. Users can review and edit the result, copy it, or save it. Document structure can also feed a mind map. An optional AI mode uses a provider configured by the user for tasks such as cleanup or summarisation.",
    "stack": [
      "Python",
      "OCR",
      "Markdown"
    ],
    "archFlow": [
      "Ordered source files",
      "Format extraction or OCR",
      "Editable Markdown",
      "Merge or individual export"
    ],
    "gallery": [
      {
        "src": "assets/projects/mira/preview.webp",
        "caption": "Documents in the conversion queue"
      },
      {
        "src": "assets/projects/mira/detail.webp",
        "caption": "Reviewing a merged document"
      }
    ],
    "galleryLayout": "2",
    "galleryMedia": "desktop",
    "challenges": [
      "A scan can yield readable words and still lose the layout of a table. MIRA provides bundled OCR for ordinary scans and an optional Docling installation for more complex PDFs. The editable preview gives the user a place to correct the extraction before saving.",
      "Combining several files makes ordering errors costly. The visible queue establishes the merge sequence up front, while per-document output remains available when the source boundaries matter."
    ]
  },
  {
    "slug": "fraud-detection",
    "title": "Credit Card Fraud Detection",
    "shortTitle": "Credit Card Fraud Detection",
    "role": "Machine Learning Developer",
    "category": "ml",
    "cover": "assets/projects/fraud-detection/cover.webp",
    "tags": [
      "Python",
      "XGBoost",
      "Streamlit"
    ],
    "desc": "Compares classification and anomaly detection models on imbalanced transaction data.",
    "lede": "A reproducible fraud-detection lab compares supervised classifiers and an anomaly detector, then exposes the selected decision thresholds through a CLI and a Streamlit review interface.",
    "linkLabel": "GitHub Repository",
    "linkUrl": "https://github.com/fathirramadhan-web/fraud-detection",
    "context": "Only 492 of the 284,807 transactions in the reference dataset are labelled fraudulent. At that prevalence, predicting every transaction as legitimate would still appear highly accurate. The study therefore evaluates precision, recall, F1, and precision-recall area, making the cost of missed fraud and unnecessary reviews visible.",
    "responsibilities": [
      "Removed 1,081 exact duplicate rows and inspected class balance, transaction amounts, and fraud frequency by hour.",
      "Engineered log-amount and cyclical time-of-day features while retaining the supplied PCA components.",
      "Compared logistic regression, random forest, isolation forest, and XGBoost using a shared preprocessing pipeline.",
      "Tuned hyperparameters and decision thresholds on training folds and persisted the thresholds alongside the models.",
      "Built single-transaction and batch scoring paths plus model-comparison and exploratory views."
    ],
    "architecture": "The common preprocessing module is reused by training, command-line prediction, and Streamlit. Training computes out-of-fold probabilities for threshold selection and exports model artefacts, thresholds, and evaluation metrics. The CLI accepts a JSON transaction or CSV batch. The interface exposes the same decisions to an analyst reviewing an individual case or comparing models.",
    "stack": [
      "Python",
      "XGBoost",
      "Streamlit"
    ],
    "archFlow": [
      "Cleaned transactions",
      "Shared features",
      "Training folds",
      "Threshold selection",
      "Held-out evaluation",
      "Batch and interactive scoring"
    ],
    "gallery": [
      {
        "src": "assets/projects/fraud-detection/preview.webp",
        "caption": "Single transaction input"
      },
      {
        "src": "assets/projects/fraud-detection/detail.webp",
        "caption": "Comparison of detection models"
      }
    ],
    "galleryLayout": "2",
    "galleryMedia": "desktop",
    "challenges": [
      "A high score is only useful once a review threshold is chosen. Persisting the threshold with the trained model keeps batch and interactive decisions consistent and avoids choosing a cutoff using the held-out examples.",
      "On the repository’s evaluation, tuned XGBoost achieved 0.9605 precision and 0.7684 recall, with PR AUC of 0.8177. That operating point produced relatively few false alarms but still missed some fraud. Logistic regression reached 0.8000 recall with lower precision, illustrating the review workload behind the model choice."
    ]
  },
  {
    "slug": "house-price-prediction",
    "title": "Jakarta House Price Prediction",
    "shortTitle": "Jakarta House Price Prediction",
    "role": "Machine Learning Developer",
    "category": "ml",
    "cover": "assets/projects/house-price-prediction/cover.webp",
    "tags": [
      "Python",
      "Streamlit",
      "FastAPI"
    ],
    "desc": "Estimates house prices in Jakarta using linear regression and tree-based models, with predictions available through a web interface and API.",
    "lede": "A Jakarta housing study compares three regression models on 10,000 listings and makes price estimates available through a Streamlit form, a FastAPI endpoint, and batch prediction.",
    "linkLabel": "GitHub Repository",
    "linkUrl": "https://github.com/fathirramadhan-web/house-price-prediction",
    "context": "Two properties with the same number of bedrooms can differ substantially in land area, building area, and location. The project tests how much those listing attributes explain asking prices. Estimates and evaluation errors are expressed in rupiah so a reader can interpret them alongside the original listings.",
    "responsibilities": [
      "Cleaned property records, converted numeric fields, and removed rows with missing or nonpositive target prices.",
      "Engineered building-to-land ratio, total rooms, and room density alongside district and city features.",
      "Compared linear regression, random forest, and gradient boosting using a seeded 80/20 split and five-fold tuning on the training set.",
      "Evaluated predictions on the original currency scale and exposed the fitted workflow to interactive, API, and CSV consumers."
    ],
    "architecture": "Training applies a log transformation to the price target. At prediction time the inverse transformation returns estimates to rupiah. The analysis script produces exploratory figures, the training script writes the models and metrics, and the prediction script scores files. Streamlit supports manual exploration and FastAPI provides a programmatic entry point.",
    "stack": [
      "Python",
      "Streamlit",
      "FastAPI"
    ],
    "archFlow": [
      "Listing data",
      "Cleaning and property features",
      "Log-price regression",
      "Rupiah estimates",
      "Model evaluation and serving"
    ],
    "gallery": [
      {
        "src": "assets/projects/house-price-prediction/preview.webp",
        "caption": "Interactive price estimate"
      },
      {
        "src": "assets/projects/house-price-prediction/detail.webp",
        "caption": "Regression model evaluation"
      }
    ],
    "galleryLayout": "2",
    "galleryMedia": "desktop",
    "challenges": [
      "Optimising on a transformed target can make errors hard to interpret. Reporting RMSE, MAE, and R² after converting predictions back to rupiah preserves the connection between model error and property price.",
      "The repository reports a held-out R² of 0.851 for tuned gradient boosting, compared with 0.791 for its baseline. Stacking gradient boosting and random forest reached 0.825. In this experiment the additional model complexity did not improve the final estimate."
    ]
  },
  {
    "slug": "telco-churn-prediction",
    "title": "Telco Customer Churn",
    "shortTitle": "Telco Customer Churn",
    "role": "Machine Learning Developer",
    "category": "ml",
    "cover": "assets/projects/telco-churn-prediction/cover.webp",
    "tags": [
      "Python",
      "Optuna",
      "Streamlit"
    ],
    "desc": "Compares baseline and tuned classifiers for predicting customer churn, with evaluation results in Streamlit.",
    "lede": "A customer-retention modelling study compares three classifiers on 7,043 telecom records, tunes each decision threshold, and presents the resulting churn predictions in Streamlit.",
    "linkLabel": "GitHub Repository",
    "linkUrl": "https://github.com/fathirramadhan-web/telco-churn-prediction",
    "context": "A retention team needs to decide whom to contact. Lowering the churn threshold can identify more customers at risk, but it can also increase outreach to customers who would stay. The project evaluates that decision on a held-out set of 1,409 customer records and reports precision and recall alongside overall ranking quality.",
    "responsibilities": [
      "Cleaned billing fields, handled blank total-charge values, and removed the customer identifier from the model inputs.",
      "Created tenure bands, average-charge features, and counts of add-on services from raw customer records.",
      "Compared logistic regression, random forest, and XGBoost, then ran 80 Optuna trials per model with out-of-fold F1 as the tuning objective.",
      "Reused the same cleaning code for training, command-line scoring, and the Streamlit prediction and evaluation views."
    ],
    "architecture": "Numeric inputs are standardised and categorical fields are one-hot encoded with support for previously unseen values. The training stage writes baseline comparisons. Tuning pairs each model with its own decision threshold, and the evaluation stage measures those choices on held-out customers. The application presents the saved model for individual predictions.",
    "stack": [
      "Python",
      "Optuna",
      "Streamlit"
    ],
    "archFlow": [
      "Customer records",
      "Shared preprocessing",
      "Baseline comparison",
      "Optuna and thresholds",
      "Held-out evaluation",
      "Streamlit scoring"
    ],
    "gallery": [
      {
        "src": "assets/projects/telco-churn-prediction/preview.webp",
        "caption": "Customer churn prediction interface"
      },
      {
        "src": "assets/projects/telco-churn-prediction/detail.webp",
        "caption": "Evaluation on held-out customers"
      }
    ],
    "galleryLayout": "2",
    "galleryMedia": "desktop",
    "challenges": [
      "Ranking customers by risk and deciding which ones to flag are distinct steps. The tuned XGBoost model used a threshold of 0.35 and achieved 0.5723 precision and 0.7299 recall. Its held-out F1 rose from 0.6201 to 0.6416, with ROC AUC of 0.8472.",
      "New scoring records may contain billing gaps or categories absent from training. Shared cleaning and an encoder configured for unknown values keep the CLI and interface aligned with the training pipeline."
    ]
  },
  {
    "slug": "findmyjob",
    "title": "FindMyJob",
    "shortTitle": "FindMyJob",
    "role": "Python Developer",
    "category": "tools",
    "cover": "assets/projects/findmyjob/cover.webp",
    "tags": [
      "Python",
      "Playwright",
      "Google Sheets"
    ],
    "desc": "Matches vacancies to a CV and organises them in Google Sheets. Applicants review each application before submission.",
    "lede": "FindMyJob turns a CV into a ranked list of vacancies, records why each listing matched, and carries approved opportunities into an assisted application workflow.",
    "linkLabel": "GitHub Repository",
    "linkUrl": "https://github.com/fathirramadhan-web/FindMyJob",
    "context": "A vacancy can appear on several portals under different URLs. Saving each link separately makes it hard to tell which roles are new, which skills are missing, and which applications are already underway. FindMyJob gives the applicant one review sheet for those decisions. A listing retains its match score, skill gaps, approval, stage, and notes as it moves through the process.",
    "responsibilities": [
      "Built CV ingestion for PDF, DOCX, and plain text, extracting skills and deriving search terms from the applicant’s own experience.",
      "Combined role queries with target locations and enriched newly discovered listings with descriptions and salary information where available.",
      "Implemented cross-portal deduplication and a 0–100 match score accompanied by matched and missing skills.",
      "Connected the local Excel workbook to Google Sheets so applicants can review jobs, change stages, and bring those edits back into the local workflow.",
      "Added browser-assisted form entry for approved vacancies, with the applicant reviewing the completed form before submission."
    ],
    "architecture": "The Python CLI coordinates four stages. The CV module creates a weighted skill profile. The search module collects and enriches vacancies. The workbook layer normalises company names and titles and keeps a record for each opportunity. The Sheets integration exchanges reviewer decisions with that workbook. When an applicant selects an approved role, Playwright opens the application flow and assists with entering the available information.",
    "stack": [
      "Python",
      "Playwright",
      "Google Sheets"
    ],
    "archFlow": [
      "CV skill profile",
      "Portal search",
      "Listing enrichment",
      "Deduplicated shortlist",
      "Applicant review",
      "Assisted application"
    ],
    "challenges": [
      "A URL identifies a posting on one portal, but an applicant needs to recognise the same vacancy across portals. Matching on normalised employer and title reduces repeat reviews, while the skill breakdown explains why a vacancy earned its score.",
      "An automated search can find suitable roles without knowing whether the applicant wants to pursue them. Keeping approval, application stage, and final submission under applicant control separates a recommendation from a decision to apply."
    ]
  },
  {
    "slug": "frenbot",
    "title": "Frenbot",
    "shortTitle": "Frenbot",
    "role": "Python Developer",
    "category": "tools",
    "cover": "assets/projects/frenbot/cover.webp",
    "tags": [
      "Python",
      "Telegram",
      "MCP"
    ],
    "desc": "Lets Smartfren subscribers monitor their quota and manage account services through Telegram or a command-line client.",
    "lede": "Frenbot brings Smartfren account balances, quota monitoring, and package selection to a Telegram bot, a terminal menu, and an MCP integration.",
    "linkLabel": "GitHub Repository",
    "linkUrl": "https://github.com/fathirramadhan-web/frenbot",
    "context": "An account balance alone does not tell a subscriber whether a package is worth renewing. Frenbot brings together remaining data, expiry, validity period, price, and available payment methods. A subscriber can inspect the offer and its benefits before deciding whether and how to purchase it.",
    "responsibilities": [
      "Built account summaries covering airtime balance, active packages, and remaining data, voice, and SMS allowances.",
      "Implemented a paginated personalised catalogue and detailed offer views with validity periods, discounts, and payment eligibility.",
      "Ranked eligible packages by price per gigabyte and used remaining quota and package duration to inform a buy-or-wait recommendation.",
      "Connected quota and catalogue operations to Telegram, a numbered CLI menu, and an MCP server.",
      "Added purchase status checks for supported payment flows and configurable quota monitoring."
    ],
    "architecture": "The Python entry point selects the requested interface. A shared MySF client handles account operations, while a separate service layer assembles offer details, recommendations, and payment status. The Telegram adapter formats interactive responses, the CLI reuses the presentation helpers, and the MCP adapter exposes structured operations over standard input and output.",
    "stack": [
      "Python",
      "Telegram",
      "MCP"
    ],
    "archFlow": [
      "Subscriber interface",
      "Shared account client",
      "Quota and offer details",
      "Eligibility and recommendation",
      "Payment status"
    ],
    "gallery": [
      {
        "src": "assets/projects/frenbot/preview.webp",
        "caption": "Repository command-line demonstration"
      }
    ],
    "galleryLayout": "2",
    "galleryMedia": "desktop",
    "challenges": [
      "Personalised offers and payment eligibility can vary by subscriber. A short-lived catalogue cache reduces repeated lookups during browsing, while the detail view exposes price, validity, and eligible payment methods before confirmation.",
      "A Telegram message, terminal screen, and structured tool response need different presentations of the same account state. Keeping account and package logic in one service layer lets each interface render the same information in its own format."
    ]
  }
];
