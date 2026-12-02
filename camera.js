(() => {
  "use strict";

  const RATIOS = [
    { key: "full", label: "전체", ratio: null },
    { key: "3:4", label: "3:4", ratio: 3 / 4 },
    { key: "16:9", label: "16:9", ratio: 16 / 9 },
    { key: "4:3", label: "4:3", ratio: 4 / 3 },
    { key: "9:16", label: "9:16", ratio: 9 / 16 }
  ];

  const SAVE_MODES = [
    { key: "clean", label: "저장: 원본" },
    { key: "composite", label: "저장: 합성" },
    { key: "collage", label: "저장: 비교" }
  ];

  const MAX_CANVAS_DIM = 3840;
  const MAX_DIGITAL_ZOOM = 8;

  const els = {
    stageWrap: document.getElementById("cam-stage-wrap"),
    frame: document.getElementById("cam-frame"),
    video: document.getElementById("cam-video"),
    grid: document.getElementById("cam-grid"),
    zoomHud: document.getElementById("zoom-hud"),
    shutterFlash: document.getElementById("shutter-flash"),
    statusCard: document.getElementById("cam-status-card"),
    statusTitle: document.getElementById("cam-status-title"),
    statusMsg: document.getElementById("cam-status-msg"),
    btnStartCam: document.getElementById("btn-start-cam"),

    btnRatio: document.getElementById("btn-ratio"),
    btnGrid: document.getElementById("btn-grid"),
    btnSaveMode: document.getElementById("btn-save-mode"),
    btnTorch: document.getElementById("btn-torch"),
    btnFlipCam: document.getElementById("btn-flip-cam"),

    overlayBox: document.getElementById("overlay-box"),
    overlayImg: document.getElementById("overlay-img"),
    overlayHandle: document.getElementById("overlay-handle"),
    overlayPanel: document.getElementById("overlay-panel"),
    overlayFileInput: document.getElementById("overlay-file-input"),
    opacityRange: document.getElementById("opacity-range"),
    opacityVal: document.getElementById("opacity-val"),
    rotateRange: document.getElementById("rotate-range"),
    rotateVal: document.getElementById("rotate-val"),
    btnRotate90: document.getElementById("btn-rotate-90"),
    btnRotateReset: document.getElementById("btn-rotate-reset"),
    btnOverlayEye: document.getElementById("btn-overlay-eye"),
    btnOverlayLock: document.getElementById("btn-overlay-lock"),
    btnOverlayCrop: document.getElementById("btn-overlay-crop"),
    btnOverlayFlip: document.getElementById("btn-overlay-flip"),
    btnOverlayClear: document.getElementById("btn-overlay-clear"),
    btnPresetFull: document.getElementById("btn-preset-full"),
    btnPresetPip: document.getElementById("btn-preset-pip"),
    btnPresetCenter: document.getElementById("btn-preset-center"),
    btnTogglePanel: document.getElementById("btn-toggle-panel"),
    panelBtnText: document.getElementById("panel-btn-text"),

    cropModal: document.getElementById("crop-modal"),
    cropStage: document.getElementById("crop-stage"),
    cropImgWrap: document.getElementById("crop-img-wrap"),
    cropSourceImg: document.getElementById("crop-source-img"),
    cropRect: document.getElementById("crop-rect"),
    cropRatios: document.getElementById("crop-ratios"),
    btnCropCancel: document.getElementById("btn-crop-cancel"),
    btnCropApply: document.getElementById("btn-crop-apply"),
    btnCropRotate90: document.getElementById("btn-crop-rotate90"),
    btnCropRestore: document.getElementById("btn-crop-restore"),

    lensPills: document.getElementById("lens-pills"),
    zoomRange: document.getElementById("zoom-range"),
    zoomReadout: document.getElementById("zoom-readout"),
    zoomPresets: document.getElementById("zoom-presets"),
    btnShutter: document.getElementById("btn-shutter"),

    previewModal: document.getElementById("preview-modal"),
    previewImg: document.getElementById("preview-img"),
    previewMeta: document.getElementById("preview-meta"),
    btnRetake: document.getElementById("btn-retake"),
    btnShareSave: document.getElementById("btn-share-save"),
    btnDownloadSave: document.getElementById("btn-download-save")
  };

  const state = {
    stream: null,
    videoTrack: null,
    facingMode: "environment",
    activeDeviceId: null,
    rearLenses: [],
    hwZoomCap: null,
    hwZoom: 1,
    digitalZoom: 1,
    zoom: 1,
    torchOn: false,
    ratioIdx: 0,
    gridOn: false,
    saveModeIdx: 0,

    overlayLoaded: false,
    overlayVisible: true,
    overlayLocked: false,
    overlayFlipped: false,
    overlayRotation: 0,
    overlayOpacity: 0.55,
    overlayPanelOpen: false,
    overlayRect: { x: 20, y: 20, w: 200, h: 150 },
    overlayNaturalRatio: 16 / 9,
    overlayObjectUrl: null,
    overlayOriginalUrl: null,

    lastBlob: null,
    lastBlobUrl: null,
    lastFilename: "pilgrimage-shot.jpg"
  };

  let zoomHudTimer = null;
  let hwZoomTimer = null;

  function showStatus(title, msg, showButton = true) {
    els.statusTitle.textContent = title;
    els.statusMsg.textContent = msg;
    els.btnStartCam.classList.toggle("hidden", !showButton);
    els.statusCard.classList.remove("hidden");
  }

  function hideStatus() {
    els.statusCard.classList.add("hidden");
  }

  function stopStream() {
    if (state.stream) {
      state.stream.getTracks().forEach((t) => t.stop());
      state.stream = null;
      state.videoTrack = null;
    }
    state.torchOn = false;
    els.btnTorch.setAttribute("aria-pressed", "false");
    els.btnTorch.classList.add("hidden");
  }

  async function openCameraStream({ deviceId = null, facingMode = "environment" } = {}) {
    if (!window.isSecureContext || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showStatus(
        "HTTPS 연결이 필요합니다",
        "아이폰 Safari는 보안상 HTTPS(또는 localhost) 환경에서만 카메라 접근을 허용합니다. GitHub Pages 주소로 접속해 주세요.",
        false
      );
      return false;
    }

    stopStream();

    const baseVideo = deviceId
      ? { deviceId: { exact: deviceId } }
      : { facingMode: { ideal: facingMode } };

    const attempts = [
      { ...baseVideo, width: { ideal: 4096 }, height: { ideal: 3072 } },
      { ...baseVideo, width: { ideal: 1920 }, height: { ideal: 1440 } },
      baseVideo
    ];

    let stream = null;
    let lastErr = null;
    for (const videoConstraint of attempts) {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: videoConstraint });
        break;
      } catch (err) {
        lastErr = err;
      }
    }

    if (!stream) {
      const name = lastErr && lastErr.name ? lastErr.name : "";
      if (name === "NotAllowedError" || name === "PermissionDeniedError") {
        showStatus(
          "카메라 권한이 차단되어 있습니다",
          "아이폰 설정 → Safari → 카메라(또는 주소창 '가' / 카메라 아이콘)에서 카메라 권한을 '허용'으로 변경한 뒤 다시 시도해 주세요."
        );
      } else {
        showStatus(
          "카메라를 열 수 없습니다",
          `다른 앱에서 카메라를 사용 중이거나 기기에서 지원하지 않을 수 있습니다. (${name || "오류"})`
        );
      }
      return false;
    }

    state.stream = stream;
    state.videoTrack = stream.getVideoTracks()[0] || null;
    els.video.srcObject = stream;

    try {
      await els.video.play();
    } catch (_) {
      // Safari sometimes plays automatically via autoplay attribute
    }

    const settings = state.videoTrack ? state.videoTrack.getSettings() : {};
    state.activeDeviceId = settings.deviceId || deviceId || null;

    inspectTrackCapabilities();
    await detectRearLenses();
    setZoom(1, { immediate: true });
    hideStatus();
    layoutFrame();
    return true;
  }

  function inspectTrackCapabilities() {
    state.hwZoomCap = null;
    if (!state.videoTrack || typeof state.videoTrack.getCapabilities !== "function") return;
    const caps = state.videoTrack.getCapabilities();
    if (caps && caps.zoom && typeof caps.zoom.max === "number" && caps.zoom.max > (caps.zoom.min || 1)) {
      state.hwZoomCap = {
        min: caps.zoom.min || 1,
        max: caps.zoom.max,
        step: caps.zoom.step || 0.1
      };
    }
    if (caps && caps.torch) {
      els.btnTorch.classList.remove("hidden");
    }
  }

  function classifyRearLens(label, idx) {
    const l = (label || "").toLowerCase();
    if (/ultra\s*wide|0\.5|초광각/.test(l)) return { tag: "0.5× 초광각", order: 1 };
    if (/dual|triple|듀얼|트리플/.test(l)) return { tag: "멀티 렌즈", order: 3 };
    if (/telephoto|망원/.test(l)) return { tag: "망원", order: 4 };
    if (/back|rear|후면|wide/.test(l)) return { tag: "1× 광각", order: 2 };
    return { tag: `후면 ${idx + 1}`, order: 5 + idx };
  }

  async function detectRearLenses() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoInputs = devices.filter((d) => d.kind === "videoinput");
      const rear = videoInputs.filter((d) => !/front|truedepth|facetime|전면/i.test(d.label || ""));
      const list = (rear.length ? rear : videoInputs).map((d, i) => {
        const meta = classifyRearLens(d.label, i);
        return { deviceId: d.deviceId, label: d.label, tag: meta.tag, order: meta.order };
      });
      list.sort((a, b) => a.order - b.order);

      // Deduplicate friendly tags if Safari lists duplicates with same tag
      const seenTags = new Map();
      list.forEach((item) => {
        const count = seenTags.get(item.tag) || 0;
        seenTags.set(item.tag, count + 1);
        if (count > 0) item.tag = `${item.tag} (${count + 1})`;
      });

      state.rearLenses = list;
      renderLensPills();
    } catch (_) {
      els.lensPills.innerHTML = "";
    }
  }

  function renderLensPills() {
    if (state.facingMode !== "environment" || state.rearLenses.length <= 1) {
      els.lensPills.innerHTML =
        state.facingMode === "user"
          ? `<span class="lens-chip active">전면 카메라</span>`
          : state.rearLenses.length === 1
          ? `<span class="lens-chip active">${state.rearLenses[0].tag}</span>`
          : "";
      return;
    }

    els.lensPills.innerHTML = state.rearLenses
      .map((lens) => {
        const active = lens.deviceId === state.activeDeviceId ? "active" : "";
        return `<button class="lens-chip ${active}" data-device-id="${lens.deviceId}" type="button">${lens.tag}</button>`;
      })
      .join("");
  }

  function setZoom(nextZoom, { immediate = false } = {}) {
    const clamped = Math.min(MAX_DIGITAL_ZOOM, Math.max(1, Number(nextZoom) || 1));
    state.zoom = Math.round(clamped * 100) / 100;

    if (state.hwZoomCap && state.videoTrack) {
      const targetHw = Math.min(state.hwZoomCap.max, Math.max(state.hwZoomCap.min, state.zoom));
      state.hwZoom = targetHw;
      state.digitalZoom = Math.max(1, state.zoom / targetHw);

      const applyHw = () => {
        if (!state.videoTrack) return;
        state.videoTrack.applyConstraints({ advanced: [{ zoom: targetHw }] }).catch(() => {
          state.hwZoom = 1;
          state.digitalZoom = state.zoom;
          updateVideoTransform();
        });
      };

      if (immediate) {
        applyHw();
      } else {
        clearTimeout(hwZoomTimer);
        hwZoomTimer = setTimeout(applyHw, 45);
      }
    } else {
      state.hwZoom = 1;
      state.digitalZoom = state.zoom;
    }

    updateVideoTransform();
    updateZoomUI();
  }

  function updateVideoTransform() {
    const mirrorX = state.facingMode === "user" ? -1 : 1;
    els.video.style.transform = `scale(${mirrorX * state.digitalZoom}, ${state.digitalZoom})`;
  }

  function updateZoomUI() {
    const text = `${state.zoom.toFixed(1)}×`;
    els.zoomReadout.textContent = text;
    els.zoomRange.value = String(Math.min(6, state.zoom));
    els.zoomHud.textContent = text;
    els.zoomHud.classList.remove("hidden");
    clearTimeout(zoomHudTimer);
    zoomHudTimer = setTimeout(() => els.zoomHud.classList.add("hidden"), 900);

    els.zoomPresets.querySelectorAll(".zoom-chip").forEach((chip) => {
      const z = Number(chip.dataset.zoom);
      chip.classList.toggle("active", Math.abs(state.zoom - z) < 0.08);
    });
  }

  function layoutFrame() {
    const wrapRect = els.stageWrap.getBoundingClientRect();
    const pad = 8;
    const availW = Math.max(100, wrapRect.width - pad);
    const availH = Math.max(100, wrapRect.height - pad);
    const current = RATIOS[state.ratioIdx];

    if (!current.ratio) {
      els.frame.style.width = `${availW}px`;
      els.frame.style.height = `${availH}px`;
    } else {
      let w = availW;
      let h = w / current.ratio;
      if (h > availH) {
        h = availH;
        w = h * current.ratio;
      }
      els.frame.style.width = `${Math.round(w)}px`;
      els.frame.style.height = `${Math.round(h)}px`;
    }

    if (state.overlayLoaded) {
      clampOverlayToFrame();
      renderOverlayBox();
    }
  }

  function clampOverlayToFrame() {
    const fw = els.frame.clientWidth || 300;
    const fh = els.frame.clientHeight || 400;
    const r = state.overlayRect;
    r.w = Math.min(Math.max(64, r.w), fw * 1.4);
    r.h = r.w / state.overlayNaturalRatio;
    r.x = Math.min(Math.max(-r.w * 0.6, r.x), fw - 36);
    r.y = Math.min(Math.max(-r.h * 0.6, r.y), fh - 36);
  }

  function renderOverlayBox() {
    if (!state.overlayLoaded || !state.overlayVisible) {
      els.overlayBox.classList.add("hidden");
      return;
    }
    els.overlayBox.classList.remove("hidden");
    els.overlayBox.classList.toggle("locked", state.overlayLocked);
    els.overlayBox.style.transform = `translate3d(${state.overlayRect.x}px, ${state.overlayRect.y}px, 0) rotate(${state.overlayRotation}deg)`;
    els.overlayBox.style.width = `${state.overlayRect.w}px`;
    els.overlayBox.style.height = `${state.overlayRect.h}px`;
    els.overlayImg.style.opacity = String(state.overlayOpacity);
    els.overlayImg.style.transform = state.overlayFlipped ? "scaleX(-1)" : "none";
  }

  function applyOverlayPreset(mode) {
    if (!state.overlayLoaded) return;
    const fw = els.frame.clientWidth || 320;
    const fh = els.frame.clientHeight || 420;
    const ratio = state.overlayNaturalRatio;

    if (mode === "full") {
      // Fit within frame cleanly while covering as much as possible
      let w = fw;
      let h = w / ratio;
      if (h > fh) {
        h = fh;
        w = h * ratio;
      }
      state.overlayRect = {
        x: Math.round((fw - w) / 2),
        y: Math.round((fh - h) / 2),
        w: Math.round(w),
        h: Math.round(h)
      };
    } else if (mode === "pip") {
      const w = Math.round(Math.min(fw * 0.44, 210));
      const h = Math.round(w / ratio);
      state.overlayRect = {
        x: Math.max(8, fw - w - 10),
        y: 10,
        w,
        h
      };
    } else {
      const w = Math.round(fw * 0.68);
      const h = Math.round(w / ratio);
      state.overlayRect = {
        x: Math.round((fw - w) / 2),
        y: Math.round((fh - h) / 2),
        w,
        h
      };
    }
    clampOverlayToFrame();
    renderOverlayBox();
  }

  function setOverlayPanelOpen(open) {
    state.overlayPanelOpen = open;
    els.overlayPanel.classList.toggle("hidden", !open);
    els.btnTogglePanel.setAttribute("aria-expanded", String(open));
    els.btnTogglePanel.classList.toggle("active", open);
  }

  function setOverlaySrc(url, { isOriginal = false, preset = "center" } = {}) {
    if (!url) return;
    if (state.overlayObjectUrl && state.overlayObjectUrl !== state.overlayOriginalUrl && state.overlayObjectUrl !== url) {
      URL.revokeObjectURL(state.overlayObjectUrl);
    }
    if (isOriginal) {
      if (state.overlayOriginalUrl && state.overlayOriginalUrl !== url) {
        URL.revokeObjectURL(state.overlayOriginalUrl);
      }
      state.overlayOriginalUrl = url;
    }
    state.overlayObjectUrl = url;
    els.overlayImg.onload = () => {
      const nw = els.overlayImg.naturalWidth || 16;
      const nh = els.overlayImg.naturalHeight || 9;
      state.overlayNaturalRatio = nw / nh;
      state.overlayLoaded = true;
      state.overlayVisible = true;
      state.overlayLocked = false;
      updateOverlayControlStates();
      applyOverlayPreset(preset);
      setOverlayPanelOpen(true);
    };
    els.overlayImg.src = url;
  }

  function loadOverlayFile(file) {
    if (!file) return;
    state.overlayRotation = 0;
    state.overlayFlipped = false;
    setOverlaySrc(URL.createObjectURL(file), { isOriginal: true, preset: "center" });
  }

  const ICONS = {
    eye: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>',
    lock: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    unlock: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>'
  };

  function updateOverlayControlStates() {
    els.btnOverlayEye.setAttribute("aria-pressed", String(state.overlayVisible));
    els.btnOverlayEye.innerHTML = state.overlayVisible
      ? `${ICONS.eye}<span>표시</span>`
      : `${ICONS.eyeOff}<span>숨김</span>`;
    els.btnOverlayLock.setAttribute("aria-pressed", String(state.overlayLocked));
    els.btnOverlayLock.innerHTML = state.overlayLocked
      ? `${ICONS.lock}<span>잠금</span>`
      : `${ICONS.unlock}<span>이동</span>`;
    els.btnOverlayFlip.setAttribute("aria-pressed", String(state.overlayFlipped));
    els.rotateVal.textContent = `${state.overlayRotation}°`;
    els.rotateRange.value = String(state.overlayRotation);
    els.panelBtnText.textContent = state.overlayLoaded ? "오버레이 ON" : "오버레이";
  }

  // Unified Pointer Gesture Handling (Overlay drag/resize/pinch + Camera pinch zoom)
  const pointers = new Map();
  let gesture = null;

  function distBetween(p1, p2) {
    return Math.hypot(p2.x - p1.x, p2.y - p1.y);
  }

  function midBetween(p1, p2) {
    return { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  }

  function onPointerDown(e) {
    if (!els.statusCard.classList.contains("hidden")) return;
    if (e.target.closest(".cam-topbar") || e.target.closest(".cam-dock")) return;

    const pt = { x: e.clientX, y: e.clientY };
    pointers.set(e.pointerId, pt);

    const onHandle = !state.overlayLocked && state.overlayLoaded && state.overlayVisible && e.target.closest("#overlay-handle");
    const onOverlay = !state.overlayLocked && state.overlayLoaded && state.overlayVisible && e.target.closest("#overlay-box");

    if (pointers.size === 1) {
      if (onHandle) {
        gesture = {
          type: "resize-overlay",
          startX: pt.x,
          startRect: { ...state.overlayRect }
        };
      } else if (onOverlay) {
        gesture = {
          type: "drag-overlay",
          startX: pt.x,
          startY: pt.y,
          startRect: { ...state.overlayRect }
        };
      } else {
        gesture = { type: "idle" };
      }
    } else if (pointers.size === 2) {
      const [p1, p2] = Array.from(pointers.values());
      const startDist = Math.max(10, distBetween(p1, p2));
      const startMid = midBetween(p1, p2);
      const bothInsideOverlay =
        !state.overlayLocked &&
        state.overlayLoaded &&
        state.overlayVisible &&
        (onOverlay || (gesture && (gesture.type === "drag-overlay" || gesture.type === "resize-overlay")));

      if (bothInsideOverlay) {
        gesture = {
          type: "pinch-overlay",
          startDist,
          startMid,
          startRect: { ...state.overlayRect }
        };
      } else {
        gesture = {
          type: "pinch-camera",
          startDist,
          startZoom: state.zoom
        };
      }
    }
  }

  function onPointerMove(e) {
    if (!pointers.has(e.pointerId) || !gesture) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (gesture.type === "drag-overlay" && pointers.size === 1) {
      const pt = pointers.get(e.pointerId);
      state.overlayRect.x = gesture.startRect.x + (pt.x - gesture.startX);
      state.overlayRect.y = gesture.startRect.y + (pt.y - gesture.startY);
      clampOverlayToFrame();
      renderOverlayBox();
    } else if (gesture.type === "resize-overlay" && pointers.size === 1) {
      const pt = pointers.get(e.pointerId);
      const dx = pt.x - gesture.startX;
      state.overlayRect.w = gesture.startRect.w + dx;
      state.overlayRect.h = state.overlayRect.w / state.overlayNaturalRatio;
      clampOverlayToFrame();
      renderOverlayBox();
    } else if (gesture.type === "pinch-overlay" && pointers.size >= 2) {
      const [p1, p2] = Array.from(pointers.values());
      const scale = distBetween(p1, p2) / gesture.startDist;
      const mid = midBetween(p1, p2);
      const newW = gesture.startRect.w * scale;
      const newH = newW / state.overlayNaturalRatio;
      const centerX = gesture.startRect.x + gesture.startRect.w / 2 + (mid.x - gesture.startMid.x);
      const centerY = gesture.startRect.y + gesture.startRect.h / 2 + (mid.y - gesture.startMid.y);
      state.overlayRect.w = newW;
      state.overlayRect.h = newH;
      state.overlayRect.x = centerX - newW / 2;
      state.overlayRect.y = centerY - newH / 2;
      clampOverlayToFrame();
      renderOverlayBox();
    } else if (gesture.type === "pinch-camera" && pointers.size >= 2) {
      const [p1, p2] = Array.from(pointers.values());
      const ratio = distBetween(p1, p2) / gesture.startDist;
      setZoom(gesture.startZoom * ratio);
    }
  }

  function onPointerUp(e) {
    pointers.delete(e.pointerId);
    if (pointers.size < 2 && gesture && (gesture.type === "pinch-camera" || gesture.type === "pinch-overlay")) {
      gesture = null;
    } else if (pointers.size === 0) {
      gesture = null;
    }
  }

  // Pixel-Accurate Canvas Capture
  function computeVideoCropRect() {
    const vw = els.video.videoWidth;
    const vh = els.video.videoHeight;
    const fw = els.frame.clientWidth;
    const fh = els.frame.clientHeight;
    const coverScale = Math.max(fw / vw, fh / vh);
    const srcW = fw / (coverScale * state.digitalZoom);
    const srcH = fh / (coverScale * state.digitalZoom);
    const srcX = (vw - srcW) / 2;
    const srcY = (vh - srcH) / 2;
    return { vw, vh, fw, fh, srcX, srcY, srcW, srcH };
  }

  function triggerShutterFlash() {
    els.shutterFlash.classList.add("flash");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => els.shutterFlash.classList.remove("flash"));
    });
  }

  async function capturePhoto() {
    if (!els.video.videoWidth || !els.video.videoHeight) return;
    triggerShutterFlash();

    const crop = computeVideoCropRect();
    const saveMode = SAVE_MODES[state.saveModeIdx].key;
    const frameAspect = crop.fw / crop.fh;

    // Preserve sharp resolution even at 3x+ digital zoom when compositing
    const minTarget = saveMode === "clean" ? 1200 : 1440;
    const baseLong = Math.min(MAX_CANVAS_DIM, Math.max(Math.round(Math.max(crop.srcW, crop.srcH)), minTarget));
    const shotW = frameAspect >= 1 ? baseLong : Math.round(baseLong * frameAspect);
    const shotH = frameAspect >= 1 ? Math.round(baseLong / frameAspect) : baseLong;

    const shotCanvas = document.createElement("canvas");
    shotCanvas.width = shotW;
    shotCanvas.height = shotH;
    const sctx = shotCanvas.getContext("2d");

    sctx.save();
    if (state.facingMode === "user") {
      sctx.translate(shotW, 0);
      sctx.scale(-1, 1);
    }
    sctx.drawImage(els.video, crop.srcX, crop.srcY, crop.srcW, crop.srcH, 0, 0, shotW, shotH);
    sctx.restore();

    if (saveMode === "composite" && state.overlayLoaded && state.overlayVisible) {
      const scaleX = shotW / crop.fw;
      const scaleY = shotH / crop.fh;
      const ox = state.overlayRect.x * scaleX;
      const oy = state.overlayRect.y * scaleY;
      const ow = state.overlayRect.w * scaleX;
      const oh = state.overlayRect.h * scaleY;

      sctx.save();
      sctx.globalAlpha = state.overlayOpacity;
      sctx.translate(ox + ow / 2, oy + oh / 2);
      if (state.overlayRotation) {
        sctx.rotate((state.overlayRotation * Math.PI) / 180);
      }
      if (state.overlayFlipped) {
        sctx.scale(-1, 1);
      }
      sctx.drawImage(els.overlayImg, -ow / 2, -oh / 2, ow, oh);
      sctx.restore();
    }

    let finalCanvas = shotCanvas;
    if (saveMode === "collage" && state.overlayLoaded) {
      finalCanvas = buildComparisonCollage(shotCanvas);
    }

    finalCanvas.toBlob(
      (blob) => {
        if (!blob) return;
        if (state.lastBlobUrl) URL.revokeObjectURL(state.lastBlobUrl);
        state.lastBlob = blob;
        state.lastBlobUrl = URL.createObjectURL(blob);
        const ts = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
        state.lastFilename = `seichi-${saveMode}-${ts}.jpg`;

        els.previewImg.src = state.lastBlobUrl;
        els.btnDownloadSave.href = state.lastBlobUrl;
        els.btnDownloadSave.download = state.lastFilename;
        els.previewMeta.textContent = `${finalCanvas.width}×${finalCanvas.height} · ${state.zoom.toFixed(1)}× · ${SAVE_MODES[state.saveModeIdx].label.replace("저장: ", "")}`;
        els.previewModal.classList.remove("hidden");
      },
      "image/jpeg",
      0.93
    );
  }

  function buildTransformedRefCanvas() {
    const img = els.overlayImg;
    const nw = img.naturalWidth || 16;
    const nh = img.naturalHeight || 9;
    const rad = (state.overlayRotation * Math.PI) / 180;
    const absCos = Math.abs(Math.cos(rad));
    const absSin = Math.abs(Math.sin(rad));
    const bw = Math.max(1, Math.round(nw * absCos + nh * absSin));
    const bh = Math.max(1, Math.round(nw * absSin + nh * absCos));

    const c = document.createElement("canvas");
    c.width = bw;
    c.height = bh;
    const ctx = c.getContext("2d");
    ctx.translate(bw / 2, bh / 2);
    if (rad) ctx.rotate(rad);
    if (state.overlayFlipped) ctx.scale(-1, 1);
    ctx.drawImage(img, -nw / 2, -nh / 2, nw, nh);
    return c;
  }

  function buildComparisonCollage(shotCanvas) {
    const refCanvas = buildTransformedRefCanvas();
    const nw = refCanvas.width || 16;
    const nh = refCanvas.height || 9;
    const gap = 16;
    const pad = 20;
    const isPortraitShot = shotCanvas.height >= shotCanvas.width;

    const out = document.createElement("canvas");
    const ctx = out.getContext("2d");

    if (isPortraitShot) {
      const refW = shotCanvas.width;
      const refH = Math.round(refW * (nh / nw));
      out.width = shotCanvas.width + pad * 2;
      out.height = Math.min(MAX_CANVAS_DIM, refH + shotCanvas.height + gap + pad * 2);
      const scale = out.height / (refH + shotCanvas.height + gap + pad * 2);

      ctx.fillStyle = "#0e0e12";
      ctx.fillRect(0, 0, out.width, out.height);

      const drawRefW = Math.round(refW * scale);
      const drawRefH = Math.round(refH * scale);
      const drawShotW = Math.round(shotCanvas.width * scale);
      const drawShotH = Math.round(shotCanvas.height * scale);
      const xRef = Math.round((out.width - drawRefW) / 2);
      const xShot = Math.round((out.width - drawShotW) / 2);

      ctx.drawImage(refCanvas, xRef, Math.round(pad * scale), drawRefW, drawRefH);
      ctx.drawImage(shotCanvas, xShot, Math.round(pad * scale) + drawRefH + Math.round(gap * scale), drawShotW, drawShotH);
    } else {
      const refH = shotCanvas.height;
      const refW = Math.round(refH * (nw / nh));
      const totalW = refW + shotCanvas.width + gap + pad * 2;
      const totalH = shotCanvas.height + pad * 2;
      const scale = Math.min(1, MAX_CANVAS_DIM / totalW);

      out.width = Math.round(totalW * scale);
      out.height = Math.round(totalH * scale);
      ctx.fillStyle = "#0e0e12";
      ctx.fillRect(0, 0, out.width, out.height);

      const drawRefW = Math.round(refW * scale);
      const drawRefH = Math.round(refH * scale);
      const drawShotW = Math.round(shotCanvas.width * scale);
      const drawShotH = Math.round(shotCanvas.height * scale);
      const yPos = Math.round(pad * scale);

      ctx.drawImage(refCanvas, Math.round(pad * scale), yPos, drawRefW, drawRefH);
      ctx.drawImage(shotCanvas, Math.round(pad * scale) + drawRefW + Math.round(gap * scale), yPos, drawShotW, drawShotH);
    }

    return out;
  }

  async function shareOrSavePhoto() {
    if (!state.lastBlob) return;
    const file = new File([state.lastBlob], state.lastFilename, { type: "image/jpeg" });
    if (navigator.share && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
      try {
        await navigator.share({
          files: [file],
          title: "성지순례 사진"
        });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    els.btnDownloadSave.click();
  }

  // Event Bindings
  els.btnStartCam.addEventListener("click", () => {
    openCameraStream({ deviceId: state.activeDeviceId, facingMode: state.facingMode });
  });

  els.btnRatio.addEventListener("click", () => {
    state.ratioIdx = (state.ratioIdx + 1) % RATIOS.length;
    els.btnRatio.textContent = RATIOS[state.ratioIdx].label;
    layoutFrame();
  });

  els.btnGrid.addEventListener("click", () => {
    state.gridOn = !state.gridOn;
    els.grid.classList.toggle("hidden", !state.gridOn);
    els.btnGrid.setAttribute("aria-pressed", String(state.gridOn));
  });

  els.btnSaveMode.addEventListener("click", () => {
    state.saveModeIdx = (state.saveModeIdx + 1) % SAVE_MODES.length;
    const mode = SAVE_MODES[state.saveModeIdx];
    els.btnSaveMode.textContent = mode.label;
    els.btnSaveMode.classList.toggle("active", mode.key !== "clean");
  });

  els.btnTorch.addEventListener("click", async () => {
    if (!state.videoTrack) return;
    const next = !state.torchOn;
    try {
      await state.videoTrack.applyConstraints({ advanced: [{ torch: next }] });
      state.torchOn = next;
      els.btnTorch.setAttribute("aria-pressed", String(next));
    } catch (_) {
      // Torch unavailable on current lens
    }
  });

  els.btnFlipCam.addEventListener("click", () => {
    state.facingMode = state.facingMode === "environment" ? "user" : "environment";
    state.activeDeviceId = null;
    openCameraStream({ facingMode: state.facingMode });
  });

  els.lensPills.addEventListener("click", (e) => {
    const chip = e.target.closest(".lens-chip[data-device-id]");
    if (!chip) return;
    const deviceId = chip.dataset.deviceId;
    if (deviceId === state.activeDeviceId) return;
    openCameraStream({ deviceId, facingMode: "environment" });
  });

  els.zoomRange.addEventListener("input", () => {
    setZoom(Number(els.zoomRange.value));
  });

  els.zoomPresets.addEventListener("click", (e) => {
    const chip = e.target.closest(".zoom-chip[data-zoom]");
    if (!chip) return;
    setZoom(Number(chip.dataset.zoom), { immediate: true });
  });

  els.overlayFileInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) loadOverlayFile(file);
    e.target.value = "";
  });

  els.btnTogglePanel.addEventListener("click", () => {
    setOverlayPanelOpen(!state.overlayPanelOpen);
  });

  els.opacityRange.addEventListener("input", () => {
    const pct = Number(els.opacityRange.value);
    state.overlayOpacity = pct / 100;
    els.opacityVal.textContent = `${pct}%`;
    renderOverlayBox();
  });

  els.btnOverlayEye.addEventListener("click", () => {
    if (!state.overlayLoaded) return;
    state.overlayVisible = !state.overlayVisible;
    updateOverlayControlStates();
    renderOverlayBox();
  });

  els.btnOverlayLock.addEventListener("click", () => {
    if (!state.overlayLoaded) return;
    state.overlayLocked = !state.overlayLocked;
    updateOverlayControlStates();
    renderOverlayBox();
  });

  // Crop & 90-degree Source Rotation Modal Engine
  const cropState = {
    dispW: 200,
    dispH: 200,
    box: { x: 0, y: 0, w: 200, h: 200 },
    ratio: null,
    workingUrl: null,
    drag: null
  };

  function parseCropRatio(val) {
    if (!val || val === "free") return null;
    const parts = val.split(":").map(Number);
    return parts.length === 2 && parts[1] ? parts[0] / parts[1] : null;
  }

  function layoutCropStage({ resetBox = true } = {}) {
    const nw = els.cropSourceImg.naturalWidth || 1;
    const nh = els.cropSourceImg.naturalHeight || 1;
    const stageRect = els.cropStage.getBoundingClientRect();
    const maxW = Math.max(120, stageRect.width - 24);
    const maxH = Math.max(120, stageRect.height - 24);
    const scale = Math.min(maxW / nw, maxH / nh);
    const dispW = Math.max(80, Math.round(nw * scale));
    const dispH = Math.max(80, Math.round(nh * scale));

    cropState.dispW = dispW;
    cropState.dispH = dispH;
    els.cropImgWrap.style.width = `${dispW}px`;
    els.cropImgWrap.style.height = `${dispH}px`;

    if (resetBox) {
      initCropBoxWithRatio(cropState.ratio);
    } else {
      clampCropBox();
      renderCropRect();
    }
  }

  function initCropBoxWithRatio(ratio) {
    const dw = cropState.dispW;
    const dh = cropState.dispH;
    if (!ratio) {
      const marginX = Math.round(dw * 0.06);
      const marginY = Math.round(dh * 0.06);
      cropState.box = {
        x: marginX,
        y: marginY,
        w: Math.max(40, dw - marginX * 2),
        h: Math.max(40, dh - marginY * 2)
      };
    } else {
      let w = dw * 0.88;
      let h = w / ratio;
      if (h > dh * 0.88) {
        h = dh * 0.88;
        w = h * ratio;
      }
      cropState.box = {
        x: Math.round((dw - w) / 2),
        y: Math.round((dh - h) / 2),
        w: Math.round(w),
        h: Math.round(h)
      };
    }
    clampCropBox();
    renderCropRect();
  }

  function clampCropBox() {
    const b = cropState.box;
    const dw = cropState.dispW;
    const dh = cropState.dispH;
    b.w = Math.min(dw, Math.max(36, b.w));
    b.h = Math.min(dh, Math.max(36, b.h));
    b.x = Math.min(Math.max(0, b.x), dw - b.w);
    b.y = Math.min(Math.max(0, b.y), dh - b.h);
  }

  function renderCropRect() {
    const b = cropState.box;
    els.cropRect.style.left = `${b.x}px`;
    els.cropRect.style.top = `${b.y}px`;
    els.cropRect.style.width = `${b.w}px`;
    els.cropRect.style.height = `${b.h}px`;
  }

  function setCropWorkingUrl(url) {
    if (cropState.workingUrl && cropState.workingUrl !== state.overlayObjectUrl && cropState.workingUrl !== state.overlayOriginalUrl) {
      URL.revokeObjectURL(cropState.workingUrl);
    }
    cropState.workingUrl = url;
    els.cropSourceImg.onload = () => layoutCropStage({ resetBox: true });
    els.cropSourceImg.src = url;
  }

  function openCropModal() {
    if (!state.overlayLoaded || !state.overlayObjectUrl) return;
    cropState.ratio = null;
    els.cropRatios.querySelectorAll(".mini-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.cropRatio === "free");
    });
    els.cropModal.classList.remove("hidden");
    setCropWorkingUrl(state.overlayObjectUrl);
  }

  function closeCropModal() {
    if (cropState.workingUrl && cropState.workingUrl !== state.overlayObjectUrl && cropState.workingUrl !== state.overlayOriginalUrl) {
      URL.revokeObjectURL(cropState.workingUrl);
    }
    cropState.workingUrl = null;
    cropState.drag = null;
    els.cropModal.classList.add("hidden");
  }

  function rotateCropSource90() {
    const img = els.cropSourceImg;
    const nw = img.naturalWidth;
    const nh = img.naturalHeight;
    if (!nw || !nh) return;
    const c = document.createElement("canvas");
    c.width = nh;
    c.height = nw;
    const ctx = c.getContext("2d");
    ctx.translate(c.width / 2, c.height / 2);
    ctx.rotate(Math.PI / 2);
    ctx.drawImage(img, -nw / 2, -nh / 2, nw, nh);
    c.toBlob((blob) => {
      if (!blob) return;
      setCropWorkingUrl(URL.createObjectURL(blob));
    }, "image/png");
  }

  function applyCropResult() {
    const img = els.cropSourceImg;
    const nw = img.naturalWidth;
    const nh = img.naturalHeight;
    if (!nw || !nh) return;

    const sx = (cropState.box.x / cropState.dispW) * nw;
    const sy = (cropState.box.y / cropState.dispH) * nh;
    const sw = (cropState.box.w / cropState.dispW) * nw;
    const sh = (cropState.box.h / cropState.dispH) * nh;

    const maxOut = 2400;
    const scale = Math.min(1, maxOut / Math.max(sw, sh));
    const outW = Math.max(1, Math.round(sw * scale));
    const outH = Math.max(1, Math.round(sh * scale));

    const c = document.createElement("canvas");
    c.width = outW;
    c.height = outH;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH);

    c.toBlob((blob) => {
      if (!blob) return;
      const newUrl = URL.createObjectURL(blob);
      closeCropModal();
      setOverlaySrc(newUrl, { isOriginal: false, preset: "center" });
    }, "image/png");
  }

  els.cropImgWrap.addEventListener("pointerdown", (e) => {
    const handle = e.target.closest(".crop-handle");
    const inRect = e.target.closest("#crop-rect");
    if (!handle && !inRect) return;
    e.preventDefault();
    els.cropImgWrap.setPointerCapture(e.pointerId);
    cropState.drag = {
      pointerId: e.pointerId,
      mode: handle ? handle.dataset.corner : "move",
      startX: e.clientX,
      startY: e.clientY,
      startBox: { ...cropState.box }
    };
  });

  els.cropImgWrap.addEventListener("pointermove", (e) => {
    const d = cropState.drag;
    if (!d || e.pointerId !== d.pointerId) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    const sb = d.startBox;
    const dw = cropState.dispW;
    const dh = cropState.dispH;
    const minSize = 36;

    if (d.mode === "move") {
      cropState.box.x = Math.min(Math.max(0, sb.x + dx), dw - sb.w);
      cropState.box.y = Math.min(Math.max(0, sb.y + dy), dh - sb.h);
      renderCropRect();
      return;
    }

    // Corner resize anchored at opposite corner
    const right = sb.x + sb.w;
    const bottom = sb.y + sb.h;
    const anchorX = d.mode.includes("w") ? right : sb.x;
    const anchorY = d.mode.includes("n") ? bottom : sb.y;

    let rawW = d.mode.includes("w") ? sb.w - dx : sb.w + dx;
    let rawH = d.mode.includes("n") ? sb.h - dy : sb.h + dy;

    const maxW = d.mode.includes("w") ? anchorX : dw - anchorX;
    const maxH = d.mode.includes("n") ? anchorY : dh - anchorY;

    rawW = Math.min(maxW, Math.max(minSize, rawW));
    rawH = Math.min(maxH, Math.max(minSize, rawH));

    if (cropState.ratio) {
      if (Math.abs(dx) >= Math.abs(dy)) {
        rawH = rawW / cropState.ratio;
      } else {
        rawW = rawH * cropState.ratio;
      }
      if (rawW > maxW) {
        rawW = maxW;
        rawH = rawW / cropState.ratio;
      }
      if (rawH > maxH) {
        rawH = maxH;
        rawW = rawH * cropState.ratio;
      }
      if (rawW < minSize) {
        rawW = minSize;
        rawH = rawW / cropState.ratio;
      }
      if (rawH < minSize) {
        rawH = minSize;
        rawW = rawH * cropState.ratio;
      }
    }

    cropState.box = {
      x: d.mode.includes("w") ? anchorX - rawW : anchorX,
      y: d.mode.includes("n") ? anchorY - rawH : anchorY,
      w: rawW,
      h: rawH
    };
    renderCropRect();
  });

  function endCropDrag(e) {
    if (cropState.drag && e.pointerId === cropState.drag.pointerId) {
      cropState.drag = null;
    }
  }
  els.cropImgWrap.addEventListener("pointerup", endCropDrag);
  els.cropImgWrap.addEventListener("pointercancel", endCropDrag);

  els.btnOverlayCrop.addEventListener("click", openCropModal);
  els.btnCropCancel.addEventListener("click", closeCropModal);
  els.btnCropRotate90.addEventListener("click", rotateCropSource90);
  els.btnCropRestore.addEventListener("click", () => {
    if (state.overlayOriginalUrl) {
      cropState.ratio = null;
      els.cropRatios.querySelectorAll(".mini-pill").forEach((b) => {
        b.classList.toggle("active", b.dataset.cropRatio === "free");
      });
      setCropWorkingUrl(state.overlayOriginalUrl);
    }
  });
  els.btnCropApply.addEventListener("click", applyCropResult);

  els.cropRatios.addEventListener("click", (e) => {
    const btn = e.target.closest(".mini-pill[data-crop-ratio]");
    if (!btn) return;
    cropState.ratio = parseCropRatio(btn.dataset.cropRatio);
    els.cropRatios.querySelectorAll(".mini-pill").forEach((b) => b.classList.toggle("active", b === btn));
    initCropBoxWithRatio(cropState.ratio);
  });

  els.rotateRange.addEventListener("input", () => {
    if (!state.overlayLoaded) return;
    state.overlayRotation = Number(els.rotateRange.value) || 0;
    updateOverlayControlStates();
    renderOverlayBox();
  });

  els.btnRotate90.addEventListener("click", () => {
    if (!state.overlayLoaded) return;
    let next = ((state.overlayRotation + 90 + 180) % 360) - 180;
    if (next === -180) next = 180;
    state.overlayRotation = next;
    updateOverlayControlStates();
    renderOverlayBox();
  });

  els.btnRotateReset.addEventListener("click", () => {
    if (!state.overlayLoaded) return;
    state.overlayRotation = 0;
    updateOverlayControlStates();
    renderOverlayBox();
  });

  els.btnOverlayFlip.addEventListener("click", () => {
    if (!state.overlayLoaded) return;
    state.overlayFlipped = !state.overlayFlipped;
    updateOverlayControlStates();
    renderOverlayBox();
  });

  els.btnPresetFull.addEventListener("click", () => applyOverlayPreset("full"));
  els.btnPresetPip.addEventListener("click", () => applyOverlayPreset("pip"));
  els.btnPresetCenter.addEventListener("click", () => applyOverlayPreset("center"));

  els.btnOverlayClear.addEventListener("click", () => {
    if (state.overlayObjectUrl && state.overlayObjectUrl !== state.overlayOriginalUrl) {
      URL.revokeObjectURL(state.overlayObjectUrl);
    }
    if (state.overlayOriginalUrl) {
      URL.revokeObjectURL(state.overlayOriginalUrl);
    }
    state.overlayObjectUrl = null;
    state.overlayOriginalUrl = null;
    state.overlayLoaded = false;
    state.overlayVisible = true;
    state.overlayLocked = false;
    state.overlayFlipped = false;
    state.overlayRotation = 0;
    els.overlayImg.removeAttribute("src");
    els.overlayBox.classList.add("hidden");
    setOverlayPanelOpen(false);
    updateOverlayControlStates();
  });

  els.btnShutter.addEventListener("click", capturePhoto);

  els.btnRetake.addEventListener("click", () => {
    els.previewModal.classList.add("hidden");
  });

  els.btnShareSave.addEventListener("click", shareOrSavePhoto);

  els.stageWrap.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerUp);
  window.addEventListener("resize", () => {
    layoutFrame();
    if (!els.cropModal.classList.contains("hidden")) {
      layoutCropStage({ resetBox: false });
    }
  });

  // Cleanly stop stream when leaving page
  window.addEventListener("pagehide", stopStream);

  // Initialize layout and auto-start camera
  layoutFrame();
  updateOverlayControlStates();
  openCameraStream({ facingMode: "environment" });
})();
