export type LineItem = { title: string; detail: string; amount?: string };

export const jobs = [
  {
    company: "PayRange",
    role: "Software Engineer, Full Stack (SDE-1)",
    period: "Mar 2025 – now",
    place: "Noida, India",
    items: [
      {
        title: "POS back-office",
        amount: "~35 routes",
        detail:
          "Main developer, from settings and catalogue to refunds, reports, roles and bulk import. The transport HMAC-signs every request and silently reauthenticates on a 401; PINs and credentials get AES-256-GCM field-level encryption.",
      },
      {
        title: "React admin dashboard",
        amount: "6 languages",
        detail:
          "The dashboard laundry stores run on. I built royalties, hold and resume orders, card payments, gift cards, bulk price editing and garment label printing, plus translation with CI checks that catch missing keys.",
      },
      {
        title: "Self-serve laundry kiosk",
        amount: "Built solo",
        detail:
          "OTP sign-in, cart, upcharges, saved Stripe cards, itemised tax bills and an attract mode for idle screens. I also wrote the PHP endpoints behind it.",
      },
      {
        title: "Marketing platform",
        amount: "SMS, email, AI",
        detail:
          "AI-assisted campaigns and customer segments, marketing credits, saved Stripe cards and SMS usage tracking.",
      },
      {
        title: "PHP backend and Claude connector",
        amount: "MCP server",
        detail:
          "Express orders, pickup and delivery filters and kiosk APIs. Also an MCP server that lets store owners ask Claude about their orders, payments and invoices.",
      },
      {
        title: "Customer app and store websites",
        detail:
          "Gift cards from purchase to redemption in the customer booking app, and marketing sites for laundry brands, including an 80-store franchise.",
      },
    ] as LineItem[],
    uses: ["React", "TypeScript", "Redux", "Zustand", "TanStack Query", "Zod", "PHP", "Stripe", "Vitest", "Playwright", "Tailwind CSS"],
  },
  {
    company: "Kredsure",
    role: "Founding Engineer",
    period: "June 2026 – now",
    place: "Noida, India",
    items: [
      {
        title: "Device-financing backend",
        amount: "Fastify, Prisma",
        detail:
          "The PostgreSQL API behind a live, revenue-generating EMI platform. My modules include receivables with Zoho Books sync, payroll, roles and permissions, WhatsApp campaigns and OTP sign-in.",
      },
      {
        title: "Admin, team and partner dashboards",
        amount: "3 React apps",
        detail:
          "The super-admin console, the employee portal and the partner site: analytics, receivables, sales targets, payroll, and a permission check on every action.",
      },
      {
        title: "Field team app",
        amount: "Works offline",
        detail:
          "A Flutter app for sales reps. Clock-ins, breaks, visits and leave queue on the phone and sync when signal returns, with GPS trails, geofences and face checks.",
      },
      {
        title: "Retailer finance app",
        amount: "23 languages",
        detail:
          "A Flutter app where shops create EMI loans: customer checks, UPI AutoPay, collections and a store wallet.",
      },
      {
        title: "Queues, keys and device security",
        amount: "AWS KMS, mTLS",
        detail:
          "BullMQ and Redis for async work, KMS for keys and presigned S3 uploads. On the Android agent, signed commands with key rotation, and reports of SIM changes and tampering.",
      },
    ] as LineItem[],
    uses: ["Node.js", "TypeScript", "Fastify", "Prisma", "PostgreSQL", "Redis", "BullMQ", "React", "TanStack Query", "Flutter", "Kotlin", "Razorpay", "AWS", "New Relic", "Swagger", "Vitest"],
  },
  {
    company: "TURNS",
    role: "Frontend Developer Intern",
    period: "Oct 2024 – Feb 2025",
    place: "Greater Noida, India",
    items: [
      {
        title: "Interface revamp",
        detail:
          "Led an end-to-end UI/UX revamp of key modules: custom themes, user preferences and responsive layouts.",
      },
      {
        title: "Application logic and components",
        detail:
          "State, validation and data flow wired to live APIs. Shipped subscription modals, advanced search and royalty management.",
      },
    ] as LineItem[],
    uses: ["React", "TypeScript"],
  },
];

