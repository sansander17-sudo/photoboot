(() => {
  const {
    BUILTIN_STICKERS,
    STICKER_CATEGORIES,
    loadStickerImage,
    processUploadedStickerFile,
  } = window.SugarSnap.stickers;
  const {
    FRAMES,
    LAYOUTS,
    PHOTO_FILTERS,
    getLayoutSlots,
    renderComposition,
  } = window.SugarSnap.frames;
  const {
    deleteCustomSticker,
    loadCustomStickers,
    saveCustomSticker,
  } = window.SugarSnap.storage;
  const { sfx } = window.SugarSnap;

  const state = {
    layoutId: 'single',
    frameId: 'strawberry',
    frameColor: '',
    filterId: 'none',
    caption: 'SugarSnap ♡',
    showDate: true,
    timerSeconds: 3,
    facingMode: 'user',
    mirrorByFacing: { user: true, environment: false },
    soundEnabled: true,
    activeSlot: 0,
    photos: [null], // Array<{ src: string, img: HTMLImageElement } | null>
    placedStickers: [], // Array<{ id, src, x, y, baseSize, scale, rotation, flipX }>
    selectedStickerId: null,
    customStickers: [],
    stickerCategory: 'all',
    history: [],
    gallery: [],
    isCountingDown: false,
  };

  const stickerImageMap = new Map();
  let mediaStream = null;
  let cameraStarting = false;
  let dragInteraction = null;
  let rafPending = false;
  let printRefreshTimer = null;
  let filterDialAngle = 0;

  // DOM Elements
  const els = {
    layoutBtns: document.querySelectorAll('[data-layout]'),
    dialLayoutBtns: document.querySelectorAll('[data-dial-layout]'),
    cycleLayoutDialBtn: document.getElementById('cycleLayoutDialBtn'),
    layoutDialNeedle: document.getElementById('layoutDialNeedle'),

    soundToggleBtn: document.getElementById('soundToggleBtn'),
    soundIcon: document.getElementById('soundIcon'),
    cameraSoundSwitch: document.getElementById('cameraSoundSwitch'),
    modeSwitchBtn: document.getElementById('modeSwitchBtn'),

    stageStatusText: document.getElementById('stageStatusText'),
    slotThumbs: document.getElementById('slotThumbs'),

    decorateView: document.getElementById('decorateView'),
    closeEditorBtn: document.getElementById('closeEditorBtn'),
    sidebar: document.querySelector('.studio-sidebar'),
    studio: document.querySelector('.studio'),
    toolsToggle: document.getElementById('toolsToggle'),
    toolsDrawer: document.getElementById('cameraTools'),
    viewfinderShell: document.getElementById('viewfinderShell'),
    cameraVideo: document.getElementById('cameraVideo'),
    cameraFallback: document.getElementById('cameraFallback'),
    fallbackTitle: document.getElementById('fallbackTitle'),
    fallbackDesc: document.getElementById('fallbackDesc'),
    retryCameraBtn: document.getElementById('retryCameraBtn'),
    fallbackUploadBtn: document.getElementById('fallbackUploadBtn'),
    fallbackDemoBtn: document.getElementById('fallbackDemoBtn'),

    countdownOverlay: document.getElementById('countdownOverlay'),
    countdownNumber: document.getElementById('countdownNumber'),
    flashOverlay: document.getElementById('flashOverlay'),

    timerBtn: document.getElementById('timerBtn'),
    timerLabel: document.getElementById('timerLabel'),
    mirrorBtn: document.getElementById('mirrorBtn'),
    switchCameraBtn: document.getElementById('switchCameraBtn'),
    switchCameraLabel: document.getElementById('switchCameraLabel'),
    shutterBtn: document.getElementById('shutterBtn'),
    lcdQuickSnapBtn: document.getElementById('lcdQuickSnapBtn'),
    photoUploadInput: document.getElementById('photoUploadInput'),
    filterDialBtn: document.getElementById('filterDialBtn'),

    // Printer elements
    printedPaperSheet: document.getElementById('printedPaperSheet'),
    printedPhoto: document.getElementById('printedPhoto'),
    printedPreviewImg: document.getElementById('printedPreviewImg'),
    dismissPrintBtn: document.getElementById('dismissPrintBtn'),

    editorCanvasWrap: document.getElementById('editorCanvasWrap'),
    editorCanvas: document.getElementById('editorCanvas'),
    stickerQuickbar: document.getElementById('stickerQuickbar'),
    backToCameraBtn: document.getElementById('backToCameraBtn'),
    undoBtn: document.getElementById('undoBtn'),
    clearStickersBtn: document.getElementById('clearStickersBtn'),
    saveSnapshotBtn: document.getElementById('saveSnapshotBtn'),
    copyImageBtn: document.getElementById('copyImageBtn'),
    downloadBtn: document.getElementById('downloadBtn'),

    galleryToggleBtn: document.getElementById('galleryToggleBtn'),
    gallerySection: document.getElementById('gallerySection'),
    closeGalleryBtn: document.getElementById('closeGalleryBtn'),
    galleryCount: document.getElementById('galleryCount'),
    galleryStrip: document.getElementById('galleryStrip'),

    tabFrames: document.getElementById('tabFrames'),
    tabStickers: document.getElementById('tabStickers'),
    panelFrames: document.getElementById('panelFrames'),
    panelStickers: document.getElementById('panelStickers'),

    filterPills: document.getElementById('filterPills'),
    frameGrid: document.getElementById('frameGrid'),
    frameCaptionInput: document.getElementById('frameCaptionInput'),
    frameColorSwatches: document.getElementById('frameColorSwatches'),
    customFrameColor: document.getElementById('customFrameColor'),
    showDateCheckbox: document.getElementById('showDateCheckbox'),

    stickerDropzone: document.getElementById('stickerDropzone'),
    stickerUploadInput: document.getElementById('stickerUploadInput'),
    removeWhiteBgCheckbox: document.getElementById('removeWhiteBgCheckbox'),
    stickerInspector: document.getElementById('stickerInspector'),
    deselectStickerBtn: document.getElementById('deselectStickerBtn'),
    stickerScaleSlider: document.getElementById('stickerScaleSlider'),
    stickerScaleVal: document.getElementById('stickerScaleVal'),
    stickerRotateSlider: document.getElementById('stickerRotateSlider'),
    stickerRotateVal: document.getElementById('stickerRotateVal'),
    stickerCategoryPills: document.getElementById('stickerCategoryPills'),
    stickerGrid: document.getElementById('stickerGrid'),

    toastRegion: document.getElementById('toastRegion'),
  };

  function uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    els.toastRegion.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2600);
  }

  function cloneStickers(list) {
    return list.map((s) => ({ ...s }));
  }

  function pushHistory() {
    state.history.push(cloneStickers(state.placedStickers));
    if (state.history.length > 30) {
      state.history.shift();
    }
    els.undoBtn.disabled = state.history.length === 0;
  }

  function undoStickers() {
    if (state.history.length === 0) return;
    state.placedStickers = state.history.pop();
    if (!state.placedStickers.some((s) => s.id === state.selectedStickerId)) {
      state.selectedStickerId = null;
    }
    els.undoBtn.disabled = state.history.length === 0;
    syncStickerInspector();
    scheduleCanvasRender();
  }

  function requestCanvasRender() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      if (els.decorateView.open) {
        drawEditorCanvas();
      } else if (els.printedPaperSheet.classList.contains('is-ejected')) {
        clearTimeout(printRefreshTimer);
        printRefreshTimer = setTimeout(refreshPrint, 150);
      }
    });
  }

  function scheduleCanvasRender() {
    requestCanvasRender();
  }

  function drawEditorCanvas() {
    const layout = LAYOUTS[state.layoutId] || LAYOUTS.single;
    const canvas = els.editorCanvas;
    if (canvas.width !== layout.width || canvas.height !== layout.height) {
      canvas.width = layout.width;
      canvas.height = layout.height;
    }
    const ctx = canvas.getContext('2d');
    renderComposition(ctx, state, stickerImageMap, { includeSelection: true });
  }

  function syncViewfinder() {
    const [slot] = getLayoutSlots(state.layoutId);
    els.viewfinderShell.style.aspectRatio = `${slot.w} / ${slot.h}`;
  }

  /* ---------------- Thermal Printer Ejection Animation ---------------- */

  function triggerPrintAnimation(customDataUrl = null) {
    clearTimeout(printRefreshTimer);
    const dataUrl = customDataUrl || renderCleanExportCanvas().toDataURL('image/png');
    els.printedPreviewImg.src = dataUrl;

    // Reset sheet above slot before sliding down
    els.printedPaperSheet.hidden = false;
    els.printedPaperSheet.classList.remove('is-ejected');

    void els.printedPaperSheet.offsetWidth;
    sfx.print();

    requestAnimationFrame(() => {
      els.printedPaperSheet.classList.add('is-ejected');
    });
  }

  function dismissPrintSheet() {
    els.printedPaperSheet.classList.remove('is-ejected');
    setTimeout(() => {
      if (!els.printedPaperSheet.classList.contains('is-ejected')) {
        els.printedPaperSheet.hidden = true;
      }
    }, 350);
  }

  /* ---------------- Camera & Photo Loading ---------------- */

  function isMobileCameraDevice() {
    // iPadOS can identify itself as a Mac when requesting desktop sites.
    return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  async function requestCamera(facingMode) {
    return navigator.mediaDevices.getUserMedia({
      video: { facingMode, width: { ideal: 1280 }, height: { ideal: 960 } },
      audio: false,
    });
  }

  async function startCamera(target = state.facingMode) {
    if (cameraStarting || state.isCountingDown) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showCameraFallback(
        'Live camera needs HTTPS or localhost',
        'No worries! You can upload your own photos or click Demo ✨ to test the camera & printer right away.'
      );
      return;
    }

    cameraStarting = true;
    els.switchCameraBtn.disabled = true;
    try {
      // Release the old lens before opening another one on mobile.
      mediaStream?.getTracks().forEach((track) => track.stop());
      mediaStream = null;
      els.cameraVideo.srcObject = null;
      const switching = target !== state.facingMode;
      let requested = target;
      try {
        mediaStream = await requestCamera(switching ? { exact: target } : target);
      } catch (error) {
        if (!switching || error.name === 'NotAllowedError') throw error;
        requested = state.facingMode;
        mediaStream = await requestCamera(requested);
      }
      const actual = mediaStream.getVideoTracks()[0].getSettings?.().facingMode;
      state.facingMode = (actual === 'user' || actual === 'environment') ? actual : requested;
      const next = state.facingMode === 'user' ? 'back' : 'front';
      els.switchCameraLabel.textContent = next.toUpperCase() + ' CAM';
      els.switchCameraBtn.setAttribute('aria-label', 'Switch to ' + next + ' camera');
      els.cameraVideo.srcObject = mediaStream;
      els.cameraFallback.hidden = true;
      applyVideoFilterAndMirror();
      if (switching && state.facingMode !== target) {
        showToast('The other camera is unavailable. Keeping the current camera.');
      }
    } catch (err) {
      const cameraErrors = {
        NotAllowedError: [
          'Camera permission paused',
          'Allow camera access in your browser settings, then try again.'
        ],
        PermissionDeniedError: [
          'Camera permission paused',
          'Allow camera access in your browser settings, then try again.'
        ],
        NotFoundError: [
          'No camera detected',
          'Check that a camera is available on this device, then retry.'
        ],
        NotReadableError: [
          'Camera is already in use',
          'Close other apps using the camera, such as Camera, Zoom, Teams, or OBS, then retry.'
        ],
        OverconstrainedError: [
          'Camera settings unavailable',
          'Try another camera or check your camera settings, then retry.'
        ],
        SecurityError: [
          'Camera blocked by browser settings',
          'Allow camera access for this site in your browser and device settings, then retry.'
        ],
      };
      const errorName = err && err.name;
      const cameraError = cameraErrors[errorName] || [
        `Unable to start camera${errorName ? ` (${errorName})` : ''}`,
        'Check that your camera is connected and not being used by another app, then retry.'
      ];
      if (!cameraErrors[errorName]) {
        console.error('Unable to start camera:', err);
      }
      showCameraFallback(cameraError[0], cameraError[1]);
    } finally {
      cameraStarting = false;
      els.switchCameraBtn.disabled = !mediaStream;
    }
  }

  function showCameraFallback(title, desc) {
    els.fallbackTitle.textContent = title;
    els.fallbackDesc.textContent = desc;
    els.cameraFallback.hidden = false;
  }

  function applyVideoFilterAndMirror() {
    const filterDef = PHOTO_FILTERS.find((f) => f.id === state.filterId) || PHOTO_FILTERS[0];
    els.cameraVideo.style.filter = filterDef.css;
    const mirrored = state.mirrorByFacing[state.facingMode];
    els.cameraVideo.classList.toggle('is-mirrored', mirrored);
    els.mirrorBtn.classList.toggle('is-active', mirrored);
    els.mirrorBtn.setAttribute('aria-pressed', String(mirrored));
  }

  function loadImageElement(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  function triggerFlash() {
    els.flashOverlay.classList.remove('is-flashing');
    void els.flashOverlay.offsetWidth;
    els.flashOverlay.classList.add('is-flashing');
  }

  async function captureFromCamera() {
    if (state.isCountingDown) return;

    if (!mediaStream || els.cameraVideo.readyState < 2) {
      showToast('Camera is not ready yet. Try Upload instead.');
      return;
    }

    if (state.timerSeconds > 0) {
      state.isCountingDown = true;
      els.shutterBtn.disabled = true;
      els.switchCameraBtn.disabled = true;
      els.countdownOverlay.hidden = false;

      for (let sec = state.timerSeconds; sec >= 1; sec--) {
        els.countdownNumber.textContent = String(sec);
        els.countdownNumber.style.animation = 'none';
        void els.countdownNumber.offsetWidth;
        els.countdownNumber.style.animation = '';
        sfx.beep(sec);
        await new Promise((r) => setTimeout(r, 900));
      }

      els.countdownOverlay.hidden = true;
      els.shutterBtn.disabled = false;
      els.switchCameraBtn.disabled = false;
      state.isCountingDown = false;
    }

    const video = els.cameraVideo;
    const vw = video.videoWidth || 1280;
    const vh = video.videoHeight || 960;
    const cap = document.createElement('canvas');
    cap.width = vw;
    cap.height = vh;
    const ctx = cap.getContext('2d');

    if (state.mirrorByFacing[state.facingMode]) {
      ctx.translate(vw, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0, vw, vh);

    sfx.shutter();
    triggerFlash();

    const src = cap.toDataURL('image/png');
    const img = await loadImageElement(src);
    setPhotoInSlot(state.activeSlot, { src, img });
  }

  async function setPhotoInSlot(slotIndex, photoObj) {
    state.photos[slotIndex] = photoObj;
    const total = LAYOUTS[state.layoutId].count;
    const nextEmpty = state.photos.findIndex((p) => !p);

    if (nextEmpty !== -1) {
      state.activeSlot = nextEmpty;
      updateStageHeader();
      showToast(`Shot ${slotIndex + 1} captured! Ready for shot ${nextEmpty + 1} ♡`);
    } else {
      state.activeSlot = Math.min(slotIndex, total - 1);
      updateStageHeader();
      const printedUrl = saveCurrentToGallery();
      triggerPrintAnimation(printedUrl);
      showToast('Tap the print to preview and edit ♡');
    }
    scheduleCanvasRender();
  }

  async function handlePhotoFiles(files) {
    const imageFiles = Array.from(files).filter((f) => f.type.startsWith('image/'));
    if (imageFiles.length === 0) return;

    let slot = state.activeSlot;
    const total = LAYOUTS[state.layoutId].count;

    for (const file of imageFiles) {
      if (slot >= total) break;
      const src = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const img = await loadImageElement(src);
      state.photos[slot] = { src, img };
      slot++;
    }

    sfx.shutter();
    const nextEmpty = state.photos.findIndex((p) => !p);
    if (nextEmpty !== -1) {
      state.activeSlot = nextEmpty;
      updateStageHeader();
      showToast(`Photo added! Snap or upload slot ${nextEmpty + 1}`);
    } else {
      updateStageHeader();
      const printedUrl = saveCurrentToGallery();
      triggerPrintAnimation(printedUrl);
      showToast('Tap the print to preview and edit ♡');
    }
    scheduleCanvasRender();
  }

  async function fillDemoPhotos() {
    const total = LAYOUTS[state.layoutId].count;
    const palettes = [
      { bg1: '#FFE2EF', bg2: '#FFF5CC', hair: '#4B324E', shirt: '#E36F55', pose: 'wink' },
      { bg1: '#E2F6FF', bg2: '#FFE7F4', hair: '#5A3A47', shirt: '#4E7B6E', pose: 'happy' },
      { bg1: '#EFE2FF', bg2: '#FFE5EC', hair: '#3F2D49', shirt: '#E8A838', pose: 'sparkle' },
      { bg1: '#FFF0D6', bg2: '#E2FCE9', hair: '#4B324E', shirt: '#E36F55', pose: 'heart' },
    ];

    for (let i = 0; i < total; i++) {
      const p = palettes[i % palettes.length];
      const c = document.createElement('canvas');
      c.width = 960;
      c.height = 720;
      const ctx = c.getContext('2d');

      const grad = ctx.createLinearGradient(0, 0, 960, 720);
      grad.addColorStop(0, p.bg1);
      grad.addColorStop(1, p.bg2);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 960, 720);

      // Soft bokeh circles
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      [
        [140, 140, 56],
        [810, 160, 74],
        [760, 580, 48],
        [190, 540, 62],
      ].forEach(([bx, by, br]) => {
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      });

      // Cute character bust
      ctx.fillStyle = p.shirt;
      ctx.beginPath();
      ctx.ellipse(480, 690, 210, 175, 0, Math.PI, Math.PI * 2);
      ctx.fill();

      // Hair back
      ctx.fillStyle = p.hair;
      ctx.beginPath();
      ctx.arc(480, 345, 165, 0, Math.PI * 2);
      ctx.fill();

      // Face
      ctx.fillStyle = '#FFE7DC';
      ctx.beginPath();
      ctx.ellipse(480, 375, 132, 142, 0, 0, Math.PI * 2);
      ctx.fill();

      // Bangs
      ctx.fillStyle = p.hair;
      ctx.beginPath();
      ctx.arc(480, 325, 138, Math.PI * 1.04, Math.PI * 1.96);
      ctx.fill();

      // Blush
      ctx.fillStyle = 'rgba(227, 111, 85, 0.5)';
      ctx.beginPath();
      ctx.ellipse(398, 408, 28, 16, 0, 0, Math.PI * 2);
      ctx.ellipse(562, 408, 28, 16, 0, 0, Math.PI * 2);
      ctx.fill();

      // Eyes
      ctx.strokeStyle = '#2D241E';
      ctx.fillStyle = '#2D241E';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';

      if (p.pose === 'wink') {
        ctx.beginPath();
        ctx.arc(425, 375, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(516, 378);
        ctx.quadraticCurveTo(536, 358, 556, 378);
        ctx.stroke();
      } else if (p.pose === 'happy') {
        ctx.beginPath();
        ctx.moveTo(406, 378);
        ctx.quadraticCurveTo(426, 356, 446, 378);
        ctx.moveTo(514, 378);
        ctx.quadraticCurveTo(534, 356, 554, 378);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(426, 375, 13, 0, Math.PI * 2);
        ctx.arc(534, 375, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(421, 370, 4.5, 0, Math.PI * 2);
        ctx.arc(529, 370, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Smile
      ctx.strokeStyle = '#2D241E';
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.moveTo(458, 430);
      ctx.quadraticCurveTo(480, 452, 502, 430);
      ctx.stroke();

      // Cute hair clip
      ctx.fillStyle = '#E8A838';
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(560, 278, 44, 18, 9);
      } else {
        ctx.rect(560, 278, 44, 18);
      }
      ctx.fill();

      const src = c.toDataURL('image/png');
      const img = await loadImageElement(src);
      state.photos[i] = { src, img };
    }

    sfx.shutter();
    triggerFlash();
    updateStageHeader();
    const printedUrl = saveCurrentToGallery();
    triggerPrintAnimation(printedUrl);
    scheduleCanvasRender();
    showToast('Tap the print to preview and edit ♡');
  }

  /* ---------------- Mode, Layout & Header ---------------- */

  function setupToolsDrawer() {
    document.querySelector('.camera-body').append(els.toolsDrawer);

    function setOpen(open) {
      els.toolsDrawer.inert = !open;
      els.toolsToggle.setAttribute('aria-expanded', String(open));
    }
    els.toolsToggle.addEventListener('click', () => setOpen(els.toolsDrawer.inert));
    els.toolsDrawer.addEventListener('transitionend', (event) => {
      if (event.target !== els.toolsDrawer || event.propertyName !== 'max-height' ||
          els.toolsDrawer.inert || els.decorateView.open) return;
      // Reveal the panel without scrolling the toggle behind the sticky header.
      const bottom = els.toolsDrawer.getBoundingClientRect().bottom;
      const top = els.toolsToggle.getBoundingClientRect().top;
      const header = document.querySelector('.topbar').getBoundingClientRect().bottom;
      const distance = Math.min(bottom - window.innerHeight + 12, top - header - 12);
      if (distance > 0) {
        window.scrollBy({
          top: distance,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        });
      }
    });
    els.studio.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !els.toolsDrawer.inert) {
        setOpen(false);
        els.toolsToggle.focus();
      }
    });
  }

  function openEditor() {
    if (els.decorateView.open || state.isCountingDown) return;
    // Keep the same controls and event listeners available inside the modal.
    els.decorateView.append(els.sidebar, els.toastRegion);
    drawEditorCanvas();
    els.decorateView.showModal();
    els.decorateView.scrollTop = 0;
  }

  function closeEditor() {
    els.decorateView.close();
    els.toolsDrawer.append(els.sidebar);
    document.body.append(els.toastRegion);
    syncViewfinder();
    applyVideoFilterAndMirror();
    updateStageHeader();
    refreshPrint();
  }

  function refreshPrint() {
    if (els.printedPaperSheet.hidden || els.decorateView.open) return;
    els.printedPreviewImg.src = renderCleanExportCanvas().toDataURL('image/png');
  }

  function syncLayoutDialVisuals(layoutId) {
    const angles = {
      single: 0,
      strip4: 90,
      grid4: 180,
      duo: 270,
    };
    if (els.layoutDialNeedle) {
      els.layoutDialNeedle.style.transform = `rotate(${angles[layoutId] ?? 0}deg)`;
    }
    els.dialLayoutBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.dialLayout === layoutId);
    });
  }

  function setLayout(layoutId) {
    if (!LAYOUTS[layoutId] || state.layoutId === layoutId) return;
    const prevPhotos = state.photos.filter(Boolean);
    const count = LAYOUTS[layoutId].count;
    if (!els.printedPaperSheet.hidden) dismissPrintSheet();
    state.layoutId = layoutId;
    state.photos = Array.from({ length: count }, (_, i) => prevPhotos[i] || null);
    state.activeSlot = Math.max(0, state.photos.findIndex((p) => !p));

    els.layoutBtns.forEach((btn) => {
      const active = btn.dataset.layout === layoutId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    syncLayoutDialVisuals(layoutId);
    syncViewfinder();
    sfx.pop();
    updateStageHeader();
    scheduleCanvasRender();
  }

  function updateStageHeader() {
    const total = LAYOUTS[state.layoutId].count;
    const filled = state.photos.filter(Boolean).length;

    els.stageStatusText.textContent = total === 1
      ? 'Ready to snap!'
      : `Slot ${state.activeSlot + 1} of ${total} (${filled} filled)`;

    els.slotThumbs.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slot-thumb';
      if (i === state.activeSlot) btn.classList.add('is-current');
      if (state.photos[i]) btn.classList.add('is-filled');
      btn.title = state.photos[i] ? `Slot ${i + 1} (click to retake)` : `Select slot ${i + 1}`;

      if (state.photos[i]) {
        const img = document.createElement('img');
        img.src = state.photos[i].src;
        img.alt = `Captured photo ${i + 1}`;
        btn.appendChild(img);
      } else {
        btn.textContent = String(i + 1);
      }

      const badge = document.createElement('span');
      badge.className = 'slot-badge';
      badge.textContent = String(i + 1);
      btn.appendChild(badge);

      btn.addEventListener('click', () => {
        state.activeSlot = i;
        updateStageHeader();
      });

      els.slotThumbs.appendChild(btn);
    }
  }

  function syncSoundControls() {
    sfx.enabled = state.soundEnabled;
    els.soundToggleBtn.setAttribute('aria-pressed', String(state.soundEnabled));
    els.soundIcon.textContent = state.soundEnabled ? '🔊' : '🔇';
    els.cameraSoundSwitch.classList.toggle('is-on', state.soundEnabled);
    els.cameraSoundSwitch.setAttribute('aria-pressed', String(state.soundEnabled));
  }

  /* ---------------- Frames, Filters & Stickers UI ---------------- */

  function switchSidebarTab(tab) {
    const isFrames = tab === 'frames';
    els.tabFrames.classList.toggle('is-active', isFrames);
    els.tabFrames.setAttribute('aria-selected', String(isFrames));
    els.tabStickers.classList.toggle('is-active', !isFrames);
    els.tabStickers.setAttribute('aria-selected', String(!isFrames));
    els.panelFrames.hidden = !isFrames;
    els.panelStickers.hidden = isFrames;
  }

  function renderFilterPills() {
    els.filterPills.innerHTML = '';
    PHOTO_FILTERS.forEach((filter) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mini-pill${state.filterId === filter.id ? ' is-active' : ''}`;
      btn.textContent = filter.name;
      btn.addEventListener('click', () => {
        state.filterId = filter.id;
        renderFilterPills();
        applyVideoFilterAndMirror();
        scheduleCanvasRender();
      });
      els.filterPills.appendChild(btn);
    });
  }

  function renderFrameGrid() {
    els.frameGrid.innerHTML = '';
    FRAMES.forEach((frame) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `frame-card${state.frameId === frame.id ? ' is-active' : ''}`;
      btn.innerHTML = `
        <div class="frame-preview-swatch" style="background:${frame.swatchBg}">${frame.icon}</div>
        <span class="frame-card-name">${frame.name}</span>
      `;
      btn.addEventListener('click', () => {
        state.frameId = frame.id;
        renderFrameGrid();
        scheduleCanvasRender();
        sfx.pop();
      });
      els.frameGrid.appendChild(btn);
    });
  }

  function renderStickerCategoryPills() {
    els.stickerCategoryPills.innerHTML = '';
    STICKER_CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mini-pill${state.stickerCategory === cat.id ? ' is-active' : ''}`;
      const countSuffix =
        cat.id === 'custom' && state.customStickers.length > 0 ? ` (${state.customStickers.length})` : '';
      btn.textContent = `${cat.label}${countSuffix}`;
      btn.addEventListener('click', () => {
        state.stickerCategory = cat.id;
        renderStickerCategoryPills();
        renderStickerGrid();
      });
      els.stickerCategoryPills.appendChild(btn);
    });
  }

  function getAllVisibleStickers() {
    const custom = state.customStickers.map((s) => ({ ...s, category: 'custom', isCustom: true }));
    const all = [...custom, ...BUILTIN_STICKERS];
    if (state.stickerCategory === 'all') return all;
    return all.filter((s) => s.category === state.stickerCategory);
  }

  function renderStickerGrid() {
    els.stickerGrid.innerHTML = '';
    const items = getAllVisibleStickers();

    if (items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'sticker-empty';
      empty.textContent =
        state.stickerCategory === 'custom'
          ? 'No uploaded stickers yet! Drop or upload your own PNG/WebP/SVG stickers above ♡'
          : 'No stickers in this category.';
      els.stickerGrid.appendChild(empty);
      return;
    }

    items.forEach((sticker) => {
      const tile = document.createElement('div');
      tile.className = 'sticker-tile';
      tile.setAttribute('role', 'button');
      tile.setAttribute('tabindex', '0');
      tile.setAttribute('aria-label', `Add ${sticker.name} sticker`);
      tile.draggable = true;

      const img = document.createElement('img');
      img.src = sticker.src;
      img.alt = sticker.name;
      tile.appendChild(img);

      if (sticker.isCustom) {
        const tag = document.createElement('span');
        tag.className = 'custom-tag';
        tag.textContent = 'MINE';
        tile.appendChild(tag);

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'sticker-delete-btn';
        delBtn.title = `Remove ${sticker.name}`;
        delBtn.setAttribute('aria-label', `Delete uploaded sticker ${sticker.name}`);
        delBtn.textContent = '×';
        delBtn.addEventListener('click', async (e) => {
          e.stopPropagation();
          await deleteCustomSticker(sticker.id);
          state.customStickers = state.customStickers.filter((c) => c.id !== sticker.id);
          renderStickerCategoryPills();
          renderStickerGrid();
          showToast(`Removed "${sticker.name}"`);
        });
        tile.appendChild(delBtn);
      }

      tile.addEventListener('click', () => {
        addStickerToCanvas(sticker.src);
      });

      tile.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          addStickerToCanvas(sticker.src);
        }
      });

      tile.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('application/x-sugarsnap-sticker', sticker.src);
        e.dataTransfer.effectAllowed = 'copy';
      });

      els.stickerGrid.appendChild(tile);
    });
  }

  async function handleStickerUploadFiles(files) {
    const validFiles = Array.from(files).filter((f) => f.type.startsWith('image/'));
    if (validFiles.length === 0) {
      showToast('Please choose image files (PNG, WebP, SVG, GIF, or JPG)');
      return;
    }

    const removeWhiteBg = els.removeWhiteBgCheckbox.checked;
    let added = 0;

    for (const file of validFiles) {
      try {
        const src = await processUploadedStickerFile(file, { removeWhiteBg });
        await loadStickerImage(src).then((img) => stickerImageMap.set(src, img));
        const cleanName = file.name.replace(/\.[^.]+$/, '') || 'Custom Sticker';
        const customItem = {
          id: uid('custom'),
          name: cleanName,
          src,
          createdAt: Date.now() + added,
        };
        await saveCustomSticker(customItem);
        state.customStickers.unshift(customItem);
        added++;
      } catch {
        showToast(`Could not load "${file.name}"`);
      }
    }

    if (added > 0) {
      sfx.pop();
      renderStickerCategoryPills();
      renderStickerGrid();
      showToast(
        added === 1
          ? 'Custom sticker uploaded! Click or drag it onto your photo ♡'
          : `${added} custom stickers uploaded! ♡`
      );
    }
  }

  /* ---------------- Interactive Canvas Sticker Editor ---------------- */

  async function ensureStickerLoaded(src) {
    if (!stickerImageMap.has(src)) {
      const img = await loadStickerImage(src);
      stickerImageMap.set(src, img);
    }
    return stickerImageMap.get(src);
  }

  async function addStickerToCanvas(src, dropPos = null) {
    await ensureStickerLoaded(src);

    if (!els.decorateView.open) {
      openEditor();
      showToast('Sticker added! Snap or upload photos anytime ♡');
    }

    const layout = LAYOUTS[state.layoutId] || LAYOUTS.single;
    const count = state.placedStickers.length;
    const angle = count * 2.15;
    const radius = count === 0 ? 0 : Math.min(layout.width, layout.height) * 0.2;
    const offsetX = Math.cos(angle) * radius;
    const offsetY = Math.sin(angle) * radius;

    const newSticker = {
      id: uid('st'),
      src,
      x: dropPos ? dropPos.x : layout.width / 2 + offsetX,
      y: dropPos ? dropPos.y : layout.height / 2 + offsetY,
      baseSize: Math.round(Math.min(layout.width, layout.height) * 0.22),
      scale: 1,
      rotation: 0,
      flipX: false,
    };

    pushHistory();
    state.placedStickers.push(newSticker);
    state.selectedStickerId = newSticker.id;
    sfx.pop();
    syncStickerInspector();
    scheduleCanvasRender();
  }

  function getSelectedSticker() {
    return state.placedStickers.find((s) => s.id === state.selectedStickerId) || null;
  }

  function syncStickerInspector() {
    const st = getSelectedSticker();
    const hasSelection = Boolean(st);
    els.stickerInspector.hidden = !hasSelection;
    els.stickerQuickbar.hidden = !hasSelection;
    if (!st) return;

    els.stickerScaleSlider.value = String(st.scale);
    els.stickerScaleVal.textContent = `${Math.round(st.scale * 100)}%`;
    els.stickerRotateSlider.value = String(Math.round(st.rotation));
    els.stickerRotateVal.textContent = `${Math.round(st.rotation)}°`;
  }

  function getCanvasPoint(clientX, clientY) {
    const canvas = els.editorCanvas;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  function toStickerLocal(st, px, py) {
    const dx = px - st.x;
    const dy = py - st.y;
    const rad = (-st.rotation * Math.PI) / 180;
    return {
      lx: dx * Math.cos(rad) - dy * Math.sin(rad),
      ly: dx * Math.sin(rad) + dy * Math.cos(rad),
    };
  }

  function getStickerDimensions(st) {
    const img = stickerImageMap.get(st.src);
    const drawW = st.baseSize * st.scale;
    const aspect = img ? (img.naturalHeight || 1) / (img.naturalWidth || 1) : 1;
    const drawH = drawW * aspect;
    return { drawW, drawH };
  }

  function hitTestCanvas(px, py) {
    const selected = getSelectedSticker();
    if (selected) {
      const { drawW, drawH } = getStickerDimensions(selected);
      const pad = 10;
      const halfW = drawW / 2 + pad;
      const halfH = drawH / 2 + pad;
      const { lx, ly } = toStickerLocal(selected, px, py);

      // Rotate handle
      if (Math.hypot(lx, ly - (-halfH - 32)) <= 20) {
        return { type: 'rotate', sticker: selected };
      }
      // Resize handle
      if (Math.hypot(lx - halfW, ly - halfH) <= 20) {
        return { type: 'resize', sticker: selected };
      }
    }

    for (let i = state.placedStickers.length - 1; i >= 0; i--) {
      const st = state.placedStickers[i];
      const { drawW, drawH } = getStickerDimensions(st);
      const pad = 10;
      const { lx, ly } = toStickerLocal(st, px, py);
      if (Math.abs(lx) <= drawW / 2 + pad && Math.abs(ly) <= drawH / 2 + pad) {
        return { type: 'move', sticker: st };
      }
    }
    return null;
  }

  function onCanvasPointerDown(e) {
    const pt = getCanvasPoint(e.clientX, e.clientY);
    const hit = hitTestCanvas(pt.x, pt.y);

    if (!hit) {
      if (state.selectedStickerId !== null) {
        state.selectedStickerId = null;
        syncStickerInspector();
        scheduleCanvasRender();
      }
      return;
    }

    e.preventDefault();
    els.editorCanvas.setPointerCapture(e.pointerId);
    els.editorCanvas.focus({ preventScroll: true });

    const st = hit.sticker;
    state.selectedStickerId = st.id;
    syncStickerInspector();

    const snapshotBefore = cloneStickers(state.placedStickers);
    const { drawW, drawH } = getStickerDimensions(st);

    dragInteraction = {
      mode: hit.type,
      stickerId: st.id,
      startX: pt.x,
      startY: pt.y,
      origX: st.x,
      origY: st.y,
      origScale: st.scale,
      origDist: Math.max(20, Math.hypot(pt.x - st.x, pt.y - st.y)),
      baseDiag: Math.max(40, Math.hypot(drawW / 2, drawH / 2)),
      snapshotBefore,
      changed: false,
    };

    scheduleCanvasRender();
  }

  function onCanvasPointerMove(e) {
    const pt = getCanvasPoint(e.clientX, e.clientY);

    if (!dragInteraction) {
      const hit = hitTestCanvas(pt.x, pt.y);
      if (!hit) {
        els.editorCanvas.style.cursor = 'default';
      } else if (hit.type === 'rotate') {
        els.editorCanvas.style.cursor = 'crosshair';
      } else if (hit.type === 'resize') {
        els.editorCanvas.style.cursor = 'nwse-resize';
      } else {
        els.editorCanvas.style.cursor = 'grab';
      }
      return;
    }

    const st = state.placedStickers.find((s) => s.id === dragInteraction.stickerId);
    if (!st) return;

    dragInteraction.changed = true;

    if (dragInteraction.mode === 'move') {
      els.editorCanvas.style.cursor = 'grabbing';
      st.x = dragInteraction.origX + (pt.x - dragInteraction.startX);
      st.y = dragInteraction.origY + (pt.y - dragInteraction.startY);
    } else if (dragInteraction.mode === 'rotate') {
      const angleRad = Math.atan2(pt.y - st.y, pt.x - st.x);
      let deg = (angleRad * 180) / Math.PI + 90;
      if (deg > 180) deg -= 360;
      if (deg < -180) deg += 360;
      st.rotation = Math.round(deg);
      syncStickerInspector();
    } else if (dragInteraction.mode === 'resize') {
      const dist = Math.hypot(pt.x - st.x, pt.y - st.y);
      const ratio = dist / dragInteraction.origDist;
      st.scale = Math.max(0.25, Math.min(2.8, dragInteraction.origScale * ratio));
      syncStickerInspector();
    }

    scheduleCanvasRender();
  }

  function onCanvasPointerUp(e) {
    if (!dragInteraction) return;
    if (dragInteraction.changed) {
      state.history.push(dragInteraction.snapshotBefore);
      if (state.history.length > 30) state.history.shift();
      els.undoBtn.disabled = state.history.length === 0;
    }
    dragInteraction = null;
    els.editorCanvas.style.cursor = 'default';
    if (els.editorCanvas.hasPointerCapture(e.pointerId)) {
      els.editorCanvas.releasePointerCapture(e.pointerId);
    }
  }

  function handleQuickbarAction(action) {
    const idx = state.placedStickers.findIndex((s) => s.id === state.selectedStickerId);
    if (idx === -1) return;
    const st = state.placedStickers[idx];
    pushHistory();

    if (action === 'flip') {
      st.flipX = !st.flipX;
    } else if (action === 'front') {
      if (idx < state.placedStickers.length - 1) {
        state.placedStickers.splice(idx, 1);
        state.placedStickers.push(st);
      }
    } else if (action === 'back') {
      if (idx > 0) {
        state.placedStickers.splice(idx, 1);
        state.placedStickers.unshift(st);
      }
    } else if (action === 'duplicate') {
      const copy = { ...st, id: uid('st'), x: st.x + 28, y: st.y + 28 };
      state.placedStickers.push(copy);
      state.selectedStickerId = copy.id;
      syncStickerInspector();
    } else if (action === 'delete') {
      state.placedStickers.splice(idx, 1);
      state.selectedStickerId = null;
      syncStickerInspector();
    }

    sfx.pop();
    scheduleCanvasRender();
  }

  /* ---------------- Export & Session Gallery ---------------- */

  function renderCleanExportCanvas() {
    const layout = LAYOUTS[state.layoutId] || LAYOUTS.single;
    const out = document.createElement('canvas');
    out.width = layout.width;
    out.height = layout.height;
    const ctx = out.getContext('2d');
    renderComposition(ctx, state, stickerImageMap, { includeSelection: false });
    return out;
  }

  function saveCurrentToGallery() {
    const out = renderCleanExportCanvas();
    const dataUrl = out.toDataURL('image/png');
    const snap = {
      id: uid('snap'),
      dataUrl,
      layoutId: state.layoutId,
      frameId: state.frameId,
      frameColor: state.frameColor,
      filterId: state.filterId,
      caption: state.caption,
      showDate: state.showDate,
      photos: [...state.photos],
      placedStickers: cloneStickers(state.placedStickers),
    };
    state.gallery.unshift(snap);
    renderGallery();
    return dataUrl;
  }

  function renderGallery() {
    els.galleryCount.textContent = String(state.gallery.length);
    els.galleryStrip.innerHTML = '';

    if (state.gallery.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'gallery-empty';
      empty.textContent = 'Snap a photo to load film ♡';
      els.galleryStrip.appendChild(empty);
      return;
    }

    state.gallery.forEach((snap) => {
      const card = document.createElement('div');
      card.className = 'gallery-item';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.title = 'Click to reload into editor';

      const img = document.createElement('img');
      img.src = snap.dataUrl;
      img.alt = 'Saved photobooth snap';
      card.appendChild(img);

      const dl = document.createElement('button');
      dl.type = 'button';
      dl.className = 'gallery-dl';
      dl.textContent = '⬇';
      dl.title = 'Save or share this snap';
      dl.addEventListener('click', async (e) => {
        e.stopPropagation();
        await saveOrShareImage(snap.dataUrl, `sugarsnap-${snap.id}.png`);
      });
      card.appendChild(dl);

      const restore = () => {
        state.layoutId = snap.layoutId;
        state.activeSlot = 0;
        state.frameId = snap.frameId;
        state.frameColor = snap.frameColor;
        state.filterId = snap.filterId;
        state.caption = snap.caption;
        state.showDate = snap.showDate;
        state.photos = [...snap.photos];
        state.placedStickers = cloneStickers(snap.placedStickers);
        state.selectedStickerId = null;

        els.frameCaptionInput.value = state.caption;
        els.showDateCheckbox.checked = state.showDate;
        els.layoutBtns.forEach((b) => {
          const act = b.dataset.layout === state.layoutId;
          b.classList.toggle('is-active', act);
          b.setAttribute('aria-pressed', String(act));
        });
        syncLayoutDialVisuals(state.layoutId);
        renderFilterPills();
        renderFrameGrid();
        syncStickerInspector();
        setGalleryOpen(false);
        els.galleryToggleBtn.focus();
        openEditor();
        scheduleCanvasRender();
        showToast('Snap restored to editor! ♡');
      };

      card.addEventListener('click', restore);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          restore();
        }
      });

      els.galleryStrip.appendChild(card);
    });
  }

  function setGalleryOpen(isOpen) {
    if (isOpen && !els.gallerySection.open) {
      els.gallerySection.showModal();
    } else if (!isOpen && els.gallerySection.open) {
      els.gallerySection.close();
    }

    els.galleryToggleBtn.setAttribute('aria-expanded', String(els.gallerySection.open));
    els.galleryToggleBtn.title = els.gallerySection.open ? 'Hide recent snaps' : 'Show recent snaps';
  }

  function triggerDownload(dataUrl, filename) {
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function createPngFile(dataUrl, filename) {
    const [metadata, encodedData] = dataUrl.split(',', 2);
    const mimeMatch = metadata.match(/^data:(image\/png);base64$/);
    if (!mimeMatch || !encodedData) {
      throw new Error('Expected a base64-encoded PNG data URL.');
    }

    const binary = atob(encodedData);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new File([bytes], filename, { type: mimeMatch[1] });
  }

  async function saveOrShareImage(dataUrl, filename) {
    if (
      typeof File !== 'undefined' &&
      typeof navigator.share === 'function' &&
      typeof navigator.canShare === 'function'
    ) {
      try {
        const file = createPngFile(dataUrl, filename);
        if (navigator.canShare({ files: [file] })) {
          showToast('Choose “Save Image” in the share sheet to add it to Photos.');
          await navigator.share({ files: [file], title: 'SugarSnap photo' });
          showToast('Share complete. If you chose Save Image, check Photos. ♡');
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') {
          showToast('Sharing cancelled. Your snap is still in Recent Snaps.');
          return;
        }
        console.error('Unable to share photobooth image:', err);
        showToast('Sharing failed; downloading the PNG to Files instead.');
        triggerDownload(dataUrl, filename);
        return;
      }
    }

    triggerDownload(dataUrl, filename);
    showToast('Downloaded to Files. Use Share → Save Image to add it to Photos.');
  }

  async function downloadComposition() {
    const dataUrl = saveCurrentToGallery();
    triggerPrintAnimation(dataUrl);
    const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');
    await saveOrShareImage(dataUrl, `sugarsnap-${stamp}.png`);
  }

  async function copyCompositionToClipboard() {
    if (!navigator.clipboard || typeof ClipboardItem === 'undefined') {
      showToast('Clipboard image copy is unavailable in this browser — use Save to Photos!');
      return;
    }
    const out = renderCleanExportCanvas();
    out.toBlob(async (blob) => {
      if (!blob) return;
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        sfx.pop();
        showToast('Copied image to clipboard! ♡');
      } catch {
        showToast('Could not copy to clipboard — try Save to Photos!');
      }
    }, 'image/png');
  }

  /* ---------------- Wire Events & Init ---------------- */

  function setupDragAndDropZones() {
    // Drop photos onto viewfinder
    ['dragenter', 'dragover'].forEach((ev) => {
      els.viewfinderShell.addEventListener(ev, (e) => {
        e.preventDefault();
        els.viewfinderShell.classList.add('is-dragover');
      });
    });
    ['dragleave', 'drop'].forEach((ev) => {
      els.viewfinderShell.addEventListener(ev, (e) => {
        e.preventDefault();
        els.viewfinderShell.classList.remove('is-dragover');
      });
    });
    els.viewfinderShell.addEventListener('drop', (e) => {
      if (e.dataTransfer?.files?.length) {
        handlePhotoFiles(e.dataTransfer.files);
      }
    });

    // Drop stickers or files onto editor canvas
    ['dragenter', 'dragover'].forEach((ev) => {
      els.editorCanvasWrap.addEventListener(ev, (e) => {
        e.preventDefault();
        els.editorCanvasWrap.classList.add('is-dragover');
      });
    });
    ['dragleave', 'drop'].forEach((ev) => {
      els.editorCanvasWrap.addEventListener(ev, (e) => {
        e.preventDefault();
        els.editorCanvasWrap.classList.remove('is-dragover');
      });
    });
    els.editorCanvasWrap.addEventListener('drop', (e) => {
      const stickerSrc = e.dataTransfer?.getData('application/x-sugarsnap-sticker');
      if (stickerSrc) {
        const pt = getCanvasPoint(e.clientX, e.clientY);
        addStickerToCanvas(stickerSrc, pt);
        return;
      }
      if (e.dataTransfer?.files?.length) {
        handleStickerUploadFiles(e.dataTransfer.files);
      }
    });

    // Drop files onto Upload Sticker dropzone
    ['dragenter', 'dragover'].forEach((ev) => {
      els.stickerDropzone.addEventListener(ev, (e) => {
        e.preventDefault();
        els.stickerDropzone.classList.add('is-dragover');
      });
    });
    ['dragleave', 'drop'].forEach((ev) => {
      els.stickerDropzone.addEventListener(ev, (e) => {
        e.preventDefault();
        els.stickerDropzone.classList.remove('is-dragover');
      });
    });
    els.stickerDropzone.addEventListener('drop', (e) => {
      if (e.dataTransfer?.files?.length) {
        handleStickerUploadFiles(e.dataTransfer.files);
      }
    });
  }

  function bindEvents() {
    els.layoutBtns.forEach((btn) => {
      btn.addEventListener('click', () => setLayout(btn.dataset.layout));
    });

    els.dialLayoutBtns.forEach((btn) => {
      btn.addEventListener('click', () => setLayout(btn.dataset.dialLayout));
    });

    els.cycleLayoutDialBtn.addEventListener('click', () => {
      const order = ['single', 'strip4', 'grid4', 'duo'];
      const next = order[(order.indexOf(state.layoutId) + 1) % order.length];
      setLayout(next);
    });

    const toggleSound = () => {
      state.soundEnabled = !state.soundEnabled;
      syncSoundControls();
      if (state.soundEnabled) sfx.pop();
    };

    els.soundToggleBtn.addEventListener('click', toggleSound);
    els.cameraSoundSwitch.addEventListener('click', toggleSound);

    els.galleryToggleBtn.addEventListener('click', () => {
      setGalleryOpen(!els.gallerySection.open);
    });
    els.gallerySection.addEventListener('close', () => {
      els.galleryToggleBtn.setAttribute('aria-expanded', 'false');
      els.galleryToggleBtn.title = 'Show recent snaps';
    });
    els.closeGalleryBtn.addEventListener('click', () => {
      setGalleryOpen(false);
      els.galleryToggleBtn.focus();
    });

    els.modeSwitchBtn.addEventListener('click', openEditor);
    els.closeEditorBtn.addEventListener('click', closeEditor);
    els.decorateView.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeEditor();
    });

    els.timerBtn.addEventListener('click', () => {
      const cycle = [0, 3, 5];
      const next = cycle[(cycle.indexOf(state.timerSeconds) + 1) % cycle.length];
      state.timerSeconds = next;
      els.timerLabel.textContent = next === 0 ? 'Off' : `${next}s`;
      sfx.pop();
    });

    els.switchCameraBtn.hidden = !isMobileCameraDevice();
    els.switchCameraBtn.addEventListener('click', () => {
      startCamera(state.facingMode === 'user' ? 'environment' : 'user');
    });

    els.mirrorBtn.addEventListener('click', () => {
      state.mirrorByFacing[state.facingMode] = !state.mirrorByFacing[state.facingMode];
      applyVideoFilterAndMirror();
      sfx.pop();
    });

    els.filterDialBtn.addEventListener('click', () => {
      const idx = PHOTO_FILTERS.findIndex((f) => f.id === state.filterId);
      const nextFilter = PHOTO_FILTERS[(idx + 1) % PHOTO_FILTERS.length];
      state.filterId = nextFilter.id;
      filterDialAngle += 60;
      els.filterDialBtn.style.transform = `rotate(${filterDialAngle}deg)`;
      renderFilterPills();
      applyVideoFilterAndMirror();
      scheduleCanvasRender();
      sfx.pop();
      showToast(`Filter: ${nextFilter.name}`);
    });

    els.shutterBtn.addEventListener('click', captureFromCamera);
    els.lcdQuickSnapBtn.addEventListener('click', captureFromCamera);
    els.retryCameraBtn.addEventListener('click', () => startCamera());
    els.fallbackUploadBtn.addEventListener('click', () => els.photoUploadInput.click());
    els.fallbackDemoBtn.addEventListener('click', fillDemoPhotos);

    els.photoUploadInput.addEventListener('change', (e) => {
      if (e.target.files?.length) {
        handlePhotoFiles(e.target.files);
        e.target.value = '';
      }
    });

    // Ejected print sheet interactions
    els.dismissPrintBtn.addEventListener('click', dismissPrintSheet);
    els.printedPhoto.addEventListener('click', openEditor);
    els.backToCameraBtn.addEventListener('click', closeEditor);
    els.undoBtn.addEventListener('click', undoStickers);
    els.clearStickersBtn.addEventListener('click', () => {
      if (state.placedStickers.length === 0) return;
      pushHistory();
      state.placedStickers = [];
      state.selectedStickerId = null;
      syncStickerInspector();
      scheduleCanvasRender();
      showToast('Cleared all stickers');
    });

    els.saveSnapshotBtn.addEventListener('click', () => {
      const url = saveCurrentToGallery();
      triggerPrintAnimation(url);
      showToast('Saved & printed to filmstrip! ♡');
    });
    els.copyImageBtn.addEventListener('click', copyCompositionToClipboard);
    els.downloadBtn.addEventListener('click', downloadComposition);

    // Sidebar tabs
    els.tabFrames.addEventListener('click', () => switchSidebarTab('frames'));
    els.tabStickers.addEventListener('click', () => switchSidebarTab('stickers'));

    // Frame customizer
    els.frameCaptionInput.addEventListener('input', (e) => {
      state.caption = e.target.value;
      scheduleCanvasRender();
    });

    els.showDateCheckbox.addEventListener('change', (e) => {
      state.showDate = e.target.checked;
      scheduleCanvasRender();
    });

    els.frameColorSwatches.addEventListener('click', (e) => {
      const btn = e.target.closest('.swatch[data-color]');
      if (!btn) return;
      state.frameColor = btn.dataset.color;
      els.frameColorSwatches.querySelectorAll('.swatch').forEach((s) => s.classList.remove('is-active'));
      btn.classList.add('is-active');
      scheduleCanvasRender();
    });

    els.customFrameColor.addEventListener('input', (e) => {
      state.frameColor = e.target.value;
      els.frameColorSwatches.querySelectorAll('.swatch').forEach((s) => s.classList.remove('is-active'));
      e.target.closest('.swatch')?.classList.add('is-active');
      scheduleCanvasRender();
    });

    // Sticker upload
    els.stickerUploadInput.addEventListener('change', (e) => {
      if (e.target.files?.length) {
        handleStickerUploadFiles(e.target.files);
        e.target.value = '';
      }
    });

    // Selected sticker inspector sliders & quickbar
    let sliderSnapshotSaved = false;
    els.stickerScaleSlider.addEventListener('pointerdown', () => {
      sliderSnapshotSaved = false;
    });
    els.stickerScaleSlider.addEventListener('input', (e) => {
      const st = getSelectedSticker();
      if (!st) return;
      if (!sliderSnapshotSaved) {
        pushHistory();
        sliderSnapshotSaved = true;
      }
      st.scale = parseFloat(e.target.value);
      els.stickerScaleVal.textContent = `${Math.round(st.scale * 100)}%`;
      scheduleCanvasRender();
    });

    els.stickerRotateSlider.addEventListener('pointerdown', () => {
      sliderSnapshotSaved = false;
    });
    els.stickerRotateSlider.addEventListener('input', (e) => {
      const st = getSelectedSticker();
      if (!st) return;
      if (!sliderSnapshotSaved) {
        pushHistory();
        sliderSnapshotSaved = true;
      }
      st.rotation = parseInt(e.target.value, 10);
      els.stickerRotateVal.textContent = `${st.rotation}°`;
      scheduleCanvasRender();
    });

    els.deselectStickerBtn.addEventListener('click', () => {
      state.selectedStickerId = null;
      syncStickerInspector();
      scheduleCanvasRender();
    });

    els.stickerQuickbar.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (btn) handleQuickbarAction(btn.dataset.action);
    });

    // Canvas pointer events
    els.editorCanvas.addEventListener('pointerdown', onCanvasPointerDown);
    els.editorCanvas.addEventListener('pointermove', onCanvasPointerMove);
    els.editorCanvas.addEventListener('pointerup', onCanvasPointerUp);
    els.editorCanvas.addEventListener('pointercancel', onCanvasPointerUp);

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        undoStickers();
        return;
      }

      const st = getSelectedSticker();
      if (!st || !els.decorateView.open) return;

      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        handleQuickbarAction('delete');
      } else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        const step = e.shiftKey ? 14 : 4;
        pushHistory();
        if (e.key === 'ArrowUp') st.y -= step;
        if (e.key === 'ArrowDown') st.y += step;
        if (e.key === 'ArrowLeft') st.x -= step;
        if (e.key === 'ArrowRight') st.x += step;
        scheduleCanvasRender();
      }
    });

    setupDragAndDropZones();
  }

  async function init() {
    bindEvents();
    setupToolsDrawer();
    syncSoundControls();
    syncLayoutDialVisuals(state.layoutId);
    syncViewfinder();
    renderFilterPills();
    renderFrameGrid();
    updateStageHeader();
    renderGallery();
    startCamera();

    // Preload built-in sticker images & saved custom stickers
    await Promise.allSettled(
      BUILTIN_STICKERS.map((s) => loadStickerImage(s.src).then((img) => stickerImageMap.set(s.src, img)))
    );

    state.customStickers = await loadCustomStickers();
    await Promise.allSettled(
      state.customStickers.map((s) => loadStickerImage(s.src).then((img) => stickerImageMap.set(s.src, img)))
    );

    renderStickerCategoryPills();
    renderStickerGrid();
    drawEditorCanvas();
  }

  init();
})();
