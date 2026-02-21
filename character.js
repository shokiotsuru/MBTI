// ==========================================
// ARCANA TYPE — 2.0 Character SVG Engine
// ==========================================

const CHAR_THEMES = {
  lion: { primary: '#FF6B9D', accent: '#FFD93D', body: '#ff85a1', style: 'sharp', pattern: 'dots' },
  elephant: { primary: '#6EC6FF', accent: '#C084FC', body: '#8ad4ff', style: 'wide', pattern: 'waves' },
  wolf: { primary: '#6366f1', accent: '#FF6B9D', body: '#818cf8', style: 'jagged', pattern: 'stripes' },
  tiger: { primary: '#fbbf24', accent: '#FF8E72', body: '#fcd34d', style: 'sharp', pattern: 'stripes' },
  eagle: { primary: '#f43f5e', accent: '#FFD93D', body: '#fb7185', style: 'elegant', pattern: 'feathers' },
  sheep: { primary: '#fbcfe8', accent: '#FFFFFF', body: '#fce4ec', style: 'round', pattern: 'fluff' },
  rabbit: { primary: '#FF6B9D', accent: '#FFB3D1', body: '#ff85a1', style: 'round', pattern: 'hearts' },
  capybara: { primary: '#a8a29e', accent: '#4EEECA', body: '#d6d3d1', style: 'wide', pattern: 'none' },
  penguin: { primary: '#38bdf8', accent: '#FFFFFF', body: '#7dd3fc', style: 'slim', pattern: 'dots' },
  panda: { primary: '#52525b', accent: '#FFFFFF', body: '#a1a1aa', style: 'round', pattern: 'spots' },
  owl: { primary: '#10b981', accent: '#C084FC', body: '#34d399', style: 'sharp', pattern: 'eyes' },
  fox: { primary: '#f97316', accent: '#FF6B9D', body: '#fb923c', style: 'elegant', pattern: 'stripes' },
  cat: { primary: '#a855f7', accent: '#4EEECA', body: '#c084fc', style: 'elegant', pattern: 'spots' },
  beaver: { primary: '#854d0e', accent: '#6EC6FF', body: '#a16207', style: 'wide', pattern: 'none' },
  squirrel: { primary: '#ea580c', accent: '#FFB3D1', body: '#f97316', style: 'slim', pattern: 'stripes' },
  chameleon: { primary: '#22c55e', accent: '#FFD93D', body: '#4ade80', style: 'round', pattern: 'rings' },
  deer: { primary: '#fb923c', accent: '#4EEECA', body: '#fdba74', style: 'elegant', pattern: 'spots' },
  monkey: { primary: '#b45309', accent: '#FF6B9D', body: '#d97706', style: 'round', pattern: 'none' },
  koala: { primary: '#94a3b8', accent: '#FFB3D1', body: '#cbd5e1', style: 'wide', pattern: 'none' },
  lesser_panda: { primary: '#fca5a5', accent: '#4EEECA', body: '#fecaca', style: 'round', pattern: 'stripes' }
};

