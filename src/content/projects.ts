import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "shawarma",
    title: "Shawarma Ordering",
    subtitle: "From a pickup order to the kitchen queue",
    category: "Full-stack",
    year: "2026",
    role: "Product design, frontend and backend",
    team: "Built for a local shawarma business",
    duration: "Ongoing",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Go",
      "PostgreSQL",
      "Docker",
      "Playwright",
      "Telegram Bot API",
    ],
    cover: "/assets/projects/shawarma/menu.jpg",
    previewWidths: [300, 432, 640, 912],
    coverAlt: "Shawarma ordering menu with categories and product cards",
    coverFit: "wide",
    galleryFit: "wide",
    gallery: [
      {
        src: "/assets/projects/shawarma/checkout.png",
        alt: "Shawarma checkout and pickup details screen",
        caption: "Checkout without an account: name, phone and a pickup time",
      },
      {
        src: "/assets/projects/shawarma/kitchen.png",
        alt: "Kitchen order queue dashboard",
        caption: "The kitchen queue, not a spreadsheet",
      },
      {
        src: "/assets/projects/shawarma/analytics.png",
        alt: "Owner analytics dashboard",
        caption: "Owner reporting across stores",
      },
    ],
    summary:
      "A pickup-ordering application for one business with one or more stores. Customers order, follow a private tracking link, collect their food and pay at the counter. Staff use the kitchen queue; owners manage stores, staff access and reports.",
    overview:
      "Customers browse the menu, build an order, choose a pickup time and pay at the counter. They follow the order through a private tracking link instead of creating an account. Staff work from a kitchen queue; owners manage stores, staff access, menus and reports.",
    problem:
      "Small food businesses often take orders through phone calls and direct messages. Tickets get rewritten by hand, pickup times collide, and nobody has a reliable view of what is cooking or what was sold. The obvious fix — a marketplace app — takes away the shop’s relationship with its customers and charges for the privilege.",
    constraints: [
      "One business, one or more stores, with different staff permissions.",
      "No online payment in the MVP; customers pay at the counter.",
      "Customers must not need an account or an app install.",
      "Russian interface, whole-ruble prices and Moscow business time.",
      "The demo deployment is not the same thing as a production launch.",
    ],
    approach: [
      "Replaced accounts with a private tracking link that only the customer and the shop can open.",
      "Separated the customer storefront from the kitchen queue and the owner dashboard.",
      "Modelled the order as an explicit state machine so every screen agrees on what happens next.",
      "Added a Telegram bot and an Android kitchen build for staff who do not sit at a computer.",
      "Documented production launch gates instead of pretending a demo deployment was finished infrastructure.",
    ],
    technicalDecisions: [
      {
        title: "Private links instead of customer accounts",
        body: "A customer gets a tracking URL with an unguessable token. It is enough to follow an order and share it with whoever is collecting, without storing another password.",
      },
      {
        title: "One API, three surfaces",
        body: "The customer storefront, kitchen queue and owner dashboard share a Go HTTP API and PostgreSQL schema, so permissions and order state cannot drift between surfaces.",
      },
      {
        title: "Docker Compose as the development contract",
        body: "The full stack runs with one command. That kept onboarding, testing and demo deployments consistent across machines.",
      },
    ],
    implementation: [
      "React 19, TypeScript and Vite frontend with a mobile-first customer flow.",
      "Go HTTP API with PostgreSQL, migrations, staff roles and store-level access.",
      "Docker Compose for local development and Playwright end-to-end tests for the ordering path.",
      "Optional Telegram customer app and test bot, plus a private Android kitchen APK.",
      "Netlify and Neon demonstration deployment with a documented path to production infrastructure.",
    ],
    challenges: [
      {
        title: "Order state that survives real life",
        body: "An order can be edited, delayed, partially prepared or collected by someone else. The state machine had to be strict enough for the kitchen and forgiving enough for the counter.",
      },
      {
        title: "Privacy without an account",
        body: "A tracking link is convenient, but it is also a secret. The system had to avoid leaking order details through predictable URLs or shared devices.",
      },
    ],
    results: [
      "A working demonstration deployment with menu, cart, checkout, tracking, kitchen queue, owner dashboard and analytics.",
      "A test suite covering the ordering path, plus documented operational and production-readiness gaps.",
      "A product built around the business that already exists, rather than a marketplace that asks it to change.",
    ],
    lessons: [
      "The most useful feature for a small business is often the least glamorous one: a queue that everyone can see.",
      "A demo deployment is a milestone, not a launch. Writing down the difference keeps the project honest.",
      "Designing for one shop teaches you more about permissions and state than designing for a fictional million users.",
    ],
    links: [
      {
        label: "Live demonstration",
        href: "https://shawarma-ordering.netlify.app/",
      },
      { label: "Source code", href: "https://github.com/Jimike110/shawarma-ordering" },
    ],
    status:
      "Demonstration deployment. Production launch gates are documented in the repository.",
    featured: true,
    resumeDisplay: true,
  },
  {
    slug: "llm-compare",
    title: "LLM Compare",
    subtitle: "One prompt, up to four live responses",
    category: "Full-stack",
    year: "2026",
    role: "Frontend and backend development",
    stack: ["React 19", "TypeScript", "Node.js", "Vite", "Vitest", "Playwright"],
    cover: "/assets/projects/llm-compare/comparison.png",
    previewWidths: [300, 432, 640, 912],
    coverAlt: "Three language models responding side by side in LLM Compare",
    coverFit: "phone",
    gallery: [{
      src: "/assets/projects/llm-compare/composer.jpg",
      alt: "LLM Compare with two models selected and an empty question field",
      caption: "Select the models once, then send the same question to each.",
    }],
    summary:
      "Compare answers from two to four language models as they stream in. Each answer has its own timing, token count, cost estimate and retry control.",
    overview:
      "A model can start answering quickly and still finish last. LLM Compare shows both timings alongside the response, so a reader can judge speed, cost and answer quality together.",
    problem:
      "Comparing models in separate tabs means repeating prompts and losing track of which conversation produced which answer. A slow or failed request makes the comparison harder to follow.",
    constraints: [
      "Each model can finish, stall or fail independently.",
      "Providers do not always report prices or complete token usage.",
      "The API key must stay on the server.",
    ],
    approach: [
      "Give each model a separate response column and conversation history.",
      "Stream partial results immediately and switch to tabs on small screens.",
      "Let readers stop generation or retry a failed answer without rerunning successful requests.",
    ],
    technicalDecisions: [
      {
        title: "Independent streams",
        body: "The Node.js server starts requests in parallel. Each has a separate timeout and cancellation signal, so one slow model cannot hold up the other answers.",
      },
      {
        title: "Missing prices stay unknown",
        body: "The estimate accounts for cached input and output tokens separately. An answer with incomplete pricing or usage cannot win the lowest-cost comparison.",
      },
    ],
    implementation: [
      "Render streamed Markdown incrementally, including highlighted code blocks.",
      "Measure time to first token separately from total duration.",
      "Test streaming, failure handling and sharing against mock services with Vitest and Playwright.",
    ],
    challenges: [
      {
        title: "Keeping follow-ups consistent",
        body: "Only completed answers enter the next prompt. Stopped and failed responses stay visible without becoming part of the model’s history.",
      },
      {
        title: "Sharing without another model call",
        body: "A shared link opens a saved snapshot. Readers can continue in a separate copy, but the hosting filesystem can lose saved links on redeploy.",
      },
    ],
    results: [
      "A single submission can produce four independently updating answers.",
      "Readers can revisit a shared comparison without spending tokens to regenerate it.",
    ],
    lessons: [
      "The first token measures how long a reader waits to start reading. Total time measures how long they wait for a complete answer.",
      "A missing cost estimate and a zero-cost response need different labels.",
    ],
    links: [
      { label: "Open demo", href: "https://llm-compare-oe9l.onrender.com/" },
      { label: "Source code", href: "https://github.com/Jimike110/llm_compare" },
    ],
    status: "Public demo. The server may take a moment to wake up.",
    featured: true,
  },
  {
    slug: "kamchatka",
    title: "Kamchatka Adventures",
    subtitle: "Booking tours across the Kamchatka Peninsula",
    category: "Product engineering",
    year: "2025",
    role: "Full-stack product engineering",
    team: "Independent product build",
    duration: "Six weeks",
    stack: [
      "React 18",
      "TypeScript",
      "Supabase",
      "Hono",
      "PostgreSQL",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    cover: "/assets/projects/kamchatka/home.jpg",
    coverAlt: "Kamchatka Adventures homepage with a volcanic landscape and tour navigation",
    portraitCover: "/assets/projects/kamchatka/mobile.jpg",
    portraitAlt: "The Kamchatka Adventures mobile homepage",
    coverFit: "wide",
    gallery: [{
      src: "/assets/projects/kamchatka/mobile.jpg",
      alt: "Kamchatka tour discovery on a phone",
      caption: "The mobile entry point for browsing tours.",
    }],
    galleryFit: "phone",
    summary:
      "A full booking experience for adventure tours in Kamchatka — catalogue, availability, cart, checkout and a customer account area, not just a landing page.",
    overview:
      "Kamchatka Adventures is a mobile-first travel booking product. Visitors browse tours by category, open a service, choose a time slot, add it to a cart and complete a booking. Signed-in customers get a dashboard for bookings, favourites, balance, referrals and settings.",
    problem:
      "Tour operators often sell through direct messages and spreadsheets. Availability is confirmed by hand, prices live in different places, and customers have no reliable way to see what they booked.",
    constraints: [
      "Mobile-first, because most travel research happens on a phone.",
      "Russian and English content, with currency and language switching.",
      "Bookings need time slots, not just a date.",
      "The product needs an account area without making browsing require an account.",
    ],
    approach: [
      "Separated browsing from booking: anyone can explore, but a booking has an owner.",
      "Modelled services, time slots, cart and bookings as distinct objects rather than one long form.",
      "Built a customer dashboard that answers the questions people actually have after paying: what did I book, when is it, and what is left?",
      "Used a component system rather than bespoke screens for every state.",
    ],
    technicalDecisions: [
      {
        title: "Supabase for identity and data",
        body: "Authentication, PostgreSQL and row-level access come from one platform, which kept the backend small enough for a solo build without pretending it was enterprise infrastructure.",
      },
      {
        title: "Hono edge functions for the API layer",
        body: "Booking logic that should not live in the client runs in small edge functions, close to the user and separate from the UI.",
      },
      {
        title: "Cart before checkout",
        body: "A cart made it possible to book more than one service in a single journey, and gave the product a natural place to handle pricing and availability together.",
      },
    ],
    implementation: [
      "React 18, TypeScript and Vite frontend with a mobile-first layout.",
      "Tailwind CSS v4 and shadcn/ui components for the interface.",
      "Supabase authentication, PostgreSQL data and storage.",
      "Hono edge functions for the server-side booking flow.",
      "Customer dashboard with bookings, favourites, balance, referrals, profile and settings.",
    ],
    challenges: [
      {
        title: "Availability is a conversation",
        body: "A time slot is only real if the operator can honour it. The product had to show enough choice to be useful without promising inventory it could not guarantee.",
      },
      {
        title: "A dashboard that earns its place",
        body: "Account areas often become a list of empty tabs. Each tab had to answer a question a traveller would actually ask after booking.",
      },
    ],
    results: [
      "A complete booking flow from catalogue to confirmation, with a working customer dashboard.",
      "A live demonstration deployment with authentication, cart, checkout and account management.",
      "A product that treats a tour as inventory and a booking as a commitment, not a contact form.",
    ],
    lessons: [
      "A booking product is mostly state: availability, holds, confirmation and cancellation.",
      "Mobile-first is not a breakpoint. It changes what deserves to be on the first screen.",
      "A small backend can still be a real backend if the boundaries are clear.",
    ],
    links: [
      {
        label: "Live demonstration",
        href: "https://kamchatka-adventures.netlify.app/",
      },
      { label: "Source code", href: "https://github.com/Jimike110/Kamchatka" },
    ],
    status: "Live demonstration deployment.",
    featured: true,
  },
  {
    slug: "itmo-connect",
    title: "ITMO.Connect",
    subtitle: "A safer way for students to ask for help",
    category: "Product engineering",
    year: "2026",
    role: "Product design and full-stack engineering",
    team: "Independent product concept for MY.ITMO",
    duration: "Four months",
    stack: [
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "Go",
      "PostgreSQL",
      "JWT",
      "Docker",
    ],
    cover: "/assets/projects/itmo-connect/requests.png",
    coverAlt: "ITMO.Connect requests feed on a mobile screen",
    coverFit: "wide",
    coverSet: [
      "/assets/projects/itmo-connect/thread.png",
      "/assets/projects/itmo-connect/requests.png",
      "/assets/projects/itmo-connect/directory.png",
    ],
    galleryFit: "phone",
    gallery: [
      {
        src: "/assets/projects/itmo-connect/chats.png",
        alt: "ITMO.Connect private conversations list",
        caption: "Private threads, with identity reveal as a choice",
      },
      {
        src: "/assets/projects/itmo-connect/directory.png",
        alt: "ITMO.Connect student directory search",
        caption: "A directory of people, not just usernames",
      },
      {
        src: "/assets/projects/itmo-connect/thread.png",
        alt: "ITMO.Connect identity reveal chat interface",
        caption: "The moment an anonymous conversation becomes a real one",
      },
    ],
    summary:
      "A mobile-first space where ITMO students can ask for help without putting their name on it — and decide later whether to reveal who they are.",
    overview:
      "ITMO.Connect is a concept for a support layer inside MY.ITMO. Students post requests for help — academic, practical or everyday — and reply to each other either openly or anonymously. When two people want to continue the conversation, a private thread opens and either side can choose to reveal their identity.",
    problem:
      "Asking for help inside a large university is socially expensive. A student who is struggling with a course, looking for a roommate or needing advice may not want their name attached to the question. Existing chats are built around identity, so the safest option is often to stay quiet.",
    constraints: [
      "Had to run inside the MY.ITMO WebView, so no app-store install and no separate account.",
      "Mobile-first layout with a small viewport and one-handed navigation.",
      "Anonymity had to be a real system boundary, not a visual toggle.",
      "The MVP needed to ship without persistent WebSocket infrastructure.",
    ],
    approach: [
      "Built the product around one decision: post openly or anonymously, then choose later whether to reveal identity.",
      "Split the system into requests, threads, people and moderation, each with its own data boundary.",
      "Used five-second polling for conversations so the MVP could ship without a realtime service.",
      "Made the anonymous profile a first-class entity with its own display name, avatar and history.",
      "Kept moderation visible without turning the product into a reporting tool.",
    ],
    technicalDecisions: [
      {
        title: "JWT handoff through the WebView URL",
        body: "MY.ITMO passes a signed token into the WebView. The client stores it, strips it from the address bar and uses it for every API call. No second login screen.",
      },
      {
        title: "Anonymity enforced on the server",
        body: "The client never receives the author identity for an anonymous request. The API decides what is safe to return, which means a curious client cannot simply read the hidden field.",
      },
      {
        title: "Polling before realtime",
        body: "A five-second poll kept the MVP deployable while leaving a clean seam for WebSockets later. The trade-off was latency, not architecture.",
      },
    ],
    implementation: [
      "React 18 and TypeScript SPA built with Vite, styled with Tailwind CSS.",
      "TanStack Query and Axios for server state, caching and request lifecycle.",
      "Go 1.21 REST API with gorilla/mux, JWT authentication and PostgreSQL 15.",
      "Docker Compose for local PostgreSQL and repeatable development setup.",
      "A pure client-side router, designed to be embedded rather than opened as a standalone site.",
    ],
    challenges: [
      {
        title: "Moderating anonymous content without breaking anonymity",
        body: "Reports had to be actionable for moderators while keeping the author hidden from ordinary users. The answer was a separate moderation service with its own permissions and a report record that never leaks identity into the public API.",
      },
      {
        title: "Keeping the WebView session stable",
        body: "Reloads, token expiry and navigation inside an embedded browser all behave differently from a normal tab. The client had to recover the session without sending the student back to a login screen they could not complete.",
      },
    ],
    results: [
      "A working end-to-end prototype: authentication, anonymous requests, replies, private threads, directory search, profiles and moderation.",
      "Ten designed screens covering discovery, requests, conversations, profiles and identity reveal.",
      "The product has not been officially adopted by ITMO. It is a concept built to test whether a safer help-seeking flow could work inside MY.ITMO.",
    ],
    lessons: [
      "Anonymity is a systems problem. A toggle is the easy part; the hard part is making sure every response, log and admin view respects the same rule.",
      "The fastest realtime feature is sometimes the one you do not build. Polling let the product exist before the infrastructure did.",
      "Designing inside someone else’s WebView changes almost every assumption about navigation and session length.",
    ],
    status: "Working prototype — not officially adopted by ITMO.",
    featured: true,
  },
  {
    slug: "smart-parking",
    title: "Smart Parking",
    subtitle: "QR parking access in a 48-hour hackathon",
    category: "Hackathon",
    year: "2025",
    role: "Frontend and product",
    team: "Hackathon team — Sber × ITMO",
    duration: "48 hours",
    stack: [
      "React 19",
      "Ant Design",
      "Redux Toolkit",
      "TanStack Query",
      "QR scanning",
      "Express",
      "JWT",
    ],
    summary:
      "A hackathon answer to a mundane problem: what if entering and leaving a parking space took one scan, and the operator could see the whole lot in real time?",
    overview:
      "Smart Parking was built during a Sber hackathon at ITMO. The team designed a QR-based entry and exit flow, a live view of occupied and free spaces, and an operator interface for handling exceptions. I worked on the frontend and the product flow.",
    problem:
      "Drivers circle blocks looking for a space while operators rely on paper passes and manual counts. The information exists, but it is not shared between the person parking and the person running the lot.",
    constraints: [
      "Forty-eight hours, including design, implementation and a live demo.",
      "A team with different strengths and no shared codebase beforehand.",
      "QR codes had to work with ordinary phone cameras, not dedicated hardware.",
      "The demo had to survive a room full of people and unreliable conference Wi-Fi.",
    ],
    approach: [
      "Reduced the product to two moments that had to feel instant: entering and leaving.",
      "Built the driver flow and the operator view as separate interfaces over the same parking state.",
      "Used QR scanning as the bridge between the physical space and the record.",
      "Kept the demo path short enough to explain in under a minute.",
    ],
    technicalDecisions: [
      {
        title: "QR as the only hardware assumption",
        body: "A printed code and a phone camera are cheaper and more portable than sensors or barriers. The trade-off is that the operator still has to handle damaged codes and shared vehicles.",
      },
      {
        title: "Redux for the operator session",
        body: "The dashboard needed a predictable local model of the lot while the API caught up. Redux Toolkit made the state transitions explicit during a weekend build.",
      },
    ],
    implementation: [
      "React 19 and TypeScript frontend with Ant Design components.",
      "Redux Toolkit for operator state and TanStack Query for server data.",
      "QR scanning in the browser with html5-qrcode and react-qr-reader.",
      "Express server with JWT authentication for the demo API.",
    ],
    challenges: [
      {
        title: "A demo that has to work once",
        body: "Hackathon code is judged in the worst possible conditions. We kept a manual fallback for every QR scan so a failed camera would not end the presentation.",
      },
      {
        title: "Designing for two audiences at once",
        body: "Drivers need speed; operators need exceptions. The same parking record had to support both without turning into one overloaded screen.",
      },
    ],
    results: [
      "Third place as a team at the Sber × ITMO × Prosto hackathon.",
      "A working driver flow, operator dashboard and QR-based entry and exit demo.",
      "A clearer understanding of how much product work fits into forty-eight hours when the scope is honest.",
    ],
    lessons: [
      "In a hackathon, the demo is a product requirement. Build the fallback before the flourish.",
      "Physical-world software has to account for bad lighting, broken stickers and impatient people.",
      "A narrow problem is easier to explain and easier to finish.",
    ],
    links: [{ label: "Frontend source", href: "https://github.com/Jimike110/Hackathon-Sber-Prosto-ITMO" }],
    status: "Hackathon prototype.",
    featured: true,
  },
  {
    slug: "bankify",
    title: "Bankify",
    subtitle: "One view across every connected bank account",
    category: "Full-stack",
    year: "2025",
    role: "Full-stack product engineering",
    team: "Independent product build",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Hook Form",
      "Zod",
      "Chart.js",
      "Radix UI",
      "Appwrite",
      "Plaid",
      "Dwolla",
    ],
    cover: "/assets/projects/bankify/sign-in.jpg",
    coverAlt: "Bankify sign-in page with its dashboard illustration",
    portraitCover: "/assets/projects/bankify/mobile.jpg",
    portraitAlt: "Bankify account registration on a phone",
    coverFit: "wide",
    gallery: [{
      src: "/assets/projects/bankify/sign-up.jpg",
      alt: "Bankify registration form for a new account",
      caption: "The public sign-up form. The dashboard on the right is an illustration.",
    }],
    summary:
      "A banking platform that pulls every connected account into one place: combined balances, charts, category-filtered transaction history and transfers between banks.",
    overview:
      "Bankify is a Next.js application for managing personal accounts without switching between bank apps. It shows the balance across all connected accounts, visualises balances and transactions with charts, keeps transaction history filterable by category, and handles transfers between accounts behind a responsive, authenticated interface.",
    problem:
      "Most people hold accounts in more than one bank. Checking them means opening several apps, each with its own idea of what a transaction history looks like, and moving money between them means retelling the same details in every interface.",
    constraints: [
      "Account data arrives through third-party aggregation, so balances and transactions come on the provider's schedule.",
      "Transfer details need validation before submission.",
      "The same screen has to stay readable with one account or with several.",
      "Authentication and bank connectivity both depend on external services.",
    ],
    approach: [
      "Made the combined balance the home screen; everything else is a detail of that number.",
      "Treated charts as the first answer to 'what happened' so the user opens fewer transactions blindly.",
      "Kept history as one list with category filters instead of separate screens per account.",
      "Shared validation schemas across every form so the same rules apply on submit, on blur and on the server.",
    ],
    technicalDecisions: [
      {
        title: "Next.js pages with the data layer close to them",
        body: "The file-based router kept each view explicit in the tree, and server-side rendering gave the balance screens a fast first paint without a separate API gateway.",
      },
      {
        title: "One Zod schema for every transfer rule",
        body: "React Hook Form handles the interaction and Zod owns the rules, so validation stays identical between inline fields, form summaries and the outgoing payload.",
      },
      {
        title: "Plaid and Appwrite behind small adapters",
        body: "Plaid covers bank links and transaction data; Appwrite covers authentication and application data. Both are wrapped so the interface never sees provider-specific shapes and either side can be swapped.",
      },
    ],
    implementation: [
      "Next.js and React with TypeScript across pages and components.",
      "Tailwind CSS with Radix UI primitives for accessible dialogs, menus and forms.",
      "React Hook Form and Zod for form state and validation.",
      "Chart.js for balance and transaction visualisation.",
      "Plaid for account linking and transaction data, Appwrite for auth and backend services.",
      "Sentry instrumentation and a GitHub Actions workflow around the build.",
    ],
    challenges: [
      {
        title: "Aggregated data is never as clean as the demo",
        body: "Categories, merchant names and duplicate rows arrive inconsistent from the provider. The history view normalises on read instead of trusting the payload, which keeps filters honest.",
      },
      {
        title: "A transfer form that must not be wrong",
        body: "Validation, confirmation and recovery were designed as one flow rather than a submit button with a toast, because the cost of a confusing error is someone's money.",
      },
    ],
    results: [
      "A working application covering linked balances, charts, category-filtered history, transfers and authentication.",
      "A deployable Next.js codebase with environment setup, linting, error monitoring and a CI workflow.",
      "A reusable form and validation layer shared between onboarding and money movement.",
    ],
    lessons: [
      "Financial UIs earn trust through states: pending, failed and recovered matter more than the happy path.",
      "Third-party bank data is a product surface of its own — normalising early keeps the interface honest.",
      "Charts are navigation, not decoration: they decide which transactions a user bothers to open.",
    ],
    status: "Working product, deployed publicly.",
    links: [
      { label: "Source code", href: "https://github.com/Jimike110/bankify" },
      {
        label: "Live demonstration",
        href: "https://bankify-jimike.vercel.app",
      },
    ],
    featured: true,
    resumeDisplay: true,
  },
  {
    slug: "avito",
    title: "Engineering communication experiences at Avito",
    shortTitle: "Avito",
    subtitle: "Making notifications easier to use on mobile",
    category: "Professional",
    year: "2026",
    role: "Software Developer",
    team: "Avito",
    duration: "January — October 2026",
    stack: ["React", "TypeScript", "Redux", "Go", "Kotlin"],
    summary:
      "Frontend work on notifications, campaign experiments and mobile usability at Avito.",
    overview:
      "I worked on communication features at Avito. My focus was keeping the interface predictable when users followed a notification, retried an action or returned to a long message.",
    problem:
      "A delayed update can show an old notification state. On a small screen, a long message can also push the next action out of reach.",
    constraints: [
      "Production code used by real people, with review and release process.",
      "Work spanned frontend and backend boundaries, but ownership was shared.",
      "Internal architecture, code and metrics cannot be published.",
      "Changes had to preserve existing experiment behaviour and analytics.",
    ],
    approach: [
      "Improved complex frontend state handling: request deduplication, retries, resets, optimistic updates and stale data.",
      "Worked on campaign A/B testing flows, preserving control-group parameters and handling experiment label changes.",
      "Added campaign attribution to search analytics.",
      "Improved long notification content with sticky actions and an iOS clipping fix.",
    ],
    technicalDecisions: [
      {
        title: "State that expects failure",
        body: "Deduplication, retries and optimistic updates are not polish. They are how a notification surface stays coherent when the network and the backend disagree.",
      },
      {
        title: "Experiments as data, not flags",
        body: "Control groups, labels and attribution have to remain consistent from the campaign definition to the analytics event. Small inconsistencies turn into misleading results.",
      },
    ],
    implementation: [
      "React and TypeScript frontend work in a large production codebase.",
      "Redux state management and testing tools used across the team.",
      "Collaboration with backend engineers working in Go and Kotlin.",
      "Careful, incremental changes behind existing experiment and release mechanisms.",
    ],
    challenges: [
      {
        title: "Changing a surface people already use",
        body: "A notification center is not a greenfield screen. Every improvement had to account for existing behaviour, deep links and users who never see the new code path.",
      },
      {
        title: "Making mobile content behave",
        body: "Long notification text, sticky actions and iOS clipping are small details that decide whether an action is reachable at all.",
      },
    ],
    results: [
      "Shipped improvements to frontend state resilience, campaign experimentation and attribution.",
      "Improved mobile notification usability, including sticky actions and an iOS clipping fix.",
    ],
    lessons: [
      "In a large codebase, the quality of a change is often decided by what it does not break.",
      "Experiments are a product surface. If the labels and control groups are wrong, the conclusion is wrong.",
      "Working next to backend engineers makes the frontend boundary much clearer.",
    ],
    status:
      "January — October 2026. Details are limited to what can be shared publicly; no internal code, metrics or architecture are included.",
    confidential: true,
    featured: false,
  },
];

// Array order drives the work page, chapter order and next-project links.
export const featuredProjects = projects.filter(project => project.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project | undefined {
  const index = projects.findIndex(project => project.slug === slug);
  return index < 0 ? undefined : projects[(index + 1) % projects.length];
}

export const categories = ["All", ...new Set(projects.map(project => project.category))] as const;
