interface Project {
  title: string;
  line: string;
  href: `https://${string}`;
}

export interface SelectedProject extends Project {
  art: 'essay' | 'foundry' | 'rec' | 'vinyl' | 'slides';
}

interface InventoryProject extends Project {
  meta: string;
}

export const SELECTED: SelectedProject[] = [
  {
    title: 'Letruno',
    art: 'essay',
    line: 'Full scale SaaS with AI-first marketing engine.',
    href: 'https://letruno.com/',
  },
  {
    title: 'Process Foundry',
    art: 'foundry',
    line: 'BPMN builder with AI (made it for my mom with love).',
    href: 'https://processfoundry.maxjustships.dev',
  },
  {
    title: 'RecPill',
    art: 'rec',
    line: 'Use on any meeting or interview — with permission of course!',
    href: 'https://recpill.maxjustships.dev',
  },
  {
    title: 'Teleplaylist',
    art: 'vinyl',
    line: "Because I listen to music on my Telegram (yeah, I'm one of those people).",
    href: 'https://t.me/playlists_manager_bot',
  },
  {
    title: 'EZ Image Save',
    art: 'slides',
    line: "Just because I got tired of downloading WebP (not that I don't like the format!).",
    href: 'https://chromewebstore.google.com/detail/ez-img-save/digemoeenibfaakmlfdojimelmkgioad',
  },
];

export const INVENTORY: InventoryProject[] = [
  {
    title: 'CleanSlate',
    meta: 'Web app',
    line: 'Turns a messy client export into an import-ready cleanup package for HubSpot migrations: cleaned CSV, field map, exceptions and a client-facing change report.',
    href: 'https://cleanslate.maxjustships.dev/',
  },
  {
    title: 'Checklist++',
    meta: 'Telegram',
    line: 'A behavior-driven task system: plan dated tasks, clear overdue work, then focus on one task at a time.',
    href: 'https://t.me/checklistplusplusbot',
  },
  {
    title: 'Meanwhile',
    meta: 'Desktop',
    line: 'A tiny always-on-top card that fills the wait while your coding agent thinks — then pulls you back when the answer lands.',
    href: 'https://meanwhile.maxjustships.dev',
  },
  {
    title: 'mcpgate',
    meta: 'GitHub',
    line: 'Making agent tools cheaper to call.',
    href: 'https://github.com/maxjustships/mcpgate',
  },
  {
    title: 'YourLandingSucks',
    meta: 'GitHub',
    line: 'Agent-driven evidence pipeline that audits landing pages: accessibility, performance and UX checks.',
    href: 'https://github.com/maxjustships/yourlandingsucks',
  },
  {
    title: 'ohmycloudbill',
    meta: 'Python CLI',
    line: 'A silent watchdog that polls provider usage APIs, projects month-end cloud spend and watches free-tier caps.',
    href: 'https://github.com/maxjustships/ohmycloudbill',
  },
  {
    title: 'nomnomcli',
    meta: 'Python CLI',
    line: 'Agent-first calorie tracking where deterministic code does the math against the USDA food database, not guesses.',
    href: 'https://github.com/maxjustships/nomnomcli',
  },
  {
    title: 'Noise & Beats',
    meta: 'PWA',
    line: 'A quiet browser instrument for filtered noise colors and rhythmic focus beats.',
    href: 'https://noiseandbeats.maxjustships.dev',
  },
  {
    title: 'AI Studio Parser',
    meta: 'Web app',
    line: 'Combines, reorders and deduplicates Google AI Studio exports locally in the browser.',
    href: 'https://aistudio-parser.maxjustships.dev',
  },
  {
    title: 'KBFlow',
    meta: 'Web',
    line: 'A small page about keyboard-driven workflow love — lessons and challenges for a calmer computer life.',
    href: 'https://kbflow.maxjustships.dev',
  },
  {
    title: 'Tintpad',
    meta: 'Web app',
    line: 'A tiny installable lightpad — fills the screen with color and simple animations.',
    href: 'https://tintpad.maxjustships.dev',
  },
  {
    title: 'Stendhal Book Exporter',
    meta: 'Web app',
    line: 'Local-first formatter that exports plain text as Stendhal-compatible Minecraft book files.',
    href: 'https://stendhal-book-exporter.maxjustships.dev',
  },
  {
    title: 'ZBrush MME Importer',
    meta: 'Blender',
    line: 'Blender addon for importing ZBrush Multi Map Exporter folders with automatic material building.',
    href: 'https://github.com/maxjustships/zbrush-mme-blender-importer',
  },
  {
    title: 'Edge Reduction Connect',
    meta: 'Blender',
    line: 'Blender addon that connects mismatched edge strips with predefined reduction patterns.',
    href: 'https://github.com/maxjustships/edge-reduction-addon',
  },
];

export const CONTACT = {
  email: 'max@maxjustships.dev',
  telegram: 'https://t.me/maxjustships',
  github: 'https://github.com/maxjustships',
};
