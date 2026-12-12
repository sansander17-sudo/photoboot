(() => {
  const NS = window.SugarSnap;
  const today = new Date();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  const yyyy = String(today.getFullYear());

  function strip(count, x, y, w, h, gap) {
    return Array.from({ length: count }, (_, i) => ({ x, y: y + i * (h + gap), w, h }));
  }

  // Coordinates are in print pixels. The live camera uses these same openings.
  const templates = {
    ...NS.stripTemplates,
    airmail: {
      name: 'Airmail', layoutId: 'strip3', width: 720, height: 1900,
      slots: strip(3, 62, 78, 596, 396, 64), radius: 0,
      fields: [['headline', 'Title', 'Memories'], ['caption', 'Caption', 'to cherish']],
      stickers: [['post-lines', 465, 1666, 496, -8], ['postmark', 149, 1720, 288, -12]],
    },
    express: {
      name: 'Snap Express', layoutId: 'strip3', width: 964, height: 1940,
      slots: strip(3, 104, 340, 506, 424, 24), radius: 8,
      fields: [['title', 'Train name', 'SNAP EXPRESS'], ['seat', 'Ticket details', 'ROW 45 · SEAT A23']],
      stickers: [['locomotive', 357, 265, 164], ['ticket', 770, 216, 296, 22]],
    },
    window: {
      name: 'Open Window', layoutId: 'single', width: 1596, height: 1392,
      slots: [{ x: 520, y: 504, w: 584, h: 572 }], radius: 0, fields: [],
      stickers: [
        ['paper', 1268, 802, 280, -13], ['clapper', 323, 470, 302, -20],
        ['brass-clip', 826, 250, 620], ['gold-star', 1266, 384, 252],
        ['left-shutter', 404, 778, 264], ['right-shutter', 1212, 778, 248],
        ['red-button', 540, 1200, 216], ['eyes', 1254, 1176, 308],
      ],
    },
    instant: {
      name: 'Instant Print', layoutId: 'single', width: 920, height: 1710,
      slots: [{ x: 167, y: 786, w: 586, h: 797 }], radius: 0, fields: [],
      stickers: [['one-step', 460, 348, 834]],
    },
    keepsake: {
      name: 'Cherry Keepsake', layoutId: 'strip3', width: 930, height: 1842,
      slots: strip(3, 194, 187, 516, 400, 37), radius: 0, fields: [],
      // Each accessory has its own center and width in print pixels.
      stickers: [
        ['cat', 183, 155, 246],
        ['hibiscus', 711, 151, 254], ['cupid', 243, 665, 299],
        ['star', 727, 611, 215], ['puppy', 756, 1001, 290],
        ['ticket', 526, 1579, 276], ['bear', 249, 1548, 392],
        ['gift', 74, 1688, 143], ['cake', 737, 1670, 218],
      ],
    },
    vows: {
      name: 'Midnight Vows', layoutId: 'strip3', width: 640, height: 1920,
      slots: strip(3, 58, 134, 524, 410, 42), radius: 0, paper: '#111012',
      fields: [
        ['first', 'First name', 'KARINSA'],
        ['second', 'Second name', 'RILEY'], ['date', 'Date', mm + '.' + dd + '.' + yyyy.slice(-2)],
      ],
    },
    picnic: {
      name: 'Cherry Picnic', layoutId: 'strip4', width: 640, height: 1920,
      slots: strip(4, 38, 46, 564, 376, 52), radius: 2, paper: '#ffefd6',
      fields: [['caption', 'Caption', 'sansnap ♡']],
    },
    satin: {
      name: 'Satin Ribbon', layoutId: 'strip3', width: 640, height: 1920,
      slots: strip(3, 36, 36, 568, 504, 32), radius: 12, paper: '#fff9f2',
      fields: [['caption', 'Caption', 'sansnap ♡']],
    },
    seoul: {
      name: 'Seoul Pink', layoutId: 'grid4', width: 1200, height: 1620,
      slots: [...strip(2, 636, 24, 516, 624, 24), ...strip(2, 60, 324, 516, 624, 24)],
      radius: 0, paper: '#e4a5b3',
      fields: [
        ['title', 'Korean title', '산스냅'],
        ['date', 'Date', yyyy + '.' + mm + '.' + dd],
      ],
    },
    negative: {
      name: 'Film 400', layoutId: 'strip3', width: 640, height: 1720,
      slots: strip(3, 38, 54, 564, 502, 54), radius: 20, paper: '#070707',
      fields: [['edge', 'Film label', 'FILM 400']],
    },
  };

  function lettering(ctx, value, x, y, width, font, color, align = 'center', spacing = 0) {
    if (!value) return;
    ctx.save();
    ctx.font = font;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    ctx.letterSpacing = spacing + 'px';
    ctx.fillText(value, x, y, width);
    ctx.restore();
  }

  function path(ctx, d, fill, stroke, weight = 2) {
    const shape = new Path2D(d);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(shape);
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = weight;
      ctx.stroke(shape);
    }
  }

  function ribbon(ctx, x, y, size, outline = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size, size);
    const silk = ctx.createLinearGradient(-120, 0, -8, 20);
    ['#de537a', '#ffb9d2', '#f378a1', '#ffc8d8', '#df426f'].forEach((c, i) => silk.addColorStop(i / 4, c));
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side, 1);
      if (outline) {
        path(ctx, 'M0 0 Q-108 -106 -118 -30 Q-131 58 0 0 Q-74 42 -47 117', null, '#eb9fb5', 8);
      } else {
        path(ctx, 'M-7 -2 C-97 44 -99 100 -12 171 L-31 132 Q-71 64 11 11Z', silk);
        path(ctx, 'M-5 0 C-94 -84 -128 -92 -122 7 Q-125 69 -5 15Z', silk, '#ed7098');
        path(ctx, 'M-16 8 Q-120 7 -115 33 Q-84 44 -16 8', '#bf366852');
      }
      ctx.restore();
    }
    if (!outline) path(ctx, 'M-20 -12 Q0 -23 20 -12 L19 18 Q0 26 -19 18Z', '#ff95b7', '#e86792');
    ctx.restore();
  }

  function background(ctx, id) {
    if (templates[id].paint) return templates[id].paint(ctx);
    const { width, height, paper } = templates[id];
    if (id === 'airmail') {
      ctx.save();
      const parchment = ctx.createLinearGradient(0, 0, width, height);
      parchment.addColorStop(0, '#e5d5b7');
      parchment.addColorStop(0.46, '#f5e8d1');
      parchment.addColorStop(1, '#d4bc99');
      ctx.fillStyle = parchment;
      ctx.fillRect(0, 0, width, height);
      const colors = ['#ad2941', '#173c66'];
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = colors[i % 2];
        const x = 62 + 203 * i;
        for (const y of [0, height - 62]) {
          path(ctx, `M${x} ${y + 62}l21 -62h119l-21 62Z`, ctx.fillStyle);
        }
      }
      for (let i = 0; i < 10; i++) {
        const y = 94 + 184 * i;
        path(ctx, `M0 ${y}l46 24v101l-46 -24Z`, colors[(i + 1) % 2]);
        path(ctx, `M720 ${y}l-46 24v101l46 -24Z`, colors[i % 2]);
      }
      ctx.fillStyle = '#fff9e7';
      ctx.fillRect(40, 44, 640, 1386);
      ctx.lineWidth = 10;
      ctx.strokeStyle = '#796952';
      ctx.lineCap = 'round';
      ctx.setLineDash([1, 18]);
      ctx.strokeRect(40, 44, 640, 1386);
      for (const y of [506, 966]) {
        ctx.beginPath();
        ctx.moveTo(40, y);
        ctx.lineTo(680, y);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }
    if (id === 'express') {
      ctx.save();
      ctx.fillStyle = '#fff9e9';
      ctx.fillRect(20, 0, 674, height);
      ctx.strokeStyle = '#70252b';
      ctx.lineWidth = 11;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.roundRect(54, 44, 606, 1860, 58);
      ctx.stroke();
      for (const {x, y, w, h} of templates[id].slots) {
        ctx.beginPath();
        ctx.roundRect(x - 5, y - 5, w + 10, h + 10, 11);
        ctx.stroke();
      }
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(180, 1774, 354, 88, 20);
      ctx.stroke();
      ctx.restore();
      return;
    }
    if (id === 'window') {
      path(ctx, 'M279 452L1185 384L1327 1098L1190 1134L1081 1121L859 1179L800 1154L682 1197L571 1176L329 1200Z', '#e4d6b9');
      path(ctx, 'M268 454L1202 393L1275 1126L870 1159L589 1137L304 1160Z', '#f4edde');
      ctx.fillStyle = '#84a2ab';
      ctx.fillRect(466, 476, 670, 626);
      ctx.fillStyle = '#c2d6d9';
      ctx.fillRect(488, 493, 640, 600);
      return;
    }
    if (id === 'instant') {
      const print = ctx.createLinearGradient(0, 664, 0, height);
      print.addColorStop(0, '#b2afac');
      print.addColorStop(0.08, '#f9f7f6');
      print.addColorStop(1, '#e8e7e6');
      ctx.fillStyle = print;
      ctx.fillRect(123, 664, 674, 1010);
      return;
    }
    if (id === 'keepsake') {
      ctx.fillStyle = '#790c1c';
      ctx.fillRect(150, 146, 604, 1578);
      return;
    }
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, width, height);
    if (id === 'picnic') {
      ctx.fillStyle = '#d02528';
      for (let y = 0; y < height; y += 46) {
        for (let x = 0; x < width; x += 46) {
          if ((x + y) % 92 === 0) ctx.fillRect(x, y, 46, 46);
          else {
            for (let i = 0; i < 46; i += 5) {
              ctx.fillRect(x + i, y, 1.5, 46);
              ctx.fillRect(x, y + i, 46, 1.5);
            }
          }
        }
      }
    } else if (id === 'satin') {
      for (let y = 0; y < height; y += 128) {
        for (let x = -64; x < width; x += 156) ribbon(ctx, x + (y % 256 ? 78 : 0), y + 18, 0.52, true);
      }
    } else if (id === 'vows') {
      const shade = ctx.createLinearGradient(0, 0, width, 380);
      shade.addColorStop(0, '#050507');
      shade.addColorStop(0.55, '#181719');
      shade.addColorStop(1, '#09090b');
      ctx.fillStyle = shade;
      ctx.fillRect(0, 0, width, height);
    }
  }

  function picnicDecor(ctx) {
    ctx.save();
    ctx.translate(105, 95);
    for (let i = 0; i < 5; i++) {
      ctx.rotate(2 * Math.PI / 5);
      path(ctx, 'M-26 0 C-68 -93 68 -93 26 0Z', '#dd162d', '#aa1224', 4);
    }
    ctx.fillStyle = '#fff6d4';
    ctx.fillRect(-12, -5, 6, 10);
    ctx.fillRect(7, -5, 6, 10);
    ctx.restore();
    const clip = 'M555 80 L578 173 C590 222 628 205 620 167 L594 35 C580 -14 529 4 541 51 L566 168';
    path(ctx, clip, null, '#8b8983', 8);
    path(ctx, clip, null, '#efede5', 4);
    ctx.save();
    ctx.translate(94, 863);
    path(ctx, 'M0 -42 C-115 -99 -88 86 -25 72 Q0 64 24 74 C92 85 119 -94 0 -42', '#d74333', '#ac2818', 5);
    path(ctx, 'M0 -39 Q-44 -107 -92 -49 Q-32 -14 0 -39', '#79ab37', '#4f832a', 4);
    path(ctx, 'M0 -32 Q-2 -84 31 -90', null, '#755133', 9);
    path(ctx, 'M-58 -2 Q-56 -22 -42 -24', null, '#ffaf83', 9);
    ctx.restore();
    for (let i = 0; i < 3; i++) {
      const x = 564 + i * 17, y = 1210 + i * 55;
      const fruit = ctx.createRadialGradient(x - 12, y - 13, 2, x, y, 35);
      fruit.addColorStop(0, '#ffb7a4');
      fruit.addColorStop(0.28, '#f95850');
      fruit.addColorStop(1, '#b61927');
      ctx.fillStyle = fruit;
      ctx.beginPath();
      ctx.arc(x, y, 34, 0, Math.PI * 2);
      ctx.fill();
    }
    path(ctx, 'M540 1622 L571 1705 L657 1714 L589 1771 L607 1855 L533 1814 L456 1854 L476 1766 L410 1704 L503 1699Z', '#badb65', '#567037', 5);
    path(ctx, 'M539 1734 Q552 1680 580 1667', null, '#436722', 6);
    ctx.fillStyle = '#ee3f31';
    ctx.beginPath();
    ctx.arc(537, 1747, 32, 0, 2 * Math.PI);
    ctx.fill();
    const bow = 'M115 1739 C-32 1648 12 1806 115 1739 C226 1596 250 1756 115 1739 L211 1799 M115 1739 L65 1827';
    path(ctx, bow, null, '#72777c', 11);
    path(ctx, bow, null, '#f3f3ed', 6);
  }

  function foreground(ctx, id, values) {
    if (templates[id].caption) return templates[id].caption(ctx, values, lettering);
    const { slots } = templates[id];
    const white = '#fffaf6';
    ctx.save();
    if (id === 'airmail') {
      lettering(ctx, values.headline, 360, 1495, 610, 'bold 92px Georgia, serif', '#153654');
      lettering(ctx, values.caption, 389, 1576, 536, 'italic 78px "Brush Script MT", Georgia, serif', '#aa2435');
    } else if (id === 'express') {
      const ink = '#70252b';
      const parts = values.title.trim().split(/\s+/);
      const last = parts.pop();
      lettering(ctx, 'THE', 357, 92, 150, 'bold 26px Georgia, serif', ink, 'center', 3);
      lettering(ctx, parts.join(' '), 357, 140, 440, 'bold 56px Georgia, serif', ink);
      lettering(ctx, last, 357, 198, 475, 'bold 62px Georgia, serif', ink);
      path(ctx, 'M211 103Q239 68 308 84 M403 84Q471 68 501 103 M242 217V305H471V217', null, ink, 5);
      lettering(ctx, 'TRAIN TICKET', 357, 1698, 413, '900 45px Arial, sans-serif', '#312526');
      lettering(ctx, '★ ★ ★', 357, 1747, 260, '32px Georgia, serif', ink);
      lettering(ctx, values.seat, 357, 1819, 328, 'bold 34px Arial, sans-serif', ink);
    } else if (id === 'vows') {
      lettering(ctx, values.first, 54, 1558, 532, '80px Georgia, serif', white, 'left', 8);
      if (values.first.trim() && values.second.trim()) {
        lettering(ctx, 'and ♡', 56, 1640, 526, 'italic 52px "Brush Script MT", cursive', white, 'left');
      }
      lettering(ctx, values.second, 54, 1730, 532, '80px Georgia, serif', white, 'left', 8);
      lettering(ctx, values.date, 320, 1850, 516, '28px Georgia, serif', white, 'center', 12);
    } else if (id === 'picnic') {
      picnicDecor(ctx);
      if (values.caption) {
        ctx.fillStyle = '#fff4dc';
        ctx.fillRect(104, 1842, 432, 57);
        lettering(ctx, values.caption, 320, 1870, 408, 'bold 30px Georgia, serif', '#ae2023');
      }
    } else if (id === 'satin') {
      ribbon(ctx, 320, 1594, 1.28);
      if (values.caption) {
        ctx.fillStyle = '#fff9f2ed';
        ctx.fillRect(86, 1834, 468, 62);
        lettering(ctx, values.caption, 320, 1864, 440, 'italic 40px Georgia, serif', '#ac456b');
      }
    } else if (id === 'seoul') {
      const title = Array.from(values.title.trim());
      const split = Math.floor(title.length / 2);
      const korean = '300 108px "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
      lettering(ctx, title.slice(0, split).join(''), 56, 76, 500, korean, white, 'left');
      lettering(ctx, title.slice(split).join(''), 56, 185, 500, korean, white, 'left');
      lettering(ctx, 'SANSNAP', 60, 266, 498, 'bold 25px Arial', white, 'left', 2);
      lettering(ctx, values.date, 1154, 1582, 512, '24px Arial', white, 'right');
      slots.forEach(({ x, y, w }, i) => {
        ctx.save();
        ctx.translate(x + w + 16, y);
        ctx.rotate(Math.PI / 2);
        const font = 'bold 21px Arial';
        lettering(ctx, 'SANSNAP', 0, 0, 170, font, white, 'left');
        lettering(ctx, String(40 + i), 302, 0, 74, font, white);
        lettering(ctx, 'THE SPECIAL DAY IN FOUR CUTS', 620, 0, 260, font, white, 'right');
        lettering(ctx, String(i + 1).padStart(2, '0'), 90, w + 40, 64, font, white);
        path(ctx, 'M115 548 L141 556 L115 564Z', white);
        ctx.restore();
      });
    } else if (id === 'negative') {
      slots.forEach(({ y }, i) => {
        ctx.save();
        ctx.translate(i === 1 ? 18 : 622, y);
        ctx.rotate(Math.PI / 2);
        const ink = '#f1c2a0';
        lettering(ctx, values.edge, 154, 0, 268, '21px Arial', ink);
        path(ctx, 'M338 -8 L362 0 L338 8Z', ink);
        lettering(ctx, '11', 402, 0, 80, 'bold 21px Arial', ink);
        ctx.restore();
      });
    }
    ctx.restore();
  }

  NS.templates = { templates, background, foreground };
})();
