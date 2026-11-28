import {
  backend,
  chatzy,
  connectify,
  css,
  devcanvas,
  Devscreen,
  Docsy,
  Ecom,
  express,
  FlowForge,
  git,
  html,
  InvoicePilot,
  javascript,
  MERN,
  mobile,
  mongodb,
  neosao,
  nextauth,
  nextjs,
  nodejs,
  PixelForge,
  postgre,
  quickbite,
  REACT_JS,
  reactjs,
  RepoLens,
  tailwind,
  Twitter,
  typescript,
  web,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "experience",
    title: "Experience",
  },
  {
    id: "work",
    title: "Projects",
  },
  {
    id: "certificates",
    title: "Certificates",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

export const socialLinks = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/yashlagare",
    icon: "FaLinkedin",
  },
  {
    name: "GitHub",
    url: "https://github.com/YashLagare",
    icon: "FaGithub",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/yashlagare/?hl=en",
    icon: "FaInstagram",
  },
  {
    name: "Twitter",
    url: "https://x.com/YashLagare",
    icon: "FaTwitter",
  },
];

const services = [
  {
    title: "Frontend Development",
    icon: web,
  },
  {
    title: "Backend Development",
    icon: backend,
  },
  {
    title: "Responsive Web Applications",
    icon: mobile,
  },
  // {
  //   title: "Creator",
  //   icon: creator,
  // },
];

const technologies = [
  {
    name: "React JS",
    icon: reactjs,
    position: [0, 0, 0],
  },
  {
    name: "Next JS",
    icon: nextjs,
    position: [2, 0, 0],
  },
  {
    name: "Express JS",
    icon: express,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },

  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "PostgreSQL",
    icon: postgre,
  },
  // {
  //   name: "sql",
  //   icon: sql,
  // },
  {
    name: "git",
    icon: git,
  },
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  // {
  //   name: "Java",
  //   icon: java,
  // },
  // {
  //   name: "JWT",
  //   icon: jwt,
  // },
  {
    name: "NextAuth",
    icon: nextauth,
  },
  // {
  //   name: "figma",
  //   icon: figma,
  // },
  // {
  //   name: "docker",
  //   icon: docker,
  // },
];