function generateCharacterSVG(charId, theme) {
  const t = theme || CHAR_THEMES[charId] || CHAR_THEMES.lion;
  const emoji = (typeof ARCANA_CHARACTERS !== 'undefined') ? ARCANA_CHARACTERS[charId]?.emoji : '🦁';
  const style = t.style || 'round';
  const pattern = t.pattern || 'none';

  const shapes = {
    jagged: `<polygon points="100,50 140,80 150,130 100,150 50,130 60,80" fill="${t.primary}" opacity="0.9"/>`,
    round: `<circle cx="100" cy="100" r="50" fill="${t.primary}" opacity="0.9"/>`,
    sharp: `<polygon points="100,45 150,100 135,155 65,155 50,100" fill="${t.primary}" opacity="0.9"/>`,
    wide: `<ellipse cx="100" cy="105" rx="58" ry="50" fill="${t.primary}" opacity="0.9"/>`,
    slim: `<ellipse cx="100" cy="100" rx="38" ry="60" fill="${t.primary}" opacity="0.9"/>`,
    elegant: `<path d="M70 70 Q100 40 130 70 Q150 110 130 150 Q100 170 70 150 Q50 110 70 70Z" fill="${t.primary}" opacity="0.9"/>`
  };

  const patterns = {
    dots: `<circle cx="100" cy="190" r="20" fill="${t.accent}" opacity="0.2"/>`,
    stripes: `<path d="M70 160 L130 160 M70 180 L130 180 M70 200 L130 200" stroke="${t.accent}" stroke-width="4" opacity="0.3"/>`,
    spots: `<circle cx="80" cy="180" r="10" fill="${t.accent}" opacity="0.3"/><circle cx="120" cy="210" r="12" fill="${t.accent}" opacity="0.3"/>`,
    hearts: `<path d="M100 180 Q100 170 110 170 Q120 170 120 180 Q120 195 100 210 Q80 195 80 180 Q80 170 90 170 Q100 170 100 180" fill="${t.accent}" opacity="0.4"/>`,
    none: ''
  };

  return `
    <svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" class="char-body-svg">
      <defs>
        <radialGradient id="grad-${charId}" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stop-color="${t.accent}"/>
          <stop offset="100%" stop-color="${t.body}"/>
        </radialGradient>
        <filter id="glow-${charId}">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feComposite in="SourceGraphic" in2="blur" operator="over"/>
        </filter>
      </defs>

      <!-- Outer Glow -->
      <circle cx="100" cy="110" r="60" fill="${t.primary}" opacity="0.15"/>

      <!-- Main Body -->
      <ellipse cx="100" cy="190" rx="50" ry="65" fill="url(#grad-${charId})" opacity="0.9"/>
      
      <!-- Pattern -->
      ${patterns[pattern] || ''}

      <!-- Head Shape -->
      <g filter="url(#glow-${charId})">
        ${shapes[style] || shapes.round}
      </g>

      <!-- Face -->
      <g class="face">
        <!-- Blush -->
        <circle cx="75" cy="115" r="8" fill="${t.accent}" opacity="0.3"/>
        <circle cx="125" cy="115" r="8" fill="${t.accent}" opacity="0.3"/>
        
        <!-- Eyes -->
        <circle cx="85" cy="105" r="7" fill="#1a0d2e"/>
        <circle cx="115" cy="105" r="7" fill="#1a0d2e"/>
        <circle cx="87" cy="103" r="3" fill="white"/>
        <circle cx="117" cy="103" r="3" fill="white"/>
        
        <!-- Mouth -->
        <path d="M92 125 Q100 132 108 125" stroke="#1a0d2e" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      </g>

      <!-- Emoji Badge (Floating) -->
      <g transform="translate(145, 180)">
        <circle r="22" fill="white" opacity="0.9"/>
        <text x="0" y="8" text-anchor="middle" font-size="24">${emoji}</text>
      </g>

      <!-- Decorative Orbs -->
      <circle cx="35" cy="75" r="5" fill="${t.accent}" opacity="0.6">
        <animate attributeName="opacity" values="0.2;0.8;0.2" dur="3s" repeatCount="indefinite"/>
      </circle>
      <circle cx="165" cy="115" r="4" fill="${t.primary}" opacity="0.4">
        <animate attributeName="opacity" values="0.1;0.6;0.1" dur="2s" repeatCount="indefinite"/>
      </circle>
    </svg>`;
}

function renderCharacter(containerId, result) {
  const container = (typeof containerId === 'string') ? document.getElementById(containerId) : containerId;
  if (!container || !result) return;

  const { character, headAcc, loveAcc, shadowEff } = result;
  const theme = CHAR_THEMES[character.id] || CHAR_THEMES.lion;

  // Set CSS variables for colors
  container.style.setProperty('--char-color', theme.primary);

  // Background Effect
  const effEl = container.querySelector('.acc-effect');
  if (effEl) {
    effEl.style.background = shadowEff.color;
    effEl.innerHTML = `<span style="position:absolute; top:10%; left:10%; font-size:1.5rem; opacity:0.4">${shadowEff.emoji}</span>`;
  }

  // Inject SVG
  const svgWrap = container.querySelector('.character-svg-wrap');
  if (svgWrap) {
    svgWrap.innerHTML = generateCharacterSVG(character.id, theme);
  }

  // Accessories
  const headEl = container.querySelector('.acc-head');
  if (headEl) headEl.textContent = headAcc.emoji;

  const loveEl = container.querySelector('.acc-hand');
  if (loveEl) loveEl.textContent = loveAcc.emoji;
}
