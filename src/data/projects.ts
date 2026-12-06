export type ProjectColor = 'orange' | 'blue';

export interface Project {
  title: string;
  problem: string;
  solution: string;
  stack: string[];
  live: string;
  liveLabel: string;
  source?: string;
  image?: string;
  monogram?: string;
  color: ProjectColor;
}

export interface SmallTool {
  title: string;
  line: string;
  url: string;
}

export const PROJECTS: Project[] = [
  {
    title: 'Letruno',
    problem:
      'Marking a class’s IELTS Writing Task 2 essays by hand means writing the same kind of comments over and over.',
    solution:
      'IELTS Task 2 marking for teachers: share one class link, students join with a name and submit essays, and AI drafts written feedback with comments that quote the essay. The teacher edits it, sets every band herself, and releases it. Free for 10 AI drafts a month.',
    stack: ['TypeScript', 'React', 'Hono', 'Cloudflare Workers + D1'],
    live: 'https://letruno.com/',
    liveLabel: 'View live',
    image: '/assets/letruno.webp',
    color: 'blue',
  },
  {
    title: 'Process Foundry',
    problem:
      'Process rules scattered across notes and transcripts are difficult to turn into diagrams people can trust.',
    solution:
      'Evidence-linked process proposals, explicit human questions and review, then deterministic compilation into editable BPMN.',
    stack: ['TypeScript', 'React Router', 'BPMN', 'Cloudflare'],
    live: 'https://processfoundry.maxjustships.dev',
    liveLabel: 'Open app',
    source: 'https://github.com/maxjustships/process-foundry',
    image: '/assets/blog/process-foundry/demo-evidence.webp',
    color: 'blue',
  },
  {
    title: 'CleanSlate',
    problem:
      'Messy client exports slow down HubSpot migrations and hide decisions that need human review.',
    solution:
      'A reviewable cleanup package for migration agencies: cleaned CSV, field mapping, exceptions, and a client-facing change report before import.',
    stack: ['TypeScript', 'React', 'Cloudflare'],
    live: 'https://cleanslate.maxjustships.dev/',
    liveLabel: 'View live',
    image: '/assets/cleanslate.webp',
    color: 'orange',
  },
  {
    title: 'Checklist++',
    problem: 'A growing task list makes it easy to keep planning and avoid the work.',
    solution:
      'A behavior-driven productivity system in Telegram: plan dated tasks, clear overdue work, then focus on one task at a time. Break big tasks into small wins and see what you keep putting off.',
    stack: ['TypeScript', 'Telegram Bot API', 'Cloudflare Workers', 'SQLite Durable Objects'],
    live: 'https://t.me/checklistplusplusbot',
    liveLabel: 'Open in Telegram',
    image: '/assets/checklistpp.webp',
    color: 'blue',
  },
  {
    title: 'Meanwhile',
    problem:
      'An AI agent needs a minute or two to answer: just long enough to open another tab and come back twenty minutes later.',
    solution:
      'A tiny always-on-top card that fills the wait with a 60-second stretch, math sprint or breathing exercise, then pulls you back the moment the answer lands. Claude Code and Codex hooks start and dismiss it on their own, and it works across machines: Hermes runs on one box, the card pops up on the laptop over SSH. Free, MIT, local, no telemetry.',
    stack: ['Rust', 'Tauri 2', 'Claude Code + Codex hooks', 'Windows · Linux · macOS beta'],
    live: 'https://meanwhile.maxjustships.dev',
    liveLabel: 'View live',
    source: 'https://github.com/maxjustships/meanwhile',
    image: '/assets/meanwhile.webp',
    color: 'orange',
  },
  {
    title: 'RecPill',
    problem: 'Call recorders either work inside one app or send a bot into your meeting, so recording a Telegram or WhatsApp call is awkward.',
    solution:
      'A free, open-source recorder that captures your mic and the other side of any call into one audio file, locally. No bot joins, it follows your headset or speakers automatically, and it runs on Windows and Linux (macOS beta).',
    stack: ['C# + NAudio (WASAPI)', 'Python + ffmpeg (PipeWire)', 'Swift + Core Audio (beta)', 'GitHub Actions'],
    live: 'https://recpill.pages.dev',
    liveLabel: 'View live',
    source: 'https://github.com/maxjustships/recpill',
    monogram: 'RP',
    color: 'blue',
  },
  {
    title: 'mcpgate',
    problem:
      'MCP servers dump their whole tool catalog into an agent’s context — and sandboxed agents can’t reach a warm MCP runtime at all: every socket is blocked, only files work.',
    solution:
      'A warm daemon + policy gate for MCP: persistent sessions (2–10 ms vs ~1.7 s cold), read-only allowlists, metadata-only audit, and a file bridge that works inside default agent sandboxes. Measured: −31% tokens vs naive MCP on clients without built-in tool search.',
    stack: ['Python', 'MCP SDK', 'File-bridge IPC'],
    live: 'https://github.com/maxjustships/mcpgate',
    liveLabel: 'View project',
    source: 'https://github.com/maxjustships/mcpgate',
    monogram: 'MG',
    color: 'orange',
  },
  {
    title: 'ohmycloudbill',
    problem: 'Cloud billing data lags by hours — budget alerts fire after the damage, and free tiers just break when you hit the cap.',
    solution:
      'A silent watchdog CLI that polls provider usage APIs, projects month-end spend, and watches free-tier limits — it stays quiet until something is actually wrong. Cloudflare adapter live; Vercel, Netlify, and AWS next.',
    stack: ['Python', 'Cloudflare GraphQL API', 'cron'],
    live: 'https://github.com/maxjustships/ohmycloudbill',
    liveLabel: 'View project',
    source: 'https://github.com/maxjustships/ohmycloudbill',
    monogram: 'OCB',
    color: 'blue',
  },
  {
    title: 'nomnomcli',
    problem: 'AI agents guess calories instead of calculating them — nutrition answers are plausible-sounding hallucinations.',
    solution:
      'An agent-first CLI where deterministic code does the math against a bundled USDA food database — the agent is only the voice interface. Russian/English food parsing, recipe import from URLs, local SQLite, zero runtime dependencies.',
    stack: ['Python', 'SQLite', 'USDA FDC', 'Agent skills'],
    live: 'https://github.com/maxjustships/nomnomcli',
    liveLabel: 'View project',
    source: 'https://github.com/maxjustships/nomnomcli',
    monogram: 'NN',
    color: 'orange',
  },
  {
    title: 'YourLandingSucks',
    problem: 'Landing pages lose conversions to issues nobody checks after launch.',
    solution:
      'Agent-driven evidence pipeline: onboarding, watch, and verification for public website surfaces — accessibility, performance, and UX checks with Playwright.',
    stack: ['TypeScript', 'Playwright', 'AI agents'],
    live: 'https://github.com/maxjustships/yourlandingsucks',
    liveLabel: 'View project',
    source: 'https://github.com/maxjustships/yourlandingsucks',
    monogram: 'YLS',
    color: 'orange',
  },
  {
    title: 'Teleplaylist Bot',
    problem: 'Audio files in Telegram chats turn into unorganized scroll.',
    solution:
      'A Telegram bot that organizes audio into playlists — serverless backend on Cloudflare Workers with a D1 database.',
    stack: ['grammY', 'Cloudflare Workers', 'D1', 'Drizzle ORM'],
    live: 'https://t.me/playlists_manager_bot',
    liveLabel: 'Open in Telegram',
    source: 'https://github.com/maxjustships/teleplaylist-bot',
    image: '/assets/teleplaylist.webp',
    color: 'blue',
  },
  {
    title: 'Noise & Beats',
    problem: 'Focus apps are bloated; a browser tab should be enough.',
    solution:
      'A quiet browser instrument for filtered noise colors and rhythmic beats — Web Audio API, installable PWA, fully local-first.',
    stack: ['Astro', 'Web Audio API', 'PWA'],
    live: 'https://noiseandbeats.pages.dev/',
    liveLabel: 'View live',
    source: 'https://github.com/maxjustships/noiseandbeats',
    image: '/assets/noiseandbeats.webp',
    color: 'blue',
  },
  {
    title: 'AI Studio Parser',
    problem: 'Google AI Studio conversation exports are hard to merge and reuse.',
    solution:
      'A local-first browser tool to combine, reorder, and deduplicate exports — drag-and-drop JSON, nothing leaves the machine.',
    stack: ['React', 'Vite', 'Local-first'],
    live: 'https://aistudio-parser.pages.dev/',
    liveLabel: 'View live',
    source: 'https://github.com/maxjustships/ai-studio-parser',
    image: '/assets/aistudioparser.webp',
    color: 'orange',
  },
  {
    title: 'EZ Image Save',
    problem: 'Saving web images in the right format takes too many clicks.',
    solution:
      'A Chrome extension that saves images in your preferred format in one click, with a clean conversion pipeline.',
    stack: ['TypeScript', 'Chrome Extensions API'],
    live: 'https://chromewebstore.google.com/detail/ez-img-save/digemoeenibfaakmlfdojimelmkgioad',
    liveLabel: 'View in Chrome Web Store',
    source: 'https://github.com/maxjustships/ez-img-save',
    monogram: 'EZ',
    color: 'blue',
  },
];