const projects = [
  {
    slug: "flowforge",

    tagline:
      "Visual workflow automation platform with real-time collaboration, browser automation, AI-powered workflows, and durable background execution.",

    quickFacts: {
      Category: "Workflow Automation SaaS",
      Duration: "1 month",
      Role: "Full Stack Developer",
      Status: "Production Ready",
    },

    name: "FlowForge",

    description:
      "FlowForge is a production-grade workflow automation platform inspired by modern automation tools like n8n and Zapier. It enables users to visually build, collaborate on, schedule, and execute browser automation workflows without writing code. The platform features a drag-and-drop workflow builder powered by React Flow, real-time collaboration with Liveblocks, durable background execution using Trigger.dev, browser automation through Stagehand and Browserbase, and native Google Sheets integration with reusable encrypted Connections. Built with Next.js 16, React 19, TypeScript, Drizzle ORM, and Neon PostgreSQL, FlowForge showcases scalable SaaS architecture with Server Actions, Clerk Organizations, secure credential management, scheduled workflow execution, role-based access control, subscription-based feature gating, and production-ready engineering practices.",

    features: [
      "Advanced Loop / Iterator nodes for batch processing, enabling workflows to iterate over arrays and execute downstream nodes for each item with safe loop controls.",
      "Visual drag-and-drop workflow builder using React Flow.",
      "Real-time collaborative editing with live cursors powered by Liveblocks.",
      "Browser automation powered by Stagehand and Browserbase.",
      "AI-powered workflow nodes for intelligent automation.",
      "Durable background workflow execution using Trigger.dev.",
      "Cron-based Schedule Trigger for recurring automated workflows.",
      "Native Google Sheets integration with encrypted reusable Connections.",
      "Centralized Connections dashboard for secure third-party integrations.",
      "Secure authentication, organizations, and role-based access using Clerk.",
      "Subscription-based feature gating with Free and Pro plans.",
      "Workflow persistence using Neon PostgreSQL and Drizzle ORM.",
      "Next.js Server Actions powering secure backend operations.",
      "Production monitoring with Sentry and transactional emails via Resend.",
      "Modern responsive dashboard built using Tailwind CSS and shadcn/ui.",
    ],

    tags: [
      { name: "Next.js 16", color: "blue-text-gradient" },
      { name: "React 19", color: "green-text-gradient" },
      { name: "TypeScript", color: "blue-text-gradient" },
      { name: "React Flow", color: "orange-text-gradient" },
      { name: "Liveblocks", color: "pink-text-gradient" },
      { name: "Trigger.dev", color: "green-text-gradient" },
      { name: "Stagehand", color: "blue-text-gradient" },
      { name: "Browserbase", color: "orange-text-gradient" },
      { name: "Google Sheets API", color: "green-text-gradient" },
      { name: "Clerk", color: "pink-text-gradient" },
      { name: "Neon PostgreSQL", color: "green-text-gradient" },
      { name: "Drizzle ORM", color: "blue-text-gradient" },
      { name: "Tailwind CSS", color: "orange-text-gradient" },
    ],

    image: FlowForge,

    source_code_link: "https://github.com/YashLagare/FlowForge",

    live_link: "https://flow-forge-ebon.vercel.app/",
  },

  {
    slug: "docsy",

    tagline:
      "Multi-tenant document workspace for asking AI-assisted questions against selected documents with source-referenced answers.",

    quickFacts: {
      Category: "AI Document SaaS",
      Duration: "1 month",
      Role: "Full Stack Developer",
      Status: "Production Ready",
    },

    name: "Docsy",

    description:
      "Docsy is a multi-tenant document workspace built with Next.js, React, TypeScript, PostgreSQL, and Prisma that helps users organize documents and understand long-form content through AI-assisted question answering. Users can create isolated workspaces, upload and manage supported documents, select specific sources for conversations, and receive streamed AI-generated answers with source references that make important information easier to verify. The platform includes workspace-scoped document and chat management, authentication and organization membership, usage tracking, search, account management, subscription-based entitlements, and Stripe billing. Docsy focuses on making document-based AI interactions more transparent by helping users connect generated answers back to their original sources.",

    features: [
      "Multi-tenant workspace architecture with isolated documents, chats, members, usage, and subscriptions.",
      "Upload and manage PDF, DOCX, TXT, and Markdown documents within workspaces.",
      "Create AI-assisted conversations using selected documents as sources.",
      "Stream AI-generated responses for a responsive document Q&A experience.",
      "Source references attached to answers to make important information easier to verify.",
      "Workspace-scoped document and conversation search.",
      "Secure authentication and organization membership management using Better Auth.",
      "Usage tracking and server-controlled subscription entitlements.",
      "Stripe integration for subscription billing and plan management.",
      "Transactional email workflows powered by Resend.",
      "PostgreSQL data persistence using Neon and Prisma ORM.",
      "Responsive SaaS dashboard built with Next.js, React, TypeScript, and Tailwind CSS.",
    ],

    tags: [
      { name: "Next.js 16", color: "blue-text-gradient" },
      { name: "React 19", color: "green-text-gradient" },
      { name: "TypeScript", color: "blue-text-gradient" },
      { name: "PostgreSQL", color: "orange-text-gradient" },
      { name: "Prisma", color: "blue-text-gradient" },
      { name: "Neon", color: "green-text-gradient" },
      { name: "Better Auth", color: "pink-text-gradient" },
      { name: "AI Integration", color: "green-text-gradient" },
      { name: "Stripe", color: "blue-text-gradient" },
      { name: "Resend", color: "pink-text-gradient" },
      { name: "Tailwind CSS", color: "orange-text-gradient" },
    ],

    image: Docsy,

    source_code_link: "https://github.com/YashLagare/Docsy",

    live_link: "https://docsy-smoky.vercel.app/",
  },

  {
    slug: "repolens",

    tagline:
      "AI-powered codebase analysis platform with AST parsing, automated code health reports, and RAG-based repository Q&A.",

    quickFacts: {
      Category: "AI Developer Tool",
      Duration: "1 month",
      Role: "Full Stack Developer",
      Status: "Production Ready",
    },

    name: "RepoLens",

    description:
      "RepoLens is an AI-powered codebase analysis platform that helps developers understand unfamiliar repositories, identify potential issues, and explore code through intelligent, context-aware conversations. It supports GitHub repository imports and ZIP uploads, using Tree-sitter AST parsing to understand code structure and generate meaningful code chunks. The platform combines static code analysis with AI-powered reviews across architecture, security, performance, code quality, and testing. Its RAG-based chat retrieves relevant code from PostgreSQL with pgvector and provides answers grounded in repository context, including file paths and line references. It also features an interactive Code Explorer, AI-generated file summaries, secure authentication, encrypted GitHub tokens, and Stripe subscription management. Built with Next.js 16, React 19, TypeScript, PostgreSQL, Prisma, pgvector, and OpenRouter, RepoLens demonstrates practical applications of AI, retrieval-augmented generation, and modern full-stack SaaS architecture.",

    features: [
      "Import GitHub repositories or upload ZIP archives for automated codebase analysis.",
      "AST-based code parsing and structural chunking powered by Tree-sitter.",
      "Automatic framework detection for popular JavaScript and TypeScript frameworks.",
      "AI-powered code health reports covering architecture, security, performance, code quality, and testing.",
      "Combined static analysis and LLM-powered code reviews.",
      "Health scoring system with severity-based issue classification: Critical, High, Medium, and Low.",
      "RAG-based repository Q&A using vector similarity search with PostgreSQL and pgvector.",
      "Context-aware AI chat with source references, file paths, and line numbers.",
      "Interactive Code Explorer with file navigation and syntax-highlighted code.",
      "AI-generated file summaries, key function explanations, and dependency insights.",
      "Cloud-first embeddings with a local fallback option.",
      "Secure authentication using Google OAuth, GitHub OAuth, and email/password.",
      "Encrypted GitHub access tokens using AES-256-GCM.",
      "Stripe Checkout, customer portal, subscription management, and usage-based quota enforcement.",
      "Staged analysis pipeline with progress tracking and recovery support.",
      "Responsive dashboard built with Tailwind CSS and shadcn/ui.",
    ],

    tags: [
      { name: "Next.js 16", color: "blue-text-gradient" },
      { name: "React 19", color: "green-text-gradient" },
      { name: "TypeScript", color: "blue-text-gradient" },
      { name: "PostgreSQL", color: "green-text-gradient" },
      { name: "Prisma ORM", color: "blue-text-gradient" },
      { name: "pgvector", color: "orange-text-gradient" },
      { name: "RAG", color: "pink-text-gradient" },
      { name: "OpenRouter", color: "green-text-gradient" },
      { name: "Vercel AI SDK", color: "blue-text-gradient" },
      { name: "Tree-sitter", color: "orange-text-gradient" },
      { name: "Auth.js", color: "pink-text-gradient" },
      { name: "Stripe", color: "green-text-gradient" },
      { name: "Tailwind CSS", color: "blue-text-gradient" },
    ],

    image: RepoLens,

    source_code_link: "https://github.com/YashLagare/RepoLens-",

    live_link: "https://repo-lens-umber-seven.vercel.app/",
  },

  {
    slug: "invoicepilot",

    tagline:
      "Enterprise SaaS invoicing platform with Stripe payments, PDF generation, email automation, and real-time analytics.",

    quickFacts: {
      Category: "Full Stack SaaS",
      Duration: "1 month",
      Role: "Full Stack Developer",
      Status: "Production Ready",
    },

    name: "InvoicePilot",

    description:
      "InvoicePilot is a full-stack SaaS invoicing platform built with Next.js App Router and TypeScript that streamlines the complete invoice lifecycle for freelancers and small businesses. Users can manage clients, configure business branding, create professional invoices with live visual previews, generate downloadable PDFs, send invoices via email, and securely collect online payments through Stripe Checkout. The platform features passwordless authentication, tokenized public invoice portals, automated payment reconciliation, receipt emails, dashboard analytics, and activity tracking, powered by Prisma ORM and PostgreSQL.",

    features: [
      "Passwordless authentication using NextAuth magic-link login.",
      "User onboarding with business profile, branding, and payment settings.",
      "Complete client management with reusable client directory.",
      "Advanced invoice builder with live split-screen preview and automatic calculations.",
      "Support for taxes, discounts, shipping fees, and custom payment terms.",
      "Secure tokenized public invoice portal for viewing, downloading, and paying invoices.",
      "Stripe Checkout integration with secure session verification and automatic payment reconciliation.",
      "Automatic invoice status updates, payment receipts, and duplicate payment prevention.",
      "Generate professional PDF invoices for both dashboard users and public clients.",
      "Automated invoice delivery, reminders, and receipt emails using Nodemailer.",
      "Dashboard analytics with revenue insights, pending receivables, and interactive charts.",
      "Invoice activity timeline for tracking creation, updates, views, reminders, and payments.",
      "Schema validation using Zod and Conform with Server Actions and Route Handlers.",
      "Responsive modern UI built with Tailwind CSS and shadcn/ui.",
      "Production-ready architecture powered by PostgreSQL, Prisma ORM, and Next.js App Router.",
    ],

    tags: [
      { name: "Next.js", color: "blue-text-gradient" },
      { name: "TypeScript", color: "blue-text-gradient" },
      { name: "React", color: "green-text-gradient" },
      { name: "PostgreSQL", color: "orange-text-gradient" },
      { name: "Prisma", color: "blue-text-gradient" },
      { name: "NextAuth", color: "pink-text-gradient" },
      { name: "Stripe", color: "green-text-gradient" },
      { name: "Nodemailer", color: "green-text-gradient" },
      { name: "jsPDF", color: "orange-text-gradient" },
      { name: "Tailwind CSS", color: "green-text-gradient" },
      { name: "shadcn/ui", color: "orange-text-gradient" },
      { name: "Zod", color: "blue-text-gradient" },
      { name: "Conform", color: "pink-text-gradient" },
    ],

    image: InvoicePilot,

    source_code_link: "https://github.com/YashLagare/InvoicePilot",

    live_link: "https://invoice-pilot-gold.vercel.app/",
  },

  {
    slug: "pixelforge",
    tagline:
      "AI-powered image transformation platform built with Next.js and OpenAI.",
    quickFacts: {
      Category: "Full Stack SaaS",
      Duration: "1 month",
      Role: "Full Stack Developer",
      Status: "Production Ready",
    },
    name: "PixelForge AI Studio",
    description:
      "PixelForge AI Studio is a full-stack AI-powered image restyling platform built with Next.js and TypeScript, designed to transform user-uploaded images into high-quality artistic outputs using OpenAI’s image models. The project leverages AI-assisted development and advanced prompt engineering to accelerate feature development while maintaining strong type safety and scalability. TypeScript is used across the application to enforce strict typing for API contracts, database models, and application state, improving reliability and maintainability. The platform features a modern studio interface with curated style presets, along with secure authentication via Clerk, optimized image handling using ImageKit, and scalable data management with PostgreSQL and Drizzle ORM.",

    features: [
      "Built with TypeScript for strong type safety across frontend and backend.",
      "AI-assisted development using advanced prompt engineering.",
      "AI-powered image transformation using OpenAI GPT Image models.",
      "Dynamic prompt generation for consistent artistic outputs.",
      "Upload and restyle images into multiple presets (Anime, 3D, Clay, etc.).",
      "Secure authentication and session management using Clerk.",
      "Optimized image upload and delivery using ImageKit.",
      "Generation history tracking with PostgreSQL and Drizzle ORM.",
      "Quota-based usage system with Free, Pro, and Studio tiers.",
      "Real-time preview system for uploaded and generated images.",
      "Responsive UI built with Next.js, Tailwind CSS, and Radix UI.",
    ],

    tags: [
      { name: "Next.js", color: "blue-text-gradient" },
      { name: "TypeScript", color: "blue-text-gradient" },
      { name: "React", color: "green-text-gradient" },
      { name: "Node.js", color: "pink-text-gradient" },
      { name: "PostgreSQL", color: "orange-text-gradient" },
      { name: "Drizzle ORM", color: "blue-text-gradient" },
      { name: "OpenAI", color: "green-text-gradient" },
      { name: "Prompt Engineering", color: "pink-text-gradient" },
      { name: "Clerk", color: "blue-text-gradient" },
      { name: "ImageKit", color: "orange-text-gradient" },
      { name: "Tailwind CSS", color: "green-text-gradient" },
      { name: "shadcn", color: "orange-text-gradient" },
    ],

    image: PixelForge,

    source_code_link: "https://github.com/YashLagare/pixelForge",
    live_link: "https://pixel-forge-zeta.vercel.app/",
  },

  {
    slug: "devcanvas",
    tagline: "Community-driven code sharing platform with real-time sync.",
    quickFacts: {
      Category: "Web Application",
      Duration: "1 month",
      Role: "Full Stack Developer",
      Status: "Production Ready",
    },
    name: "DevCanvas",
    description:
      "DevCanvas is a full-stack community-driven code sharing platform built with Next.js, Convex, and Clerk, enabling developers to create, discover, and manage code snippets seamlessly. The platform features secure authentication, real-time database synchronization, interactive commenting, and snippet bookmarking through a star system. Convex powers scalable backend operations, while Monaco Editor provides an enhanced code viewing experience. Clerk webhooks automatically synchronize user data, and Lemon Squeezy integration enables Pro subscriptions with premium language execution features. A modern, responsive UI ensures an engaging experience across all devices.",
    features: [
      "Secure authentication and user management using Clerk.",
      "Create, browse, search, and manage community code snippets.",
      "Interactive commenting system with ownership-based moderation.",
      "Star and bookmark favorite snippets for quick access.",
      "Read-only Monaco Editor integration for code viewing.",
      "Automatic user synchronization through Clerk webhooks.",
      "Pro subscription support with Lemon Squeezy payment integration.",
      "Language-based premium feature gating and execution tracking.",
      "Responsive and modern UI optimized for all screen sizes.",
    ],
    tags: [
      { name: "Next.js", color: "blue-text-gradient" },
      { name: "Convex", color: "green-text-gradient" },
      { name: "Clerk", color: "pink-text-gradient" },
      { name: "Tailwind CSS", color: "orange-text-gradient" },
      { name: "Monaco Editor", color: "blue-text-gradient" },
      { name: "Lemon Squeezy", color: "green-text-gradient" },
      { name: "Framer Motion", color: "pink-text-gradient" },
      { name: "TypeScript", color: "orange-text-gradient" },
    ],
    image: devcanvas,
    source_code_link: "https://github.com/YashLagare/DevCanvas",
    live_link: "https://dev-canvas-your-coding-workspace.vercel.app/",
  },

  {
    slug: "connectify",
    tagline:
      "Enterprise-grade real-time collaboration platform with AI, messaging, video calls, and audio huddles.",

    quickFacts: {
      Category: "Enterprise Collaboration Platform",
      Duration: "1 month",
      Role: "Full Stack Developer",
      Status: "Live",
    },

    name: "Connectify",

    description:
      "Connectify is an enterprise-grade real-time collaboration platform built with React, Express, MongoDB, Clerk, Stream Chat, and Stream Video. It enables secure team communication through real-time messaging, direct messages, public and private channels, AI-powered thread summarization, Discord-style audio huddles, HD video conferencing, Command Palette search, custom user status, dark/light themes, image lightbox, and responsive glassmorphic UI. Inngest automates user synchronization between Clerk, MongoDB, and Stream, delivering a scalable, production-ready collaboration experience.",

    features: [
      "Secure authentication and protected routes using Clerk.",
      "Real-time messaging powered by Stream Chat with unread message indicators.",
      "Public & private channels with member invitations and management.",
      "One-to-one direct messaging with presence indicators.",
      "Discord-style 1-click Audio Huddles with live waveform animations.",
      "High-definition video conferencing powered by Stream Video.",
      "AI channel & thread summarization with action-item extraction.",
      "Command Palette (Ctrl+K / Cmd+K) for quick navigation and search.",
      "Custom user status with emoji presets and real-time presence.",
      "Pinned messages, threaded conversations, and interactive channel management.",
      "Full-screen image lightbox with zoom, reset, and download support.",
      "Dark & Light theme engine with premium glassmorphism UI.",
      "Web Audio API sound effects for messages, notifications, and calls.",
      "Automatic user synchronization using Inngest event-driven workflows.",
      "Protected backend APIs with Clerk authentication middleware.",
      "Responsive enterprise dashboard optimized for desktop and mobile devices.",
    ],

    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Express.js", color: "green-text-gradient" },
      { name: "MongoDB", color: "pink-text-gradient" },
      { name: "Clerk", color: "orange-text-gradient" },
      { name: "Stream Chat", color: "blue-text-gradient" },
      { name: "Stream Video", color: "green-text-gradient" },
      { name: "Inngest", color: "pink-text-gradient" },
      { name: "Tailwind CSS", color: "orange-text-gradient" },
      { name: "Framer Motion", color: "blue-text-gradient" },
      { name: "TanStack Query", color: "green-text-gradient" },
    ],

    image: connectify,

    source_code_link: "https://github.com/YashLagare/Connectify",

    live_link: "https://connectify-frontend-alpha.vercel.app/auth",
  },

  {
    slug: "devscreen",
    tagline: "MERN stack online interview platform with secure communication.",
    quickFacts: {
      Category: "Interview Platform",
      Duration: "1 month",
      Role: "Full Stack Developer",
      Status: "Live",
    },
    name: "DevScreen",
    description:
      "DevScreen is a full-stack online interview platform built using the MERN stack, designed to streamline technical interviews with secure authentication and real-time communication. The platform uses Clerk for robust user authentication and Stream Chat for real-time messaging between candidates and interviewers. Scalable backend APIs were developed with Express and Mongoose to manage users, interviews, and chat workflows. React Query and Axios enable efficient data fetching, while a clean, responsive UI ensures a smooth experience across devices. Automated workflows powered by Inngest improve system reliability and overall performance.",
    features: [
      "Secure authentication and user management using Clerk.",
      "Real-time chat and communication powered by Stream Chat.",
      "Role-based workflows for candidates and interviewers.",
      "Scalable backend APIs for interviews, users, and messaging.",
      "Optimized data fetching using React Query and Axios.",
      "Clean, fully responsive UI for seamless interview experiences.",
      "Automated background workflows using Inngest for improved reliability.",
    ],
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "NodeJs", color: "green-text-gradient" },
      { name: "ExpressJs", color: "pink-text-gradient" },
      { name: "MongoDB", color: "orange-text-gradient" },
      { name: "Clerk", color: "blue-text-gradient" },
      { name: "Stream Chat", color: "green-text-gradient" },
      { name: "React Query", color: "pink-text-gradient" },
      { name: "Inngest", color: "orange-text-gradient" },
    ],
    image: Devscreen,
    source_code_link: "https://github.com/YashLagare/Online-interview-platform",
    live_link: "https://online-interview-platform-r8d4.onrender.com",
  },

  {
    slug: "chatzy",
    tagline: "Responsive real-time chat application powered by Socket.IO.",
    quickFacts: {
      Category: "Chat Application",
      Duration: "3 weeks",
      Role: "Full Stack Developer",
      Status: "Live",
    },
    name: "Chatzy",
    description:
      "Chatzy is a fully responsive real-time chat web application built using the MERN stack, designed for seamless one-to-one messaging with live user presence. It features a clean, modern UI crafted with TailwindCSS, DaisyUI, and Lucide Icons, along with React Hot Toast for instant user feedback. The app leverages Socket.IO for real-time communication, Zustand for efficient state management, and JWT-based authentication for secure access. This project strengthened my expertise in real-time systems, full-stack development, and modern UI engineering. 🌐 Hosted on Render.",
    features: [
      "Real-time one-to-one messaging powered by Socket.IO.",
      "Live user online/offline status updates.",
      "Secure authentication and authorization using JWT.",
      "Fully responsive and modern UI with instant toast notifications.",
    ],
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "ExpressJs",
        color: "green-text-gradient",
      },
      {
        name: "Socket.io",
        color: "pink-text-gradient",
      },
      {
        name: "TailwindCSS",
        color: "orange-text-gradient",
      },
      {
        name: "NodeJs",
        color: "blue-text-gradient",
      },
    ],
    image: chatzy,
    source_code_link: "https://github.com/YashLagare/fullstack-chat-app",
    live_link: "https://fullstack-chat-app-ygde.onrender.com",
  },

  {
    slug: "e-com-store",
    tagline: "Secure e-commerce web application with RESTful APIs.",
    quickFacts: {
      Category: "E-Commerce",
      Duration: "3 weeks",
      Role: "Full Stack Developer",
      Status: "Live",
    },
    name: "E-Com Store",
    description:
      "E-Com Store is a full-stack e-commerce web application built to deliver a secure and seamless online shopping experience. The platform supports user authentication, product browsing, cart management, and secure checkout. It follows a scalable MERN-based architecture with RESTful APIs and a responsive UI for smooth usage across devices.",
    features: [
      "JWT-based authentication with secure login and signup flows.",
      "Browse products with detailed views including pricing and descriptions.",
      "Add, update, and remove products from the shopping cart.",
      "Order placement and basic order management functionality.",
      "RESTful APIs enabling smooth frontend–backend communication.",
      "MongoDB database integration for users, products, and orders.",
      "Fully responsive UI optimized for desktop and mobile devices.",
    ],
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "REST API", color: "green-text-gradient" },
      { name: "ExpressJs", color: "pink-text-gradient" },
      { name: "MongoDB", color: "orange-text-gradient" },
      { name: "TailwindCSS", color: "blue-text-gradient" },
      { name: "NodeJs", color: "green-text-gradient" },
      { name: "Strip-payment", color: "orange-text-gradient" },
    ],
    image: Ecom,
    source_code_link: "https://github.com/YashLagare/E-Com-Store",
    live_link: "https://e-com-store-1-mk69.onrender.com",
  },

  {
    slug: "quickbite",
    tagline: "Production-style multi-role food ordering and delivery platform.",
    quickFacts: {
      Category: "Delivery",
      Duration: "1 month",
      Role: "Full Stack Developer",
      Status: "Live",
    },
    name: "QuickBite",
    description:
      "QuickBite is a production-style full-stack food ordering and delivery platform built using the MERN stack, designed around a real-world multi-role ecosystem (User, Shop Owner, Delivery Partner). The system implements secure JWT authentication via HTTP-only cookies, real-time order broadcasting and tracking using Socket.IO, Razorpay payment verification with server-side signature validation, and geo-based shop filtering using 2dsphere indexing. It follows a modular MVC backend architecture with role-based authorization, scalable folder structuring, and Redux Toolkit with state persistence on the frontend. This project reflects my ability to design and implement complex, real-time, multi-actor systems beyond standard CRUD applications.",
    features: [
      "Multi-role architecture (User, Owner, Delivery Partner) with role-based protected routes.",
      "Secure JWT authentication stored in HTTP-only cookies with middleware-based verification.",
      "Real-time order lifecycle updates (Pending → Preparing → Out for Delivery → Delivered) using Socket.IO.",
      "Razorpay integration with backend signature verification for secure online payments.",
      "Geo-location based shop discovery using MongoDB 2dsphere indexing.",
      "Cloudinary-based image upload pipeline using Multer middleware.",
      "Redux Toolkit with persistence for cart, session, and state synchronization.",
      "Modular MVC backend with clear separation of routes, controllers, models, and middleware.",
    ],
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "NodeJs",
        color: "green-text-gradient",
      },
      {
        name: "ExpressJs",
        color: "pink-text-gradient",
      },
      {
        name: "MongoDB",
        color: "orange-text-gradient",
      },
      {
        name: "Socket.io",
        color: "blue-text-gradient",
      },
      {
        name: "ReduxToolkit",
        color: "green-text-gradient",
      },
      {
        name: "Razorpay",
        color: "pink-text-gradient",
      },
      {
        name: "Cloudinary",
        color: "orange-text-gradient",
      },
    ],
    image: quickbite,
    source_code_link: "https://github.com/YashLagare/QuickBite",
    live_link: "https://quickbite-9jda.onrender.com",
  },

  {
    slug: "twitter-clone",
    tagline: "Full-stack social media web application inspired by Twitter.",
    quickFacts: {
      Category: "Social Media",
      Duration: "1 week",
      Role: "Full Stack Developer",
      Status: "Live",
    },
    name: "Twitter Clone",
    description:
      "Twitter Clone is a full-stack social media web application inspired by Twitter, built using the MERN stack. It enables users to securely register and log in, post tweets, like posts, and manage profiles in real time. The backend is powered by Express.js and MongoDB with JWT authentication and bcrypt.js for secure data handling, while Cloudinary enables seamless image uploads. The application features a clean, modern, and fully responsive UI and is deployed on Render for reliable performance.",
    features: [
      "User authentication and authorization using JWT and bcrypt.js.",
      "Create, read, like, and manage tweets in real time.",
      "User profile management with profile image uploads via Cloudinary.",
      "Secure backend APIs built with Express.js and MongoDB.",
      "Responsive and modern UI optimized for all screen sizes.",
      "Deployed on Render for production-ready performance.",
    ],
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "REST API", color: "green-text-gradient" },
      { name: "ExpressJs", color: "pink-text-gradient" },
      { name: "MongoDB", color: "orange-text-gradient" },
      { name: "NodeJs", color: "green-text-gradient" },
      { name: "Cloudinary", color: "blue-text-gradient" },
    ],
    image: Twitter,
    source_code_link: "https://github.com/YashLagare/TWITTER-CLONE",
    live_link: "https://twitter-clone-c1gj.onrender.com",
  },
];

