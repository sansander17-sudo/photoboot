(() => {
  const NS = (window.SugarSnap = window.SugarSnap || {});

  function svgUrl(body, viewBox = '0 0 120 120', height = 240) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="240" height="${height}">${body}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const STICKER_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'custom', label: 'My Uploads' },
  { id: 'keepsake', label: 'Keepsake' },
  { id: 'kawaii', label: 'Kawaii' },
  { id: 'hearts', label: 'Hearts & Stars' },
  { id: 'coquette', label: 'Bows & Glam' },
  { id: 'sweets', label: 'Sweets' },
  { id: 'words', label: 'Words' },
];

const ticketSrc = svgUrl(`
  <path d="M6 0H194L200 6V114L194 120H6L0 114V6Z" fill="#f7ead7"/>
  <rect x="10" y="10" width="180" height="100" fill="none" stroke="#b33132" stroke-width="2"/>
  <path d="M42 10V110M158 10V110" stroke="#b33132" stroke-width="2" stroke-dasharray="4 3"/>
  <g font-family="monospace" font-size="14" font-weight="bold" text-anchor="middle" fill="#aa292b">
    <text transform="translate(31 60) rotate(-90)">18815229</text>
    <text transform="translate(170 60) rotate(90)">18452911</text>
  </g>`, '0 0 200 120', 144);

