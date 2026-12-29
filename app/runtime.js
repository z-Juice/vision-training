/* Vision Training v7.0.0 — Unified Runtime Host & 180-Day Date Sync */
'use strict';
    /* ================= RUNTIME HOST FOR ANY DAY ================= */
    const AppRuntime = {
      currentDay: null,
      activeScreen: 'hub',
      previewRaf: null,
      demoRaf: null,

      // Tablet state
      tCanvas: null, tCtx: null, tRaf: null, tRun: false, tPause: false, tStarted: false,
      tRem: 600, tLast: 0, tAnim: 0, level: 1, stars: 0, lvElapsed: 0, lvTimeout: 45,
      usedHint: false, timedOut: false, stats: { independent: 0, hinted: 0, timeout: 0 },
      ctrl: null, lock: false,

      // VR state
      vCanvas: null, vCtx: null, vRaf: null, vRun: false, vPause: false, vElapsed: 0, vLast: 0,

      init(isSingleDayMode, dayObj) {
        this.isSingleDayMode = isSingleDayMode;
        try { this.tabletRotLand = localStorage.getItem('vt_tablet_land') !== '0'; } catch (_) { this.tabletRotLand = true; }
        this.tCanvas = document.getElementById('tablet-canvas');
        this.tCtx = this.tCanvas.getContext('2d');
        this.vCanvas = document.getElementById('vr-canvas');
        this.vCtx = this.vCanvas.getContext('2d');
        this.bindCanvasEvents();
        this.bindUI();
        if (isSingleDayMode) {
          this.selectDay(dayObj, true);
        } else {
          this.renderHubCards();
          this.showScreen('hub');
        }
      },

      selectDay(dayObj, stayOnDayHome = true) {
        this.currentDay = dayObj;
        document.getElementById('day-badge-label').textContent = dayObj.cycle > 1 ? `${dayObj.label} · 第${dayObj.cycle}轮` : dayObj.label;
        document.getElementById('day-heading').textContent = `视力训练 · 第 ${dayObj.day} 天`;
        document.getElementById('t-card-title').textContent = dayObj.tabletTitle;
        document.getElementById('t-card-desc').textContent = dayObj.tabletDesc;
        document.getElementById('t-card-chips').innerHTML = dayObj.tabletTags.map(x => `<span class="chip">${x}</span>`).join('');
        document.getElementById('v-card-title').textContent = dayObj.vrTitle;
        document.getElementById('v-card-desc').textContent = dayObj.vrDesc;
        document.getElementById('v-card-chips').innerHTML = dayObj.vrTags.map(x => `<span class="chip">${x}</span>`).join('');
        this.refreshDoneBadges();
        if (stayOnDayHome) this.showScreen('day');
      },

      refreshDoneBadges() {
        const p = loadProgress();
        if (this.currentDay) {
          const d = p[this.currentDay.day] || {};
          document.getElementById('t-done-badge').classList.toggle('show', !!d.tablet);
          document.getElementById('v-done-badge').classList.toggle('show', !!d.vr);
        }
        if (!this.isSingleDayMode) this.renderHubCards();
      },

      renderHubCards() {
        const grid = document.getElementById('hub-week-grid');
        if (!grid) return;
        const p = loadProgress();
        grid.innerHTML = '';
        DAYS_DATA.forEach(d => {
          const st = p[d.day] || {};
          const doneCount = (st.tablet ? 1 : 0) + (st.vr ? 1 : 0);
          const el = document.createElement('div');
          el.className = 'day-card';
          el.innerHTML = `
            <div class="day-card-top">
              <span class="day-num">${d.label}</span>
              <span class="day-status ${doneCount === 2 ? 'done' : ''}">${doneCount === 2 ? '已完成' : doneCount === 1 ? '完成 1/2' : '待开始'}</span>
            </div>
            <h3>${d.tabletShort} + ${d.vrShort}</h3>
            <div class="day-sub">平板：${d.tabletTitle}<br/>VR：${d.vrTitle}</div>
          `;
          el.addEventListener('click', () => this.selectDay(d, true));
          grid.appendChild(el);
        });
      },

      showScreen(name) {
        this.activeScreen = name;
        this.syncOrientationLock();
        ['hub', 'day', 'tablet', 'vr'].forEach(k => {
          const el = document.getElementById(`${k}-screen`);
          if (el) el.classList.toggle('active', k === name);
        });
        if (name === 'day') {
          this.stopTablet(); this.stopVR(); this.startDayPreviews();
        } else if (name === 'hub') {
          this.stopTablet(); this.stopVR(); this.stopDayPreviews(); this.renderHubCards();
        } else {
          this.stopDayPreviews();
        }
      },

      startDayPreviews() {
        this.stopDayPreviews();
        const tc = document.getElementById('preview-t-canvas'), vc = document.getElementById('preview-v-canvas');
        const loop = (ts) => {
          if (this.activeScreen !== 'day' || !this.currentDay) return;
          const t = ts / 1000;
          [tc, vc].forEach((c, idx) => {
            const rect = c.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
            const w = Math.max(2, Math.round(rect.width * dpr)), h = Math.max(2, Math.round(rect.height * dpr));
            if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
            const ctx = c.getContext('2d');
            if (idx === 0) {
              drawWeek2TabletPreview(ctx, w, h, t, this.currentDay.tabletType);
            } else {
              renderVRFrame(ctx, w, h, t, 600, this.currentDay.vrTheme);
            }
          });
          this.previewRaf = requestAnimationFrame(loop);
        };
        this.previewRaf = requestAnimationFrame(loop);
      },
      stopDayPreviews() { if (this.previewRaf) cancelAnimationFrame(this.previewRaf); this.previewRaf = null; },

      /* ---- TABLET FLOW ---- */
      openTabletDemo() {
        this.tRem = 600; this.level = 1; this.stars = 0; this.stats = { independent: 0, hinted: 0, timeout: 0 };
        this.tStarted = false; this.tPause = true; this.tRun = true; this.lock = false;
        this.ctrl = createGameController(this.currentDay.tabletType, this);
        this.loadTabletLevel(1);
        document.getElementById('tablet-screen').classList.remove('immersive');
        this.showScreen('tablet');
        this.resizeTablet();
        this.ctrl.render(this.tCtx, this.tCanvas.width, this.tCanvas.height, 0);
        document.getElementById('demo-title').textContent = `${this.currentDay.tabletShort} · 动作示范`;
        document.getElementById('demo-desc').textContent = this.currentDay.tabletHint;
        document.getElementById('tablet-demo-modal').classList.add('open');
        this.startDemoLoop();
      },

      startDemoLoop() {
        if (this.demoRaf) cancelAnimationFrame(this.demoRaf);
        const c = document.getElementById('demo-anim-canvas');
        const loop = (ts) => {
          if (!document.getElementById('tablet-demo-modal').classList.contains('open')) return;
          const t = ts / 1000, rect = c.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
          const w = Math.max(2, Math.round(rect.width * dpr)), h = Math.max(2, Math.round(rect.height * dpr));
          if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
          const ctx = c.getContext('2d');
          drawWeek2TabletPreview(ctx, w, h, t, this.currentDay.tabletType);
          this.demoRaf = requestAnimationFrame(loop);
        };
        this.demoRaf = requestAnimationFrame(loop);
      },

      startTabletPlay() {
        SoundFX.unlock();
        if (this.demoRaf) cancelAnimationFrame(this.demoRaf);
        document.getElementById('tablet-demo-modal').classList.remove('open');
        document.getElementById('tablet-pause-modal').classList.remove('open');
        document.getElementById('tablet-finish-modal').classList.remove('open');
        this.tStarted = true; this.tPause = false; this.tRun = true; this.tLast = performance.now();
        this.resizeTablet();
        if (this.tRaf) cancelAnimationFrame(this.tRaf);
        const loop = (now) => {
          if (!this.tRun) return;
          const dt = Math.max(0, Math.min(0.1, (now - this.tLast) / 1000)); this.tLast = now;
          if (!this.tPause) {
            this.tAnim += dt;
            this.tRem = Math.max(0, this.tRem - dt);
            if (!this.lock) {
              this.lvElapsed += dt;
              if (!this.timedOut && this.lvElapsed >= this.lvTimeout) { this.timedOut = true; this.ctrl.onHint(); }
              this.ctrl.update(dt);
            }
            this.updateTabletTimer();
            if (this.tRem <= 0) { this.finishTablet(); return; }
          }
          this.ctrl.render(this.tCtx, this.tCanvas.width, this.tCanvas.height, this.tAnim);
          this.tRaf = requestAnimationFrame(loop);
        };
        this.tRaf = requestAnimationFrame(loop);
      },

      stopTablet() {
        this.tRun = false; this.tPause = true;
        if (this.tRaf) cancelAnimationFrame(this.tRaf);
        if (this.demoRaf) cancelAnimationFrame(this.demoRaf);
        this.tRaf = null;
        ['tablet-demo-modal', 'tablet-pause-modal', 'tablet-finish-modal'].forEach(id => document.getElementById(id).classList.remove('open'));
        document.getElementById('level-banner').classList.remove('show');
      },

      setLevelMeta(name, timeout) {
        this.lvTimeout = timeout;
        document.getElementById('hud-stars').textContent = this.stars;
        document.getElementById('hud-level').textContent = this.level;
        document.getElementById('hud-shape').textContent = `· ${name}`;
      },
      addStars(n) { this.stars += n; document.getElementById('hud-stars').textContent = this.stars; },
      loadTabletLevel(lv) {
        this.level = lv; this.usedHint = false; this.timedOut = false; this.lvElapsed = 0;
        this.ctrl.loadLevel(lv); this.updateTabletTimer();
      },
      clearLevel() {
        if (this.lock) return;
        this.lock = true;
        let tierUpMsg = '';
        if (this.timedOut) { this.stats.timeout++; try { localStorage.setItem(STREAK_KEY, '0'); } catch (_) {} }
        else if (this.usedHint) { this.stats.hinted++; try { localStorage.setItem(STREAK_KEY, '0'); } catch (_) {} }
        else {
          this.stats.independent++;
          try {
            const st = parseInt(localStorage.getItem(STREAK_KEY) || '0', 10) + 1;
            const curT = getPrecisionTier();
            if (st >= 5 && curT < 3) {
              const nt = setPrecisionTier(curT + 1);
              localStorage.setItem(STREAK_KEY, '0');
              refreshCalAndTierButtons();
              tierUpMsg = ` · 精细度升至「${TIER_NAMES[nt]}」`;
            } else {
              localStorage.setItem(STREAK_KEY, String(st));
            }
          } catch (_) {}
        }
        this.addStars(5); SoundFX.levelUp();
        const nextLv = this.level + 1;
        document.getElementById('banner-big').textContent = '恭喜过关！';
        document.getElementById('banner-sub').textContent = `LV UP · 第 ${nextLv} 关${tierUpMsg}`;
        const b = document.getElementById('level-banner'); b.classList.add('show');
        setTimeout(() => {
          if (!this.tRun) return;
          b.classList.remove('show'); this.loadTabletLevel(nextLv); this.lock = false;
        }, 1200);
      },
      pauseTablet() {
        this.tPause = true;
        document.getElementById('pause-indep').textContent = this.stats.independent;
        document.getElementById('pause-hinted').textContent = this.stats.hinted;
        document.getElementById('pause-timeout').textContent = this.stats.timeout;
        document.getElementById('tablet-pause-modal').classList.add('open');
      },
      resumeTablet() {
        document.getElementById('tablet-pause-modal').classList.remove('open');
        document.getElementById('tablet-demo-modal').classList.remove('open');
        if (this.demoRaf) cancelAnimationFrame(this.demoRaf);
        this.tPause = false; this.tLast = performance.now();
      },
      finishTablet() {
        this.tRun = false; this.tPause = true;
        markDone(this.currentDay.day, 'tablet'); this.refreshDoneBadges(); SoundFX.complete();
        document.getElementById('finish-stars').textContent = this.stars;
        document.getElementById('finish-level').textContent = this.level;
        document.getElementById('finish-indep').textContent = this.stats.independent;
        document.getElementById('finish-hinted').textContent = this.stats.hinted;
        document.getElementById('finish-timeout').textContent = this.stats.timeout;
        document.getElementById('tablet-finish-modal').classList.add('open');
      },
      resizeTablet() {
        const el = this.tCanvas.parentElement, dpr = Math.min(window.devicePixelRatio || 1, 2);
        this.tCanvas.width = Math.max(2, Math.round(el.clientWidth * dpr));
        this.tCanvas.height = Math.max(2, Math.round(el.clientHeight * dpr));
      },
      updateTabletTimer() {
        const s = Math.ceil(this.tRem);
        document.getElementById('tablet-timer').textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
      },

      /* ---- VR FLOW ---- */
      openVRIntro() {
        try { VRAudio.ensureStoryAudio(); } catch (_) {}
        this.vElapsed = 0; this.vRun = false; this.vPause = true;
        this.showScreen('vr'); this.resizeVR();
        const meta = VR_THEME_META[this.currentDay.vrTheme] || VR_THEME_META[1];
        const tEl = document.getElementById('vr-intro-title');
        if (tEl) tEl.textContent = `VR 故事剧场 · ${meta.name}`;
        this.vCtx.fillStyle = '#020617'; this.vCtx.fillRect(0, 0, this.vCanvas.width, this.vCanvas.height);
        document.getElementById('vr-intro-modal').classList.add('open');
      },
      startVRPlay() {
        SoundFX.unlock(true); enterFullscreenSafe(); ScreenKeepAwake.acquire();
        document.getElementById('vr-intro-modal').classList.remove('open');
        document.getElementById('vr-finish-modal').classList.remove('open');
        this.vRun = true; this.vPause = false; this.vLast = performance.now(); this.resizeVR();
        VRAudio.start(this.currentDay.vrTheme);
        if (this.vRaf) cancelAnimationFrame(this.vRaf);
        const loop = (now) => {
          if (!this.vRun) return;
          const dt = Math.max(0, Math.min(0.1, (now - this.vLast) / 1000)); this.vLast = now;
          if (!this.vPause) {
            this.vElapsed = Math.max(0, Math.min(600, this.vElapsed + dt));
            VRAudio.tick(this.vElapsed, this.currentDay.vrTheme);
            renderVRFrame(this.vCtx, this.vCanvas.width, this.vCanvas.height, this.vElapsed, 600, this.currentDay.vrTheme);
            if (this.vElapsed >= 600) {
              this.vRun = false; VRAudio.stop(); ScreenKeepAwake.release(); markDone(this.currentDay.day, 'vr'); this.refreshDoneBadges(); SoundFX.complete();
              document.getElementById('vr-finish-modal').classList.add('open'); return;
            }
          }
          this.vRaf = requestAnimationFrame(loop);
        };
        this.vRaf = requestAnimationFrame(loop);
      },
      nextVRChapter() {
        if (!this.vRun) return;
        const nextCh = Math.floor(this.vElapsed / 120) + 1;
        this.vElapsed = nextCh < 5 ? nextCh * 120 : 576;
        VRAudio.seekToTime(this.vElapsed);
        VRAudio.tick(this.vElapsed, this.currentDay.vrTheme);
        renderVRFrame(this.vCtx, this.vCanvas.width, this.vCanvas.height, this.vElapsed, 600, this.currentDay.vrTheme);
      },
      stopVR() {
        this.vRun = false; this.vPause = true;
        VRAudio.stop(); ScreenKeepAwake.release();
        if (this.vRaf) cancelAnimationFrame(this.vRaf);
        this.vRaf = null;
        document.getElementById('vr-intro-modal').classList.remove('open');
        document.getElementById('vr-finish-modal').classList.remove('open');
      },
      resizeVR() {
        const el = this.vCanvas.parentElement, dpr = Math.min(window.devicePixelRatio || 1, 2);
        this.vCanvas.width = Math.max(2, Math.round(el.clientWidth * dpr));
        this.vCanvas.height = Math.max(2, Math.round(el.clientHeight * dpr));
      },

      isRotLand() { const r = document.getElementById('app-root'); return !!(r && r.classList.contains('rot-land')); },
      syncOrientationLock() {
        const isPortrait = window.innerHeight > window.innerWidth;
        const wantLand = isPortrait && (this.activeScreen === 'vr' || (this.activeScreen === 'tablet' && this.tabletRotLand));
        document.documentElement.classList.toggle('dark-stage', this.activeScreen === 'vr' || this.activeScreen === 'tablet');
        const root = document.getElementById('app-root');
        if (root) {
          if (wantLand) {
            const W = Math.min(window.innerWidth, document.documentElement.clientWidth || window.innerWidth);
            const H = Math.max(window.innerHeight, document.documentElement.clientHeight || 0, document.body.clientHeight || 0);
            root.classList.add('rot-land');
            root.style.top = '0px';
            root.style.left = W + 'px';
            root.style.width = H + 'px';
            root.style.height = W + 'px';
          } else {
            root.classList.remove('rot-land');
            root.style.top = '';
            root.style.left = '';
            root.style.width = '';
            root.style.height = '';
          }
        }
        const btn = document.getElementById('tablet-land-btn');
        if (btn) btn.classList.toggle('accent', !!this.tabletRotLand);
      },
      bindCanvasEvents() {
        const pos = (e) => {
          const r = this.tCanvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
          if (this.isRotLand()) {
            return { x: (e.clientY - r.top) * dpr, y: (r.right - e.clientX) * dpr };
          }
          return { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr };
        };
        this.tCanvas.addEventListener('pointerdown', (e) => {
          if (!this.tRun || this.tPause || this.lock || !this.ctrl) return;
          SoundFX.ensure(); this.tCanvas.setPointerCapture?.(e.pointerId);
          const p = pos(e); this.ctrl.onDown(p.x, p.y, this.tCanvas.width, this.tCanvas.height);
        });
        this.tCanvas.addEventListener('pointermove', (e) => {
          if (!this.tRun || this.tPause || this.lock || !this.ctrl) return;
          const p = pos(e); this.ctrl.onMove(p.x, p.y, this.tCanvas.width, this.tCanvas.height);
        });
        const up = () => { if (this.ctrl) this.ctrl.onUp(); };
        this.tCanvas.addEventListener('pointerup', up);
        this.tCanvas.addEventListener('pointercancel', up);
      },

      bindUI() {
        bindCalAndTierUI();
        document.querySelectorAll('.js-fs').forEach(b => b.addEventListener('click', toggleFullscreen));
        const backHub = document.getElementById('back-hub-btn');
        if (backHub && !this.isSingleDayMode) backHub.addEventListener('click', () => this.showScreen('hub'));
        document.getElementById('enter-tablet-btn').addEventListener('click', () => { enterFullscreenSafe(); this.openTabletDemo(); });
        document.getElementById('enter-vr-btn').addEventListener('click', () => { enterFullscreenSafe(); this.openVRIntro(); });
        document.getElementById('tablet-mode-card')?.addEventListener('click', (e) => { if (e.target.closest('button')) return; enterFullscreenSafe(); this.openTabletDemo(); });
        document.getElementById('vr-mode-card')?.addEventListener('click', (e) => { if (e.target.closest('button')) return; enterFullscreenSafe(); this.openVRIntro(); });
        document.getElementById('demo-back-btn').addEventListener('click', () => this.tStarted ? this.resumeTablet() : this.showScreen('day'));
        document.getElementById('demo-start-btn').addEventListener('click', () => this.tStarted ? this.resumeTablet() : this.startTabletPlay());
        document.getElementById('tablet-exit-btn').addEventListener('click', () => this.pauseTablet());
        document.getElementById('tablet-hint-btn').addEventListener('click', () => { if (!this.tPause && this.ctrl) { this.usedHint = true; this.ctrl.onHint(); } });
        document.getElementById('tablet-demo-btn').addEventListener('click', () => { this.tPause = true; document.getElementById('tablet-demo-modal').classList.add('open'); this.startDemoLoop(); });
        document.getElementById('tablet-sound-btn').addEventListener('click', (e) => { SoundFX.enabled = !SoundFX.enabled; e.currentTarget.textContent = SoundFX.enabled ? '🔊' : '🔇'; });
        document.getElementById('tablet-pause-btn').addEventListener('click', () => this.tPause ? this.resumeTablet() : this.pauseTablet());
        document.getElementById('tablet-land-btn')?.addEventListener('click', () => { this.tabletRotLand = !this.tabletRotLand; try { localStorage.setItem('vt_tablet_land', this.tabletRotLand ? '1' : '0'); } catch (_) {} this.syncOrientationLock(); setTimeout(() => this.resizeTablet(), 50); });
        document.getElementById('tablet-immersive-btn').addEventListener('click', () => {
          document.getElementById('tablet-screen').classList.add('immersive');
          setTimeout(() => this.resizeTablet(), 50);
        });
        document.getElementById('immersive-restore-btn').addEventListener('click', () => {
          document.getElementById('tablet-screen').classList.remove('immersive');
          setTimeout(() => this.resizeTablet(), 50);
        });
        document.getElementById('pause-exit-btn').addEventListener('click', () => this.showScreen('day'));
        document.getElementById('pause-resume-btn').addEventListener('click', () => this.resumeTablet());
        document.getElementById('finish-home-btn').addEventListener('click', () => this.showScreen('day'));
        document.getElementById('finish-replay-btn').addEventListener('click', () => this.openTabletDemo());
        document.getElementById('vr-intro-back-btn').addEventListener('click', () => this.showScreen('day'));
        document.getElementById('vr-intro-start-btn').addEventListener('click', () => this.startVRPlay());
        document.getElementById('vr-sound-btn').addEventListener('click', (e) => {
          VRAudio.enabled = !VRAudio.enabled;
          e.currentTarget.textContent = VRAudio.enabled ? '🔊' : '🔇';
          if (!VRAudio.enabled) {
            try { if (VRAudio.storyAudio) VRAudio.storyAudio.pause(); } catch (_) {}
            try { window.speechSynthesis?.cancel(); } catch (_) {}
          } else if (this.vRun && VRAudio.storyAudio && !VRAudio.useFallbackTTS && !VRAudio.storyAudio.ended) {
            try { const p = VRAudio.storyAudio.play(); if (p && p.catch) p.catch(() => {}); } catch (_) {}
          }
        });
        this.vCanvas?.addEventListener('pointerdown', () => {
          if (this.vRun && VRAudio.enabled && !VRAudio.useFallbackTTS && VRAudio.storyAudio && VRAudio.storyAudio.paused && !VRAudio.storyAudio.ended) {
            try { const p = VRAudio.storyAudio.play(); if (p && p.catch) p.catch(() => {}); } catch (_) {}
          }
        });
        document.getElementById('vr-next-btn').addEventListener('click', () => this.nextVRChapter());
        document.getElementById('vr-help-btn').addEventListener('click', () => { this.vPause = true; document.getElementById('vr-intro-modal').classList.add('open'); });
        document.getElementById('vr-exit-btn').addEventListener('click', () => this.showScreen('day'));
        document.getElementById('vr-finish-home-btn').addEventListener('click', () => this.showScreen('day'));
        const onViewportChange = () => { this.syncOrientationLock(); if (this.activeScreen === 'tablet') this.resizeTablet(); if (this.activeScreen === 'vr') { this.resizeVR(); if (this.vRun) renderVRFrame(this.vCtx, this.vCanvas.width, this.vCanvas.height, this.vElapsed, 600, this.currentDay.vrTheme); } };
        document.addEventListener('fullscreenchange', () => setTimeout(onViewportChange, 80));
        window.visualViewport?.addEventListener('resize', onViewportChange);
        window.addEventListener('resize', () => {
          if (this.activeScreen === 'tablet') this.resizeTablet();
          if (this.activeScreen === 'vr') { this.resizeVR(); if (this.vRun) renderVRFrame(this.vCtx, this.vCanvas.width, this.vCanvas.height, this.vElapsed, 600, this.currentDay.vrTheme); }
        });
      }
    };

      

    // Boot single-day page from URL ?day=N (1..180)
    (function bootVisionTraining() {
      const sp = new URLSearchParams(location.search);
      const isManual = sp.get('manual') === '1';
      const reqDay = parseInt(sp.get('day') || '', 10);
      const dayNum = (isFinite(reqDay) && reqDay >= 1 && reqDay <= VT_CONFIG.TOTAL_DAYS)
        ? reqDay
        : VT_getExpectedDay();

      const dayObj = VT_resolveDayPlan(dayNum);
      window.DAY_OBJ = dayObj;
      document.title = `视力训练 · ${dayObj.label} · ${dayObj.tabletShort} + ${dayObj.vrShort}`;

      // Sync VRAudio to this day's template audio track
      if (typeof VRAudio !== 'undefined') {
        VRAudio.studioFullTrack = dayObj.audioTrack;
        VRAudio.useFallbackTTS = !dayObj.hasStudioAudio;
      }

      // Show or hide Red-Blue Glasses Alert banners & Voice Reminder dynamically
      const rbAlerts = document.querySelectorAll('.rb-glasses-alert');
      rbAlerts.forEach(el => { el.style.display = dayObj.isRedBlue ? 'flex' : 'none'; });

      if (dayObj.isRedBlue) {
        const tipAudio = document.createElement('audio');
        tipAudio.setAttribute('playsinline', '');
        tipAudio.setAttribute('webkit-playsinline', '');
        tipAudio.preload = 'auto';
        tipAudio.src = './audio/rb_glasses_tip.mp3';
        try { tipAudio.load(); } catch (_) {}
        let lastPlayMs = 0;
        const playTip = () => {
          const now = Date.now();
          if (now - lastPlayMs < 450) return;
          lastPlayMs = now;
          try { if (navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; } catch (_) {}
          try { if (typeof SoundFX !== 'undefined' && SoundFX.unlock) SoundFX.unlock(); } catch (_) {}
          try { tipAudio.pause(); if (tipAudio.readyState > 0) tipAudio.currentTime = 0; tipAudio.muted = false; tipAudio.volume = 1.0; const p = tipAudio.play(); if (p && p.catch) p.catch(() => {}); } catch (_) {}
        };
        const stopTip = () => { try { tipAudio.pause(); if (tipAudio.readyState > 0) tipAudio.currentTime = 0; } catch (_) {} };
        document.getElementById('tablet-mode-card')?.addEventListener('click', playTip);
        document.getElementById('enter-tablet-btn')?.addEventListener('click', playTip);
        document.getElementById('demo-back-btn')?.addEventListener('click', stopTip);
        rbAlerts.forEach(el => { el.style.cursor = 'pointer'; el.setAttribute('title', '点击重听语音提醒'); el.addEventListener('click', playTip); });
      }

      // Version badge single-source sync
      const vb = document.getElementById('app-ver-badge');
      if (vb) vb.textContent = VT_CONFIG.VERSION;

      AppRuntime.init(true, dayObj);

      // Register SW
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
        let swReloaded = false;
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (!swReloaded) { swReloaded = true; location.reload(); }
        });
      }

      // Pull-to-refresh (preserves ?day=N and &manual=1!)
      (function bindPullToRefresh() {
        const ind = document.createElement('div');
        ind.className = 'ptr-indicator';
        ind.textContent = '下拉刷新';
        document.body.appendChild(ind);
        let startY = 0, pulling = false, ready = false;
        const activeScroller = () => document.querySelector('.scroll-screen.active');
        window.addEventListener('touchstart', (e) => {
          const sc = activeScroller();
          if (!sc || sc.scrollTop > 2 || e.touches.length !== 1) return;
          startY = e.touches[0].clientY; pulling = true; ready = false;
        }, { passive: true });
        window.addEventListener('touchmove', (e) => {
          if (!pulling) return;
          const sc = activeScroller();
          if (!sc || sc.scrollTop > 2) { pulling = false; ind.className = 'ptr-indicator'; ind.style.transform = ''; return; }
          const dy = e.touches[0].clientY - startY;
          if (dy > 14) {
            const pull = Math.min(92, dy * 0.55);
            ind.classList.add('show');
            ind.style.transform = `translate(-50%, ${Math.round(pull - 56)}px)`;
            ready = dy >= 78;
            ind.classList.toggle('ready', ready);
            ind.textContent = ready ? '松手立即刷新' : '下拉刷新页面';
          }
        }, { passive: true });
        const endPull = () => {
          if (!pulling) return;
          pulling = false;
          if (ready) {
            ind.textContent = '刷新中…';
            ind.style.transform = 'translate(-50%, 8px)';
            setTimeout(() => {
              const nextSp = new URLSearchParams(location.search);
              nextSp.set('v', String(Date.now()));
              location.replace(location.pathname + '?' + nextSp.toString());
            }, 120);
          } else {
            ind.className = 'ptr-indicator'; ind.style.transform = '';
          }
        };
        window.addEventListener('touchend', endPull, { passive: true });
        window.addEventListener('touchcancel', endPull, { passive: true });
      })();

      // Non-hijacking Midnight Rollover Date Sync (1..180)
      const LOADED_DATE = VT_getLocalDateStr();
      let redirecting = false;
      function verifyDayMatchesToday() {
        if (isManual || redirecting) return;
        const todayStr = VT_getLocalDateStr();
        const expectedDay = VT_getExpectedDay();
        if (todayStr !== LOADED_DATE && expectedDay !== dayNum) {
          redirecting = true;
          location.replace(`./train.html?day=${expectedDay}&d=${todayStr}&t=${Date.now()}`);
        }
      }
      document.addEventListener('visibilitychange', () => { if (!document.hidden) verifyDayMatchesToday(); });
      window.addEventListener('pageshow', () => verifyDayMatchesToday());
      window.addEventListener('focus', () => verifyDayMatchesToday());
      setInterval(verifyDayMatchesToday, 60000);
    })();
