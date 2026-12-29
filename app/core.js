/* Vision Training v7.0.0 — Unified Core Engine */
'use strict';
const CAL_KEY = 'vt_anaglyph_cal_v1';
      const TIER_KEY = 'vt_precision_tier_v1';
      const STREAK_KEY = 'vt_auto_streak_v1';
      const TIER_NAMES = { 1: '基础', 2: '进阶', 3: '精细' };

      function getAnaglyphCal() {
        try {
          const v = JSON.parse(localStorage.getItem(CAL_KEY) || 'null');
          if (v && typeof v.rLift === 'number' && typeof v.bLift === 'number') return v;
        } catch (_) {}
        return { rLift: 35, bLift: 30, calibrated: false };
      }
      function anaglyphRedColor(cal) {
        const c = cal || getAnaglyphCal();
        const g = Math.min(250, Math.max(0, Math.round(c.rLift)));
        const b = Math.min(242, Math.max(0, Math.round(c.rLift * 0.92)));
        return `rgb(255, ${g}, ${b})`;
      }
      function anaglyphBlueColor(cal) {
        const c = cal || getAnaglyphCal();
        const g = Math.min(255, 120 + Math.round(c.bLift * 0.95));
        const r = Math.min(245, Math.max(0, Math.round(c.bLift * 0.96)));
        return `rgb(${r}, ${g}, 255)`;
      }
      function getPrecisionTier() {
        try {
          const n = parseInt(localStorage.getItem(TIER_KEY) || '1', 10);
          return n >= 1 && n <= 3 ? n : 1;
        } catch (_) { return 1; }
      }
      function setPrecisionTier(n) {
        const clamped = Math.max(1, Math.min(3, n));
        try { localStorage.setItem(TIER_KEY, String(clamped)); } catch (_) {}
        return clamped;
      }
      function refreshCalAndTierButtons() {
        const t = getPrecisionTier();
        const tBtn = document.getElementById('tier-btn');
        if (tBtn) tBtn.textContent = `🎯 精细度：${TIER_NAMES[t]}`;
        const cBtn = document.getElementById('cal-open-btn');
        if (cBtn) {
          const cal = getAnaglyphCal();
          cBtn.classList.toggle('cal-done', !!cal.calibrated);
          cBtn.textContent = cal.calibrated ? '🔴🔵 已校准' : '🔴🔵 红蓝校准';
        }
      }
      function bindCalAndTierUI() {
        refreshCalAndTierButtons();
        const tBtn = document.getElementById('tier-btn');
        if (tBtn) {
          tBtn.addEventListener('click', () => {
            const next = (getPrecisionTier() % 3) + 1;
            setPrecisionTier(next);
            try { localStorage.setItem(STREAK_KEY, '0'); } catch (_) {}
            refreshCalAndTierButtons();
          });
        }
        const modal = document.getElementById('anaglyph-cal-modal');
        const rIn = document.getElementById('cal-r-range');
        const bIn = document.getElementById('cal-b-range');
        const rShape = document.getElementById('cal-red-shape');
        const bShape = document.getElementById('cal-blue-shape');
        function syncPreview() {
          const tmp = { rLift: parseInt(rIn.value, 10), bLift: parseInt(bIn.value, 10) };
          if (rShape) rShape.setAttribute('fill', anaglyphRedColor(tmp));
          if (bShape) bShape.setAttribute('fill', anaglyphBlueColor(tmp));
        }
        document.getElementById('cal-open-btn')?.addEventListener('click', () => {
          const cal = getAnaglyphCal();
          rIn.value = String(cal.rLift);
          bIn.value = String(cal.bLift);
          syncPreview();
          modal.classList.add('open');
        });
        rIn?.addEventListener('input', syncPreview);
        bIn?.addEventListener('input', syncPreview);
        document.getElementById('cal-reset-btn')?.addEventListener('click', () => {
          rIn.value = '35'; bIn.value = '30'; syncPreview();
        });
        document.getElementById('cal-save-btn')?.addEventListener('click', () => {
          try {
            localStorage.setItem(CAL_KEY, JSON.stringify({
              rLift: parseInt(rIn.value, 10),
              bLift: parseInt(bIn.value, 10),
              calibrated: true
            }));
          } catch (_) {}
          refreshCalAndTierButtons();
          modal.classList.remove('open');
        });
      }

    /* ================= AUDIO SYNTHESIS ================= */
    const SoundFX = {
      ctx: null, enabled: true, unlocked: false, _unlockAudio: null,
      unlock(skipHtmlAudio = false) {
        // 1. Force iOS 17+ WebKit into 'playback' audio session (plays even with mute switch ON, like video apps)
        try {
          if (navigator.audioSession && navigator.audioSession.type !== 'playback') {
            navigator.audioSession.type = 'playback';
          }
        } catch (_) {}
        // 2. Play tiny unmuted silent WAV <audio> on user gesture (skipped when VR storyAudio starts directly)
        if (!skipHtmlAudio) try {
          if (!this._unlockAudio) {
            const a = document.createElement('audio');
            a.setAttribute('playsinline', '');
            a.setAttribute('webkit-playsinline', '');
            a.muted = false;
            a.volume = 0.01;
            a.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
            this._unlockAudio = a;
          }
          const p = this._unlockAudio.play();
          if (p && p.catch) p.catch(() => {});
        } catch (_) {}
        // 3. Create/resume Web AudioContext + 1-sample silent buffer wake-up
        const ctx = this.ensure();
        if (ctx) {
          try {
            const buf = ctx.createBuffer(1, 1, 22050);
            const src = ctx.createBufferSource();
            src.buffer = buf;
            src.connect(ctx.destination);
            src.start(0);
          } catch (_) {}
        }
        // 4. Wake iOS speechSynthesis queue without cancelling/blocking upcoming Beat 0
        try {
          if (window.speechSynthesis && window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
          }
        } catch (_) {}
        this.unlocked = true;
      },
      ensure() {
        if (!this.enabled) return null;
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) this.ctx = new AC();
        }
        if (this.ctx && (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted')) {
          this.ctx.resume().catch(() => {});
        }
        return this.ctx;
      },
      tone(freq, dur, type = 'sine', vol = 0.13, delay = 0) {
        const ctx = this.ensure();
        if (!ctx) return;
        const now = ctx.currentTime + delay;
        const osc = ctx.createOscillator(), gain = ctx.createGain();
        osc.type = type; osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now); osc.stop(now + dur + 0.02);
      },
      ok() { this.tone(587.33, 0.11, 'triangle', 0.15, 0); this.tone(880, 0.14, 'sine', 0.13, 0.055); },
      wrong() { this.tone(240, 0.13, 'sawtooth', 0.07, 0); this.tone(190, 0.15, 'sawtooth', 0.06, 0.07); },
      levelUp() { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 0.2, 'triangle', 0.15, i * 0.08)); },
      complete() { [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => this.tone(f, 0.25, 'sine', 0.15, i * 0.085)); }
    };

    /* ================= STORAGE ================= */
    window.addEventListener('touchstart', () => SoundFX.unlock(), { once: true, passive: true });
      window.addEventListener('pointerdown', () => SoundFX.unlock(), { once: true, passive: true });
    const STORE_KEY = 'vision_training_progress_v1';
    function loadProgress() {
      try { return JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); } catch (e) { return {}; }
    }
    function markDone(dayNum, kind) {
      const p = loadProgress();
      if (!p[dayNum]) p[dayNum] = {};
      p[dayNum][kind] = true;
      try { localStorage.setItem(STORE_KEY, JSON.stringify(p)); } catch (e) {}
    }

    /* ================= FULLSCREEN ================= */
    function toggleFullscreen() {
      try {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
        else document.exitFullscreen?.().catch(() => {});
      } catch (e) {}
    }
    function enterFullscreenSafe() {
      try {
        if (window.matchMedia && window.matchMedia('(display-mode: fullscreen)').matches) return;
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
      } catch (e) {}
    }

    /* ================= SHARED GRATING & DRAWING HELPERS ================= */
    function drawGrating(ctx, w, h, t, modeIdx, freqScale = 1) {
      const mode = modeIdx % 8;
      const tierMul = [1.0, 1.0, 1.4, 1.9][getPrecisionTier()] || 1.0;
      const step = Math.max(10, Math.round(Math.min(w, h) / (13 * freqScale * tierMul)));
      const shift = (t * 30) % (step * 2);
      if (mode === 0) {
        // High-contrast Red-Green vertical grating
        for (let x = -step * 2; x < w + step * 2; x += step) {
          ctx.fillStyle = Math.floor((x + shift) / step) % 2 === 0 ? '#e53935' : '#22c55e';
          ctx.fillRect(x, 0, step + 1, h);
        }
      } else if (mode === 1) {
        // Tilted dynamic Black-White checkerboard (multi-axis astigmatism stimulation)
        const cell = Math.max(20, Math.round(step * 1.15));
        const diag = Math.hypot(w, h);
        ctx.save();
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
        ctx.translate(w / 2, h / 2); ctx.rotate(Math.sin(t * 0.25) * 0.26);
        ctx.fillStyle = '#0f172a';
        const sx = (t * 18) % (cell * 2);
        for (let y = -diag; y < diag; y += cell)
          for (let x = -diag; x < diag; x += cell)
            if ((Math.floor(x / cell) + Math.floor(y / cell)) % 2 === 0) ctx.fillRect(x + sx, y, cell, cell);
        ctx.restore();
      } else if (mode === 2) {
        // High-contrast Black-White vertical grating
        for (let x = -step * 2; x < w + step * 2; x += step) {
          ctx.fillStyle = Math.floor((x + shift) / step) % 2 === 0 ? '#0f172a' : '#f8fafc';
          ctx.fillRect(x, 0, step + 1, h);
        }
      } else if (mode === 3) {
        // Tilted Purple-Green checkerboard
        const cell = Math.max(20, Math.round(step * 1.18));
        const diag = Math.hypot(w, h);
        ctx.save();
        ctx.fillStyle = '#22c55e'; ctx.fillRect(0, 0, w, h);
        ctx.translate(w / 2, h / 2); ctx.rotate(-0.34);
        ctx.fillStyle = '#6d28d9';
        const sx = (t * 16) % (cell * 2);
        for (let y = -diag; y < diag; y += cell)
          for (let x = -diag; x < diag; x += cell)
            if ((Math.floor(x / cell) + Math.floor(y / cell)) % 2 === 0) ctx.fillRect(x + sx, y, cell, cell);
        ctx.restore();
      } else if (mode === 4) {
        // Diagonal Blue-Yellow grating
        ctx.save();
        ctx.fillStyle = '#facc15'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1d4ed8';
        const diag = Math.hypot(w, h);
        ctx.translate(w / 2, h / 2); ctx.rotate(0.42);
        for (let x = -diag; x < diag; x += step * 2) ctx.fillRect(x + shift, -diag, step, diag * 2);
        ctx.restore();
      } else if (mode === 5) {
        // Red-Green checkerboard
        const cell = Math.max(20, Math.round(step * 1.15));
        ctx.fillStyle = '#16a34a'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#dc2626';
        const sx = (t * 16) % (cell * 2);
        for (let y = -cell; y < h + cell; y += cell)
          for (let x = -cell * 2; x < w + cell * 2; x += cell)
            if ((Math.floor(x / cell) + Math.floor(y / cell)) % 2 === 0) ctx.fillRect(x + sx, y, cell, cell);
      } else if (mode === 6) {
        // Purple-Green vertical grating
        for (let x = -step * 2; x < w + step * 2; x += step) {
          ctx.fillStyle = Math.floor((x + shift) / step) % 2 === 0 ? '#7c3aed' : '#22c55e';
          ctx.fillRect(x, 0, step + 1, h);
        }
      } else {
        // Blue-Yellow checkerboard
        const cell = Math.max(22, Math.round(step * 1.2));
        ctx.fillStyle = '#facc15'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1d4ed8';
        const sx = (t * 16) % (cell * 2);
        for (let y = -cell; y < h + cell; y += cell)
          for (let x = -cell * 2; x < w + cell * 2; x += cell)
            if ((Math.floor(x / cell) + Math.floor(y / cell)) % 2 === 0) ctx.fillRect(x + sx, y, cell, cell);
      }
    }

    function drawGlowLine(ctx, x1, y1, x2, y2, color, width) {
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = width + 5;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.strokeStyle = color; ctx.lineWidth = width;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.restore();
    }

    function drawBlueDot(ctx, x, y, r, hi) {
      ctx.save();
      if (hi) { ctx.beginPath(); ctx.arc(x, y, r * 1.65, 0, Math.PI * 2); ctx.fillStyle = 'rgba(251,191,36,0.45)'; ctx.fill(); }
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = hi ? '#f59e0b' : '#0284c7'; ctx.fill();
      ctx.lineWidth = Math.max(2.5, r * 0.28); ctx.strokeStyle = '#fff'; ctx.stroke();
      ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.24, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fill();
      ctx.restore();
    }

    /* ================= VR STORY THEATER & AUDIO ENGINE ================= */
    