const BUILTIN_STICKERS = [
  ...Object.entries({
    cat: 'Kitten star', hibiscus: 'Ivory hibiscus', star: 'Stitched star',
    cupid: 'Cupid pup', puppy: 'Heart hug pup', bear: 'Birthday teddy',
    gift: 'Ribbon gift', cake: 'Berry cake', camera: 'Instant camera',
  }).map(([id, name]) => ({ id, name, category: 'keepsake', src: NS.keepsake[id] })),
  { id: 'ticket', name: 'Message ticket', category: 'keepsake', src: ticketSrc },
  // Kawaii Characters & Accessories
  {
    id: 'kawaii-bunny',
    name: 'Blushing Bunny',
    category: 'kawaii',
    src: svgUrl(`
      <ellipse cx="42" cy="30" rx="11" ry="24" fill="#FFF7FB" stroke="#3B2940" stroke-width="3.5" transform="rotate(-10 42 30)"/>
      <ellipse cx="42" cy="31" rx="5.5" ry="15" fill="#FFB3CB" transform="rotate(-10 42 31)"/>
      <ellipse cx="78" cy="30" rx="11" ry="24" fill="#FFF7FB" stroke="#3B2940" stroke-width="3.5" transform="rotate(10 78 30)"/>
      <ellipse cx="78" cy="31" rx="5.5" ry="15" fill="#FFB3CB" transform="rotate(10 78 31)"/>
      <ellipse cx="60" cy="74" rx="34" ry="28" fill="#FFF7FB" stroke="#3B2940" stroke-width="3.5"/>
      <circle cx="46" cy="71" r="4" fill="#3B2940"/>
      <circle cx="74" cy="71" r="4" fill="#3B2940"/>
      <circle cx="44.7" cy="69.5" r="1.3" fill="#fff"/>
      <circle cx="72.7" cy="69.5" r="1.3" fill="#fff"/>
      <ellipse cx="37" cy="79" rx="6.5" ry="4" fill="#FF9EC2" opacity="0.8"/>
      <ellipse cx="83" cy="79" rx="6.5" ry="4" fill="#FF9EC2" opacity="0.8"/>
      <path d="M55 78 Q60 83 60 77 Q60 83 65 78" fill="none" stroke="#3B2940" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="60" cy="75" rx="3" ry="2" fill="#FF6B9D"/>
    `),
  },
  {
    id: 'kawaii-kitty',
    name: 'Mochi Kitty',
    category: 'kawaii',
    src: svgUrl(`
      <path d="M26 52 L28 24 L50 40 Z" fill="#FFFDF7" stroke="#3B2940" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M94 52 L92 24 L70 40 Z" fill="#FFFDF7" stroke="#3B2940" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M31 45 L32 30 L45 39 Z" fill="#FFB5CE"/>
      <path d="M89 45 L88 30 L75 39 Z" fill="#FFB5CE"/>
      <ellipse cx="60" cy="70" rx="36" ry="30" fill="#FFFDF7" stroke="#3B2940" stroke-width="3.5"/>
      <path d="M41 66 Q45 60 49 66" fill="none" stroke="#3B2940" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M71 66 Q75 60 79 66" fill="none" stroke="#3B2940" stroke-width="3.2" stroke-linecap="round"/>
      <ellipse cx="36" cy="74" rx="6" ry="3.8" fill="#FF94B8" opacity="0.85"/>
      <ellipse cx="84" cy="74" rx="6" ry="3.8" fill="#FF94B8" opacity="0.85"/>
      <path d="M55 74 Q60 79 60 73 Q60 79 65 74" fill="none" stroke="#3B2940" stroke-width="2.8" stroke-linecap="round"/>
      <line x1="18" y1="68" x2="30" y2="70" stroke="#3B2940" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="18" y1="77" x2="30" y2="76" stroke="#3B2940" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="102" y1="68" x2="90" y2="70" stroke="#3B2940" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="102" y1="77" x2="90" y2="76" stroke="#3B2940" stroke-width="2.5" stroke-linecap="round"/>
    `),
  },
  {
    id: 'kawaii-bear',
    name: 'Honey Bear',
    category: 'kawaii',
    src: svgUrl(`
      <circle cx="33" cy="40" r="13" fill="#F4C08E" stroke="#3B2940" stroke-width="3.5"/>
      <circle cx="33" cy="40" r="6.5" fill="#FFE0C2"/>
      <circle cx="87" cy="40" r="13" fill="#F4C08E" stroke="#3B2940" stroke-width="3.5"/>
      <circle cx="87" cy="40" r="6.5" fill="#FFE0C2"/>
      <ellipse cx="60" cy="68" rx="35" ry="31" fill="#F4C08E" stroke="#3B2940" stroke-width="3.5"/>
      <ellipse cx="60" cy="74" rx="14" ry="11" fill="#FFF2E2"/>
      <circle cx="45" cy="63" r="4" fill="#3B2940"/>
      <circle cx="75" cy="63" r="4" fill="#3B2940"/>
      <circle cx="43.8" cy="61.6" r="1.3" fill="#fff"/>
      <circle cx="73.8" cy="61.6" r="1.3" fill="#fff"/>
      <ellipse cx="60" cy="70" rx="4.5" ry="3.2" fill="#3B2940"/>
      <path d="M56 76 Q60 80 64 76" fill="none" stroke="#3B2940" stroke-width="2.8" stroke-linecap="round"/>
      <ellipse cx="36" cy="71" rx="6" ry="3.8" fill="#FF8DA1" opacity="0.75"/>
      <ellipse cx="84" cy="71" rx="6" ry="3.8" fill="#FF8DA1" opacity="0.75"/>
    `),
  },
  {
    id: 'kawaii-frog',
    name: 'Froggy Smile',
    category: 'kawaii',
    src: svgUrl(`
      <circle cx="39" cy="44" r="14" fill="#9EE493" stroke="#2D4A2B" stroke-width="3.5"/>
      <circle cx="81" cy="44" r="14" fill="#9EE493" stroke="#2D4A2B" stroke-width="3.5"/>
      <ellipse cx="60" cy="70" rx="38" ry="27" fill="#9EE493" stroke="#2D4A2B" stroke-width="3.5"/>
      <circle cx="39" cy="44" r="7" fill="#fff"/>
      <circle cx="81" cy="44" r="7" fill="#fff"/>
      <circle cx="40" cy="44" r="4" fill="#2D4A2B"/>
      <circle cx="80" cy="44" r="4" fill="#2D4A2B"/>
      <ellipse cx="35" cy="71" rx="7" ry="4" fill="#FF9EBB" opacity="0.85"/>
      <ellipse cx="85" cy="71" rx="7" ry="4" fill="#FF9EBB" opacity="0.85"/>
      <path d="M47 72 Q60 83 73 72" fill="none" stroke="#2D4A2B" stroke-width="3.2" stroke-linecap="round"/>
    `),
  },
  {
    id: 'kawaii-cat-ears',
    name: 'Cat Ears Headband',
    category: 'kawaii',
    src: svgUrl(`
      <path d="M18 82 Q60 44 102 82" fill="none" stroke="#FF6B9D" stroke-width="7" stroke-linecap="round"/>
      <path d="M22 66 L22 24 L52 50 Z" fill="#FF8FB1" stroke="#3B2940" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M98 66 L98 24 L68 50 Z" fill="#FF8FB1" stroke="#3B2940" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M28 57 L28 35 L44 49 Z" fill="#FFE0EC"/>
      <path d="M92 57 L92 35 L76 49 Z" fill="#FFE0EC"/>
    `),
  },
  {
    id: 'kawaii-blush',
    name: 'Kawaii Blush',
    category: 'kawaii',
    src: svgUrl(`
      <ellipse cx="30" cy="60" rx="22" ry="13" fill="#FF85B3" opacity="0.72"/>
      <ellipse cx="90" cy="60" rx="22" ry="13" fill="#FF85B3" opacity="0.72"/>
      <line x1="20" y1="65" x2="25" y2="54" stroke="#FF4785" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="29" y1="65" x2="34" y2="54" stroke="#FF4785" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="82" y1="65" x2="87" y2="54" stroke="#FF4785" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="91" y1="65" x2="96" y2="54" stroke="#FF4785" stroke-width="2.6" stroke-linecap="round"/>
    `),
  },

  // Hearts & Stars
  {
    id: 'heart-puffy',
    name: 'Puffy Heart',
    category: 'hearts',
    src: svgUrl(`
      <path d="M60 98 C60 98 16 70 16 42 C16 25 30 16 44 18 C53 19 58 26 60 31 C62 26 67 19 76 18 C90 16 104 25 104 42 C104 70 60 98 60 98 Z" fill="#FF6B9D" stroke="#3B2940" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M32 34 C35 28 42 26 47 28" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity="0.85"/>
    `),
  },
  {
    id: 'heart-pixel',
    name: 'Pixel Heart',
    category: 'hearts',
    src: svgUrl(`
      <g shape-rendering="crispEdges">
        <rect x="24" y="24" width="24" height="12" fill="#FF4D88"/>
        <rect x="72" y="24" width="24" height="12" fill="#FF4D88"/>
        <rect x="12" y="36" width="96" height="24" fill="#FF4D88"/>
        <rect x="24" y="60" width="72" height="12" fill="#FF4D88"/>
        <rect x="36" y="72" width="48" height="12" fill="#FF4D88"/>
        <rect x="48" y="84" width="24" height="12" fill="#FF4D88"/>
        <rect x="24" y="36" width="12" height="12" fill="#FFC2D6"/>
      </g>
    `),
  },
  {
    id: 'sparkles-trio',
    name: 'Twinkle Sparkles',
    category: 'hearts',
    src: svgUrl(`
      <path d="M52 14 L59 42 L87 49 L59 56 L52 84 L45 56 L17 49 L45 42 Z" fill="#FFD166" stroke="#3B2940" stroke-width="3" stroke-linejoin="round"/>
      <path d="M90 64 L94 76 L106 80 L94 84 L90 96 L86 84 L74 80 L86 76 Z" fill="#9BF6FF" stroke="#3B2940" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M24 72 L27 81 L36 84 L27 87 L24 96 L21 87 L12 84 L21 81 Z" fill="#FF9EC2" stroke="#3B2940" stroke-width="2.5" stroke-linejoin="round"/>
    `),
  },
  {
    id: 'star-happy',
    name: 'Lucky Star',
    category: 'hearts',
    src: svgUrl(`
      <path d="M60 14 L73 41 L103 45 L81 66 L87 96 L60 82 L33 96 L39 66 L17 45 L47 41 Z" fill="#FFE066" stroke="#3B2940" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="50" cy="58" r="3.5" fill="#3B2940"/>
      <circle cx="70" cy="58" r="3.5" fill="#3B2940"/>
      <path d="M54 66 Q60 71 66 66" fill="none" stroke="#3B2940" stroke-width="2.8" stroke-linecap="round"/>
      <ellipse cx="42" cy="63" rx="4.5" ry="2.8" fill="#FF8FB1" opacity="0.85"/>
      <ellipse cx="78" cy="63" rx="4.5" ry="2.8" fill="#FF8FB1" opacity="0.85"/>
    `),
  },
  {
    id: 'moon-dream',
    name: 'Crescent Moon',
    category: 'hearts',
    src: svgUrl(`
      <path d="M74 20 C46 22 26 44 28 70 C30 92 50 104 74 100 C56 92 48 76 50 56 C52 38 62 27 74 20 Z" fill="#FFE799" stroke="#3B2940" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M84 34 L87 42 L95 45 L87 48 L84 56 L81 48 L73 45 L81 42 Z" fill="#D7B9FF" stroke="#3B2940" stroke-width="2"/>
    `),
  },
  {
    id: 'rainbow-cloud',
    name: 'Rainbow Cloud',
    category: 'hearts',
    src: svgUrl(`
      <path d="M22 72 A38 38 0 0 1 98 72" fill="none" stroke="#FF8FB1" stroke-width="9" stroke-linecap="round"/>
      <path d="M31 72 A29 29 0 0 1 89 72" fill="none" stroke="#FFD166" stroke-width="9" stroke-linecap="round"/>
      <path d="M40 72 A20 20 0 0 1 80 72" fill="none" stroke="#9BF6FF" stroke-width="9" stroke-linecap="round"/>
      <path d="M25 88 C16 88 12 78 18 71 C19 63 29 60 36 65 C42 58 55 60 57 69 C65 68 70 76 66 84 C64 87 60 88 56 88 Z" fill="#fff" stroke="#3B2940" stroke-width="3"/>
      <path d="M64 88 C56 88 53 79 58 73 C60 66 69 64 75 68 C80 62 92 64 94 72 C101 71 105 79 101 85 C99 87 96 88 92 88 Z" fill="#fff" stroke="#3B2940" stroke-width="3"/>
    `),
  },

  // Bows & Coquette
  {
    id: 'coquette-bow',
    name: 'Satin Ribbon Bow',
    category: 'coquette',
    src: svgUrl(`
      <path d="M55 58 L30 98 L44 92 L58 64 Z" fill="#FF85B3" stroke="#3B2940" stroke-width="3" stroke-linejoin="round"/>
      <path d="M65 58 L90 98 L76 92 L62 64 Z" fill="#FF85B3" stroke="#3B2940" stroke-width="3" stroke-linejoin="round"/>
      <path d="M58 52 C34 28 14 34 18 54 C21 69 40 68 58 56 Z" fill="#FFA6C9" stroke="#3B2940" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M62 52 C86 28 106 34 102 54 C99 69 80 68 62 56 Z" fill="#FFA6C9" stroke="#3B2940" stroke-width="3.2" stroke-linejoin="round"/>
      <ellipse cx="60" cy="54" rx="9" ry="8" fill="#FF6B9D" stroke="#3B2940" stroke-width="3"/>
    `),
  },
  {
    id: 'angel-wings',
    name: 'Angel Wings',
    category: 'coquette',
    src: svgUrl(`
      <path d="M52 64 C32 62 12 42 14 26 C26 28 38 36 46 46 C34 40 20 42 18 52 C28 54 38 56 48 58 C34 60 26 68 28 76 C38 76 48 72 54 66 Z" fill="#FFFFFF" stroke="#3B2940" stroke-width="3" stroke-linejoin="round"/>
      <path d="M68 64 C88 62 108 42 106 26 C94 28 82 36 74 46 C86 40 100 42 102 52 C92 54 82 56 72 58 C86 60 94 68 92 76 C82 76 72 72 66 66 Z" fill="#FFFFFF" stroke="#3B2940" stroke-width="3" stroke-linejoin="round"/>
    `),
  },
  {
    id: 'crown-tiara',
    name: 'Princess Crown',
    category: 'coquette',
    src: svgUrl(`
      <path d="M18 82 L24 38 L44 58 L60 28 L76 58 L96 38 L102 82 Z" fill="#FFD166" stroke="#3B2940" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="18" y="80" width="84" height="12" rx="5" fill="#FFBE3D" stroke="#3B2940" stroke-width="3.5"/>
      <circle cx="60" cy="66" r="6" fill="#FF6B9D" stroke="#3B2940" stroke-width="2.2"/>
      <circle cx="38" cy="70" r="4.5" fill="#9BF6FF" stroke="#3B2940" stroke-width="2"/>
      <circle cx="82" cy="70" r="4.5" fill="#9BF6FF" stroke="#3B2940" stroke-width="2"/>
    `),
  },
  {
    id: 'heart-glasses',
    name: 'Heart Sunglasses',
    category: 'coquette',
    src: svgUrl(`
      <path d="M14 48 C14 36 28 32 36 41 C44 32 58 36 58 48 C58 63 36 77 36 77 C36 77 14 63 14 48 Z" fill="#FF6B9D" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
      <path d="M62 48 C62 36 76 32 84 41 C92 32 106 36 106 48 C106 63 84 77 84 77 C84 77 62 63 62 48 Z" fill="#FF6B9D" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
      <line x1="56" y1="45" x2="64" y2="45" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      <line x1="22" y1="46" x2="29" y2="41" stroke="#FFE3EE" stroke-width="3" stroke-linecap="round"/>
      <line x1="70" y1="46" x2="77" y2="41" stroke="#FFE3EE" stroke-width="3" stroke-linecap="round"/>
    `),
  },
  {
    id: 'daisy-flower',
    name: 'Pastel Daisy',
    category: 'coquette',
    src: svgUrl(`
      <g stroke="#3B2940" stroke-width="2.8">
        <ellipse cx="60" cy="24" rx="11" ry="18" fill="#FFF"/>
        <ellipse cx="60" cy="96" rx="11" ry="18" fill="#FFF"/>
        <ellipse cx="24" cy="60" rx="18" ry="11" fill="#FFF"/>
        <ellipse cx="96" cy="60" rx="18" ry="11" fill="#FFF"/>
        <ellipse cx="35" cy="35" rx="11" ry="18" fill="#FFF0F6" transform="rotate(-45 35 35)"/>
        <ellipse cx="85" cy="35" rx="11" ry="18" fill="#FFF0F6" transform="rotate(45 85 35)"/>
        <ellipse cx="35" cy="85" rx="11" ry="18" fill="#FFF0F6" transform="rotate(45 35 85)"/>
        <ellipse cx="85" cy="85" rx="11" ry="18" fill="#FFF0F6" transform="rotate(-45 85 85)"/>
      </g>
      <circle cx="60" cy="60" r="16" fill="#FFD166" stroke="#3B2940" stroke-width="3"/>
      <circle cx="55" cy="58" r="2.2" fill="#3B2940"/>
      <circle cx="65" cy="58" r="2.2" fill="#3B2940"/>
      <path d="M56 64 Q60 67 64 64" fill="none" stroke="#3B2940" stroke-width="2.2" stroke-linecap="round"/>
    `),
  },

  // Sweets & Food
  {
    id: 'sweet-strawberry',
    name: 'Sweet Strawberry',
    category: 'sweets',
    src: svgUrl(`
      <path d="M36 42 C36 28 84 28 84 42 C92 64 74 96 60 98 C46 96 28 64 36 42 Z" fill="#FF5D8F" stroke="#3B2940" stroke-width="3.5"/>
      <path d="M34 38 C42 26 54 34 60 22 C66 34 78 26 86 38 C76 44 68 38 60 44 C52 38 44 44 34 38 Z" fill="#7AE582" stroke="#3B2940" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="48" cy="56" r="2.5" fill="#FFE8A3"/>
      <circle cx="62" cy="52" r="2.5" fill="#FFE8A3"/>
      <circle cx="72" cy="62" r="2.5" fill="#FFE8A3"/>
      <circle cx="52" cy="72" r="2.5" fill="#FFE8A3"/>
      <circle cx="66" cy="78" r="2.5" fill="#FFE8A3"/>
    `),
  },
  {
    id: 'sweet-boba',
    name: 'Strawberry Boba',
    category: 'sweets',
    src: svgUrl(`
      <path d="M62 12 L68 12 L62 40 L56 40 Z" fill="#FF6B9D" stroke="#3B2940" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M35 42 L85 42 L78 98 C77 102 43 102 42 98 Z" fill="#FFD6E7" stroke="#3B2940" stroke-width="3.5" stroke-linejoin="round"/>
      <ellipse cx="60" cy="42" rx="26" ry="7" fill="#FFF" stroke="#3B2940" stroke-width="3"/>
      <circle cx="48" cy="87" r="4.5" fill="#3B2940"/>
      <circle cx="60" cy="90" r="4.5" fill="#3B2940"/>
      <circle cx="71" cy="86" r="4.5" fill="#3B2940"/>
      <circle cx="54" cy="77" r="4" fill="#3B2940"/>
      <circle cx="66" cy="76" r="4" fill="#3B2940"/>
      <circle cx="52" cy="60" r="2.6" fill="#3B2940"/>
      <circle cx="68" cy="60" r="2.6" fill="#3B2940"/>
      <path d="M56 64 Q60 68 64 64" fill="none" stroke="#3B2940" stroke-width="2.4" stroke-linecap="round"/>
    `),
  },
  {
    id: 'sweet-cupcake',
    name: 'Frosted Cupcake',
    category: 'sweets',
    src: svgUrl(`
      <path d="M34 62 L86 62 L78 98 L42 98 Z" fill="#FFD166" stroke="#3B2940" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M28 62 C24 44 42 36 48 40 C50 28 70 28 72 40 C78 36 96 44 92 62 Z" fill="#FFB3CE" stroke="#3B2940" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="60" cy="24" r="8" fill="#FF4D79" stroke="#3B2940" stroke-width="3"/>
      <line x1="46" y1="48" x2="50" y2="52" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <line x1="70" y1="45" x2="74" y2="50" stroke="#9BF6FF" stroke-width="3" stroke-linecap="round"/>
      <line x1="58" y1="53" x2="64" y2="52" stroke="#FFE066" stroke-width="3" stroke-linecap="round"/>
    `),
  },
  {
    id: 'sweet-cherries',
    name: 'Cherry Duo',
    category: 'sweets',
    src: svgUrl(`
      <path d="M40 72 Q52 38 66 24" fill="none" stroke="#4D9E5B" stroke-width="4" stroke-linecap="round"/>
      <path d="M80 76 Q74 44 66 24" fill="none" stroke="#4D9E5B" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="75" cy="24" rx="11" ry="6" fill="#7AE582" stroke="#2D4A2B" stroke-width="2.8" transform="rotate(-18 75 24)"/>
      <circle cx="38" cy="78" r="18" fill="#FF4D79" stroke="#3B2940" stroke-width="3.5"/>
      <circle cx="80" cy="82" r="18" fill="#FF4D79" stroke="#3B2940" stroke-width="3.5"/>
      <path d="M31 70 C33 66 37 65 40 66" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M73 74 C75 70 79 69 82 70" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
    `),
  },

  // Words & Stamps
  {
    id: 'word-cute',
    name: 'CUTE! Bubble',
    category: 'words',
    src: svgUrl(`
      <rect x="10" y="34" width="120" height="52" rx="26" fill="#FF6B9D" stroke="#3B2940" stroke-width="3.5"/>
      <text x="70" y="68" text-anchor="middle" font-family="Trebuchet MS, sans-serif" font-weight="900" font-size="27" fill="#FFFFFF" letter-spacing="1.5">CUTE!</text>
    `, '0 0 140 120'),
  },
  {
    id: 'word-xoxo',
    name: 'XOXO ♡',
    category: 'words',
    src: svgUrl(`
      <rect x="10" y="34" width="120" height="52" rx="18" fill="#FFF2B2" stroke="#3B2940" stroke-width="3.5"/>
      <text x="70" y="68" text-anchor="middle" font-family="Trebuchet MS, sans-serif" font-weight="900" font-size="26" fill="#FF4D88" letter-spacing="1.5">XOXO ♡</text>
    `, '0 0 140 120'),
  },
  {
    id: 'word-besties',
    name: 'BESTIES',
    category: 'words',
    src: svgUrl(`
      <rect x="8" y="34" width="136" height="52" rx="26" fill="#D7B9FF" stroke="#3B2940" stroke-width="3.5"/>
      <text x="76" y="68" text-anchor="middle" font-family="Trebuchet MS, sans-serif" font-weight="900" font-size="23" fill="#3B2940" letter-spacing="1.2">BESTIES★</text>
    `, '0 0 152 120'),
  },
  {
    id: 'word-lucky',
    name: 'LUCKY DAY',
    category: 'words',
    src: svgUrl(`
      <rect x="8" y="34" width="144" height="52" rx="26" fill="#B8EBD0" stroke="#2D4A2B" stroke-width="3.5"/>
      <text x="80" y="67" text-anchor="middle" font-family="Trebuchet MS, sans-serif" font-weight="900" font-size="21" fill="#23422A" letter-spacing="1">LUCKY ♡</text>
    `, '0 0 160 120'),
  },
];

