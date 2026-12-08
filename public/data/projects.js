/* Centralized Content & Evidence Model for SR KING Official Portfolio (srkings.in)
 * Edit this single file to update project statuses, links, logos, or add new projects.
 * Strictly excludes confidential companion systems and omits public tech-stack lists.
 */
window.SRK_CONTENT = {
  brand: {
    name: "SR KING",
    identifiers: ["SRKING5306", "Project Uniplex"],
    positioning: "Full-Stack Indie Builder • UPI Payment Infrastructure • Telegram Bots & Android Applications",
    philosophy: "Smart Work Over Hard Work.",
    journeyRange: "2022–2026",
    location: "India",
    email: "support@srkings.in",
    brandImage: "/assets/srking-brand.png",
    links: {
      telegram: "https://t.me/SRKING5306",
      telegramChannel: "https://t.me/SRK_ERA",
      instagram: "https://www.instagram.com/srking5306/",
      youtube: "https://www.youtube.com/@SRKING5306",
      github: "https://github.com/srking5306",
      devto: "https://dev.to/srking5306",
      hashnode: "https://fampaygateway.hashnode.dev/",
      peerlist: "https://peerlist.io/srking5306",
    },
  },

  flagships: [
    {
      id: "fampay-gateway",
      slug: "/projects/fampay-gateway",
      index: "01",
      name: "SR KING FamPay Gateway",
      category: "Fintech • UPI Payment Infrastructure",
      status: "Live & Operational",
      statusTone: "live",
      evidenceLevel: "VERIFIED_PUBLIC",
      developmentDuration: "~8–12 months (builder estimate)",
      logo: "/assets/fampay-gateway.webp",
      shortDescription:
        "Independent FamPay UPI integration tool enabling merchants to generate locked payment links and QR codes with automated order verification.",
      longDescription:
        "Built for Indian indie developers, Telegram bot owners, and small sellers who need automated UPI payment confirmation without giving up custody of funds. Payments settle directly into the merchant's own FamPay UPI ID with zero platform commission.",
      disclaimer:
        "SR King FamPay Gateway is an independent integration tool. It is not affiliated with, sponsored by, or endorsed by FamPay.",
      officialUrl: "https://pay.srkings.in/",
      links: [
        { label: "Visit Live Project", url: "https://pay.srkings.in/", primary: true },
        { label: "API & Webhook Docs", url: "https://pay.srkings.in/integration" },
        { label: "Free QR & Link Tools", url: "https://pay.srkings.in/tools" },
        { label: "Python SDK (PyPI)", url: "https://pypi.org/project/fampaygateway/" },
        { label: "Node.js SDK (npm)", url: "https://www.npmjs.com/package/fampay-gateway" },
        { label: "Python Repo", url: "https://github.com/srking5306/fampay-gateway-python" },
        { label: "JS Repo", url: "https://github.com/srking5306/fampay-gateway-js" },
      ],
      features: [
        "Direct peer-to-peer FamPay UPI settlement with ₹0 platform fee",
        "Public UPI QR code and payment-link generator",
        "31-day locked order lifecycle with automated order verification",
        "Automatic receipt checking paired with 12-digit UTR backup and double-spend locking",
        "HMAC-SHA256 signed webhook notifications and order-status verification endpoint",
        "Official published Python and Node.js SDK packages",
      ],
      limitations: [
        "Independent integration tool — not affiliated with or endorsed by FamPay.",
        "Automatic matching pauses when identical overlapping amounts arrive simultaneously, falling back to unique 12-digit UTR verification.",
      ],
      architectureTitle: "Payment Verification Workflow (Conceptual)",
      architectureSteps: [
        { code: "01", title: "Merchant Setup", desc: "Connects UPI ID & verification settings" },
        { code: "02", title: "Link or QR", desc: "Creates locked payment link or QR" },
        { code: "03", title: "Customer Pays", desc: "Completes direct UPI payment" },
        { code: "04", title: "Verification", desc: "Checks payment signal & UTR lock" },
        { code: "05", title: "Order Locked", desc: "Marks order verified (31-day lock)" },
        { code: "06", title: "Confirmation", desc: "Signed webhook or status API update" },
      ],
    },
    {
      id: "sr-king-agent",
      slug: "/projects/sr-king-agent",
      index: "02",
      name: "SR KING Agent",
      category: "Android • Voice-Controlled Assistant",
      status: "Personal Project • Active Upgrades",
      statusTone: "upgrading",
      evidenceLevel: "USER_PROVIDED",
      developmentDuration: "~2 months (builder estimate)",
      logo: "/assets/sr-agent.png",
      shortDescription:
        "Personal Android voice-control assistant activated by a 3-second power-button hold to execute supported phone operations by voice.",
      longDescription:
        "Designed to remove repetitive phone navigation without relying on traditional wake phrases like 'Hey Google'. Activated directly through a 3-second power-button hold, SR KING Agent interprets spoken instructions and triggers supported Android actions within system permission boundaries.",
      disclaimer:
        "Personal project under active upgrade. Available operations depend on Android permissions, OS restrictions, and device configuration.",
      officialUrl: null,
      links: [],
      features: [
        "3-second power-button hold activation (no 'Hey Google' wake phrase required)",
        "Intended voice-driven control for supported device settings",
        "Intended YouTube search and playback actions",
        "Intended messaging, calling, and supported download/installation workflows",
        "Ongoing personal upgrades expanding reliability and command coverage",
      ],
      limitations: [
        "Private personal project — no public download or public source repository.",
        "Does not bypass Android permission checks or OS-level restrictions; exact command availability varies by permission grant.",
      ],
      architectureTitle: "Voice Command Execution Flow (Conceptual)",
      architectureSteps: [
        { code: "01", title: "3s Power Hold", desc: "Hardware trigger activates agent" },
        { code: "02", title: "Voice Input", desc: "Captures spoken user command" },
        { code: "03", title: "Intent Parse", desc: "Identifies requested phone task" },
        { code: "04", title: "Permission Gate", desc: "Checks Android OS & capability rules" },
        { code: "05", title: "Action Run", desc: "Executes supported device operation" },
        { code: "06", title: "Feedback", desc: "Confirms completed result to user" },
      ],
    },
    {
      id: "private-temp-mail",
      slug: "/projects/private-temp-mail",
      index: "03",
      name: "SR KING Private Temp Mail",
      category: "Private Web Utility • Invite-Only",
      status: "Personal Use • Invite-Only • Upgrading",
      statusTone: "private",
      evidenceLevel: "VERIFIED_PUBLIC",
      developmentDuration: "Active personal utility",
      logo: null,
      monogram: "TM",
      shortDescription:
        "Private, invite-only @srkings.in disposable email and automatic OTP management portal built for controlled personal use.",
      longDescription:
        "A controlled-access private email utility providing instant disposable @srkings.in addresses, automated OTP detection, and per-user daily quotas. Public registration is intentionally closed; access requires Google authentication and explicit administrator approval.",
      disclaimer:
        "Not an open public SaaS product. Public visitors only see the access-gated sign-in screen.",
      officialUrl: "https://mail.srkings.in/",
      links: [
        { label: "Visit Private Portal", url: "https://mail.srkings.in/", primary: true },
      ],
      features: [
        "Private @srkings.in catch-all disposable email routing",
        "Automatic OTP extraction and private inbox organization",
        "Google sign-in with administrator approval gate",
        "Editable per-user daily alias quotas for invited users",
      ],
      limitations: [
        "Invite-only personal utility — no public self-service registration.",
        "Under ongoing upgrades; internal inbox data is strictly private.",
      ],
      architectureTitle: "Private Mail Routing Flow (Conceptual)",
      architectureSteps: [
        { code: "01", title: "Incoming Mail", desc: "Sent to disposable @srkings.in alias" },
        { code: "02", title: "Domain Routing", desc: "Catch-all routes mail privately" },
        { code: "03", title: "Private Sync", desc: "Background sync parses subject & OTP" },
        { code: "04", title: "Access Gate", desc: "Verifies approved Google account" },
        { code: "05", title: "Private Inbox", desc: "Displays isolated messages & OTP" },
      ],
    },
  ],

  automation: {
    id: "automation-systems",
    slug: "/projects/automation-systems",
    index: "04",
    name: "Automation & Bot Systems",
    category: "Telegram & Discord Automation",
    status: "Ongoing Development • Public Examples Available",
    headlineStat: "500+ Telegram bots built and iterated over time",
    statFootnote: "Approximate cumulative figure (500–600), self-reported across experimental and production builds since 2022. Not an audited count of currently active bots.",
    description:
      "Extensive hands-on experience designing, testing, and iterating on Telegram and Discord automation systems—covering automated UPI payment flows, digital delivery, user workflows, and backend integrations.",
    links: [
      { label: "Telegram UPI Shop Bot (GitHub)", url: "https://github.com/srking5306/telegram-upi-shop-bot-india", primary: true },
      { label: "Discord UPI Shop Bot (GitHub)", url: "https://github.com/srking5306/discord-upi-shop-bot-india" },
      { label: "Developer Articles (DEV.to)", url: "https://dev.to/srking5306" },
    ],
    useCases: [
      { title: "Payment Automation", desc: "Automated UPI checkout links, order tracking, and verified confirmation loops." },
      { title: "Digital Delivery Workflows", desc: "Instant role assignment or digital product unlock triggered after verified payment." },
      { title: "Interactive Bot Flows", desc: "Structured command menus, inline actions, and automated user responses." },
      { title: "Backend Integrations", desc: "Connecting bots cleanly with external webhooks and status APIs." },
    ],
    architectureTitle: "Automated Bot Checkout Flow (Conceptual)",
    architectureSteps: [
      { code: "01", title: "User Command", desc: "Selects item or action inside bot" },
      { code: "02", title: "Order Created", desc: "Generates unique locked payment link" },
      { code: "03", title: "Payment Check", desc: "Receives signed verification signal" },
      { code: "04", title: "Auto Delivery", desc: "Unlocks role or digital item cleanly" },
    ],
  },

  androidSuite: [
    {
      id: "sr-booster",
      monogram: "SB",
      name: "SR Booster",
      category: "Android Network Utility",
      status: "Built • Personal",
      description:
        "Network utility featuring a Smart DNS Lab that tests Private DNS providers under current conditions and applies supported configurations automatically.",
      limitations:
        "Certain operations require additional Termux and USB debugging setup. Designed for DNS testing and configuration, not guaranteed universal speed increases.",
    },
    {
      id: "sr-cleaner",
      monogram: "SC",
      name: "SR Cleaner",
      category: "Android Device Utility",
      status: "Built • Personal",
      description:
        "Cache-cleaning and background app management utility with optional automatic hourly cleaning under specified device conditions.",
      limitations:
        "Automatic hourly cleaning requires the phone screen to remain ON and the device unlocked. Operates within standard Android permission boundaries.",
    },
    {
      id: "sr-king-plays",
      monogram: "SP",
      name: "SR King Plays",
      category: "Android Video Utility",
      status: "Built • Personal",
      description:
        "Video utility that accepts supported video links and provides available quality options, including Ultra HD where supported by the source.",
      limitations:
        "Supports only available resolutions from supported links; does not promise unrestricted downloading or bypassing platform restrictions.",
    },
    {
      id: "sr-caller",
      monogram: "CL",
      name: "SR Caller",
      category: "Android Dialer Application",
      status: "Previously Developed",
      description: "Custom Android dialer and calling application built for clean, direct calling functionality.",
      limitations: "Personal build; not published on Play Store.",
    },
    {
      id: "sr-gallery",
      monogram: "SG",
      name: "SR Gallery",
      category: "Android Gallery Application",
      status: "Previously Developed",
      description: "Custom Android media gallery application providing standard photo and media browsing functionality.",
      limitations: "Personal build; not published on Play Store.",
    },
    {
      id: "parental-control",
      monogram: "PC",
      name: "Parental Control App",
      category: "Android Application",
      status: "Built • Feature Details Pending",
      description: "Custom parental-control Android application developed independently.",
      limitations: "Detailed feature scope and official naming awaiting final confirmation.",
    },
  ],

  journey: [
    {
      period: "2022 — Early Exploration",
      title: "Independent Building Begins",
      desc: "Started experimenting with automation scripts, early Telegram bots, and practical tools built to remove repetitive manual tasks.",
    },
    {
      period: "2023–2024 — Automation & Android",
      title: "High-Volume Bot Iteration & Mobile Utilities",
      desc: "Iterated rapidly across hundreds of experimental and functional Telegram bots alongside custom Android utility apps (dialer, gallery, network, and maintenance tools).",
    },
    {
      period: "2025–2026 — Infrastructure & Smart Systems",
      title: "Live Payment Infrastructure, Voice Agent & Private Tools",
      desc: "Launched SR KING FamPay Gateway (8–12 month build with public SDKs), engineered SR KING Agent (~2 month voice-control build), and built Private Temp Mail using AI-assisted workflows and Vibe Coding.",
    },
  ],

  collaborationAreas: [
    {
      index: "01",
      title: "Websites & Interactive Experiences",
      desc: "Mobile-first editorial websites, portfolio experiences, interactive interfaces, and purpose-built web tools.",
      example: "SR KING Portfolio & Public Tools",
    },
    {
      index: "02",
      title: "Telegram Bots & Automation",
      desc: "Custom bot workflows, automated digital delivery, user management, and repetitive task automation.",
      example: "Telegram & Discord UPI Shop Bots",
    },
    {
      index: "03",
      title: "Payment Integration & Workflow Tools",
      desc: "Direct UPI payment-link flows, order verification automation, and signed webhook integrations.",
      example: "SR KING FamPay Gateway (Independent Tool)",
    },
    {
      index: "04",
      title: "Android Utility Applications",
      desc: "Practical, lightweight Android utility concepts focused on streamlining everyday phone workflows.",
      example: "SR KING Agent, SR Booster & SR Cleaner",
    },
    {
      index: "05",
      title: "Private Tools & Controlled Dashboards",
      desc: "Invite-only utilities, internal dashboards, and quota-controlled private portals.",
      example: "SR KING Private Temp Mail",
    },
  ],
};