export const projects = [
  {
    id: "docsagent",
    name: "DocsAgent",
    kind: "RAG support assistant",
    copy: "paper",
    summary:
      "Answers strictly from uploaded documents, with citations, and reports tokens, latency and cost for every request.",
    points: [
      "Vector search plus a cross-encoder reranker lifted retrieval hit rate from 83% to 100% on a 20-question eval.",
      "A guardrail stops irrelevant questions before they reach the model, about 34× cheaper per guarded query.",
      "Per-session tenancy, PDF ingestion, Zod-validated output and prompt-injection defences.",
    ],
    uses: ["React", "TypeScript", "Vite", "Node.js", "Express", "Claude API", "Voyage", "Pinecone", "Zod", "Render", "Vercel"],
    demo: "https://docsagent.vercel.app",
    code: "https://github.com/aadityamohan/docsagent",
    note: "The API sleeps when idle; the first answer can take 30 seconds.",
  },
  {
    id: "healshore",
    name: "Healshore",
    kind: "Medical travel website",
    copy: "pink",
    summary:
      "A site for US and UK patients planning treatment in India: four specialities, price comparisons and an enquiry form.",
    points: [
      "Drag-to-turn 3D organs and a sky that changes as you scroll, in hand-written WebGL with no 3D library.",
      "A trip calculator adds up treatment, fees, flights and stay.",
      "Complete still versions for reduced motion, no WebGL and no JavaScript.",
    ],
    uses: ["Next.js", "React", "TypeScript", "Tailwind CSS", "WebGL", "Zod", "Resend", "Vitest", "Playwright", "Vercel"],
    demo: "https://healshore.vercel.app",
    note: "Not launched yet, so the prices are estimates.",
  },
  {
    id: "splitter",
    name: "Splitter",
    kind: "Group expense manager",
    copy: "canary",
    summary:
      "Splits group expenses and keeps every phone in sync, with Google, phone OTP and email sign-in and push notifications.",
    points: [
      "Firestore rules enforce group-only access through a per-user membership index, one O(1) lookup per check.",
      "Installs as an app, tracks settlements and itemises who owes whom.",
    ],
    uses: ["React", "TypeScript", "Firebase", "Zustand", "PWA", "React Native"],
    demo: "https://splitter-fd759.web.app/?test",
    note: "Opens a shared test account with sample groups. No sign-up needed.",
  },
  {
    id: "railbuild",
    name: "RailBuild Pro",
    kind: "Railway construction management",
    copy: "pink",
    summary:
      "An offline-capable app for admins, managers and site workers, covering tasks, crew, equipment, inventory, safety and payments.",
    points: [
      "Real-time sync across more than 10 modules.",
      "Invite-code onboarding, with role-based access enforced per company in Firestore rules.",
    ],
    uses: ["React", "TypeScript", "Firebase", "Tailwind CSS", "Zustand", "Vite", "PWA"],
    demo: "https://railwaypro-17927.web.app/",
    note: "Sign in as admin@demo.test, manager@demo.test or worker@demo.test. Password: Demo1234!",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Sender",
    kind: "Bulk messaging web app",
    copy: "paper",
    summary:
      "Write one message, and everyone on your list gets their own copy over WhatsApp.",
    points: [
      "Shows exactly what each person will receive before anything is sent.",
      "Catches bad and repeated numbers in a CSV, then tracks every send, with retry and a results file.",
      "QR sign-in with a saved session, and a password whenever it runs on a server.",
    ],
    uses: ["Node.js", "Express", "Socket.IO", "whatsapp-web.js"],
    demo: "/demos/whatsapp-sender/index.html",
    code: "https://github.com/aadityamohan/whatsapp-sender",
    note: "The demo simulates sending in your browser. No real messages go out.",
  },
  {
    id: "store",
    name: "Storefront",
    kind: "E-commerce store",
    copy: "canary",
    summary:
      "A headless shop with live inventory, secure checkout and social login.",
    points: [],
    uses: ["React", "Next.js", "Sanity", "Stripe", "Auth0", "MongoDB"],
  },
] as const;

// Keypad rows. A key belongs here only if some job or project lists it in `uses`.
export const keypad: Record<string, string[]> = {
  Interface: ["React", "Next.js", "React Native", "TypeScript", "Flutter", "Tailwind CSS", "Redux", "Zustand", "TanStack Query", "PWA"],
  Server: ["Node.js", "PHP", "Fastify", "Express", "Prisma", "PostgreSQL", "MongoDB", "Redis", "BullMQ"],
  "AI and payments": ["Claude API", "Pinecone", "Voyage", "Razorpay", "Stripe"],
  Operations: ["AWS", "Firebase", "New Relic", "Swagger", "Vitest", "Playwright"],
};

export const evidence = [
  ...jobs.map((j) => ({ name: j.company, href: "#work", uses: j.uses as readonly string[] })),
  ...projects.map((p) => ({ name: p.name, href: `#${p.id}`, uses: p.uses as readonly string[] })),
];

/** Work that uses any of the picked tools, best match first. */
export function ringUp(picked: string[]) {
  return evidence
    .map((e) => ({ name: e.name, href: e.href, hits: picked.filter((p) => e.uses.includes(p)) }))
    .filter((e) => e.hits.length > 0)
    .sort((a, b) => b.hits.length - a.hits.length);
}

/** Split whole rupees so the shares always add back up to the total. */
export function splitBill(total: number, people: number) {
  const base = Math.floor(total / people);
  const extra = total % people;
  return Array.from({ length: people }, (_, i) => base + (i < extra ? 1 : 0));
}

const CODE39: Record<string, string> = {
  A: "wnnnnwnnw", B: "nnwnnwnnw", C: "wnwnnwnnn", D: "nnnnwwnnw", E: "wnnnwwnnn", F: "nnwnwwnnn",
  G: "nnnnnwwnw", H: "wnnnnwwnn", I: "nnwnnwwnn", J: "nnnnwwwnn", K: "wnnnnnnww", L: "nnwnnnnww",
  M: "wnwnnnnwn", N: "nnnnwnnww", O: "wnnnwnnwn", P: "nnwnwnnwn", Q: "nnnnnnwww", R: "wnnnnnwwn",
  S: "nnwnnnwwn", T: "nnnnwnwwn", U: "wwnnnnnnw", V: "nwwnnnnnw", W: "wwwnnnnnn", X: "nwnnwnnnw",
  Y: "wwnnwnnnn", Z: "nwwnwnnnn", " ": "nwwnnnwnn", "*": "nwnnwnwnn",
};

/** Real, scannable Code 39 (letters and spaces). Bars as [x, width] in modules. */
export function barcode(text: string) {
  const bars: [number, number][] = [];
  let x = 0;
  for (const ch of `*${text.toUpperCase()}*`) {
    [...CODE39[ch]].forEach((w, i) => {
      const width = w === "w" ? 3 : 1;
      if (i % 2 === 0) bars.push([x, width]);
      x += width;
    });
    x += 1;
  }
  return { bars, width: x - 1 };
}