const imageCache = new Map();

/**
 * Load and cache an HTMLImageElement for a sticker source URL.
 * @param {string} src
 * @returns {Promise<HTMLImageElement>}
 */
function loadStickerImage(src) {
  if (imageCache.has(src)) {
    return imageCache.get(src);
  }
  const promise = new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (err) => {
      imageCache.delete(src);
      reject(err);
    };
    img.src = src;
  });
  imageCache.set(src, promise);
  return promise;
}

/**
 * Read an uploaded File as a Data URL and optionally make near-white backgrounds transparent.
 * @param {File} file
 * @param {{ removeWhiteBg?: boolean }} options
 * @returns {Promise<string>}
 */
async function processUploadedStickerFile(file, { removeWhiteBg = false } = {}) {
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

  if (!removeWhiteBg || file.type === 'image/svg+xml') {
    return dataUrl;
  }

  const img = await loadStickerImage(dataUrl);
  const maxDim = 512;
  const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
  const w = Math.max(1, Math.round((img.naturalWidth || 256) * scale));
  const h = Math.max(1, Math.round((img.naturalHeight || 256) * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0, w, h);

  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;

  // Softly fade near-white pixels to transparent
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const minChannel = Math.min(r, g, b);
    const maxChannel = Math.max(r, g, b);
    const spread = maxChannel - minChannel;

    if (minChannel > 238 && spread < 20) {
      data[i + 3] = 0;
    } else if (minChannel > 218 && spread < 22) {
      const factor = (238 - minChannel) / 20;
      data[i + 3] = Math.round(data[i + 3] * Math.max(0, Math.min(1, factor)));
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return canvas.toDataURL('image/png');
}

  NS.stickers = {
    ticketSrc,
    STICKER_CATEGORIES,
    BUILTIN_STICKERS,
    loadStickerImage,
    processUploadedStickerFile,
  };
})();