const certificates = [
  {
    title: "Full-stack Developer Certificate",
    issuer: "30dc.graphy.com",
    date: "13 November 2025",
    credential_url:
      "https://30dc.graphy.com/verify-certificate?serialno=N3NS5WJH",
    image: MERN,
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Express", color: "orange-text-gradient" },
      { name: "NodeJs", color: "green-text-gradient" },
      { name: "MongoDB", color: "pink-text-gradient" },
      { name: "TailwindCSS", color: "orange-text-gradient" },
      { name: "JavaScript", color: "green-text-gradient" },
      { name: "HTML & CSS", color: "blue-text-gradient" },
    ],
  },
  {
    title: "JavaScript and React JS Certificate",
    issuer: "30dc.graphy.com",
    date: "05 June 2026",
    credential_url:
      "https://30dc.graphy.com/verify-certificate?serialno=UC7UIZRO",
    image: REACT_JS,
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "JavaScript", color: "yellow-text-gradient" },
      { name: "HTML", color: "orange-text-gradient" },
      { name: "CSS", color: "green-text-gradient" },
    ],
  },
];

const experiences = [
  // {
  //   title: "React.js Developer",
  //   company_name: "Starbucks",
  //   icon: starbucks,
  //   iconBg: "#383E56",
  //   date: "March 2020 - April 2021",
  //   points: [
  //     "Developing and maintaining web applications using React.js and other related technologies.",
  //     "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
  //     "Implementing responsive design and ensuring cross-browser compatibility.",
  //     "Participating in code reviews and providing constructive feedback to other developers.",
  //   ],
  // },
  // {
  //   title: "Web Developer",
  //   company_name: "Shopify",
  //   icon: shopify,
  //   iconBg: "#383E56",
  //   date: "Jan 2022 - Jan 2023",
  //   points: [
  //     "Developing and maintaining web applications using React.js and other related technologies.",
  //     "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
  //     "Implementing responsive design and ensuring cross-browser compatibility.",
  //     "Participating in code reviews and providing constructive feedback to other developers.",
  //   ],
  // },
  // {
  //   title: "Frontend Developer Intern",
  //   company_name: "NeoSao Services Pvt. Ltd.",
  //   icon: neosao,
  //   iconBg: "#E6DEDD",
  //   date: "July 2025 - June 2026",
  //   points: [
  //     "Building responsive, production-grade client applications using React.js, Next.js, TypeScript, and Tailwind CSS.Developed and maintained reusable React/Next.js component libraries used across multiple client-facing production applications, reducing duplicate UI code and speeding up feature delivery. Integrated REST APIs end-to-end across 15+ client-facing production applications, connecting frontend interfaces to backend services and handling 30+ distinct data workflows (orders, auth, admin CRUD operations, vendor management).Optimized frontend performance and implemented Server-Side Rendering (SSR) patterns, improving page load behavior and SEO-readiness for client applications.Collaborated within an Agile development team, participating in code reviews, Git-based version control workflows, and cross-functional delivery of production-ready features."
  //   ],
  // },

  {
    title: "Frontend Developer Intern",
    company_name: "NeoSao Services Pvt. Ltd.",
    icon: neosao,
    iconBg: "#E6DEDD",
    date: "July 2025 - June 2026",
    points: [
      "Delivered responsive, production-grade client applications using React.js, Next.js, TypeScript, and Tailwind CSS across 15+ client-facing projects.",
      "Developed and maintained reusable React/Next.js component libraries, reducing duplicate UI code and speeding up feature delivery.",
      "Integrated REST APIs end-to-end, connecting frontend interfaces to backend services and handling 30+ distinct data workflows (orders, auth, admin CRUD, vendor management).",
      "Optimized frontend performance and implemented Server-Side Rendering (SSR) patterns, improving page load behavior and SEO-readiness for client applications.",
      "Collaborated within an Agile development team, participating in code reviews, Git-based version control workflows, and cross-functional delivery of production-ready features.",
    ],
  },
];

// const testimonials = [
//   {
//     testimonial:
//       "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
//     name: "Sara Lee",
//     designation: "CFO",
//     company: "Acme Co",
//     image: "https://randomuser.me/api/portraits/women/4.jpg",
//   },
//   {
//     testimonial:
//       "I've never met a web developer who truly cares about their clients' success like Rick does.",
//     name: "Chris Brown",
//     designation: "COO",
//     company: "DEF Corp",
//     image: "https://randomuser.me/api/portraits/men/5.jpg",
//   },
//   {
//     testimonial:
//       "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
//     name: "Lisa Wang",
//     designation: "CTO",
//     company: "456 Enterprises",
//     image: "https://randomuser.me/api/portraits/women/6.jpg",
//   },
// ];

export {
  certificates,
  experiences,
  //  testimonials,
  projects,
  services,
  technologies
};