export const SMALL_TOOLS: SmallTool[] = [
  {
    title: 'KBFlow',
    line: 'A small page about keyboard-driven workflow love — lessons and challenges for a calmer computer life.',
    url: 'https://kbflow-dev.pages.dev/',
  },
  {
    title: 'Tintpad',
    line: 'A tiny installable lightpad — fills the screen with color and simple animations.',
    url: 'https://tintpad.pages.dev/',
  },
  {
    title: 'Stendhal Book Exporter',
    line: 'Local-first formatter that exports plain text as Stendhal-compatible Minecraft book files.',
    url: 'https://maxjustships.github.io/stendhal-book-exporter/',
  },
  {
    title: 'ZBrush MME Importer',
    line: 'Blender addon for importing ZBrush Multi Map Exporter folders with automatic material building.',
    url: 'https://github.com/maxjustships/zbrush-mme-blender-importer',
  },
  {
    title: 'Edge Reduction Connect',
    line: 'Blender addon that connects mismatched edge strips with predefined reduction patterns.',
    url: 'https://github.com/maxjustships/edge-reduction-addon',
  },
];

export const CONTACT = {
  email: 'max@maxjustships.dev',
  telegram: 'https://t.me/maxjustships',
  telegramLabel: '@maxjustships',
  github: 'https://github.com/maxjustships',
};
