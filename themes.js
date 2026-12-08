// Pantry Sort — Game Themes (Accessible via Options Menu)
// Contains theme metadata, lazy-loaded theme CSS palettes, and on-demand background SVG decor.

const THEMES = [
  { id: 'light',      name: 'Sunlit Bakery',  sub: 'Warm Light',          swatch: 'linear-gradient(135deg, #F5EFE4 48%, #D4653E 52%)' },
  { id: 'dark',       name: 'Evening Bistro', sub: 'Cozy Dark',           swatch: 'linear-gradient(135deg, #231B16 48%, #E57A54 52%)' },
  { id: 'neon',       name: 'Neon Retro',     sub: 'Dark · 弁当 Neon',     swatch: 'linear-gradient(135deg, #0F0F0F 34%, #B94CFF 34%, #B94CFF 66%, #00F0FF 66%)' },
  { id: 'wholesome',  name: 'Wholesome Food', sub: 'Botanical Green',     swatch: 'linear-gradient(135deg, #E6F2E4 48%, #3D8B52 52%)' },
  { id: 'meowtastic', name: 'Meowtastic',     sub: 'Gray · Minimal Cats', swatch: 'linear-gradient(135deg, #474747 34%, #D8C7AE 34%, #D8C7AE 66%, #0F0F0F 66%)' }
];

