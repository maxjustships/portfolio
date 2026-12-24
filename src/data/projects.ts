export interface FeaturedLink {
  label: string;
  href: string;
  kind?: 'primary' | 'ghost' | 'note';
}

export interface Stat {
  value: string;
  label: string;
}

export interface FeaturedProject {
  index: string;
  kicker: string;
  title: string;
  hook: string;
  body: string;
  proof?: string;
  stack: string[];
  links: FeaturedLink[];
  underTheHood: string;
  image?: string;
  stat?: { headline: string; caption: string; items: Stat[] };
}

export interface MoreLink {
  label: string;
  href: string;
}

export interface MoreProject {
  title: string;
  meta: string;
  line: string;
  links: MoreLink[];
}

export interface SmallTool {
  title: string;
  line: string;
  url: string;
}

// Three flagship builds: product ownership, systems thinking, measurable engineering.
export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    index: '01',
    kicker: 'Product · Live SaaS',
    title: 'Letruno',
    hook: 'IELTS essay feedback, with the teacher in control.',
    body: 'Teachers share one class link and students submit essays with a name. AI drafts written feedback that quotes the essay — then the teacher edits it, sets every band herself and releases it.',
    proof: 'Free tier: 10 AI drafts a month',
    stack: ['TypeScript', 'React', 'Hono', 'Cloudflare Workers + D1'],
    links: [{ label: 'Try Letruno', href: 'https://letruno.com/', kind: 'primary' }],
    underTheHood: 'AI drafts the feedback. Every band is set by the teacher — the model never grades alone.',
    image: '/assets/letruno.webp',
  },
  {
    index: '02',
    kicker: 'Product · Evidence → BPMN',
    title: 'Process Foundry',
    hook: 'From scattered evidence to editable process diagrams.',
    body: 'Messy notes, transcripts and tables become evidence-linked process rules. Where the source is ambiguous the tool asks a question instead of guessing, then compiles the reviewed answer into standard BPMN 2.0 XML you can edit and export.',
    stack: ['TypeScript', 'React Router', 'BPMN', 'Cloudflare'],
    links: [
      { label: 'Open app', href: 'https://processfoundry.maxjustships.dev', kind: 'primary' },
      { label: 'Source', href: 'https://github.com/maxjustships/process-foundry', kind: 'ghost' },
      { label: 'Engineering notes', href: '/blog/ai-process-models-bpmn/', kind: 'note' },
    ],
    underTheHood: 'The model proposes rules. Reviewed rules compile deterministically into BPMN — no diagram is guessed by the LLM.',
    image: '/assets/blog/process-foundry/demo-evidence.webp',
  },
  {
    index: '03',
    kicker: 'Tooling · Open source',
    title: 'mcpgate',
    hook: 'Making agent tools cheaper to call.',
    body: 'A small local daemon keeps MCP sessions warm and gates what an agent may call. In a Codex CLI benchmark with a 150-tool catalog, CLI-first discovery used 31% fewer tokens than naive MCP catalog injection while keeping 100% task success.',
    stack: ['Python', 'MCP SDK', 'File-bridge IPC'],
    links: [
      { label: 'View project', href: 'https://github.com/maxjustships/mcpgate', kind: 'primary' },
      { label: 'Read the benchmark', href: '/blog/mcp-vs-cli-first-benchmark/', kind: 'note' },
    ],
    underTheHood: 'A stdio daemon holds the sessions; a read-only policy gate rejects mutations before the call leaves the machine.',
    stat: {
      headline: '−31%',
      caption: 'fewer tokens than naive MCP catalog injection',
      items: [
        { value: '2–10 ms', label: 'warm call' },
        { value: '~1.7 s', label: 'cold startup' },
        { value: '100%', label: 'task success' },
      ],
    },
  },
];

export const MORE_PROJECTS: MoreProject[] = [
  {
    title: 'CleanSlate',
    meta: 'Web app · Cloudflare',
    line: 'Turns a messy client export into an import-ready cleanup package for HubSpot migrations: cleaned CSV, field map, exceptions and a client-facing change report.',
    links: [{ label: 'Live', href: 'https://cleanslate.maxjustships.dev/' }],
  },
  {
    title: 'Checklist++',
    meta: 'Telegram bot',
    line: 'A behavior-driven task system: plan dated tasks, clear overdue work, then focus on one task at a time.',
    links: [{ label: 'Open bot', href: 'https://t.me/checklistplusplusbot' }],
  },
  {
    title: 'Meanwhile',
    meta: 'Desktop · Rust + Tauri 2',
    line: 'A tiny always-on-top card that fills the wait while your coding agent thinks — then pulls you back when the answer lands.',
    links: [
      { label: 'Live', href: 'https://meanwhile.maxjustships.dev' },
      { label: 'Code', href: 'https://github.com/maxjustships/meanwhile' },
    ],
  },
  {
    title: 'RecPill',
    meta: 'Desktop · C# · Python · Swift',
    line: 'Records both sides of a call into one audio file, locally. No bot joins; it follows your headset or speakers.',
    links: [
      { label: 'Live', href: 'https://recpill.pages.dev' },
      { label: 'Code', href: 'https://github.com/maxjustships/recpill' },
    ],
  },
  {
    title: 'EZ Image Save',
    meta: 'Chrome extension',
    line: 'Saves web images in your preferred format in one click.',
    links: [
      {
        label: 'Web Store',
        href: 'https://chromewebstore.google.com/detail/ez-img-save/digemoeenibfaakmlfdojimelmkgioad',
      },
      { label: 'Code', href: 'https://github.com/maxjustships/ez-img-save' },
    ],
  },
  {
    title: 'YourLandingSucks',
    meta: 'Agent toolkit · Playwright',
    line: 'Agent-driven evidence pipeline that audits landing pages: accessibility, performance and UX checks.',
    links: [{ label: 'Code', href: 'https://github.com/maxjustships/yourlandingsucks' }],
  },
  {
    title: 'ohmycloudbill',
    meta: 'CLI · Python',
    line: 'A silent watchdog that polls provider usage APIs, projects month-end cloud spend and watches free-tier caps.',
    links: [{ label: 'Code', href: 'https://github.com/maxjustships/ohmycloudbill' }],
  },
  {
    title: 'nomnomcli',
    meta: 'CLI · Python',
    line: 'Agent-first calorie tracking where deterministic code does the math against the USDA food database, not guesses.',
    links: [{ label: 'Code', href: 'https://github.com/maxjustships/nomnomcli' }],
  },
  {
    title: 'Teleplaylist Bot',
    meta: 'Telegram bot · Cloudflare',
    line: 'Turns audio files in Telegram chats into organized playlists on Workers and D1.',
    links: [
      { label: 'Open bot', href: 'https://t.me/playlists_manager_bot' },
      { label: 'Code', href: 'https://github.com/maxjustships/teleplaylist-bot' },
    ],
  },
  {
    title: 'Noise & Beats',
    meta: 'Web · PWA',
    line: 'A quiet browser instrument for filtered noise colors and rhythmic focus beats.',
    links: [
      { label: 'Live', href: 'https://noiseandbeats.pages.dev/' },
      { label: 'Code', href: 'https://github.com/maxjustships/noiseandbeats' },
    ],
  },
  {
    title: 'AI Studio Parser',
    meta: 'Web tool',
    line: 'Combines, reorders and deduplicates Google AI Studio exports locally in the browser.',
    links: [
      { label: 'Live', href: 'https://aistudio-parser.pages.dev/' },
      { label: 'Code', href: 'https://github.com/maxjustships/ai-studio-parser' },
    ],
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
