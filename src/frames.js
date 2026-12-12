(() => {
  const NS = (window.SugarSnap = window.SugarSnap || {});

  const { templates, background, foreground } = NS.templates;
  const LAYOUTS = {
  strip3: { id: 'strip3', label: '3-Cut', count: 3, width: 640, height: 1720 },
  single: { id: 'single', label: '1-Cut', count: 1, width: 960, height: 1140 },
  duo: { id: 'duo', label: '2-Cut', count: 2, width: 760, height: 1180 },
  strip4: { id: 'strip4', label: '4-Cut Strip', count: 4, width: 620, height: 1640 },
  grid4: { id: 'grid4', label: '2×2 Grid', count: 4, width: 1080, height: 1260 },
};

const PHOTO_FILTERS = [
  { id: 'none', name: 'Natural', css: 'none' },
  { id: 'peach', name: 'Peach Glow', css: 'brightness(1.06) saturate(1.18) sepia(0.11) contrast(1.02)' },
  { id: 'pastel', name: 'Soft Pastel', css: 'brightness(1.1) contrast(0.92) saturate(1.14)' },
  { id: 'dreamy', name: 'Dreamy Pink', css: 'brightness(1.06) saturate(1.2) hue-rotate(-8deg)' },
  { id: 'retro', name: 'Retro Warm', css: 'sepia(0.28) contrast(1.1) brightness(0.99) saturate(1.08)' },
  { id: 'bw', name: 'Creamy B&W', css: 'grayscale(1) contrast(1.08) brightness(1.04)' },
  { id: 'ice', name: 'Ice Blue', css: 'sepia(.19) hue-rotate(165deg) brightness(1.07) contrast(1.04)' },
  { id: 'honey', name: 'Honey', css: 'sepia(.42) saturate(1.38) brightness(1.08)' },
  { id: 'flash', name: 'Flash', css: 'contrast(1.27) brightness(1.13) saturate(.85)' },
  { id: 'lavender', name: 'Lavender', css: 'sepia(.21) hue-rotate(235deg) brightness(1.08) contrast(.92)' },
  { id: 'pop', name: 'Color Pop', css: 'saturate(1.64) contrast(1.12)' },
  { id: 'faded', name: 'Faded Film', css: 'saturate(.67) contrast(.82) sepia(.18) brightness(1.04)' },
  { id: 'cinema', name: 'Cinema', css: 'contrast(1.24) saturate(.78) brightness(.9) hue-rotate(9deg)' },
  { id: 'noir', name: 'Noir', css: 'grayscale(1) contrast(1.5) brightness(.9)' },
];

const FRAMES = [
  {
    id: 'strawberry',
    name: 'Strawberry Milk',
    icon: '🍓',
    defaultBg: '#FFE3EE',
    defaultInk: '#8A284E',
    swatchBg: 'linear-gradient(135deg, #FFE3EE, #FFC2DA)',
  },
  {
    id: 'coquette',
    name: 'Coquette Lace',
    icon: '🎀',
    defaultBg: '#FFF5F8',
    defaultInk: '#9E3B63',
    swatchBg: 'linear-gradient(135deg, #FFF5F8, #FFD9E7)',
  },
  {
    id: 'starry',
    name: 'Starry Dream',
    icon: '🌙',
    defaultBg: '#E9DDFF',
    defaultInk: '#4A3175',
    swatchBg: 'linear-gradient(135deg, #E9DDFF, #CBB5FF)',
  },
  {
    id: 'y2k',
    name: 'Y2K Checker',
    icon: '👾',
    defaultBg: '#FFD8EE',
    defaultInk: '#352042',
    swatchBg: 'repeating-conic-gradient(#FFB8DF 0% 25%, #FFF 0% 50%) 50% / 16px 16px',
  },
  {
    id: 'matcha',
    name: 'Matcha Picnic',
    icon: '🌼',
    defaultBg: '#DCF5E5',
    defaultInk: '#2D593D',
    swatchBg: 'linear-gradient(135deg, #DCF5E5, #B8EBD0)',
  },
  {
    id: 'rainbow',
    name: 'Rainbow Cloud',
    icon: '🌈',
    defaultBg: '#FFF6D6',
    defaultInk: '#5B3A69',
    swatchBg: 'linear-gradient(135deg, #FFC2D9, #FFE8A3, #B8F2FF)',
  },
  {
    id: 'confetti',
    name: 'Heart Confetti',
    icon: '💖',
    defaultBg: '#FFF0D9',
    defaultInk: '#8F3154',
    swatchBg: 'linear-gradient(135deg, #FFF0D9, #FFD6E5)',
  },
  {
    id: 'film',
    name: '35mm Film',
    icon: '🎞️',
    defaultBg: '#27222F',
    defaultInk: '#F7D08A',
    swatchBg: 'linear-gradient(135deg, #27222F, #3F364C)',
  },
  {
    id: 'polaroid',
    name: 'Cream Polaroid',
    icon: '🤍',
    defaultBg: '#FFFDF9',
    defaultInk: '#4D3B4F',
    swatchBg: 'linear-gradient(135deg, #FFFFFF, #F7EEF4)',
  },
  {
    id: 'minimal',
    name: 'Mint Minimal',
    icon: '✦',
    defaultBg: '#E6F9FF',
    defaultInk: '#2A556B',
    swatchBg: 'linear-gradient(135deg, #E6F9FF, #D2F1FF)',
  },
];

function getPrintSize(state) {
  return templates[state.frameId] || LAYOUTS[state.layoutId] || LAYOUTS.single;
}

function getLayoutSlots(layoutId, frameId) {
  if (templates[frameId]) return templates[frameId].slots;
  const layout = LAYOUTS[layoutId] || LAYOUTS.single;
  const { width: W, height: H } = layout;

  if (layoutId === 'single') {
    const padX = 58;
    const padTop = 58;
    const footerH = 180;
    return [{ x: padX, y: padTop, w: W - padX * 2, h: H - padTop - footerH }];
  }

  if (layoutId === 'duo') {
    const padX = 56;
    const padTop = 56;
    const footerH = 154;
    const gap = 30;
    const slotW = W - padX * 2;
    const slotH = Math.floor((H - padTop - footerH - gap) / 2);
    return [
      { x: padX, y: padTop, w: slotW, h: slotH },
      { x: padX, y: padTop + slotH + gap, w: slotW, h: slotH },
    ];
  }

  if (layoutId === 'strip4' || layoutId === 'strip3') {
    const padX = 50;
    const padTop = 52;
    const footerH = 158;
    const gap = 24;
    const slotW = W - padX * 2;
    const slotH = Math.floor((H - padTop - footerH - gap * (layout.count - 1)) / layout.count);
    return Array.from({ length: layout.count }, (_, i) => ({
      x: padX,
      y: padTop + i * (slotH + gap),
      w: slotW,
      h: slotH,
    }));
  }

  // grid4 (2x2)
  const padX = 54;
  const padTop = 56;
  const footerH = 166;
  const gap = 28;
  const slotW = Math.floor((W - padX * 2 - gap) / 2);
  const slotH = Math.floor((H - padTop - footerH - gap) / 2);
  return [
    { x: padX, y: padTop, w: slotW, h: slotH },
    { x: padX + slotW + gap, y: padTop, w: slotW, h: slotH },
    { x: padX, y: padTop + slotH + gap, w: slotW, h: slotH },
    { x: padX + slotW + gap, y: padTop + slotH + gap, w: slotW, h: slotH },
  ];
}

function roundedRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawCoverImage(ctx, img, x, y, w, h) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  if (!iw || !ih) return;
  const scale = Math.max(w / iw, h / ih);
  const sw = w / scale;
  const sh = h / scale;
  const sx = (iw - sw) / 2;
  const sy = (ih - sh) / 2;
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function drawMiniHeart(ctx, cx, cy, size, color, rot = 0) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.fillStyle = color;
  ctx.beginPath();
  const s = size;
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(-s * 0.9, -s * 0.35, -s * 0.45, -s, 0, -s * 0.45);
  ctx.bezierCurveTo(s * 0.45, -s, s * 0.9, -s * 0.35, 0, s * 0.35);
  ctx.fill();
  ctx.restore();
}

function drawMiniStar(ctx, cx, cy, r, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
    const mid = angle + Math.PI / 4;
    ctx.lineTo(Math.cos(mid) * (r * 0.32), Math.sin(mid) * (r * 0.32));
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawMiniDaisy(ctx, cx, cy, r, petalColor = '#FFFFFF', centerColor = '#FFD166') {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = petalColor;
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    ctx.beginPath();
    ctx.ellipse(Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, r * 0.36, r * 0.24, a, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = centerColor;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawMiniBow(ctx, cx, cy, size, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-size, -size * 0.65, -size * 0.85, 0);
  ctx.quadraticCurveTo(-size, size * 0.65, 0, 0);
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(size, -size * 0.65, size * 0.85, 0);
  ctx.quadraticCurveTo(size, size * 0.65, 0, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.2, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();
}

function isDarkHex(hex) {
  if (!hex || !hex.startsWith('#') || hex.length < 7) return false;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum < 0.45;
}

function drawFrameBackground(ctx, W, H, frame, accentColor) {
  const bg = accentColor || frame.defaultBg;

  if (frame.id === 'rainbow') {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    if (accentColor) {
      grad.addColorStop(0, accentColor);
      grad.addColorStop(0.5, '#FFF8E1');
      grad.addColorStop(1, '#D6F5FF');
    } else {
      grad.addColorStop(0, '#FFD4E5');
      grad.addColorStop(0.35, '#FFF0B8');
      grad.addColorStop(0.68, '#CEF7E6');
      grad.addColorStop(1, '#D7CEFF');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  } else if (frame.id === 'starry') {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, bg);
    grad.addColorStop(1, accentColor ? bg : '#D8E3FF');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  } else {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
  }

  // Pattern overlays per frame
  if (frame.id === 'strawberry') {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    for (let y = 22; y < H; y += 44) {
      for (let x = 22; x < W; x += 44) {
        ctx.beginPath();
        ctx.arc(x + ((y / 44) % 2 ? 12 : 0), y, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (frame.id === 'y2k') {
    const cell = 28;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    for (let y = 0; y < H; y += cell) {
      for (let x = 0; x < W; x += cell) {
        if (((x / cell) + (y / cell)) % 2 === 0) {
          ctx.fillRect(x, y, cell, cell);
        }
      }
    }
  } else if (frame.id === 'matcha') {
    const stripe = 34;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.36)';
    for (let x = 0; x < W; x += stripe * 2) {
      ctx.fillRect(x, 0, stripe, H);
    }
    for (let y = 0; y < H; y += stripe * 2) {
      ctx.fillRect(0, y, W, stripe);
    }
  } else if (frame.id === 'coquette') {
    // Scalloped lace frame edge
    ctx.strokeStyle = '#FF9EC2';
    ctx.lineWidth = 4;
    ctx.setLineDash([10, 8]);
    roundedRectPath(ctx, 18, 18, W - 36, H - 36, 28);
    ctx.stroke();
    ctx.setLineDash([]);
  } else if (frame.id === 'film') {
    // Sprocket holes on left and right margins
    ctx.fillStyle = '#F7F1FA';
    for (let y = 26; y < H - 20; y += 46) {
      roundedRectPath(ctx, 13, y, 20, 26, 5);
      ctx.fill();
      roundedRectPath(ctx, W - 33, y, 20, 26, 5);
      ctx.fill();
    }
  } else if (frame.id === 'confetti') {
    const colors = ['#FF6B9D', '#FFD166', '#8CE0D0', '#B8B5FF'];
    for (let i = 0; i < 36; i++) {
      const px = ((i * 193) % (W - 40)) + 20;
      const py = ((i * 271) % (H - 40)) + 20;
      if (i % 2 === 0) {
        drawMiniHeart(ctx, px, py, 10, colors[i % colors.length], (i % 5) * 0.25);
      } else {
        drawMiniStar(ctx, px, py, 9, colors[i % colors.length]);
      }
    }
  }
}

function drawFrameForegroundDecor(ctx, W, H, slots, frame, accentColor) {
  const isDark = isDarkHex(accentColor || frame.defaultBg);
  const ink = isDark ? '#FFF6FA' : frame.defaultInk;

  if (frame.id === 'strawberry') {
    drawMiniHeart(ctx, 34, 34, 14, '#FF5D8F', -0.2);
    drawMiniHeart(ctx, W - 34, 34, 14, '#FF5D8F', 0.2);
    drawMiniHeart(ctx, 36, H - 36, 13, '#FF85B3', 0.15);
    drawMiniHeart(ctx, W - 36, H - 36, 13, '#FF85B3', -0.15);
  } else if (frame.id === 'coquette') {
    const lastSlot = slots[slots.length - 1];
    const bowY = lastSlot.y + lastSlot.h + 28;
    drawMiniBow(ctx, 42, 32, 22, '#FF75A8');
    drawMiniBow(ctx, W - 42, 32, 22, '#FF75A8');
    drawMiniBow(ctx, W / 2, bowY, 22, '#FF75A8');
  } else if (frame.id === 'starry') {
    drawMiniStar(ctx, 36, 36, 15, '#FFD166');
    drawMiniStar(ctx, W - 38, 42, 13, '#FFF8CC');
    drawMiniStar(ctx, 42, H - 48, 12, '#FFFFFF');
    drawMiniStar(ctx, W - 40, H - 44, 16, '#FFD166');
  } else if (frame.id === 'matcha') {
    drawMiniDaisy(ctx, 34, 34, 17);
    drawMiniDaisy(ctx, W - 34, 34, 17);
    drawMiniDaisy(ctx, 38, H - 42, 16);
    drawMiniDaisy(ctx, W - 38, H - 42, 16);
  } else if (frame.id === 'y2k') {
    drawMiniStar(ctx, 34, 32, 15, '#FF4D94');
    drawMiniStar(ctx, W - 34, 32, 15, '#4CC9F0');
    drawMiniHeart(ctx, 34, H - 38, 14, '#FF4D94', -0.2);
    drawMiniHeart(ctx, W - 34, H - 38, 14, '#4CC9F0', 0.2);
  } else if (frame.id === 'rainbow') {
    drawMiniStar(ctx, 36, 36, 14, '#FF6B9D');
    drawMiniStar(ctx, W - 36, 36, 14, '#6EC1FF');
  } else if (frame.id === 'film') {
    ctx.fillStyle = ink;
    ctx.font = '700 18px monospace';
    ctx.textAlign = 'left';
    slots.forEach((slot, idx) => {
      ctx.fillText(`0${idx + 1}A`, slot.x + 8, slot.y - 8);
    });
  }
}

/**
 * Render the entire photobooth composition (frame, photos, caption/date, and placed stickers).
 */
function renderComposition(ctx, state, stickerImageMap, { includeSelection = true } = {}) {
  const layout = getPrintSize(state);
  const template = templates[state.frameId];
  const W = layout.width;
  const H = layout.height;
  const frame = FRAMES.find((f) => f.id === state.frameId) || FRAMES[0];
  const filterDef = PHOTO_FILTERS.find((f) => f.id === state.filterId) || PHOTO_FILTERS[0];
  const slots = getLayoutSlots(state.layoutId, state.frameId);

  ctx.clearRect(0, 0, W, H);
  // Keep paper patterns and captions on the print, but let stickers cross its edge.
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, W, H);
  ctx.clip();

  // 1. Frame Background
  if (template) background(ctx, state.frameId);
  else drawFrameBackground(ctx, W, H, frame, state.frameColor);

  // 2. Photos inside frame slots
  slots.forEach((slot, idx) => {
    ctx.save();
    if (slot.angle) {
      const cx = slot.x + slot.w / 2, cy = slot.y + slot.h / 2;
      ctx.translate(cx, cy);
      ctx.rotate(slot.angle * Math.PI / 180);
      ctx.translate(-cx, -cy);
    }
    const cornerR = template?.radius ?? (frame.id === 'film' ? 8 : 18);
    roundedRectPath(ctx, slot.x, slot.y, slot.w, slot.h, cornerR);
    ctx.clip();

    const photo = state.photos[idx];
    if (photo && photo.img) {
      if (filterDef.css !== 'none' && 'filter' in ctx) {
        ctx.filter = filterDef.css;
      }
      drawCoverImage(ctx, photo.img, slot.x, slot.y, slot.w, slot.h);
      ctx.filter = 'none';
    } else {
      ctx.fillStyle = frame.id === 'film' ? '#393245' : '#FCEAF2';
      ctx.fillRect(slot.x, slot.y, slot.w, slot.h);
      ctx.fillStyle = frame.id === 'film' ? '#B9AFCB' : '#B5849A';
      ctx.font = '700 24px Quicksand, Trebuchet MS, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`Photo ${idx + 1}`, slot.x + slot.w / 2, slot.y + slot.h / 2);
    }
    ctx.restore();

    if (template && state.frameId !== 'vows') return;
    ctx.save();
    roundedRectPath(ctx, slot.x, slot.y, slot.w, slot.h, cornerR);
    ctx.lineWidth = template ? 8 : frame.id === 'minimal' ? 3 : 4;
    ctx.strokeStyle = frame.id === 'film' ? '#17141D' : 'rgba(255, 255, 255, 0.9)';
    ctx.stroke();
    ctx.restore();
  });

  if (template) {
    foreground(ctx, state.frameId, state.templateText[state.frameId]);
  } else {
    // 3. Foreground frame accents
    drawFrameForegroundDecor(ctx, W, H, slots, frame, state.frameColor);

    // 4. Caption & Date stamp in footer
    const lastSlot = slots[slots.length - 1];
    const footerTop = lastSlot.y + lastSlot.h;
    const footerCenterY = footerTop + (H - footerTop) / 2;
    const isDark = isDarkHex(state.frameColor || frame.defaultBg);
    const ink = isDark ? '#FFF6FA' : frame.defaultInk;

    ctx.save();
    ctx.fillStyle = ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const caption = (state.caption || '').trim();
    const dateStr = state.showDate
      ? new Date().toLocaleDateString(undefined, { year: 'numeric', month: '2-digit', day: '2-digit' })
      : '';

    if (caption && dateStr) {
      ctx.font = '800 32px Quicksand, Trebuchet MS, sans-serif';
      ctx.fillText(caption, W / 2, footerCenterY - 14);
      ctx.globalAlpha = 0.78;
      ctx.font = '700 20px Quicksand, Trebuchet MS, sans-serif';
      ctx.fillText(dateStr, W / 2, footerCenterY + 22);
    } else if (caption) {
      ctx.font = '800 34px Quicksand, Trebuchet MS, sans-serif';
      ctx.fillText(caption, W / 2, footerCenterY);
    } else if (dateStr) {
      ctx.globalAlpha = 0.82;
      ctx.font = '700 22px Quicksand, Trebuchet MS, sans-serif';
      ctx.fillText(dateStr, W / 2, footerCenterY);
    }
    ctx.restore();
  }

  ctx.restore();
  // 5. Placed Stickers
  for (const st of state.placedStickers) {
    const img = stickerImageMap.get(st.src);
    if (!img) continue;
    const drawW = st.baseSize * st.scale;
    const aspect = (img.naturalHeight || 1) / (img.naturalWidth || 1);
    const drawH = drawW * aspect;

    ctx.save();
    ctx.translate(st.x, st.y);
    ctx.rotate((st.rotation * Math.PI) / 180);
    if (st.flipX) {
      ctx.scale(-1, 1);
    }
    ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
    if (st.text !== undefined) {
      const words = st.text.trim().split(/\s+/);
      const lines = [];
      for (const word of words) {
        const last = lines.length - 1;
        if (last < 0 || lines[last].length + word.length >= 9) lines.push(word);
        else lines[last] += ' ' + word;
      }
      ctx.scale(drawW / 200, drawH / 120);
      const step = Math.min(23, 92 / lines.length);
      ctx.font = 'bold ' + step + 'px Arial, sans-serif';
      ctx.fillStyle = '#27221d';
      ctx.textBaseline = 'middle';
      lines.forEach((line, i) => ctx.fillText(line, -48, (i - (lines.length - 1) / 2) * step, 96));
    }
    ctx.restore();

    if (includeSelection && st.id === state.selectedStickerId) {
      drawStickerSelectionBox(ctx, st, drawW, drawH);
    }
  }
}

function drawStickerSelectionBox(ctx, st, drawW, drawH) {
  const pad = 10;
  const halfW = drawW / 2 + pad;
  const halfH = drawH / 2 + pad;
  const rad = (st.rotation * Math.PI) / 180;

  ctx.save();
  ctx.translate(st.x, st.y);
  ctx.rotate(rad);

  // Dashed bounding box
  ctx.strokeStyle = '#FF4D88';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  ctx.strokeRect(-halfW, -halfH, halfW * 2, halfH * 2);
  ctx.setLineDash([]);

  // Stem to rotate handle
  ctx.beginPath();
  ctx.moveTo(0, -halfH);
  ctx.lineTo(0, -halfH - 28);
  ctx.strokeStyle = '#FF4D88';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Top rotate handle
  ctx.beginPath();
  ctx.arc(0, -halfH - 32, 12, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#FF4D88';
  ctx.stroke();

  // Bottom-right resize handle
  ctx.beginPath();
  ctx.arc(halfW, halfH, 12, 0, Math.PI * 2);
  ctx.fillStyle = '#FF6B9D';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#FFFFFF';
  ctx.stroke();

  ctx.restore();
}

  NS.frames = {
    LAYOUTS,
    PHOTO_FILTERS,
    FRAMES,
    getLayoutSlots,
    getPrintSize,
    renderComposition,
  };
})();