const THEME_STYLES = {
  dark: `
.app-shell[data-theme="dark"] {
  --bg-canvas: #231B16;
  --bg-canvas-accent: #1A1410;
  --surface-header: rgba(39, 30, 24, 0.92);
  --surface-panel: #2E241D;
  --surface-wood: #3F3126;
  --surface-wood-deep: #32261D;
  --surface-wood-edge: #534032;
  --surface-preview: #2A2019;
  --surface-preview-deep: #221A14;
  --surface-preview-deeper: #1B140F;
  --surface-slot: #3A2E25;
  --surface-slot-empty: #271E18;
  --surface-buffer: #362A21;
  --bento-outer: #1A120E;
  --bento-outer-hi: #30221A;
  --bento-rim: #0E0907;
  --bento-clasp: #E57A54;
  --bento-interior: #2A2019;
  --bento-divider: #4D3B2E;
  --bento-lid-bg: linear-gradient(145deg, #4B392C 0%, #382A20 55%, #2B2018 100%);
  --bento-lid-border: #7A5C44;
  --border-soft: rgba(240, 214, 185, 0.11);
  --border-strong: rgba(240, 214, 185, 0.22);
  --text-main: #F5EBE0;
  --text-muted: #BFA995;
  --text-faint: #8F7967;
  --accent-primary: #E57A54;
  --accent-primary-hover: #F08A65;
  --accent-sage: #63B08A;
  --accent-sage-soft: rgba(99, 176, 138, 0.18);
  --accent-amber: #E8AD45;
  --accent-amber-soft: rgba(232, 173, 69, 0.2);
  --accent-danger: #E06767;
  --accent-danger-soft: rgba(224, 103, 103, 0.2);
  --shadow-sm: 0 2px 6px rgba(0, 0, 0, 0.28);
  --shadow-md: 0 8px 20px rgba(0, 0, 0, 0.36);
  --shadow-lg: 0 18px 42px rgba(0, 0, 0, 0.52);
  --shadow-inset: inset 0 2px 6px rgba(0, 0, 0, 0.34);

  /* 80's Landing Logo Adaptive Palette (Evening Bistro) */
  --logo-top: #FFE7B3;
  --logo-mid: #F08B5A;
  --logo-bot: #C85035;
  --logo-stroke: #170F0A;
  --logo-shadow: #0E0805;
  --logo-accent: #63B08A;
  --logo-sparkle: #FFE6A3;
  --logo-glow: rgba(229, 122, 84, 0.36);
}

.app-shell[data-theme="dark"] .preview-slot {
  background: rgba(0, 0, 0, 0.28);
}
`,
  neon: `
/* Theme 3: Neon Retro - Dark (#0F0F0F base + neon purple, cyan & orange) */
.app-shell[data-theme="neon"] {
  --bg-canvas: #0F0F0F;
  --bg-canvas-accent: #08080C;
  --surface-header: rgba(15, 15, 20, 0.94);
  --surface-panel: #171522;
  --surface-wood: #12101B;
  --surface-wood-deep: #0B0A11;
  --surface-wood-edge: rgba(0, 240, 255, 0.36);
  --surface-preview: #13111D;
  --surface-preview-deep: #0E0C16;
  --surface-preview-deeper: #09080F;
  --surface-slot: #1E1A2D;
  --surface-slot-empty: #12101A;
  --surface-buffer: #161321;
  --bento-outer: #141020;
  --bento-outer-hi: #251C3A;
  --bento-rim: #B94CFF;
  --bento-clasp: #FF7A29;
  --bento-interior: #100E18;
  --bento-divider: rgba(0, 240, 255, 0.26);
  --bento-lid-bg: linear-gradient(145deg, #271C3F 0%, #171228 55%, #0F0D1A 100%);
  --bento-lid-border: #00F0FF;
  --border-soft: rgba(185, 76, 255, 0.24);
  --border-strong: rgba(0, 240, 255, 0.42);
  --text-main: #F4F7FF;
  --text-muted: #A9B8D0;
  --text-faint: #7884A0;
  --accent-primary: #FF7A29;
  --accent-primary-hover: #FF944F;
  --accent-sage: #00F0FF;
  --accent-sage-soft: rgba(0, 240, 255, 0.18);
  --accent-amber: #FF9E3D;
  --accent-amber-soft: rgba(255, 158, 61, 0.2);
  --accent-danger: #FF3B5C;
  --accent-danger-soft: rgba(255, 59, 92, 0.22);
  --shadow-sm: 0 2px 10px rgba(0, 0, 0, 0.52);
  --shadow-md: 0 8px 24px rgba(0, 0, 0, 0.65);
  --shadow-lg: 0 18px 46px rgba(0, 0, 0, 0.78);
  --shadow-inset: inset 0 2px 8px rgba(0, 0, 0, 0.6);

  /* 80's Landing Logo Adaptive Palette (Neon Retro Synthwave!) */
  --logo-top: #00F0FF;
  --logo-mid: #D16BFF;
  --logo-bot: #FF7A29;
  --logo-stroke: #0B0814;
  --logo-shadow: #6A1FA8;
  --logo-accent: #00F0FF;
  --logo-sparkle: #FFF4B8;
  --logo-glow: rgba(0, 240, 255, 0.48);
}

.neon-sign-bg {
  display: none;
  position: absolute;
  inset: 0;
  align-items: flex-end;
  justify-content: flex-end;
  padding: 10px clamp(12px, 2.5vw, 26px) 0;
}

.app-shell[data-theme="neon"] .neon-sign-bg {
  display: flex;
}

.neon-sign-stand {
  display: flex;
  flex-direction: column;
  align-items: center;
  opacity: 0.78;
}

.neon-sign-frame {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  padding: clamp(6px, 1vw, 10px) clamp(12px, 2vw, 20px) clamp(5px, 0.9vw, 9px);
  border-radius: 12px;
  border: 2px solid rgba(0, 240, 255, 0.55);
  background: rgba(15, 10, 28, 0.62);
  transform: rotate(-6deg) skewX(-10deg);
  box-shadow:
    0 0 14px rgba(0, 240, 255, 0.3),
    inset 0 0 12px rgba(185, 76, 255, 0.28);
}

.neon-sign-kanji {
  font-size: clamp(22px, 3.6vw, 38px);
  font-weight: 900;
  letter-spacing: 0.12em;
  line-height: 1.04;
  color: #F2C9FF;
  text-shadow:
    0 0 6px rgba(185, 76, 255, 0.95),
    0 0 15px rgba(185, 76, 255, 0.75),
    0 0 28px rgba(0, 240, 255, 0.42);
}

.neon-sign-kana {
  font-size: clamp(8px, 1.15vw, 11px);
  font-weight: 800;
  letter-spacing: 0.32em;
  color: #FFD2A8;
  text-shadow:
    0 0 6px rgba(255, 122, 41, 0.95),
    0 0 14px rgba(255, 122, 41, 0.62);
}

.neon-sign-pole {
  width: clamp(5px, 0.6vw, 7px);
  height: clamp(24px, 4.5vh, 46px);
  margin-top: -2px;
  background: linear-gradient(90deg, #1E192E 0%, #584B78 45%, #00F0FF 82%, #1A1526 100%);
  border-radius: 2px 2px 0 0;
  box-shadow: 0 0 10px rgba(0, 240, 255, 0.35);
}

.neon-sign-base {
  width: clamp(24px, 3vw, 34px);
  height: 5px;
  border-radius: 4px 4px 0 0;
  background: linear-gradient(90deg, #251D3A, #B94CFF, #00F0FF, #251D3A);
  box-shadow: 0 0 10px rgba(185, 76, 255, 0.45);
}

.app-shell[data-theme="neon"] .preview-slot {
  background: rgba(0, 0, 0, 0.28);
}
`,
  wholesome: `
/* Theme 4: Wholesome Food (Fresh Botanical Green) */
.app-shell[data-theme="wholesome"] {
  --bg-canvas: #E6F2E4;
  --bg-canvas-accent: #D4E8D2;
  --surface-header: rgba(244, 251, 242, 0.92);
  --surface-panel: #F5FBF3;
  --surface-wood: #C4DFC0;
  --surface-wood-deep: #A9CFA6;
  --surface-wood-edge: #7FB07D;
  --surface-preview: #DCECD9;
  --surface-preview-deep: #CCE1C8;
  --surface-preview-deeper: #BDD5B9;
  --surface-slot: #FCFFFB;
  --surface-slot-empty: #E4F0E1;
  --surface-buffer: #D2E6CE;
  --bento-outer: #2F5638;
  --bento-outer-hi: #42724D;
  --bento-rim: #1F3B26;
  --bento-clasp: #74B361;
  --bento-interior: #EDF6EB;
  --bento-divider: #A7C9A3;
  --bento-lid-bg: linear-gradient(145deg, #EFF8EC 0%, #D4E9D0 55%, #BCDBB7 100%);
  --bento-lid-border: #4D7C52;
  --border-soft: rgba(45, 92, 54, 0.16);
  --border-strong: rgba(45, 92, 54, 0.3);
  --text-main: #1F3623;
  --text-muted: #4C6F51;
  --text-faint: #709275;
  --accent-primary: #3D8B52;
  --accent-primary-hover: #2F7543;
  --accent-sage: #2D7D5F;
  --accent-sage-soft: rgba(45, 125, 95, 0.18);
  --accent-amber: #C98A1C;
  --accent-amber-soft: rgba(201, 138, 28, 0.18);
  --accent-danger: #C94A4A;
  --accent-danger-soft: rgba(201, 74, 74, 0.16);
  --shadow-sm: 0 2px 6px rgba(24, 58, 30, 0.08);
  --shadow-md: 0 6px 16px rgba(24, 58, 30, 0.12);
  --shadow-lg: 0 14px 36px rgba(20, 48, 26, 0.22);
  --shadow-inset: inset 0 2px 5px rgba(28, 66, 36, 0.12);

  /* 80's Landing Logo Adaptive Palette (Wholesome Food) */
  --logo-top: #F2FCD8;
  --logo-mid: #6FBF6E;
  --logo-bot: #276E40;
  --logo-stroke: #1A3520;
  --logo-shadow: #1D4B28;
  --logo-accent: #E2A93B;
  --logo-sparkle: #FFFCE2;
  --logo-glow: rgba(61, 139, 82, 0.28);
}

.wholesome-leaves-bg {
  display: none;
  position: absolute;
  inset: 0;
}

.app-shell[data-theme="wholesome"] .wholesome-leaves-bg {
  display: block;
}

.wholesome-leaves-bg svg {
  width: 100%;
  height: 100%;
  opacity: 0.28;
}
`,
  meowtastic: `
/* Theme 5: Meowtastic (Gray #474747 + Beige, Black #0F0F0F & Gray-White #808080) */
.app-shell[data-theme="meowtastic"] {
  --bg-canvas: #474747;
  --bg-canvas-accent: #3B3B3B;
  --surface-header: rgba(24, 24, 24, 0.92);
  --surface-panel: #555555;
  --surface-wood: #474747;
  --surface-wood-deep: #3C3C3C;
  --surface-wood-edge: #808080;
  --surface-preview: #383838;
  --surface-preview-deep: #2B2B2B;
  --surface-preview-deeper: #1F1F1F;
  --surface-slot: #616161;
  --surface-slot-empty: #3A3A3A;
  --surface-buffer: #333333;
  --bento-outer: #0F0F0F;
  --bento-outer-hi: #242424;
  --bento-rim: #0F0F0F;
  --bento-clasp: #D8C7AE;
  --bento-interior: #3E3E3E;
  --bento-divider: #808080;
  --bento-lid-bg: linear-gradient(145deg, #E5D6BF 0%, #C8B59B 55%, #A7947A 100%);
  --bento-lid-border: #0F0F0F;
  --border-soft: rgba(216, 199, 174, 0.2);
  --border-strong: rgba(216, 199, 174, 0.42);
  --text-main: #F4EFE6;
  --text-muted: #D8C7AE;
  --text-faint: #A8A29A;
  --accent-primary: #D8C7AE;
  --accent-primary-hover: #E7D8C3;
  --accent-sage: #D8C7AE;
  --accent-sage-soft: rgba(216, 199, 174, 0.22);
  --accent-amber: #DFC398;
  --accent-amber-soft: rgba(223, 195, 152, 0.22);
  --accent-danger: #E06363;
  --accent-danger-soft: rgba(224, 99, 99, 0.24);
  --shadow-sm: 0 2px 6px rgba(15, 15, 15, 0.38);
  --shadow-md: 0 8px 20px rgba(15, 15, 15, 0.48);
  --shadow-lg: 0 18px 42px rgba(15, 15, 15, 0.62);
  --shadow-inset: inset 0 2px 6px rgba(15, 15, 15, 0.45);

  /* 80's Landing Logo Adaptive Palette (Meowtastic) */
  --logo-top: #F2E7D5;
  --logo-mid: #D8C7AE;
  --logo-bot: #808080;
  --logo-stroke: #0F0F0F;
  --logo-shadow: #0F0F0F;
  --logo-accent: #D8C7AE;
  --logo-sparkle: #F5ECE0;
  --logo-glow: rgba(15, 15, 15, 0.55);
}

.app-shell[data-theme="meowtastic"] .btn-primary,
.app-shell[data-theme="meowtastic"] .stack-btn.active,
.app-shell[data-theme="meowtastic"] .assist-count:not(.empty),
.app-shell[data-theme="meowtastic"] .layer-depth-pill {
  color: #0F0F0F;
}

.app-shell[data-theme="meowtastic"] .bento-lid-seal {
  background: #0F0F0F;
  border-color: #D8C7AE;
  color: #D8C7AE;
}

.app-shell[data-theme="meowtastic"] .landing-btn.primary {
  color: #0F0F0F;
}

.app-shell[data-theme="meowtastic"] .landing-btn.primary .landing-btn-icon {
  background: rgba(15, 15, 15, 0.12);
  border-color: rgba(15, 15, 15, 0.22);
}

/* Meowtastic Bottom Cats Background (outlined + minimal fill + negative-space whiskers) */
.meow-cats-bg {
  display: none;
  position: absolute;
  inset: 0;
  align-items: flex-end;
  justify-content: center;
}

.app-shell[data-theme="meowtastic"] .meow-cats-bg {
  display: flex;
}

.meow-cats-bg svg {
  width: 100%;
  height: clamp(92px, 28%, 190px);
  display: block;
}

.app-shell[data-theme="meowtastic"] .preview-slot {
  background: rgba(0, 0, 0, 0.28);
}
`
};

