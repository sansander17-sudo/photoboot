(() => {
  const NS = window.SugarSnap;
  const { BUILTIN_STICKERS, STICKER_CATEGORIES } = NS.stickers;
  STICKER_CATEGORIES.splice(2, 0,
    { id: 'stitch', label: 'Stitch' },
    { id: 'toast', label: 'Toast' },
    { id: 'stationery', label: 'Stationery' },
    { id: 'flowers', label: 'Flowers' },
    { id: 'cats', label: 'Cats' },
    { id: 'doodles', label: 'Doodles' },
    { id: 'scraps', label: 'Scrapbook' }
  );

  function artwork(id, name, w, h, body) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
    BUILTIN_STICKERS.push({ id, name, category: 'scraps', src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) });
  }

  artwork('postmark', 'A day to remember', 300, 300, `
    <g stroke="#1c344e" fill="none">
      <circle cx="150" cy="150" r="139" stroke-width="6" stroke-dasharray="6 3"/>
      <circle cx="150" cy="150" r="128" stroke-width="4"/>
      <circle cx="150" cy="150" r="73" stroke-width="6"/>
      <circle cx="150" cy="150" r="65" stroke-width="2"/>
    </g>
    <defs><path id="a" d="M57 150a93 93 0 0 1 186 0"/><path id="b" d="M37 150a113 113 0 0 0 226 0"/></defs>
    <g font-family="Arial,sans-serif" font-size="33" font-weight="bold" fill="#1c344e" text-anchor="middle" letter-spacing="3">
      <text><textPath href="#a" startOffset="50%">A DAY TO</textPath></text>
      <text><textPath href="#b" startOffset="50%">REMEMBER</textPath></text>
      <text x="48" y="160">✦</text><text x="252" y="160">✦</text>
    </g>`);
  artwork('post-lines', 'Postal waves', 440, 160, `
    <g fill="none" stroke="#27374a" stroke-width="3" opacity=".85">
    ${[0, 28, 56, 84].map(y => `<path transform="translate(0 ${y})" d="M4 53C70 -20 130 101 208 40S340 98 436 17"/>`).join('')}
    </g>`);
  artwork('locomotive', 'Express train', 300, 126, `
    <g fill="#652328">
      <path d="M28 17H115V28H104V78H122V49H187V38H181V16H215V38H209V49H230Q249 54 249 81L278 101H30V83H40V28H28ZM52 37V66H90V37Z" fill-rule="evenodd"/>
      <path d="M20 104H284V114H20Z"/>
      <g stroke="#fff9e7" stroke-width="5">
        <circle cx="68" cy="91" r="20"/><circle cx="124" cy="91" r="15"/><circle cx="171" cy="91" r="15"/><circle cx="217" cy="91" r="15"/>
      </g>
      <circle cx="229" cy="9" r="7"/><circle cx="249" cy="18" r="10"/><circle cx="272" cy="12" r="11"/>
    </g>`);
  artwork('clapper', 'Movie slate', 300, 220, `
    <defs><pattern id="z" width="58" height="42" patternUnits="userSpaceOnUse"><path d="M0 0H30L58 42H28Z" fill="#25272b"/></pattern></defs>
    <rect x="4" y="3" width="292" height="214" rx="5" fill="#f1f0eb" stroke="#ababaa" stroke-width="4"/>
    <path d="M4 3H296V42H4Z" fill="url(#z)"/>
    <path d="M16 108H284M16 162H284M110 55V162M209 55V162" stroke="#474848" stroke-width="3"/>
    <g font-family="monospace" font-size="16" fill="#303237"><text x="18" y="75">SCENE</text><text x="122" y="75">TAKE</text><text x="220" y="75">ROLL</text><text x="18" y="190">DIRECTOR</text></g>`);
  artwork('paper', 'Red paper', 320, 400, `
    <path fill="#b8353e" d="M0 5L318 0L314 181L321 194L318 397L2 400Z"/>
    <path fill="#e86368" d="M0 211L314 177L320 189Z"/>
    <path fill="#fff" opacity=".12" d="M0 5L318 0L314 177L0 211Z"/>`);
  artwork('one-step', 'Instant camera', 820, 680, `
    <defs>
      <linearGradient id="body" x2=".2" y2="1"><stop stop-color="#dad8d4"/><stop offset=".35" stop-color="#f7f5ef"/><stop offset=".9" stop-color="#c6c5c3"/><stop offset="1" stop-color="#fff"/></linearGradient>
      <linearGradient id="rubber" x2="0" y2="1"><stop stop-color="#111"/><stop offset=".52" stop-color="#474744"/><stop offset=".8" stop-color="#181817"/><stop offset="1" stop-color="#3a3a37"/></linearGradient>
      <radialGradient id="glass"><stop stop-color="#182627"/><stop offset=".42" stop-color="#0a080b"/><stop offset=".6" stop-color="#343133"/><stop offset=".75" stop-color="#0c090c"/><stop offset="1" stop-color="#242323"/></radialGradient>
      <pattern id="flash" width="17" height="16" patternUnits="userSpaceOnUse"><rect width="17" height="16" fill="#c7c6bf"/><path d="M0 0V16H17" fill="none" stroke="#57595a" stroke-width="5"/><path d="M4 0V13" stroke="white" stroke-width="3"/></pattern>
    </defs>
    <rect x="29" y="8" width="762" height="510" rx="44" fill="url(#body)" stroke="#bab7b3" stroke-width="5"/>
    <rect x="7" y="427" width="806" height="244" rx="22" fill="url(#body)"/>
    <rect x="7" y="473" width="806" height="198" rx="18" fill="url(#rubber)"/>
    <path d="M295 428H525V490Q525 526 480 526H340Q295 526 295 490Z" fill="#3a3837"/>
    <rect x="345" y="441" width="130" height="45" rx="20" fill="#191919"/>
    <rect x="82" y="565" width="656" height="92" rx="17" fill="#0b0a09"/>
    <rect x="62" y="39" width="123" height="235" rx="18" fill="url(#flash)" stroke="#343434" stroke-width="14"/>
    <rect x="611" y="34" width="152" height="150" rx="31" fill="url(#glass)" stroke="#151413" stroke-width="9"/>
    <path d="M628 58H740L638 122Z" fill="#fffe" opacity=".55"/>
    <circle cx="411" cy="170" r="152" fill="url(#rubber)" stroke="#575656" stroke-width="12"/>
    <circle cx="411" cy="170" r="128" fill="url(#glass)" stroke="#0b0808" stroke-width="8"/>
    <circle cx="411" cy="170" r="95" fill="none" stroke="#656461" stroke-width="4"/>
    <ellipse cx="401" cy="154" rx="40" ry="17" fill="#70d290" opacity=".4"/>
    <ellipse cx="377" cy="145" rx="12" ry="9" fill="#fff" opacity=".5"/>
    <circle cx="102" cy="358" r="52" fill="#df2410" stroke="#bab5ae" stroke-width="9"/>
    <path d="M76 341Q91 315 125 332" fill="none" stroke="#ff8971" stroke-width="6"/>
    <circle cx="226" cy="118" r="22" fill="url(#glass)"/><circle cx="565" cy="310" r="26" fill="#161515"/>
    <rect x="640" y="209" width="91" height="35" rx="15" fill="#323132"/><circle cx="667" cy="226" r="21" fill="#ffb515"/>
    <text x="603" y="366" font-family="Arial,sans-serif" font-weight="bold" font-size="36" fill="#262626">sansnap</text>
    <path d="M604 386h146" stroke="#e8704b" stroke-width="8"/>
  `);

  // Sprite bounds in the two original sheets. Optional contours separate
  // neighbors whose rectangular bounds overlap.
  const cells = {
    stitch: [
      ['Dancing Stitch', 8, 6, 222, 305],
      ['Stitch cheering', 238, 8, 280, 253],
      ['Stitch waving', 524, 0, 210, 238],
      ['Starry-eyed Stitch', 2, 310, 242, 190],
      ['Stitch thumbs up', 252, 275, 264, 251, 'M252 275H516V526H401L368 481H252Z'],
      ['Stitch pulling ears', 521, 243, 215, 203],
      ['Sorry Stitch', 16, 502, 198, 203],
      ['Laughing Stitch', 230, 480, 227, 229, 'M230 480H368L409 527H457V662L424 709H230Z'],
      ['Jumping Stitch', 495, 448, 241, 277, 'M495 448H736V725H617L580 684H495Z'],
      ['Upside-down Stitch', 9, 710, 240, 189],
      ['Stitch kiss', 255, 673, 244, 242, 'M255 705H419L445 673H499V915H255Z'],
      ['Shy Stitch', 506, 681, 219, 225, 'M506 681H586L649 726H725V906H506Z'],
    ],
    outfits: [
      ['Stitch in red', 10, 210, 234, 246],
      ['Stitch with flowers', 250, 215, 250, 248],
      ['Stitch in a beret', 502, 232, 229, 230],
      ['Stitch on holiday', 3, 526, 238, 253],
      ['Stitch with sunshine', 242, 518, 248, 270],
      ['Stitch with stars', 494, 532, 241, 251],
      ['Stitch in yellow', 10, 853, 231, 242],
      ['Stitch with hearts', 241, 861, 249, 241],
      ['Stitch in a cap', 490, 860, 242, 238],
    ],
    toast: [
      ['Golden toast', 8, 11, 231, 251], ['Berry jam', 239, 21, 239, 234],
      ['Heart cutout', 481, 12, 250, 238], ['Kitty bread', 0, 276, 244, 237],
      ['Toast note', 246, 277, 229, 246], ['Milk bread', 478, 267, 253, 247],
      ['Tabby toast', 0, 527, 255, 255], ['Cream cheese', 265, 535, 234, 238],
      ['Cat loaf', 499, 531, 237, 248], ['Butter heart', 0, 793, 235, 234],
      ['Swirl kitty', 234, 793, 260, 241], ['Calico toast', 494, 790, 242, 238],
      ['Marble kitty', 3, 1052, 241, 235], ['Banana toast', 244, 1035, 249, 252],
      ['Marmalade', 496, 1050, 240, 237],
    ],
    stationery: [
      ['Gold bulldog clip', 15, 73, 211, 167], ['Blue glass heart', 239, 2, 158, 152],
      ['Silver clip', 369, 5, 166, 144], ['Black pin', 539, 11, 129, 153],
      ['Brass pin', 150, 130, 243, 173, 'M150 216L275 132L319 156L393 130V250H245V303H150Z'],
      ['Pink tack', 378, 160, 124, 182], ['Silver pin', 502, 145, 173, 182],
      ['Red binder clip', 13, 239, 147, 188], ['Pink binder clip', 204, 249, 181, 196],
      ['Red paperclip', 14, 448, 238, 70], ['Pink pin', 391, 344, 186, 224],
      ['Silver paperclip', 587, 338, 73, 243],
      ['Ruby pin', 34, 523, 193, 148, 'M34 523H227V611L140 671H34Z'],
      ['Wire clip', 226, 473, 157, 196], ['Red tack', 386, 575, 108, 153],
      ['Gold paperclip', 457, 568, 113, 247, 'M507 568H570V815H457V704Z'],
      ['Glass star', 570, 577, 104, 101], ['Sage star', 94, 640, 142, 153, 'M94 715L148 640H236V793H145L122 740Z'],
      ['Smiling star', 233, 666, 139, 139], ['Red lily', 0, 699, 135, 153, 'M0 699H89L97 731L135 740V829L92 852H0Z'],
      ['Red foldback clip', 483, 684, 169, 256, 'M572 684H652V940H483V815H527Z'],
      ['Mint pin', 348, 747, 137, 213, 'M348 759L485 747V960H404L348 840Z'],
      ['Safety pin on pink tape', 7, 780, 240, 205, 'M7 899L189 780H230L247 891V985H7Z'],
      ['Kraft tape', 230, 810, 222, 248, 'M230 847L305 810L452 1019L376 1058Z'],
      ['Apple heart', 208, 955, 96, 97], ['Wooden peg', 462, 945, 198, 114],
      ['Gold safety pin on tape', 15, 989, 181, 201],
      ['Ruby thumbtack', 236, 1081, 188, 102, 'M236 1110L393 1081L424 1119V1183H236Z'],
      ['Gift tag', 326, 1049, 282, 123, 'M326 1049L396 1054L427 1078H608V1172H427L419 1116L393 1081L326 1070Z'],
    ],
    flowers: [
      ['Midnight blue', 14, 0, 175, 180], ['Charcoal hibiscus', 190, 5, 172, 182],
      ['Blue plumeria', 365, 0, 186, 182], ['Denim bloom', 545, 0, 188, 182],
      ['Periwinkle', 3, 198, 178, 177], ['Ocean hibiscus', 167, 188, 188, 185],
      ['Ice blossom', 354, 183, 193, 192], ['Indigo hibiscus', 548, 188, 178, 177],
      ['Sage daisy', 0, 412, 181, 175], ['Lime hibiscus', 183, 398, 190, 196],
      ['Green orchid', 370, 395, 191, 188], ['Blush hibiscus', 561, 407, 175, 185],
      ['White lily', 4, 610, 180, 162], ['Pearl hibiscus', 184, 596, 188, 182],
      ['Sunset hibiscus', 371, 591, 190, 191], ['Tangerine bloom', 569, 592, 167, 175],
      ['Plum lily', 0, 775, 176, 174], ['Hot pink hibiscus', 168, 781, 184, 195],
      ['Rose hibiscus', 352, 780, 183, 181], ['Lemon bloom', 559, 777, 177, 198],
      ['Crimson hibiscus', 7, 944, 161, 165], ['Peach hibiscus', 152, 974, 185, 174],
      ['Golden hibiscus', 336, 956, 168, 168], ['Pink dahlia', 505, 968, 175, 183],
      ['Velvet red', 0, 1108, 205, 200], ['Scarlet lily', 205, 1114, 176, 194],
      ['Painted bloom', 381, 1120, 178, 180], ['Pink plumeria', 555, 1133, 169, 156],
    ],
    cats: [
      ['Peace sign kitty', 10, 1, 259, 269, 'M10 1H269L229 121V270H10Z'],
      ['Pink whiskers', 232, 28, 299, 246, 'M234 150L257 103L302 94L288 26H502L479 114L531 124L518 204L480 209L422 274H352L299 162Z'],
      ['Heart shades', 472, 153, 203, 232, 'M478 206L523 202L528 153H675V385H472Z'],
      ['Curious tabby', 10, 326, 240, 286, 'M10 326H250V587H121V612H10Z'],
      ['Flower kitten', 247, 274, 223, 373, 'M247 274H470V486L442 552V647H316L281 582H247Z'],
      ['Kitten cuddle', 443, 393, 232, 306, 'M466 393H675V699H477L443 655V535L466 499Z'],
      ['Tulip delivery', 0, 593, 323, 313, 'M0 647L144 593H265L323 628V722L276 883V906H0Z'],
      ['Sleepy kitten', 277, 687, 237, 318, 'M327 687L514 732V830L455 885L429 1005L369 982L277 895L283 838Z'],
      ['Peekaboo kitten', 26, 916, 364, 257, 'M26 916H295L390 1008V1173H26Z'],
      ['Strawberry kitten', 433, 854, 242, 337, 'M455 854H675V1191H433V980L460 939Z'],
    ],
    doodles: [
      ['Bumble kitty', 5, 0, 174, 179], ['Sea star', 176, 11, 202, 197, 'M176 11H378V208H306L284 191H176Z'],
      ['Baker frog', 385, 14, 145, 190], ['Bungeoppang bag', 541, 0, 186, 207],
      ['Lychee cat', 7, 207, 151, 174], ['Shooting star cat', 158, 193, 213, 218, 'M158 193H291L311 210H371V411H158Z'],
      ['Frog hat', 376, 203, 181, 229], ['Tiger hood', 549, 232, 177, 161],
      ['Blueberry cat', 0, 433, 191, 188], ['Vintage cat star', 192, 435, 192, 195],
      ['Blue wink', 385, 436, 162, 183], ['Pink kitty', 551, 430, 170, 190],
      ['Green bows', 21, 623, 153, 174], ['Fish bun cat', 178, 645, 180, 193],
      ['Berry kitty', 351, 651, 164, 191], ['Dancing cat', 541, 647, 164, 217],
      ['Lucky star', 0, 820, 183, 214], ['Kitty TV', 186, 855, 171, 195],
      ['Chef frog', 374, 855, 178, 184], ['Tomato kitty', 553, 894, 157, 139],
      ['Flower hood', 10, 1094, 166, 177], ['Strawberry', 177, 1078, 143, 186],
      ['Big eyes', 345, 1071, 182, 181], ['Red glasses', 543, 1073, 179, 177],
    ],
  };

  // Only discard paper connected to the outside so white faces stay intact.
  function sprite(sheet, [name, x, y, width, height, contour], category) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (contour) {
      ctx.translate(-x, -y);
      ctx.clip(new Path2D(contour));
      ctx.translate(x, y);
    }
    ctx.drawImage(sheet, x, y, width, height, 0, 0, width, height);
    const pixels = ctx.getImageData(0, 0, width, height);
    const { data } = pixels;
    const limit = { cats: 218, stitch: 165, outfits: 243, flowers: 247 }[category] ?? 242;
    const openwork = category === 'stationery' || name === 'Heart cutout';
    const protectedArea = {
      'Pink whiskers': 'M316 123L337 78L438 66L466 126L417 186L397 254L369 255L337 206Z',
      'Fish bun cat': 'M241 754L312 746L320 797L301 824L279 812L246 816L225 793Z',
    }[name];
    const inner = protectedArea && new Path2D(protectedArea);
    const stack = [];
    function visit(i) {
      const p = i * 4;
      if (!data[p + 3]) return;
      const min = Math.min(data[p], data[p + 1], data[p + 2]);
      if (min < limit || Math.max(data[p], data[p + 1], data[p + 2]) - min > 16) return;
      if (inner && ctx.isPointInPath(inner, x + i % width, y + Math.floor(i / width))) return;
      data[p + 3] = 0;
      stack.push(i);
    }
    for (let i = 0; i < width * height; i++) {
      if (data[i * 4 + 3] === 0) stack.push(i);
      else if (openwork || i < width || i >= width * (height - 1) || i % width === 0 || i % width === width - 1) visit(i);
    }
    while (stack.length) {
      const i = stack.pop();
      if (i % width) visit(i - 1);
      if (i % width < width - 1) visit(i + 1);
      if (i >= width) visit(i - width);
      if (i < width * (height - 1)) visit(i + width);
    }
    // Keep the central cutout, dropping fragments from adjacent stickers.
    const seen = new Uint8Array(width * height);
    const singlePiece = category === 'flowers' || (category === 'stationery' && name !== 'Gift tag');
    let largest = [];
    for (let start = 0; start < seen.length; start++) {
      if (seen[start] || !data[start * 4 + 3]) continue;
      const region = [start];
      seen[start] = 1;
      for (let pos = 0; pos < region.length; pos++) {
        const i = region[pos];
        for (const j of [i - 1, i + 1, i - width, i + width]) {
          if ((j === i - 1 && i % width === 0) || (j === i + 1 && i % width === width - 1)) continue;
          if (seen[j] || !data[j * 4 + 3]) continue;
          seen[j] = 1;
          region.push(j);
        }
      }
      if (singlePiece) {
        const discard = region.length > largest.length ? largest : region;
        if (discard === largest) largest = region;
        for (const i of discard) data[i * 4 + 3] = 0;
      } else if (region.length < seen.length * (category === 'stitch' ? 0.001 : 0.018)) {
        for (const i of region) data[i * 4 + 3] = 0;
      }
    }
    ctx.putImageData(pixels, 0, 0);
    // Restore the white sticker rim after clearing the gray drop shadow.
    if (category === 'stitch') {
      const rim = document.createElement('canvas');
      rim.width = width;
      rim.height = height;
      const brush = rim.getContext('2d');
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 12) {
        brush.drawImage(canvas, 5 * Math.cos(a), 5 * Math.sin(a));
      }
      brush.globalCompositeOperation = 'source-in';
      brush.fillStyle = 'white';
      brush.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'destination-over';
      ctx.drawImage(rim, 0, 0);
    }
    return { id: category + '-' + x + '-' + y, name,
      category: category === 'outfits' ? 'stitch' : category, src: canvas.toDataURL() };
  }

  // The window collage has overlapping pieces. Trace their visible edges
  // instead of treating the pale wood and clips as white paper.
  const windowParts = [
    ['brass-clip', 'Brass clip', 129, 24, 155, 77, 'M131 100L131 87Q133 75 147 76L183 75L183 46L191 37Q197 17 220 29L231 46L231 75L270 73Q282 74 282 84V98Z M203 36a5 5 0 1 0 10 0a5 5 0 1 0 -10 0'],
    ['gold-star', 'Gold star', 285, 68, 63, 56, 'M286 98L307 91L312 69L325 87L347 83L335 102L343 123L324 115L305 124L306 109Z'],
    ['red-button', 'Red button', 108, 274, 54, 52, 'M111 292L124 281Q142 267 155 285Q170 303 150 318Q126 335 111 311Z'],
    ['eyes', 'Googly eyes', 275, 274, 77, 40, 'M276 290Q278 271 303 276L315 283Q337 269 347 285Q361 308 335 311Q324 312 314 304Q303 314 286 308Q274 302 276 290Z'],
    ['left-shutter', 'Left blue shutter', 68, 99, 66, 191, 'M69 100L131 125L132 268L72 289Z'],
    ['right-shutter', 'Right blue shutter', 272, 99, 62, 191, 'M273 126L331 100L333 288L275 270Z'],
  ];

  NS.loadStickerSheets = async () => {
    const windowSheet = await NS.stickers.loadStickerImage(NS.sheets.window);
    for (const [id, name, x, y, width, height, contour] of windowParts) {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.translate(-x, -y);
      ctx.clip(new Path2D(contour), 'evenodd');
      ctx.drawImage(windowSheet, 0, 0);
      BUILTIN_STICKERS.push({ id, name, category: 'scraps', src: canvas.toDataURL() });
    }
    const collections = await Promise.all(Object.entries(cells).map(async ([category, list]) => {
      const img = await NS.stickers.loadStickerImage(NS.sheets[category]);
      return list.map(cell => sprite(img, cell, category));
    }));
    BUILTIN_STICKERS.unshift(...collections.flat());
  };
})();
