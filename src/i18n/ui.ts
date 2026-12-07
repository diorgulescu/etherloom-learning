import type { Locale } from './routes';

export const UI_STRINGS: Record<
  Locale,
  {
    brandSubtitle: string;
    navLearn: string;
    navLabs: string;
    navDocs: string;
    navDownload: string;
    searchPlaceholder: string;
    searchTrigger: string;
    searchModalTitle: string;
    searchNoResults: string;
    searchEmptyHint: string;
    searchLoading: string;
    searchEscHint: string;
    themeDarkLabel: string;
    themeLightLabel: string;
    themeToggleAria: string;
    langSwitcherAria: string;
    sidebarCurriculumTitle: string;
    sidebarToggleButton: string;
    tocTitle: string;
    tocAssociatedLab: string;
    openLabGuide: string;
    prevLesson: string;
    nextLesson: string;
    difficultyAbsoluteBeginner: string;
    difficultyBeginner: string;
    difficultyIntermediate: string;
    difficultyAdvanced: string;
    minutesUnit: string;
    copyButton: string;
    copiedButton: string;
    footerTagline: string;
    footerLicense: string;
    underTheHoodBadge: string;
    labOpenInApp: string;
    labDownloadToml: string;
    labViewGuide: string;
    labDeepLinkTooltip: string;
    labNodesLabel: string;
    labWiresLabel: string;
    attackTab: string;
    defenseTab: string;
    splitViewTab: string;
    offensiveSubtitle: string;
    defensiveSubtitle: string;
  }