function drawArmorHero(ctx, x, y, size, t, ch) {
      const palettes = [
        { main: '#ef4444', dark: '#991b1b', trim: '#facc15', visor: '#38bdf8', core: '#38bdf8', flame: '#fb923c', cape: '#dc2626' },
        { main: '#2563eb', dark: '#1e3a8a', trim: '#e2e8f0', visor: '#fde047', core: '#4ade80', flame: '#38bdf8', cape: '#1d4ed8' },
        { main: '#e2e8f0', dark: '#64748b', trim: '#facc15', visor: '#38bdf8', core: '#facc15', flame: '#93c5fd', cape: '#94a3b8' },
        { main: '#f59e0b', dark: '#1e293b', trim: '#fde047', visor: '#fb7185', core: '#a855f7', flame: '#facc15', cape: '#b45309' },
        { main: '#facc15', dark: '#b45309', trim: '#fef08a', visor: '#ef4444', core: '#38bdf8', flame: '#fde047', cape: '#f59e0b' }
      ];
      const pal = palettes[Math.max(0, Math.min(4, ch || 0))];
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.sin(t * 2.1) * 0.05);
      const s = size * 0.52;
      const fl = 0.85 + 0.25 * Math.sin(t * 16);
      ctx.fillStyle = pal.flame;
      ctx.beginPath(); ctx.moveTo(-s * 0.28, s * 0.72); ctx.lineTo(-s * 0.14, s * (1.22 * fl)); ctx.lineTo(-s * 0.04, s * 0.72); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(s * 0.04, s * 0.72); ctx.lineTo(s * 0.14, s * (1.22 * fl)); ctx.lineTo(s * 0.28, s * 0.72); ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.cape;
      ctx.beginPath();
      ctx.moveTo(-s * 0.42, -s * 0.02); ctx.lineTo(s * 0.42, -s * 0.02);
      ctx.lineTo(s * (0.56 + 0.06 * Math.sin(t * 6)), s * 0.76);
      ctx.lineTo(-s * (0.56 - 0.06 * Math.sin(t * 6)), s * 0.76);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.main;
      ctx.beginPath();
      ctx.moveTo(-s * 0.4, -s * 0.04); ctx.lineTo(s * 0.4, -s * 0.04);
      ctx.lineTo(s * 0.28, s * 0.56); ctx.lineTo(-s * 0.28, s * 0.56);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.trim; ctx.lineWidth = Math.max(1.8, s * 0.07); ctx.stroke();
      ctx.fillStyle = pal.trim;
      ctx.beginPath(); ctx.moveTo(-s * 0.36, -s * 0.08); ctx.lineTo(-s * 0.72, -s * 0.22); ctx.lineTo(-s * 0.58, s * 0.14); ctx.lineTo(-s * 0.34, s * 0.12); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(s * 0.36, -s * 0.08); ctx.lineTo(s * 0.72, -s * 0.22); ctx.lineTo(s * 0.58, s * 0.14); ctx.lineTo(s * 0.34, s * 0.12); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.main; ctx.lineWidth = Math.max(3, s * 0.16); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-s * 0.42, s * 0.08); ctx.lineTo(-s * 0.62, -s * 0.3); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(s * 0.42, s * 0.08); ctx.lineTo(s * 0.62, -s * 0.3); ctx.stroke();
      ctx.fillStyle = pal.trim;
      ctx.beginPath(); ctx.arc(-s * 0.63, -s * 0.33, s * 0.12, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(s * 0.63, -s * 0.33, s * 0.12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.dark;
      ctx.fillRect(-s * 0.28, s * 0.52, s * 0.2, s * 0.26);
      ctx.fillRect(s * 0.08, s * 0.52, s * 0.2, s * 0.26);
      ctx.fillStyle = pal.trim;
      ctx.fillRect(-s * 0.3, s * 0.42, s * 0.6, s * 0.12);
      ctx.fillStyle = pal.core;
      ctx.beginPath(); ctx.arc(0, s * 0.48, s * 0.075, 0, Math.PI * 2); ctx.fill();
      const pulse = 0.85 + 0.2 * Math.sin(t * 7);
      ctx.fillStyle = pal.trim;
      ctx.beginPath(); ctx.moveTo(-s * 0.28, s * 0.02); ctx.lineTo(0, s * 0.28); ctx.lineTo(s * 0.28, s * 0.02); ctx.lineTo(0, s * 0.12); ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.core;
      ctx.beginPath(); ctx.arc(0, s * 0.18, s * 0.11 * pulse, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(0, s * 0.18, s * 0.05 * pulse, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.main;
      ctx.beginPath(); ctx.arc(0, -s * 0.36, s * 0.34, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = pal.trim; ctx.lineWidth = Math.max(1.8, s * 0.06); ctx.stroke();
      ctx.fillStyle = pal.trim;
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.52); ctx.lineTo(-s * 0.42, -s * 0.88); ctx.lineTo(-s * 0.14, -s * 0.66);
      ctx.lineTo(0, -s * 0.92); ctx.lineTo(s * 0.14, -s * 0.66); ctx.lineTo(s * 0.42, -s * 0.88);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(-s * 0.27, -s * 0.42); ctx.lineTo(0, -s * 0.33); ctx.lineTo(s * 0.27, -s * 0.42);
      ctx.lineTo(s * 0.22, -s * 0.24); ctx.lineTo(0, -s * 0.27); ctx.lineTo(-s * 0.22, -s * 0.24);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.visor;
      ctx.beginPath(); ctx.moveTo(-s * 0.22, -s * 0.39); ctx.lineTo(-s * 0.04, -s * 0.33); ctx.lineTo(-s * 0.18, -s * 0.28); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(s * 0.22, -s * 0.39); ctx.lineTo(s * 0.04, -s * 0.33); ctx.lineTo(s * 0.18, -s * 0.28); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath(); ctx.moveTo(-s * 0.14, -s * 0.22); ctx.lineTo(s * 0.14, -s * 0.22); ctx.lineTo(0, -s * 0.08); ctx.closePath(); ctx.fill();
      if (ch === 4) {
        const auraCols = ['#ef4444', '#38bdf8', '#facc15', '#4ade80', '#e2e8f0'];
        for (let k = 0; k < 5; k++) {
          const ang = t * 2.2 + (k * Math.PI * 2) / 5;
          ctx.fillStyle = auraCols[k];
          ctx.beginPath(); ctx.arc(Math.cos(ang) * s * 0.92, Math.sin(ang) * s * 0.92, s * 0.09, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    }
/* ================= DUAL-LAYER SCREEN WAKE LOCK (VR KEEP-AWAKE) ================= */
    const ScreenKeepAwake = {
      active: false,
      sentinel: null,
      video: null,
      mp4DataUri: 'data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAMrbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAA+gAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAlV0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAA+gAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAABAAAAAQAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAPoAAAAAAABAAAAAAHNbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAABAAAAAQABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABeG1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAThzdGJsAAAAuHN0c2QAAAAAAAAAAQAAAKhhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAABAAEABIAAAASAAAAAAAAAABFUxhdmM1OS4zNy4xMDAgbGlieDI2NAAAAAAAAAAAAAAAGP//AAAALmF2Y0MBQsAe/+EAFmdCwB7ZHsBEAAADAAQAAAMAEDxYuSABAAVoy4PLIAAAABBwYXNwAAAAAQAAAAEAAAAUYnRydAAAAAAAABRoAAAUaAAAABhzdHRzAAAAAAAAAAEAAAACAAAgAAAAABRzdHNzAAAAAAAAAAEAAAABAAAAHHN0c2MAAAAAAAAAAQAAAAEAAAACAAAAAQAAABxzdHN6AAAAAAAAAAAAAAACAAACgwAAAAoAAAAUc3RjbwAAAAAAAAABAAADWwAAAGJ1ZHRhAAAAWm1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAG1kaXJhcHBsAAAAAAAAAAAAAAAALWlsc3QAAAAlqXRvbwAAAB1kYXRhAAAAAQAAAABMYXZmNTkuMjcuMTAwAAAACGZyZWUAAAKVbWRhdAAAAnAGBf//bNxF6b3m2Ui3lizYINkj7u94MjY0IC0gY29yZSAxNjQgcjMwOTUgYmFlZTQwMCAtIEguMjY0L01QRUctNCBBVkMgY29kZWMgLSBDb3B5bGVmdCAyMDAzLTIwMjIgLSBodHRwOi8vd3d3LnZpZGVvbGFuLm9yZy94MjY0Lmh0bWwgLSBvcHRpb25zOiBjYWJhYz0wIHJlZj0zIGRlYmxvY2s9MTowOjAgYW5hbHlzZT0weDE6MHgxMTEgbWU9aGV4IHN1Ym1lPTcgcHN5PTEgcHN5X3JkPTEuMDA6MC4wMCBtaXhlZF9yZWY9MSBtZV9yYW5nZT0xNiBjaHJvbWFfbWU9MSB0cmVsbGlzPTEgOHg4ZGN0PTAgY3FtPTAgZGVhZHpvbmU9MjEsMTEgZmFzdF9wc2tpcD0xIGNocm9tYV9xcF9vZmZzZXQ9LTIgdGhyZWFkcz0xIGxvb2thaGVhZF90aHJlYWRzPTEgc2xpY2VkX3RocmVhZHM9MCBucj0wIGRlY2ltYXRlPTEgaW50ZXJsYWNlZD0wIGJsdXJheV9jb21wYXQ9MCBjb25zdHJhaW5lZF9pbnRyYT0wIGJmcmFtZXM9MCB3ZWlnaHRwPTAga2V5aW50PTI1MCBrZXlpbnRfbWluPTIgc2NlbmVjdXQ9NDAgaW50cmFfcmVmcmVzaD0wIHJjX2xvb2thaGVhZD00MCByYz1jcmYgbWJ0cmVlPTEgY3JmPTIzLjAgcWNvbXA9MC42MCBxcG1pbj0wIHFwbWF4PTY5IHFwc3RlcD00IGlwX3JhdGlvPTEuNDAgYXE9MToxLjAwAIAAAAALZYiEBTyYoAA/v4AAAAAGQZo4CXqA',
      async acquire() {
        this.active = true;
        // Layer 1: Native W3C Screen Wake Lock API (Android Chrome, iOS Safari 16.4+, PWA)
        let hasNativeLock = false;
        try {
          if ('wakeLock' in navigator && navigator.wakeLock && navigator.wakeLock.request) {
            if (this.sentinel) { try { await this.sentinel.release(); } catch (_) {} }
            this.sentinel = await navigator.wakeLock.request('screen');
            hasNativeLock = !!this.sentinel;
            this.sentinel.addEventListener('release', () => {
              this.sentinel = null;
            });
          }
        } catch (_) {}
        if (hasNativeLock) return;
        // Layer 2: Silent inline looping video fallback (ONLY when native wakeLock unavailable, avoiding iOS audio session hijack)
        try {
          if (!this.video) {
            const v = document.createElement('video');
            v.setAttribute('playsinline', '');
            v.setAttribute('webkit-playsinline', '');
            v.muted = true;
            v.loop = true;
            v.src = this.mp4DataUri;
            v.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0.001;pointer-events:none;left:-10px;top:-10px;z-index:-1;';
            document.body.appendChild(v);
            this.video = v;
          }
          const p = this.video.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } catch (_) {}
      },
      release() {
        this.active = false;
        if (this.sentinel) {
          try { this.sentinel.release(); } catch (_) {}
          this.sentinel = null;
        }
        if (this.video) {
          try { this.video.pause(); } catch (_) {}
        }
      }
    };
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && ScreenKeepAwake.active) {
        ScreenKeepAwake.acquire();
      }
    });

    const VR_STORY_BEATS = [
          {
                    "at": 1,
                    "r": "n",
                    "t": "滴滴滴！星际传送门启动啦！欢迎来到第一周超级奇观大巡游！今天我们要驾驶时空飞船，一口气重游五大神奇世界！"
          },
          {
                    "at": 14,
                    "r": "h",
                    "t": "终极金色帝皇铠甲发布特别任务：收集五色星光通行证，邀请本周认识的所有好朋友，一起去童话森林开周度总派对！"
          },
          {
                    "at": 27,
                    "r": "n",
                    "t": "第一站，我们嗖的一声钻进了黑白旋转的太空虫洞！火焰铠甲稳稳护航，眼睛轻轻盯住正中央发光的飞船核心！"
          },
          {
                    "at": 40,
                    "r": "c",
                    "t": "阿嚏！哈哈，小勇士你回来啦！我是爱打喷嚏的小星星糖豆！这一周我都好好戴着小围巾，再也没把银河颜色打散啦！"
          },
          {
                    "at": 53,
                    "r": "h",
                    "t": "太棒了糖豆！我们是来接你参加周度烟花总派对的！快跳上时空飞船，帮我们点亮第一张火红色的太空星光通行证！"
          },
          {
                    "at": 66,
                    "r": "n",
                    "t": "黑白纵深虫洞一圈一圈迎面扑来，外星小飞碟咕噜也开着绿油油的飞碟在旁边挥手，还特意带了一大盒真甜甜圈！"
          },
          {
                    "at": 79,
                    "r": "c",
                    "t": "小勇士，你看虫洞正中央的光影护盾稳不稳呀？大声喊一句“太空通行证到手”，咱们立刻准备穿越第一道时空传送门！"
          },
          {
                    "at": 92,
                    "r": "h",
                    "t": "第一张火红星光通行证点亮！能量满格！下一站，时空飞船要变身深海潜艇，一头扎进蔚蓝海底找蓝鲸宝宝泡泡咯！"
          },
          {
                    "at": 105,
                    "r": "n",
                    "t": "倒数三、二、一！金色传送门在眼前张开，海水扑通一声涌了进来，欢迎进入神奇的立体深海世界！"
          },
          {
                    "at": 120,
                    "r": "h",
                    "t": "点亮第一颗周度大星星！第二站深海奇观到达！看，正中央的 3D 海洋水晶正随着十六秒呼吸节奏一近一远地旋转！"
          },
          {
                    "at": 133,
                    "r": "c",
                    "t": "啦啦啦，咕噜咕噜！小勇士你好呀，我是蓝鲸宝宝泡泡！我的海底音乐盒天天都在唱歌，连大章鱼嘟嘟都学会打节拍啦！"
          },
          {
                    "at": 146,
                    "r": "b",
                    "t": "咚咚锵，咚咚锵！哈哈，我八爪嘟嘟这回没把触手打成蝴蝶结！我还给周度派对准备了八个会发光的大贝壳鼓呢！"
          },
          {
                    "at": 159,
                    "r": "n",
                    "t": "哇，仔细看眼前的旋转立体海洋水晶，一会儿慢慢游近变大，一会儿又轻轻游远变小，像一颗真的浮在海水里的宝石！"
          },
          {
                    "at": 172,
                    "r": "h",
                    "t": "风鹰铠甲提醒小勇士：眼睛稳稳跟着旋转的立体水晶看，你有没有觉得它浮出画面了呢？大声告诉爸爸妈妈！"
          },
          {
                    "at": 185,
                    "r": "c",
                    "t": "泡泡和八爪嘟嘟都坐稳潜艇舱啦！我们把深海蓝色的第二张星光通行证送给小勇士，接下来要去漂浮在云朵上的水晶城！"
          },
          {
                    "at": 198,
                    "r": "b",
                    "t": "耶！我八爪嘟嘟还没坐过飞上天的潜艇呢，好期待呀！快看水晶旁边游过去好多五颜六色的小气泡！"
          },
          {
                    "at": 211,
                    "r": "h",
                    "t": "第二张深海蓝通行证点亮！潜艇引擎切换成星光飞行模式，哗啦一下冲出海面，直奔云端的魔幻立体水晶城！"
          },
          {
                    "at": 224,
                    "r": "n",
                    "t": "金色时空传送门再次亮起，柔和的魔法波纹在夜空里展开，水晶小王子小星已经在城堡阳台上向我们招手啦！"
          },
          {
                    "at": 240,
                    "r": "c",
                    "t": "点亮第二颗周度大星星！欢迎回到魔幻水晶城！小勇士，你看，我的星光宝石现在一点也不害怕了，正跳着缩放魔法舞呢！"
          },
          {
                    "at": 253,
                    "r": "n",
                    "t": "这一站是正弦波纹与精细彩色宝石的奇幻组合：一只眼看柔和波纹，另一只眼看阶梯缩放的星光宝石，每三十秒公平互换！"
          },
          {
                    "at": 266,
                    "r": "b",
                    "t": "咕咕！猫头鹰管家糊涂涂来也！这次我专门请小王子帮我把单片眼镜戴正啦，绝对不会再把宝石看成小花生咯！"
          },
          {
                    "at": 279,
                    "r": "h",
                    "t": "哈哈，糊涂涂真棒！小勇士快看正中央的魔法星光宝石，它每十秒就会缩小一号，缩到最小时你依然能看清它的棱角吗？"
          },
          {
                    "at": 292,
                    "r": "c",
                    "t": "如果看得清清楚楚，就大声喊一句“星光宝石亮晶晶”，帮我们把第三张紫水晶通行证收进帝皇勋章盒里！"
          },
          {
                    "at": 305,
                    "r": "n",
                    "t": "哗啦一声，水晶城的长廊洒下一阵七彩折纸星星，糖豆小星星和水晶小王子一见面就聊得咯咯笑个不停。"
          },
          {
                    "at": 318,
                    "r": "b",
                    "t": "咕咕，太热闹啦！听说下一站要去彩虹云端王国接小飞行员团团，咱们赶紧出发，别让大雷云又睡着打呼噜咯！"
          },
          {
                    "at": 331,
                    "r": "h",
                    "t": "第三张紫水晶通行证点亮！银白闪电铠甲打开高空加速羽翼，时空飞船冲破星云，直飞暖洋洋的彩虹云端王国！"
          },
          {
                    "at": 344,
                    "r": "n",
                    "t": "云朵像软绵绵的棉花糖一样在两旁铺开，一圈圈彩色的同心云环和中央旋转的亮白星芒正迎面转起来啦！"
          },
          {
                    "at": 360,
                    "r": "h",
                    "t": "点亮第三颗周度大星星！第四站彩虹云端王国到达！一只眼看彩色同心云环和红十字，另一只眼看正中央旋转的亮白星芒！"
          },
          {
                    "at": 373,
                    "r": "c",
                    "t": "突突突，小勇士我来接应啦！我是云端小飞行员团团！自从修好云朵大风车，云端王国每天都挂着两条大彩虹呢！"
          },
          {
                    "at": 386,
                    "r": "b",
                    "t": "呼呼，大家好呀，我是大雷云轰隆隆！今天我可是精神抖擞，绝对不打呼噜，还特意背了一大袋棉花糖送给森林小伙伴！"
          },
          {
                    "at": 399,
                    "r": "n",
                    "t": "每隔三十秒，左右两只眼睛轮流负责外圈同心云环和中心旋转星芒，就像在云海上跳一支默契十足的双人飞行舞！"
          },
          {
                    "at": 412,
                    "r": "h",
                    "t": "小勇士，眼睛稳稳停在画面最中间的星芒和小红十字上，大声喊一句“云端通行证满格”，迎接第四张金光通行证！"
          },
          {
                    "at": 425,
                    "r": "c",
                    "t": "耶！第四张彩虹金通行证到手啦！现在飞船上坐满了太空、深海、水晶城和云端的好朋友，最后一站童话森林就在下面！"
          },
          {
                    "at": 438,
                    "r": "b",
                    "t": "哇，往下看，翡翠绿的极光已经在童话森林夜空里亮起来啦，小狐狸阿狸一定把五彩灯笼全都挂好等我们呢！"
          },
          {
                    "at": 451,
                    "r": "h",
                    "t": "黑金大地铠甲和五位铠甲勇士齐声欢呼！启动最后一次时空降落，向终点站——童话森林周度总派对出发！"
          },
          {
                    "at": 464,
                    "r": "n",
                    "t": "时空飞船轻飘飘地降落在铺满萤火虫的森林草地上，所有好朋友排着队欢呼着走下舷梯！"
          },
          {
                    "at": 480,
                    "r": "c",
                    "t": "点亮第四颗周度大星星！欢迎来到终点站童话森林！我是小狐狸阿狸，快看我和猫头鹰爷爷挂满整片树林的魔法彩灯！"
          },
          {
                    "at": 493,
                    "r": "n",
                    "t": "彩窗马赛克光斑和温柔月光每四秒在左右眼交替流转，把糖豆、泡泡、八爪嘟嘟、小星、团团和阿狸照得亮晶晶的！"
          },
          {
                    "at": 506,
                    "r": "h",
                    "t": "五张星光通行证全部集齐！终极金色帝皇铠甲举起超级周度金奖杯！小勇士，这整整一周七天的训练，你每一天都太棒了！"
          },
          {
                    "at": 519,
                    "r": "b",
                    "t": "八爪嘟嘟敲起贝壳鼓，轰隆隆放起棉花糖礼炮，糊涂涂和猫头鹰爷爷一起跳起踢踏舞，全宇宙最热闹的派对开始啦！"
          },
          {
                    "at": 532,
                    "r": "h",
                    "t": "小勇士坚持到了最后冲刺！最后三十秒，把眼睛睁得大大的，跟着帝皇铠甲和所有好朋友，欣赏最盛大的立体大烟花！"
          },
          {
                    "at": 546,
                    "r": "n",
                    "t": "红的、蓝的、金的、紫的立体烟花在极光夜空里一朵接一朵盛开，仿佛在为小勇士一整周的坚持喝彩鼓掌。"
          },
          {
                    "at": 560,
                    "r": "c",
                    "t": "小勇士，第一周七大奇观全部通关啦！下一周还有工程车大工地、冰雪极光列车、糖果魔法工厂等七个全新世界等着你哦！"
          },
          {
                    "at": 574,
                    "r": "h",
                    "t": "五颗周度大星星全部点亮！超级奇观周度巡游大胜利！第一周超级荣誉金奖杯属于最勇敢的小勇士！"
          },
          {
                    "at": 588,
                    "r": "n",
                    "t": "今天十分钟的周度总巡游圆满结束啦，等画面停下，记得摘下眼镜望望远处放松休息，给最棒的自己鼓个掌吧！"
          }
];

    const VRAudio = {
      enabled: true,
      bgmTimer: null,
      step: 0,
      lastChapter: -1,
      lastEggIdx: -1,
      lastBeatIdx: -1,
      lastSpeakAt: 0,
      preferredVoice: null,
      voicesReady: false,
      studioFullTrack: (window.DAY_OBJ && window.DAY_OBJ.audioTrack) || './audio/day014_full.mp3',
      storyAudio: null,
      useFallbackTTS: (window.DAY_OBJ ? !window.DAY_OBJ.hasStudioAudio : false),
      lastWatchdogMs: 0,
      ensureStoryAudio() {
        if (!this.storyAudio) {
          const a = document.createElement('audio');
          a.setAttribute('playsinline', '');
          a.setAttribute('webkit-playsinline', '');
          a.preload = 'auto';
          a.volume = 1.0;
          a.style.display = 'none';
          a.src = this.studioFullTrack;
          a.addEventListener('error', () => {
            if (a.error && a.error.code === 4) this.useFallbackTTS = true;
          });
          try { if (document.body) document.body.appendChild(a); } catch (_) {}
          this.storyAudio = a;
        }
        return this.storyAudio;
      },
      playStudioFull() {
        if (!this.enabled || !SoundFX.enabled || this.useFallbackTTS) return false;
        try {
          if (navigator.audioSession && navigator.audioSession.type !== 'playback') {
            navigator.audioSession.type = 'playback';
          }
        } catch (_) {}
        try {
          const a = this.ensureStoryAudio();
          const wantTrack = (window.DAY_OBJ && window.DAY_OBJ.audioTrack) || this.studioFullTrack; this.studioFullTrack = wantTrack; if (!a.src || !a.src.includes(wantTrack.replace('./', ''))) a.src = wantTrack;
          if (!a.paused) { try { a.pause(); } catch (_) {} }
          try { if (a.readyState > 0 && a.currentTime > 0.1) a.currentTime = 0; } catch (_) {}
          a.muted = false;
          a.volume = 1.0;
          const p = a.play();
          if (p && p.catch) p.catch(() => {
            const onReady = () => {
              a.removeEventListener('canplay', onReady);
              if (this.bgmTimer && a.paused && this.enabled) {
                const p2 = a.play();
                if (p2 && p2.catch) p2.catch(() => {});
              }
            };
            a.addEventListener('canplay', onReady, { once: true });
          });
          return true;
        } catch (_) {
          return false;
        }
      },
      seekToTime(sec) {
        try {
          const a = this.storyAudio;
          if (a && !this.useFallbackTTS && a.readyState > 0) {
            const maxT = isFinite(a.duration) && a.duration > 1 ? Math.max(0, a.duration - 1) : 592;
            a.currentTime = Math.min(maxT, Math.max(0, sec));
            if (this.enabled && a.paused) {
              const p = a.play();
              if (p && p.catch) p.catch(() => {});
            }
          }
        } catch (_) {}
      },
      isIOS() {
        const ua = navigator.userAgent || '';
        return /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      },
      initVoices() {
        try {
          if (!window.speechSynthesis) return;
          if (this.isIOS()) {
            this.preferredVoice = null;
            this.voicesReady = true;
            return;
          }
          const pick = () => {
            const voices = window.speechSynthesis.getVoices() || [];
            const zh = voices.filter(v => /zh|cmn|chinese/i.test(v.lang || '') || /Tingting|Meijia|Xiaoxiao|Yu-shu|Sinji|Chinese|中文/i.test(v.name || ''));
            if (!zh.length) return;
            const preferred = zh.find(v => v.localService && /Tingting|Xiaoxiao|Xiaoyi|Yunjian|Meijia/i.test(v.name || ''))
              || zh.find(v => /zh[-_]CN/i.test(v.lang || ''))
              || zh[0];
            this.preferredVoice = preferred || null;
            this.voicesReady = true;
          };
          pick();
          if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
            window.speechSynthesis.onvoiceschanged = pick;
          }
        } catch (_) {}
      },
      start(themeId) {
        this.stop();
        this.initVoices();
        this.step = 0;
        this.lastChapter = -1;
        this.lastEggIdx = -1;
        this.lastBeatIdx = -1;
        this.lastSpeakAt = 0;
        const meta = VR_THEME_META[themeId] || VR_THEME_META[7];
        const intervalMs = 430;
        this.bgmTimer = setInterval(() => {
          if (!this.enabled || !SoundFX.enabled) return;
          const f = meta.notes[this.step % meta.notes.length];
          const mp3Playing = !!(this.storyAudio && !this.storyAudio.paused && !this.storyAudio.ended);
          const isSpeaking = mp3Playing || !!(window.speechSynthesis && window.speechSynthesis.speaking);
          const duck = mp3Playing ? 0.22 : (isSpeaking ? 0.36 : 1.0);
          this.playWaveNote(f, 0.30, 0.048 * duck, 'triangle');
          if (this.step % 2 === 0 && meta.bass) {
            const bf = meta.bass[Math.floor(this.step / 4) % meta.bass.length];
            this.playWaveNote(bf, 0.38, 0.036 * duck, 'sine');
          }
          this.step++;
        }, intervalMs);
        this.useFallbackTTS = false;
        this.lastChapter = 0;
        if (!this.playStudioFull()) {
          if (typeof VR_STORY_BEATS !== 'undefined' && VR_STORY_BEATS.length > 0) {
            this.lastBeatIdx = 0;
            const b0 = VR_STORY_BEATS[0];
            this.speak(b0.t, b0.r || 'n');
          }
        }
      },
      stop() {
        if (this.bgmTimer) { clearInterval(this.bgmTimer); this.bgmTimer = null; }
        this.lastBeatIdx = -1;
        this.lastSpeakAt = 0;
        try { if (this.storyAudio) { this.storyAudio.pause(); if (this.storyAudio.readyState > 0) this.storyAudio.currentTime = 0; } } catch (_) {}
        try { if (window.speechSynthesis && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) window.speechSynthesis.cancel(); } catch (_) {}
      },
      playWaveNote(freq, dur, vol, type = 'sine') {
        try {
          SoundFX.ensure();
          if (!SoundFX.ctx) return;
          const now = SoundFX.ctx.currentTime;
          const o = SoundFX.ctx.createOscillator(), g = SoundFX.ctx.createGain();
          o.type = type; o.frequency.setValueAtTime(freq, now);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(vol, now + 0.025);
          g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
          o.connect(g); g.connect(SoundFX.ctx.destination);
          o.start(now); o.stop(now + dur + 0.02);
        } catch (_) {}
      },
      playSoftNote(freq, dur, vol) {
        this.playWaveNote(freq, dur, vol, 'sine');
      },
      chimeEgg() {
        if (!this.enabled || !SoundFX.enabled) return;
        [659.3, 784.0, 1046.5].forEach((f, i) => setTimeout(() => this.playWaveNote(f, 0.22, 0.068, 'triangle'), i * 75));
      },
      chimeStar() {
        if (!this.enabled || !SoundFX.enabled) return;
        [523.3, 659.3, 784.0, 1046.5, 1318.5].forEach((f, i) => setTimeout(() => this.playWaveNote(f, 0.28, 0.075, 'triangle'), i * 85));
      },
      speak(text, role = 'n') {
        if (!this.enabled || !SoundFX.enabled) return;
        try {
          if (!window.speechSynthesis) return;
          if (this._speakTimer) { clearTimeout(this._speakTimer); this._speakTimer = null; }
          const doSpeak = () => {
            try {
              if (window.speechSynthesis.paused) window.speechSynthesis.resume();
              const u = new SpeechSynthesisUtterance(text);
              u.lang = 'zh-CN';
              if (this.preferredVoice && !this.isIOS()) u.voice = this.preferredVoice;
              const profiles = this.isIOS() ? {
                n: { rate: 0.92, pitch: 1.00 }, c: { rate: 0.94, pitch: 1.03 },
                h: { rate: 0.92, pitch: 0.99 }, b: { rate: 0.89, pitch: 0.97 }
              } : {
                n: { rate: 0.97, pitch: 1.08 }, c: { rate: 1.02, pitch: 1.18 },
                h: { rate: 0.97, pitch: 0.96 }, b: { rate: 0.92, pitch: 0.90 }
              };
              const p = profiles[role] || profiles.n;
              u.rate = p.rate; u.pitch = p.pitch; u.volume = 0.96;
              this._currentUtt = u;
              this.lastSpeakAt = Date.now();
              window.speechSynthesis.speak(u);
            } catch (_) {}
          };
          if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
            window.speechSynthesis.cancel();
            this._speakTimer = setTimeout(doSpeak, 60);
          } else {
            doSpeak();
          }
        } catch (_) {}
      },
      tick(t, themeId) {
        const ch = Math.max(0, Math.min(4, Math.floor(Math.max(0, t) / 120)));
        if (ch !== this.lastChapter) {
          this.lastChapter = ch;
          if (ch > 0) this.chimeStar();
        }
        if (this.enabled && !this.useFallbackTTS && this.storyAudio && this.storyAudio.paused && !this.storyAudio.ended && t > 2 && t < 590) {
          const nowMs = Date.now();
          if (nowMs - this.lastWatchdogMs > 3000) {
            this.lastWatchdogMs = nowMs;
            try { const p = this.storyAudio.play(); if (p && p.catch) p.catch(() => {}); } catch (_) {}
          }
        }
        if (this.useFallbackTTS && typeof VR_STORY_BEATS !== 'undefined') {
          const nextIdx = this.lastBeatIdx + 1;
          if (nextIdx < VR_STORY_BEATS.length) {
            const beat = VR_STORY_BEATS[nextIdx];
            if (t >= beat.at) {
              const speaking = !!(window.speechSynthesis && window.speechSynthesis.speaking);
              const sinceLast = Date.now() - this.lastSpeakAt;
              const overdue = (t - beat.at) >= 4.0;
              if (!speaking || overdue || sinceLast > 12500) {
                this.lastBeatIdx = nextIdx;
                this.speak(beat.t, beat.r || 'n');
              }
            }
          }
        }
        const eggCycle = Math.floor((t - 18) / 42);
        const eggLocal = (t - 18) - eggCycle * 42;
        if (t >= 18 && t < 570 && eggLocal >= 0 && eggLocal < 1.0 && eggCycle !== this.lastEggIdx) {
          this.lastEggIdx = eggCycle;
          this.chimeEgg();
        }
      }
    };

    /* ---- Reusable Clinical Grating & Optic Primitives ---- */
    function drawVRConcentric(ctx, cx, cy, size, t) {
      const s = size * (0.76 + 0.22 * Math.sin(t * 0.72));
      const x0 = cx - s / 2, y0 = cy - s / 2;
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, s, s); ctx.clip();
      ctx.fillStyle = '#030712'; ctx.fillRect(x0, y0, s, s);
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = Math.max(1.4, s * 0.011);
      for (let i = 0; i <= 12; i++) {
        const f = i / 12;
        ctx.beginPath();
        ctx.moveTo(cx, cy); ctx.lineTo(x0 + f * s, y0);
        ctx.moveTo(cx, cy); ctx.lineTo(x0 + f * s, y0 + s);
        ctx.moveTo(cx, cy); ctx.lineTo(x0, y0 + f * s);
        ctx.moveTo(cx, cy); ctx.lineTo(x0 + s, y0 + f * s);
        ctx.stroke();
      }
      const rings = 11, off = (t * 0.65) % 1;
      for (let i = 0; i < rings; i++) {
        const rw = s * ((i + off) / rings);
        if (rw < 4) continue;
        ctx.strokeStyle = i % 2 === 0 ? '#ffffff' : '#0f172a';
        ctx.lineWidth = Math.max(2, (s / rings) * 0.42);
        ctx.strokeRect(cx - rw / 2, cy - rw / 2, rw, rw);
      }
      ctx.restore();
    }

    function drawVROpticalRing(ctx, cx, cy, maxR, t, bright = 1) {
      const outerR = maxR * (0.74 + 0.24 * Math.cos(t * 0.65)), innerR = outerR * 0.46;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.16); ctx.globalAlpha = Math.max(0.45, Math.min(1, bright));
      for (let r = 0; r < 6; r++) {
        const r1 = innerR + ((outerR - innerR) * r) / 6, r2 = innerR + ((outerR - innerR) * (r + 1)) / 6;
        const ph = r % 2 === 0 ? 0 : 0.5;
        for (let s = 0; s < 40; s++) {
          const a1 = ((s + ph) / 40) * Math.PI * 2, a2 = ((s + ph + 0.96) / 40) * Math.PI * 2;
          ctx.beginPath(); ctx.arc(0, 0, r2, a1, a2); ctx.arc(0, 0, r1, a2, a1, true); ctx.closePath();
          ctx.fillStyle = (s + r) % 2 === 0 ? '#2563eb' : '#facc15'; ctx.fill();
        }
      }
      ctx.restore();
    }

    function drawVRNoiseGabor(ctx, cx, cy, size, t) {
      const s = size * (0.78 + 0.18 * (0.5 + 0.5 * Math.cos(t * 0.45)));
      const x0 = cx - s / 2, y0 = cy - s / 2;
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, s, s); ctx.clip();
      ctx.fillStyle = '#0c4a6e'; ctx.fillRect(x0, y0, s, s);
      ctx.translate(cx, cy); ctx.rotate(Math.PI / 5 + Math.sin(t * 0.25) * 0.25);
      const bands = 14, bw = (s * 1.5) / bands, shift = (t * 26) % (bw * 2);
      for (let i = -bands; i <= bands; i++) {
        const lum = Math.floor(110 + 95 * Math.sin(i * 1.3 + t * 2.2));
        ctx.fillStyle = `rgb(${Math.floor(lum * 0.35)},${Math.floor(lum * 0.82)},${Math.min(255, lum + 35)})`;
        ctx.fillRect(i * bw + shift - s, -s, bw * 0.68, s * 2);
      }
      ctx.restore();
    }

    function drawVRVortex(ctx, cx, cy, size, t) {
      const x = cx - size / 2, y = cy - size / 2;
      ctx.save(); ctx.beginPath(); ctx.rect(x, y, size, size); ctx.clip();
      ctx.fillStyle = '#0f172a'; ctx.fillRect(x, y, size, size);
      ctx.translate(cx, cy);
      for (let l = 9; l >= 1; l--) {
        const r = (l / 9) * size * 0.78, rot = t * 0.65 + l * 0.26;
        for (let a = 0; a < 16; a++) {
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, rot + (a / 16) * Math.PI * 2, rot + ((a + 1) / 16) * Math.PI * 2); ctx.closePath();
          ctx.fillStyle = (a + l) % 2 === 0 ? '#fef3c7' : '#0d9488'; ctx.fill();
        }
      }
      ctx.restore();
    }

    function drawVRRipples(ctx, cx, cy, size, t) {
      const maxR = size * 0.5, rings = 10, off = (t * 0.78) % 1;
      for (let i = rings; i >= 1; i--) {
        const r = ((i - off) / rings) * maxR;
        if (r <= 2) continue;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? '#f8fafc' : '#1e3a8a'; ctx.fill();
      }
    }

    function drawVRKaleidoscope(ctx, cx, cy, size, t) {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.25);
      const petals = 12, maxR = size * 0.46;
      const cols = ['#38bdf8', '#facc15', '#fb7185', '#4ade80'];
      for (let i = 0; i < petals; i++) {
        ctx.rotate((Math.PI * 2) / petals);
        ctx.fillStyle = cols[i % cols.length];
        ctx.beginPath(); ctx.ellipse(maxR * 0.52, 0, maxR * 0.34, maxR * 0.14, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    /* ---- Playful Story Characters & Easter Eggs ---- */
    function drawStarShape(ctx, x, y, r, color) {
      ctx.save(); ctx.translate(x, y); ctx.fillStyle = color; ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rr = i % 2 === 0 ? r : r * 0.46;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
        else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath(); ctx.fill(); ctx.restore();
    }

    function drawCuteRocket(ctx, x, y, sc, t, golden = false) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2.4) * 0.08);
      const boost = (t % 22) > 18 ? 1.55 : 1.0;
      // Flame
      ctx.fillStyle = golden ? '#fef08a' : '#f97316';
      ctx.beginPath(); ctx.moveTo(-sc * 0.16, sc * 0.34); ctx.lineTo(0, sc * (0.62 + 0.16 * Math.sin(t * 28)) * boost); ctx.lineTo(sc * 0.16, sc * 0.34); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.moveTo(-sc * 0.09, sc * 0.34); ctx.lineTo(0, sc * (0.48 + 0.1 * Math.cos(t * 32)) * boost); ctx.lineTo(sc * 0.09, sc * 0.34); ctx.closePath(); ctx.fill();
      // Fins
      ctx.fillStyle = golden ? '#f59e0b' : '#ef4444';
      ctx.beginPath(); ctx.moveTo(-sc * 0.24, sc * 0.08); ctx.lineTo(-sc * 0.44, sc * 0.36); ctx.lineTo(-sc * 0.22, sc * 0.32); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(sc * 0.24, sc * 0.08); ctx.lineTo(sc * 0.44, sc * 0.36); ctx.lineTo(sc * 0.22, sc * 0.32); ctx.closePath(); ctx.fill();
      // Body
      ctx.fillStyle = golden ? '#facc15' : '#f8fafc';
      ctx.beginPath(); ctx.ellipse(0, 0, sc * 0.25, sc * 0.42, 0, 0, Math.PI * 2); ctx.fill();
      // Nose
      ctx.fillStyle = golden ? '#ea580c' : '#ef4444';
      ctx.beginPath(); ctx.arc(0, -sc * 0.2, sc * 0.22, Math.PI, 0); ctx.fill();
      // Window
      ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = golden ? '#fff' : '#0284c7'; ctx.lineWidth = Math.max(2, sc * 0.05);
      ctx.beginPath(); ctx.arc(0, -sc * 0.02, sc * 0.12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    function drawCuteUFO(ctx, x, y, sc, t) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2) * 0.1);
      // Light beam
      ctx.fillStyle = 'rgba(103,232,249,0.22)';
      ctx.beginPath(); ctx.moveTo(-sc * 0.25, sc * 0.1); ctx.lineTo(-sc * 0.55, sc * 0.72); ctx.lineTo(sc * 0.55, sc * 0.72); ctx.lineTo(sc * 0.25, sc * 0.1); ctx.closePath(); ctx.fill();
      // Dome
      ctx.fillStyle = '#67e8f9'; ctx.beginPath(); ctx.arc(0, -sc * 0.05, sc * 0.28, Math.PI, 0); ctx.fill();
      // Cute alien eyes
      ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(0, -sc * 0.12, sc * 0.12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(-sc * 0.04, -sc * 0.13, sc * 0.025, 0, Math.PI * 2); ctx.arc(sc * 0.04, -sc * 0.13, sc * 0.025, 0, Math.PI * 2); ctx.fill();
      // Saucer
      ctx.fillStyle = '#a855f7'; ctx.beginPath(); ctx.ellipse(0, sc * 0.05, sc * 0.52, sc * 0.16, 0, 0, Math.PI * 2); ctx.fill();
      for (let i = -2; i <= 2; i++) {
        ctx.fillStyle = ((Math.floor(t * 6) + i + 4) % 2 === 0) ? '#facc15' : '#f472b6';
        ctx.beginPath(); ctx.arc(i * sc * 0.18, sc * 0.05, sc * 0.045, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    function drawJellyfish(ctx, x, y, sc, t, col) {
      ctx.save(); ctx.translate(x, y + Math.sin(t * 2.4 + x) * sc * 0.14);
      ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, sc * 0.06); ctx.lineCap = 'round';
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath(); ctx.moveTo(i * sc * 0.13, sc * 0.05);
        ctx.quadraticCurveTo(i * sc * 0.13 + Math.sin(t * 4 + i) * sc * 0.14, sc * 0.34, i * sc * 0.15, sc * 0.62);
        ctx.stroke();
      }
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, sc * 0.05, sc * 0.36, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-sc * 0.12, -sc * 0.08, sc * 0.06, 0, Math.PI * 2); ctx.arc(sc * 0.12, -sc * 0.08, sc * 0.06, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(-sc * 0.12, -sc * 0.08, sc * 0.03, 0, Math.PI * 2); ctx.arc(sc * 0.12, -sc * 0.08, sc * 0.03, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function drawWhale(ctx, x, y, sc, t) {
      ctx.save(); ctx.translate(x, y + Math.sin(t * 1.6) * sc * 0.08);
      // Tail
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.moveTo(sc * 0.55, 0); ctx.lineTo(sc * 0.88, -sc * 0.28 + Math.sin(t * 4) * sc * 0.08); ctx.lineTo(sc * 0.82, sc * 0.22); ctx.closePath(); ctx.fill();
      // Body
      ctx.fillStyle = '#0284c7'; ctx.beginPath(); ctx.ellipse(0, 0, sc * 0.65, sc * 0.38, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#bae6fd'; ctx.beginPath(); ctx.ellipse(-sc * 0.1, sc * 0.16, sc * 0.45, sc * 0.18, 0, 0, Math.PI); ctx.fill();
      // Eye & smile
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-sc * 0.34, -sc * 0.06, sc * 0.07, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(-sc * 0.35, -sc * 0.06, sc * 0.035, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(2, sc * 0.04);
      ctx.beginPath(); ctx.arc(-sc * 0.36, sc * 0.08, sc * 0.14, 0.15, 1.35); ctx.stroke();
      // Water spout
      ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = Math.max(2, sc * 0.04);
      ctx.beginPath(); ctx.moveTo(-sc * 0.15, -sc * 0.36); ctx.quadraticCurveTo(-sc * 0.25, -sc * 0.65, -sc * 0.42, -sc * 0.54);
      ctx.moveTo(-sc * 0.15, -sc * 0.36); ctx.quadraticCurveTo(-sc * 0.04, -sc * 0.65, sc * 0.12, -sc * 0.54); ctx.stroke();
      ctx.restore();
    }

    function drawCuteDino(ctx, x, y, sc, t) {
      ctx.save(); ctx.translate(x, y);
      const nod = Math.sin(t * 2.2) * sc * 0.06;
      ctx.fillStyle = '#22c55e';
      // Body & tail
      ctx.beginPath(); ctx.ellipse(0, sc * 0.18, sc * 0.38, sc * 0.26, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(sc * 0.28, sc * 0.18); ctx.quadraticCurveTo(sc * 0.65, sc * 0.28, sc * 0.72, sc * 0.02); ctx.lineTo(sc * 0.34, sc * 0.32); ctx.closePath(); ctx.fill();
      // Neck & head
      ctx.lineWidth = sc * 0.18; ctx.strokeStyle = '#22c55e'; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-sc * 0.22, sc * 0.08); ctx.quadraticCurveTo(-sc * 0.32, -sc * 0.26, -sc * 0.26, -sc * 0.42 + nod); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(-sc * 0.32, -sc * 0.44 + nod, sc * 0.18, sc * 0.13, 0, 0, Math.PI * 2); ctx.fill();
      // Spots
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.arc(0, sc * 0.1, sc * 0.07, 0, Math.PI * 2); ctx.arc(sc * 0.16, sc * 0.2, sc * 0.055, 0, Math.PI * 2); ctx.fill();
      // Blinking eye
      const blink = (t % 4.5) > 4.3;
      if (blink) {
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-sc * 0.42, -sc * 0.46 + nod); ctx.lineTo(-sc * 0.32, -sc * 0.46 + nod); ctx.stroke();
      } else {
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-sc * 0.37, -sc * 0.46 + nod, sc * 0.055, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(-sc * 0.38, -sc * 0.46 + nod, sc * 0.028, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    function drawBiplane(ctx, x, y, sc, t) {
      ctx.save(); ctx.translate(x, y + Math.sin(t * 2.5) * sc * 0.08); ctx.rotate(Math.sin(t * 1.8) * 0.06);
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.ellipse(0, 0, sc * 0.46, sc * 0.16, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#facc15'; ctx.fillRect(-sc * 0.22, -sc * 0.3, sc * 0.44, sc * 0.09); ctx.fillRect(-sc * 0.18, sc * 0.12, sc * 0.36, sc * 0.08);
      ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(-sc * 0.05, -sc * 0.1, sc * 0.11, Math.PI, 0); ctx.fill();
      // Spinning propeller
      ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = Math.max(2.5, sc * 0.06);
      const pr = sc * (0.14 + 0.16 * Math.abs(Math.sin(t * 24)));
      ctx.beginPath(); ctx.moveTo(sc * 0.48, -pr); ctx.lineTo(sc * 0.48, pr); ctx.stroke();
      ctx.restore();
    }

    function drawButterfly(ctx, x, y, sc, t, col) {
      ctx.save(); ctx.translate(x, y);
      const flap = 0.35 + 0.65 * Math.abs(Math.sin(t * 9 + x));
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.ellipse(-sc * 0.28 * flap, -sc * 0.1, sc * 0.3 * flap, sc * 0.22, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(sc * 0.28 * flap, -sc * 0.1, sc * 0.3 * flap, sc * 0.22, 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.ellipse(-sc * 0.22 * flap, sc * 0.16, sc * 0.2 * flap, sc * 0.15, 0.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(sc * 0.22 * flap, sc * 0.16, sc * 0.2 * flap, sc * 0.15, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1e293b'; ctx.fillRect(-sc * 0.04, -sc * 0.24, sc * 0.08, sc * 0.5);
      ctx.restore();
    }

    function drawEasterEgg(ctx, cx, cy, box, t, themeId, eyeSign) {
      if (t < 18 || t >= 570) return;
      const cycle = Math.floor((t - 18) / 42);
      const local = (t - 18) - cycle * 42;
      if (local < 0 || local > 8.5) return;
      // 1:1 balanced binocular alternation: even cycles slightly brighter in left eye, odd in right eye
      const favorLeft = (cycle % 2 === 0);
      const isFavored = (eyeSign < 0) ? favorLeft : !favorLeft;
      const fade = local < 1 ? local : (local > 7.5 ? (8.5 - local) : 1);
      const alpha = fade * (isFavored ? 1.0 : 0.62);
      const ex = cx + Math.sin(local * 1.1) * box * 0.18 + eyeSign * box * 0.018;
      const ey = cy - box * 0.04 + Math.cos(local * 1.5) * box * 0.1;
      const sc = box * 0.14;
      ctx.save(); ctx.globalAlpha = Math.max(0, alpha);
      // Glowing halo
      const gr = ctx.createRadialGradient(ex, ey, sc * 0.1, ex, ey, sc * 1.15);
      gr.addColorStop(0, 'rgba(250,204,21,0.75)'); gr.addColorStop(1, 'rgba(250,204,21,0)');
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(ex, ey, sc * 1.15, 0, Math.PI * 2); ctx.fill();
      if (themeId === 1) {
        drawCuteRocket(ctx, ex, ey, sc * 0.9, t, true);
      } else if (themeId === 2) {
        // Glowing golden fish
        ctx.fillStyle = '#facc15';
        ctx.beginPath(); ctx.ellipse(ex, ey, sc * 0.55, sc * 0.34, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(ex + sc * 0.45, ey); ctx.lineTo(ex + sc * 0.82, ey - sc * 0.3); ctx.lineTo(ex + sc * 0.82, ey + sc * 0.3); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(ex - sc * 0.24, ey - sc * 0.06, sc * 0.07, 0, Math.PI * 2); ctx.fill();
      } else if (themeId === 3) {
        // Rainbow dino egg
        ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.ellipse(ex, ey, sc * 0.38, sc * 0.5, 0, 0, Math.PI * 2); ctx.fill();
        ['#ef4444', '#38bdf8', '#22c55e', '#a855f7'].forEach((c, i) => {
          ctx.fillStyle = c; ctx.beginPath(); ctx.arc(ex + (i - 1.5) * sc * 0.16, ey + ((i % 2) ? -sc * 0.12 : sc * 0.12), sc * 0.09, 0, Math.PI * 2); ctx.fill();
        });
      } else if (themeId === 4) {
        // Golden magic key
        ctx.strokeStyle = '#facc15'; ctx.lineWidth = Math.max(3, sc * 0.14); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(ex - sc * 0.25, ey, sc * 0.22, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ex - sc * 0.03, ey); ctx.lineTo(ex + sc * 0.55, ey); ctx.moveTo(ex + sc * 0.32, ey); ctx.lineTo(ex + sc * 0.32, ey + sc * 0.2); ctx.moveTo(ex + sc * 0.5, ey); ctx.lineTo(ex + sc * 0.5, ey + sc * 0.2); ctx.stroke();
      } else if (themeId === 5) {
        // Golden crown cloud
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(ex - sc * 0.22, ey + sc * 0.1, sc * 0.22, 0, Math.PI * 2); ctx.arc(ex + sc * 0.22, ey + sc * 0.1, sc * 0.22, 0, Math.PI * 2); ctx.arc(ex, ey, sc * 0.28, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#facc15';
        ctx.beginPath(); ctx.moveTo(ex - sc * 0.26, ey - sc * 0.16); ctx.lineTo(ex - sc * 0.2, ey - sc * 0.45); ctx.lineTo(ex, ey - sc * 0.26); ctx.lineTo(ex + sc * 0.2, ey - sc * 0.45); ctx.lineTo(ex + sc * 0.26, ey - sc * 0.16); ctx.closePath(); ctx.fill();
      } else if (themeId === 6) {
        // Glowing firefly jar
        ctx.fillStyle = 'rgba(254,240,138,0.85)'; ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(ex - sc * 0.28, ey - sc * 0.32, sc * 0.56, sc * 0.68, sc * 0.14); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ea580c'; ctx.fillRect(ex - sc * 0.22, ey - sc * 0.44, sc * 0.44, sc * 0.14);
        drawStarShape(ctx, ex, ey, sc * 0.16, '#ffffff');
      } else {
        drawStarShape(ctx, ex, ey, sc * 0.52, '#facc15');
        drawStarShape(ctx, ex, ey, sc * 0.26, '#ffffff');
      }
      ctx.restore();
    }

    function draw3DFireworks(ctx, cx, cy, box, t, eyeSign) {
      const colors = ['#facc15', '#fb7185', '#38bdf8', '#4ade80', '#c084fc', '#fb923c'];
      for (let f = 0; f < 5; f++) {
        const period = 2.1 + f * 0.33;
        const phase = ((t + f * 0.7) % period) / period;
        const fx = cx + Math.sin(f * 2.1 + Math.floor((t + f * 0.7) / period)) * box * 0.34 + eyeSign * (f % 2 === 0 ? 10 : -8);
        const fy = cy + Math.cos(f * 1.7) * box * 0.24 - box * 0.05;
        const maxR = box * (0.22 + (f % 3) * 0.07);
        const r = phase * maxR;
        const alpha = Math.max(0, 1 - phase * 1.05);
        ctx.save(); ctx.globalAlpha = alpha;
        for (let p = 0; p < 14; p++) {
          const a = (p / 14) * Math.PI * 2 + f;
          const px = fx + Math.cos(a) * r, py = fy + Math.sin(a) * r + phase * phase * box * 0.06;
          ctx.fillStyle = colors[(f + p) % colors.length];
          ctx.beginPath(); ctx.arc(px, py, Math.max(2.5, box * 0.016 * (1 - phase * 0.4)), 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    }

    /* ---- Theme Eye Renderers (Balanced Dual-Eye Stimulation + Story) ---- */