function ensureThemeStyles(themeId) {
  const css = THEME_STYLES[themeId];
  if (!css || typeof document === 'undefined') return;
  const styleId = `pantry-theme-style-${themeId}`;
  if (document.getElementById(styleId)) return;
  const styleEl = document.createElement('style');
  styleEl.id = styleId;
  styleEl.textContent = css;
  document.head.appendChild(styleEl);
}

/* Shared theme background decor (used identically in Landing Page & Sorting Area with unique SVG IDs) */
function buildThemeDecorMarkup(prefix, themeId) {
  const leafMask = `${prefix}-leaf-vein-mask`;
  const leafSym = `${prefix}-veined-leaf`;
  const palmMask = `${prefix}-palm-vein-mask`;
  const palmSym = `${prefix}-veined-palm`;
  const meowMask = `${prefix}-meow-whisker-mask`;

  if (themeId === 'neon') {
    return `
<!-- Neon Retro: Skewed Japanese "Bento" Neon Sign on Standing Pole (Bottom Right) -->
<div class="neon-sign-bg">
  <div class="neon-sign-stand">
    <div class="neon-sign-frame">
      <span class="neon-sign-kanji">弁当</span>
      <span class="neon-sign-kana">べんとう</span>
    </div>
    <div class="neon-sign-pole"></div>
    <div class="neon-sign-base"></div>
  </div>
</div>
    `;
  }

  if (themeId === 'wholesome') {
    return `
<!-- Wholesome Food: Multiple Smaller Leaves with True Negative-Space Veins -->
<div class="wholesome-leaves-bg">
  <svg viewBox="0 0 960 480" preserveAspectRatio="xMidYMid slice" fill="none">
    <defs>
      <mask id="${leafMask}" maskUnits="userSpaceOnUse" x="0" y="0" width="60" height="36">
        <rect x="0" y="0" width="60" height="36" fill="black"/>
        <path d="M4 18C14 5 36 3 56 18C36 33 14 31 4 18Z" fill="white"/>
        <path d="M5 18H53" stroke="black" stroke-width="2" stroke-linecap="round"/>
        <path d="M17 18L24 10.5M27 18L35 9.5M38 18L45 12" stroke="black" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M17 18L24 25.5M27 18L35 26.5M38 18L45 24" stroke="black" stroke-width="1.5" stroke-linecap="round"/>
      </mask>
      <g id="${leafSym}">
        <rect x="0" y="0" width="60" height="36" fill="currentColor" mask="url(#${leafMask})"/>
        <path d="M0 18.5C2 18.5 3.5 18 5 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <mask id="${palmMask}" maskUnits="userSpaceOnUse" x="0" y="0" width="90" height="54">
        <rect x="0" y="0" width="90" height="54" fill="black"/>
        <path d="M6 27C18 12 42 5 64 11C52 16 44 21 38 25C54 19 72 19 86 27C72 35 54 35 38 29C44 33 52 38 64 43C42 49 18 42 6 27Z" fill="white"/>
        <path d="M8 27H82" stroke="black" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M22 27L34 14M36 27L52 13M52 27L67 21" stroke="black" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M22 27L34 40M36 27L52 41M52 27L67 33" stroke="black" stroke-width="1.5" stroke-linecap="round"/>
      </mask>
      <g id="${palmSym}">
        <rect x="0" y="0" width="90" height="54" fill="currentColor" mask="url(#${palmMask})"/>
      </g>
    </defs>
    <g color="#2F6D3E">
      <use href="#${leafSym}" transform="translate(26, 22) rotate(18) scale(1.15)"/>
      <use href="#${palmSym}" transform="translate(115, 58) rotate(32) scale(0.95)"/>
      <use href="#${leafSym}" transform="translate(260, 18) rotate(-14) scale(0.9)"/>
      <use href="#${leafSym}" transform="translate(385, 42) rotate(24) scale(1.05)"/>
      <use href="#${palmSym}" transform="translate(510, 14) rotate(12) scale(0.9)"/>
      <use href="#${leafSym}" transform="translate(650, 34) rotate(-22) scale(1.1)"/>
      <use href="#${leafSym}" transform="translate(780, 18) rotate(148) scale(1.0)"/>
      <use href="#${palmSym}" transform="translate(865, 62) rotate(155) scale(1.05)"/>
    </g>
    <g color="#3B7E49">
      <use href="#${leafSym}" transform="translate(54, 195) rotate(-28) scale(1.05)"/>
      <use href="#${leafSym}" transform="translate(195, 168) rotate(16) scale(0.85)"/>
      <use href="#${leafSym}" transform="translate(465, 190) rotate(-18) scale(0.95)"/>
      <use href="#${palmSym}" transform="translate(720, 175) rotate(195) scale(0.9)"/>
      <use href="#${leafSym}" transform="translate(885, 215) rotate(142) scale(1.0)"/>
    </g>
    <g color="#275D34">
      <use href="#${palmSym}" transform="translate(24, 370) rotate(-24) scale(1.05)"/>
      <use href="#${leafSym}" transform="translate(168, 398) rotate(14) scale(1.0)"/>
      <use href="#${leafSym}" transform="translate(335, 368) rotate(-16) scale(0.92)"/>
      <use href="#${palmSym}" transform="translate(525, 388) rotate(20) scale(0.96)"/>
      <use href="#${leafSym}" transform="translate(690, 405) rotate(-26) scale(1.05)"/>
      <use href="#${palmSym}" transform="translate(835, 372) rotate(168) scale(1.02)"/>
    </g>
  </svg>
</div>
    `;
  }

  if (themeId === 'meowtastic') {
    return `
<!-- Meowtastic: Bottom Minimalist Cats (Varied Sizes, Shapes & Colors, Faceless, Negative-Space Whiskers) -->
<div class="meow-cats-bg">
  <svg viewBox="0 0 960 220" preserveAspectRatio="xMidYMax slice" fill="none">
    <defs>
      <!-- Negative-space whiskers mask: black strokes punch through cat fill & cheek outlines to reveal background -->
      <mask id="${meowMask}" maskUnits="userSpaceOnUse" x="0" y="0" width="960" height="220">
        <rect x="0" y="0" width="960" height="220" fill="white"/>
        <!-- Cat 1 (tall sitting beige, left) whiskers -->
        <g stroke="black" stroke-width="2.6" stroke-linecap="round">
          <path d="M68 91L40 85M68 97L37 97M68 103L41 109"/>
          <path d="M88 91L116 85M88 97L119 97M88 103L115 109"/>
        </g>
        <!-- Cat 2 (small perky black kitten) whiskers -->
        <g stroke="black" stroke-width="2.3" stroke-linecap="round">
          <path d="M198 142L176 138M198 147L174 147M198 152L177 156"/>
          <path d="M214 142L236 138M214 147L238 147M214 152L235 156"/>
        </g>
        <!-- Cat 3 (plump gray-white loaf cat) whiskers -->
        <g stroke="black" stroke-width="2.6" stroke-linecap="round">
          <path d="M312 154L284 149M312 160L282 160M312 166L285 171"/>
          <path d="M336 154L364 149M336 160L366 160M336 166L363 171"/>
        </g>
        <!-- Cat 4 (medium stretching sand-beige cat) whiskers -->
        <g stroke="black" stroke-width="2.4" stroke-linecap="round">
          <path d="M444 134L420 129M444 139L418 139M444 144L421 149"/>
          <path d="M460 134L484 129M460 139L486 139M460 144L483 149"/>
        </g>
        <!-- Cat 5 (chubby round sitting black cat) whiskers -->
        <g stroke="black" stroke-width="2.8" stroke-linecap="round">
          <path d="M612 110L580 103M612 117L578 117M612 124L582 131"/>
          <path d="M640 110L672 103M640 117L674 117M640 124L670 131"/>
        </g>
        <!-- Cat 6 (curled sleepy gray-white cat) whiskers -->
        <g stroke="black" stroke-width="2.4" stroke-linecap="round">
          <path d="M738 160L714 156M738 165L712 165M738 170L715 175"/>
          <path d="M758 160L782 156M758 165L784 165M758 170L781 175"/>
        </g>
        <!-- Cat 7 (tall slender peeking beige cat, right) whiskers -->
        <g stroke="black" stroke-width="2.6" stroke-linecap="round">
          <path d="M872 86L844 80M872 92L841 92M872 98L845 104"/>
          <path d="M892 86L920 80M892 92L923 92M892 98L919 104"/>
        </g>
      </mask>
    </defs>

    <g mask="url(#${meowMask})" stroke-linecap="round" stroke-linejoin="round">
      <!-- Cat 1: Tall slender sitting cat with curled tail (Beige #D8C7AE) -->
      <g stroke="#D8C7AE" fill="#D8C7AE" fill-opacity="0.18" stroke-width="2.8">
        <path d="M44 220 C42 178 48 142 58 122 C49 112 46 96 51 82 L55 50 L70 72 C75 70 81 70 86 72 L101 50 L105 82 C110 96 107 112 98 122 C110 144 116 180 114 220 Z"/>
        <path d="M46 208 C22 204 16 182 26 164 C33 152 42 158 38 170" fill="none" stroke-width="3"/>
      </g>

      <!-- Cat 2: Small perky upright kitten (Black #0F0F0F) -->
      <g stroke="#0F0F0F" fill="#0F0F0F" fill-opacity="0.22" stroke-width="2.6">
        <path d="M180 220 C180 194 185 174 192 162 C186 155 185 144 188 135 L191 114 L201 128 C204 127 208 127 211 128 L221 114 L224 135 C227 144 226 155 220 162 C228 174 233 194 233 220 Z"/>
        <path d="M232 212 C248 206 254 186 244 174" fill="none" stroke-width="2.6"/>
      </g>

      <!-- Cat 3: Plump cozy cat loaf (Gray-White #808080) -->
      <g stroke="#808080" fill="#808080" fill-opacity="0.2" stroke-width="2.9">
        <path d="M276 220 C276 186 286 168 300 162 C295 152 296 140 302 132 L307 116 L318 130 C322 129 327 129 331 130 L342 116 L347 132 C352 140 353 150 349 158 C378 156 410 174 410 220 Z"/>
        <path d="M404 214 C420 210 426 196 416 188" fill="none" stroke-width="2.8"/>
      </g>

      <!-- Cat 4: Medium playful arched-back stretching cat (Warm Sand Beige #C4AF92) -->
      <g stroke="#C4AF92" fill="#C4AF92" fill-opacity="0.17" stroke-width="2.7">
        <path d="M424 220 C425 188 430 164 438 152 C432 144 432 132 436 123 L439 106 L448 119 C451 118 455 118 458 119 L467 106 L470 123 C474 131 474 140 471 148 C484 128 512 118 532 136 C546 150 550 182 548 220 Z"/>
        <path d="M538 148 C550 124 556 96 544 76" fill="none" stroke-width="2.8"/>
      </g>

      <!-- Cat 5: Chubby round sitting cat (Black #0F0F0F) -->
      <g stroke="#0F0F0F" fill="#0F0F0F" fill-opacity="0.24" stroke-width="3">
        <path d="M572 220 C570 176 582 146 598 134 C588 122 586 104 593 90 L599 64 L616 83 C622 81 630 81 636 83 L653 64 L659 90 C666 104 664 122 654 134 C670 146 682 176 680 220 Z"/>
        <path d="M574 210 C556 206 552 192 562 184" fill="none" stroke-width="3"/>
      </g>

      <!-- Cat 6: Curled-up sleepy cat (Gray-White #808080) -->
      <g stroke="#808080" fill="#808080" fill-opacity="0.2" stroke-width="2.7">
        <path d="M702 220 C700 184 714 166 728 164 C724 156 725 145 730 139 L734 125 L744 137 C747 136 751 136 754 137 L764 125 L768 139 C772 146 772 155 769 162 C790 162 814 180 812 220 Z"/>
        <path d="M712 216 C736 204 772 204 798 216" fill="none" stroke-width="2.4" opacity="0.7"/>
      </g>

      <!-- Cat 7: Tall slender peeking cat with sweeping S-tail (Beige #D8C7AE) -->
      <g stroke="#D8C7AE" fill="#D8C7AE" fill-opacity="0.18" stroke-width="2.8">
        <path d="M846 220 C844 176 850 138 862 118 C853 108 850 92 855 78 L860 44 L874 66 C879 64 885 64 890 66 L904 44 L909 78 C914 92 911 108 902 118 C914 140 920 176 918 220 Z"/>
        <path d="M916 208 C938 196 946 168 934 146 C926 132 934 114 946 112" fill="none" stroke-width="2.9"/>
      </g>
    </g>
  </svg>
</div>
    `;
  }

  if (themeId) {
    return '';
  }

  return `
<!-- Neon Retro: Skewed Japanese "Bento" Neon Sign on Standing Pole (Bottom Right) -->
<div class="neon-sign-bg">
  <div class="neon-sign-stand">
    <div class="neon-sign-frame">
      <span class="neon-sign-kanji">弁当</span>
      <span class="neon-sign-kana">べんとう</span>
    </div>
    <div class="neon-sign-pole"></div>
    <div class="neon-sign-base"></div>
  </div>
</div>

<!-- Wholesome Food: Multiple Smaller Leaves with True Negative-Space Veins -->
<div class="wholesome-leaves-bg">
  <svg viewBox="0 0 960 480" preserveAspectRatio="xMidYMid slice" fill="none">
    <defs>
      <mask id="${leafMask}" maskUnits="userSpaceOnUse" x="0" y="0" width="60" height="36">
        <rect x="0" y="0" width="60" height="36" fill="black"/>
        <path d="M4 18C14 5 36 3 56 18C36 33 14 31 4 18Z" fill="white"/>
        <path d="M5 18H53" stroke="black" stroke-width="2" stroke-linecap="round"/>
        <path d="M17 18L24 10.5M27 18L35 9.5M38 18L45 12" stroke="black" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M17 18L24 25.5M27 18L35 26.5M38 18L45 24" stroke="black" stroke-width="1.5" stroke-linecap="round"/>
      </mask>
      <g id="${leafSym}">
        <rect x="0" y="0" width="60" height="36" fill="currentColor" mask="url(#${leafMask})"/>
        <path d="M0 18.5C2 18.5 3.5 18 5 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <mask id="${palmMask}" maskUnits="userSpaceOnUse" x="0" y="0" width="90" height="54">
        <rect x="0" y="0" width="90" height="54" fill="black"/>
        <path d="M6 27C18 12 42 5 64 11C52 16 44 21 38 25C54 19 72 19 86 27C72 35 54 35 38 29C44 33 52 38 64 43C42 49 18 42 6 27Z" fill="white"/>
        <path d="M8 27H82" stroke="black" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M22 27L34 14M36 27L52 13M52 27L67 21" stroke="black" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M22 27L34 40M36 27L52 41M52 27L67 33" stroke="black" stroke-width="1.5" stroke-linecap="round"/>
      </mask>
      <g id="${palmSym}">
        <rect x="0" y="0" width="90" height="54" fill="currentColor" mask="url(#${palmMask})"/>
      </g>
    </defs>
    <g color="#2F6D3E">
      <use href="#${leafSym}" transform="translate(26, 22) rotate(18) scale(1.15)"/>
      <use href="#${palmSym}" transform="translate(115, 58) rotate(32) scale(0.95)"/>
      <use href="#${leafSym}" transform="translate(260, 18) rotate(-14) scale(0.9)"/>
      <use href="#${leafSym}" transform="translate(385, 42) rotate(24) scale(1.05)"/>
      <use href="#${palmSym}" transform="translate(510, 14) rotate(12) scale(0.9)"/>
      <use href="#${leafSym}" transform="translate(650, 34) rotate(-22) scale(1.1)"/>
      <use href="#${leafSym}" transform="translate(780, 18) rotate(148) scale(1.0)"/>
      <use href="#${palmSym}" transform="translate(865, 62) rotate(155) scale(1.05)"/>
    </g>
    <g color="#3B7E49">
      <use href="#${leafSym}" transform="translate(54, 195) rotate(-28) scale(1.05)"/>
      <use href="#${leafSym}" transform="translate(195, 168) rotate(16) scale(0.85)"/>
      <use href="#${leafSym}" transform="translate(465, 190) rotate(-18) scale(0.95)"/>
      <use href="#${palmSym}" transform="translate(720, 175) rotate(195) scale(0.9)"/>
      <use href="#${leafSym}" transform="translate(885, 215) rotate(142) scale(1.0)"/>
    </g>
    <g color="#275D34">
      <use href="#${palmSym}" transform="translate(24, 370) rotate(-24) scale(1.05)"/>
      <use href="#${leafSym}" transform="translate(168, 398) rotate(14) scale(1.0)"/>
      <use href="#${leafSym}" transform="translate(335, 368) rotate(-16) scale(0.92)"/>
      <use href="#${palmSym}" transform="translate(525, 388) rotate(20) scale(0.96)"/>
      <use href="#${leafSym}" transform="translate(690, 405) rotate(-26) scale(1.05)"/>
      <use href="#${palmSym}" transform="translate(835, 372) rotate(168) scale(1.02)"/>
    </g>
  </svg>
</div>

<!-- Meowtastic: Bottom Minimalist Cats (Varied Sizes, Shapes & Colors, Faceless, Negative-Space Whiskers) -->
<div class="meow-cats-bg">
  <svg viewBox="0 0 960 220" preserveAspectRatio="xMidYMax slice" fill="none">
    <defs>
      <!-- Negative-space whiskers mask: black strokes punch through cat fill & cheek outlines to reveal background -->
      <mask id="${meowMask}" maskUnits="userSpaceOnUse" x="0" y="0" width="960" height="220">
        <rect x="0" y="0" width="960" height="220" fill="white"/>
        <!-- Cat 1 (tall sitting beige, left) whiskers -->
        <g stroke="black" stroke-width="2.6" stroke-linecap="round">
          <path d="M68 91L40 85M68 97L37 97M68 103L41 109"/>
          <path d="M88 91L116 85M88 97L119 97M88 103L115 109"/>
        </g>
        <!-- Cat 2 (small perky black kitten) whiskers -->
        <g stroke="black" stroke-width="2.3" stroke-linecap="round">
          <path d="M198 142L176 138M198 147L174 147M198 152L177 156"/>
          <path d="M214 142L236 138M214 147L238 147M214 152L235 156"/>
        </g>
        <!-- Cat 3 (plump gray-white loaf cat) whiskers -->
        <g stroke="black" stroke-width="2.6" stroke-linecap="round">
          <path d="M312 154L284 149M312 160L282 160M312 166L285 171"/>
          <path d="M336 154L364 149M336 160L366 160M336 166L363 171"/>
        </g>
        <!-- Cat 4 (medium stretching sand-beige cat) whiskers -->
        <g stroke="black" stroke-width="2.4" stroke-linecap="round">
          <path d="M444 134L420 129M444 139L418 139M444 144L421 149"/>
          <path d="M460 134L484 129M460 139L486 139M460 144L483 149"/>
        </g>
        <!-- Cat 5 (chubby round sitting black cat) whiskers -->
        <g stroke="black" stroke-width="2.8" stroke-linecap="round">
          <path d="M612 110L580 103M612 117L578 117M612 124L582 131"/>
          <path d="M640 110L672 103M640 117L674 117M640 124L670 131"/>
        </g>
        <!-- Cat 6 (curled sleepy gray-white cat) whiskers -->
        <g stroke="black" stroke-width="2.4" stroke-linecap="round">
          <path d="M738 160L714 156M738 165L712 165M738 170L715 175"/>
          <path d="M758 160L782 156M758 165L784 165M758 170L781 175"/>
        </g>
        <!-- Cat 7 (tall slender peeking beige cat, right) whiskers -->
        <g stroke="black" stroke-width="2.6" stroke-linecap="round">
          <path d="M872 86L844 80M872 92L841 92M872 98L845 104"/>
          <path d="M892 86L920 80M892 92L923 92M892 98L919 104"/>
        </g>
      </mask>
    </defs>

    <g mask="url(#${meowMask})" stroke-linecap="round" stroke-linejoin="round">
      <!-- Cat 1: Tall slender sitting cat with curled tail (Beige #D8C7AE) -->
      <g stroke="#D8C7AE" fill="#D8C7AE" fill-opacity="0.18" stroke-width="2.8">
        <path d="M44 220 C42 178 48 142 58 122 C49 112 46 96 51 82 L55 50 L70 72 C75 70 81 70 86 72 L101 50 L105 82 C110 96 107 112 98 122 C110 144 116 180 114 220 Z"/>
        <path d="M46 208 C22 204 16 182 26 164 C33 152 42 158 38 170" fill="none" stroke-width="3"/>
      </g>

      <!-- Cat 2: Small perky upright kitten (Black #0F0F0F) -->
      <g stroke="#0F0F0F" fill="#0F0F0F" fill-opacity="0.22" stroke-width="2.6">
        <path d="M180 220 C180 194 185 174 192 162 C186 155 185 144 188 135 L191 114 L201 128 C204 127 208 127 211 128 L221 114 L224 135 C227 144 226 155 220 162 C228 174 233 194 233 220 Z"/>
        <path d="M232 212 C248 206 254 186 244 174" fill="none" stroke-width="2.6"/>
      </g>

      <!-- Cat 3: Plump cozy cat loaf (Gray-White #808080) -->
      <g stroke="#808080" fill="#808080" fill-opacity="0.2" stroke-width="2.9">
        <path d="M276 220 C276 186 286 168 300 162 C295 152 296 140 302 132 L307 116 L318 130 C322 129 327 129 331 130 L342 116 L347 132 C352 140 353 150 349 158 C378 156 410 174 410 220 Z"/>
        <path d="M404 214 C420 210 426 196 416 188" fill="none" stroke-width="2.8"/>
      </g>

      <!-- Cat 4: Medium playful arched-back stretching cat (Warm Sand Beige #C4AF92) -->
      <g stroke="#C4AF92" fill="#C4AF92" fill-opacity="0.17" stroke-width="2.7">
        <path d="M424 220 C425 188 430 164 438 152 C432 144 432 132 436 123 L439 106 L448 119 C451 118 455 118 458 119 L467 106 L470 123 C474 131 474 140 471 148 C484 128 512 118 532 136 C546 150 550 182 548 220 Z"/>
        <path d="M538 148 C550 124 556 96 544 76" fill="none" stroke-width="2.8"/>
      </g>

      <!-- Cat 5: Chubby round sitting cat (Black #0F0F0F) -->
      <g stroke="#0F0F0F" fill="#0F0F0F" fill-opacity="0.24" stroke-width="3">
        <path d="M572 220 C570 176 582 146 598 134 C588 122 586 104 593 90 L599 64 L616 83 C622 81 630 81 636 83 L653 64 L659 90 C666 104 664 122 654 134 C670 146 682 176 680 220 Z"/>
        <path d="M574 210 C556 206 552 192 562 184" fill="none" stroke-width="3"/>
      </g>

      <!-- Cat 6: Curled-up sleepy cat (Gray-White #808080) -->
      <g stroke="#808080" fill="#808080" fill-opacity="0.2" stroke-width="2.7">
        <path d="M702 220 C700 184 714 166 728 164 C724 156 725 145 730 139 L734 125 L744 137 C747 136 751 136 754 137 L764 125 L768 139 C772 146 772 155 769 162 C790 162 814 180 812 220 Z"/>
        <path d="M712 216 C736 204 772 204 798 216" fill="none" stroke-width="2.4" opacity="0.7"/>
      </g>

      <!-- Cat 7: Tall slender peeking cat with sweeping S-tail (Beige #D8C7AE) -->
      <g stroke="#D8C7AE" fill="#D8C7AE" fill-opacity="0.18" stroke-width="2.8">
        <path d="M846 220 C844 176 850 138 862 118 C853 108 850 92 855 78 L860 44 L874 66 C879 64 885 64 890 66 L904 44 L909 78 C914 92 911 108 902 118 C914 140 920 176 918 220 Z"/>
        <path d="M916 208 C938 196 946 168 934 146 C926 132 934 114 946 112" fill="none" stroke-width="2.9"/>
      </g>
    </g>
  </svg>
</div>
  `;
}

let _mountedDecorTheme = null;
function mountThemeDecor(themeId) {
  if (typeof document === 'undefined' || _mountedDecorTheme === themeId) return;
  _mountedDecorTheme = themeId;
  const landingEl = document.getElementById('landing-bg-decor');
  const sortingEl = document.getElementById('sorting-bg-decor');
  if (landingEl) landingEl.innerHTML = buildThemeDecorMarkup('land', themeId);
  if (sortingEl) sortingEl.innerHTML = buildThemeDecorMarkup('sort', themeId);
}