> = {
  en: {
    brandSubtitle: 'LEARN & LAB PORTAL',
    navLearn: 'Learn',
    navLabs: 'Labs',
    navDocs: 'App Docs',
    navDownload: 'Download Etherloom',
    searchPlaceholder: 'Search lessons, protocols, CLI commands, labs…',
    searchTrigger: 'Search',
    searchModalTitle: 'Search English Curriculum & Labs',
    searchNoResults: 'No matching English lessons or labs found.',
    searchEmptyHint: 'Try searching for "pipe", "doas", "ARP", "802.1Q", "pf.conf", "eBGP", or "9P2000".',
    searchLoading: 'Loading local WASM search index…',
    searchEscHint: 'ESC to close',
    themeDarkLabel: 'Dark',
    themeLightLabel: 'Paper',
    themeToggleAria: 'Toggle between Etherloom Dark and Warm Paper Light reading mode',
    langSwitcherAria: 'Switch language between English and Romanian',
    sidebarCurriculumTitle: '5-Track Syllabus',
    sidebarToggleButton: 'Curriculum Menu',
    tocTitle: 'On This Page',
    tocAssociatedLab: 'Paired Hands-On Lab',
    openLabGuide: 'Explore Lab Blueprint →',
    prevLesson: 'Previous Chapter',
    nextLesson: 'Next Chapter',
    difficultyAbsoluteBeginner: 'Absolute Beginner',
    difficultyBeginner: 'Beginner',
    difficultyIntermediate: 'Intermediate',
    difficultyAdvanced: 'Advanced',
    minutesUnit: 'min read',
    copyButton: 'Copy',
    copiedButton: 'Copied!',
    footerTagline:
      'Open-source interactive networking textbook & multi-OS packet lab portal powered by Etherloom for macOS.',
    footerLicense: 'Code licensed under GNU GPLv3 • Educational content CC BY-SA 4.0 • Built by Dragoş Iorgulescu with Antigravity (Google DeepMind) & Mistral Vibe (Mistral AI) • Zero cookies, zero trackers.',
    underTheHoodBadge: 'KERNEL & RFC INTERNALS',
    labOpenInApp: 'Open in Etherloom (macOS)',
    labDownloadToml: 'Download .toml Topology',
    labViewGuide: 'Full Lab Guide',
    labDeepLinkTooltip:
      'Launches Etherloom.app on macOS via etherloom://open-lab. If not installed yet, download the standalone topology.toml to open in Studio.',
    labNodesLabel: 'Nodes',
    labWiresLabel: 'Virtual Wires',
    attackTab: 'Red Team (Offense)',
    defenseTab: 'Blue Team (Defense)',
    splitViewTab: 'Side-by-Side',
    offensiveSubtitle: 'Offensive Mechanics • Wire & Exploit View',
    defensiveSubtitle: 'Defensive Engineering • Detection & Hardening',
  },
  ro: {
    brandSubtitle: 'PORTAL DE STUDIU & LABORATOARE',
    navLearn: 'Cursuri',
    navLabs: 'Laboratoare',
    navDocs: 'Documentație App',
    navDownload: 'Descarcă Etherloom',
    searchPlaceholder: 'Caută lecții, protocoale, comenzi CLI, laboratoare…',
    searchTrigger: 'Caută',
    searchModalTitle: 'Caută în curriculum și laboratoare (Română)',
    searchNoResults: 'Nicio lecție sau laborator găsit în limba română.',
    searchEmptyHint: 'Încearcă „pipe”, „doas”, „ARP”, „802.1Q”, „pf.conf”, „eBGP” sau „9P2000”.',
    searchLoading: 'Se încarcă indexul local WASM…',
    searchEscHint: 'ESC pentru închidere',
    themeDarkLabel: 'Întunecat',
    themeLightLabel: 'Hârtie',
    themeToggleAria: 'Comută între tema Etherloom Dark și modul de lectură Warm Paper Light',
    langSwitcherAria: 'Schimbă limba între Română și Engleză',
    sidebarCurriculumTitle: 'Programă (5 Module)',
    sidebarToggleButton: 'Meniu Programă',
    tocTitle: 'În această lecție',
    tocAssociatedLab: 'Laborator practic asociat',
    openLabGuide: 'Deschide ghidul laboratorului →',
    prevLesson: 'Capitolul anterior',
    nextLesson: 'Capitolul următor',
    difficultyAbsoluteBeginner: 'Începător absolut',
    difficultyBeginner: 'Începător',
    difficultyIntermediate: 'Intermediar',
    difficultyAdvanced: 'Avansat',
    minutesUnit: 'min lectură',
    copyButton: 'Copiază',
    copiedButton: 'Copiat!',
    footerTagline:
      'Manual interactiv open-source de rețelistică și portal de laboratoare multi-OS construit în jurul Etherloom pentru macOS.',
    footerLicense: 'Cod sub licență GNU GPLv3 • Conținut educațional CC BY-SA 4.0 • Construit de Dragoş Iorgulescu cu Antigravity (Google DeepMind) și Mistral Vibe (Mistral AI) • Zero cookie-uri, zero trackere.',
    underTheHoodBadge: 'DETALII INTERNE KERNEL & RFC',
    labOpenInApp: 'Deschide în Etherloom (macOS)',
    labDownloadToml: 'Descarcă topologia .toml',
    labViewGuide: 'Ghid complet',
    labDeepLinkTooltip:
      'Lansează Etherloom.app pe macOS prin etherloom://open-lab. Dacă aplicația nu este instalată, descarcă fișierul topology.toml direct.',
    labNodesLabel: 'Noduri',
    labWiresLabel: 'Fire virtuale',
    attackTab: 'Red Team (Ofensiv)',
    defenseTab: 'Blue Team (Defensiv)',
    splitViewTab: 'Comparativ',
    offensiveSubtitle: 'Mecanismul ofensiv • Perspectiva pe fir și exploatare',
    defensiveSubtitle: 'Inginerie defensivă • Detecție și întărire (Hardening)',
  },
};

export function formatDifficulty(diff: string, locale: Locale): string {
  const t = UI_STRINGS[locale];
  if (diff === 'Absolute Beginner') return t.difficultyAbsoluteBeginner;
  if (diff === 'Beginner') return t.difficultyBeginner;
  if (diff === 'Intermediate') return t.difficultyIntermediate;
  if (diff === 'Advanced') return t.difficultyAdvanced;
  return diff;
}
