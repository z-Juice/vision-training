/* Vision Training v7.0.0 — 14 Authoritative Tablet Game Controllers */
'use strict';
    const DOT_LEVELS = [
      { name: '三角形', pts: [[0.5,0.16],[0.16,0.82],[0.84,0.82]], edges: [[0,1],[1,2],[2,0]], timeout: 35 },
      { name: '正方形', pts: [[0.2,0.2],[0.8,0.2],[0.8,0.8],[0.2,0.8]], edges: [[0,1],[1,2],[2,3],[3,0]], timeout: 40 },
      { name: '钻石', pts: [[0.5,0.14],[0.82,0.5],[0.5,0.86],[0.18,0.5],[0.5,0.5]], edges: [[0,1],[1,2],[2,3],[3,0],[0,4],[2,4]], timeout: 45 },
      { name: '字母 A', pts: [[0.5,0.14],[0.34,0.52],[0.66,0.52],[0.18,0.86],[0.82,0.86]], edges: [[0,1],[1,3],[0,2],[2,4],[1,2]], timeout: 45 },
      { name: '小房子', pts: [[0.5,0.14],[0.2,0.44],[0.8,0.44],[0.2,0.84],[0.8,0.84]], edges: [[0,1],[0,2],[1,2],[1,3],[2,4],[3,4]], timeout: 48 },
      { name: '蝴蝶结', pts: [[0.18,0.24],[0.18,0.76],[0.5,0.5],[0.82,0.24],[0.82,0.76]], edges: [[0,1],[0,2],[1,2],[2,3],[2,4],[3,4]], timeout: 50 },
      { name: '基础小鱼', pts: [[0.14,0.5],[0.42,0.2],[0.42,0.8],[0.66,0.5],[0.88,0.24],[0.88,0.76]], edges: [[0,1],[0,2],[1,3],[2,3],[3,4],[3,5],[4,5]], timeout: 52 },
      { name: '小木船', pts: [[0.5,0.15],[0.16,0.56],[0.5,0.56],[0.84,0.56],[0.3,0.84],[0.7,0.84]], edges: [[0,1],[0,2],[1,2],[2,3],[1,4],[4,5],[5,3]], timeout: 55 },
      { name: '圣诞树', pts: [[0.5,0.12],[0.26,0.44],[0.74,0.44],[0.16,0.76],[0.84,0.76],[0.5,0.76],[0.5,0.88]], edges: [[0,1],[0,2],[1,2],[1,3],[2,4],[3,5],[5,4],[5,6]], timeout: 58 },
      { name: '铠甲护盾', pts: [[0.2,0.18],[0.8,0.18],[0.82,0.54],[0.5,0.86],[0.18,0.54],[0.5,0.48]], edges: [[0,1],[1,2],[2,3],[3,4],[4,0],[0,5],[1,5],[3,5]], timeout: 60 },
      { name: '皇冠', pts: [[0.16,0.34],[0.34,0.56],[0.5,0.24],[0.66,0.56],[0.84,0.34],[0.2,0.8],[0.8,0.8]], edges: [[0,1],[1,2],[2,3],[3,4],[0,5],[4,6],[5,6]], timeout: 60 },
      { name: '双翼飞机', pts: [[0.5,0.14],[0.14,0.46],[0.86,0.46],[0.5,0.46],[0.5,0.84],[0.32,0.76],[0.68,0.76]], edges: [[0,3],[1,3],[3,2],[3,4],[5,4],[4,6],[0,1],[0,2]], timeout: 62 },
      { name: '小火箭', pts: [[0.5,0.12],[0.34,0.34],[0.66,0.34],[0.34,0.74],[0.66,0.74],[0.18,0.86],[0.82,0.86]], edges: [[0,1],[0,2],[1,2],[1,3],[2,4],[3,4],[3,5],[4,6]], timeout: 62 },
      { name: '魔法城堡', pts: [[0.18,0.24],[0.5,0.14],[0.82,0.24],[0.18,0.84],[0.82,0.84],[0.38,0.52],[0.62,0.52]], edges: [[0,3],[2,4],[3,4],[0,5],[5,1],[1,6],[6,2],[5,6]], timeout: 64 },
      { name: '机甲机器人', pts: [[0.32,0.16],[0.68,0.16],[0.32,0.42],[0.68,0.42],[0.22,0.78],[0.78,0.78],[0.5,0.42],[0.5,0.78]], edges: [[0,1],[0,2],[1,3],[2,6],[6,3],[2,4],[3,5],[4,7],[7,5],[6,7]], timeout: 66 },
      { name: '铠甲星徽', pts: [[0.5,0.12],[0.84,0.38],[0.70,0.82],[0.30,0.82],[0.16,0.38],[0.5,0.48]], edges: [[0,1],[1,2],[2,3],[3,4],[4,0],[0,5],[1,5],[2,5],[3,5],[4,5]], timeout: 68 }
    ];

    function edgeKey(a, b) { return a < b ? `${a}-${b}` : `${b}-${a}`; }


    function createGameController(type, host) {
      // === TEMPLATE 01: 'dots' ===
      if (type === 'dots') return {
        cfg: null, done: new Set(), hintEdge: null, dragging: false, startIdx: -1, selIdx: -1, hoverIdx: -1,
        px: 0, py: 0, particles: [], floats: [], wrongFlash: null, wrongCount: 0, celebrateT: 0,
        scaleNotes: [523.3, 587.3, 659.3, 698.5, 784.0, 880.0, 987.8, 1046.5],
        loadLevel(lv) {
          const baseCfg = DOT_LEVELS[(lv - 1) % DOT_LEVELS.length];
          const mirrored = lv > DOT_LEVELS.length;
          this.cfg = mirrored
            ? { name: baseCfg.name + '（镜像）', pts: baseCfg.pts.map(([x, y]) => [+(1 - x).toFixed(3), y]), edges: baseCfg.edges, timeout: baseCfg.timeout }
            : baseCfg;
          this.done = new Set(); this.hintEdge = null; this.dragging = false; this.startIdx = -1; this.selIdx = -1; this.hoverIdx = -1;
          this.particles = []; this.floats = []; this.wrongFlash = null; this.wrongCount = 0; this.celebrateT = 0;
          host.setLevelMeta(this.cfg.name, this.cfg.timeout);
        },
        layout(w, h) {
          const pad = Math.min(w, h) * 0.075;
          if (h > w * 1.15) {
            const hh = h / 2, box = Math.min(w - pad * 2, hh - pad * 1.7);
            return { left: { x: (w - box) / 2, y: (hh - box) / 2 + pad * 0.25, s: box }, right: { x: (w - box) / 2, y: hh + (hh - box) / 2 + pad * 0.15, s: box }, vertical: true };
          }
          const hw = w / 2, box = Math.min(hw - pad * 1.5, h - pad * 2.1);
          return { left: { x: (hw - box) / 2, y: (h - box) / 2 + pad * 0.3, s: box }, right: { x: hw + (hw - box) / 2, y: (h - box) / 2 + pad * 0.3, s: box }, vertical: false };
        },
        rCoords(w, h) { const { right } = this.layout(w, h); return this.cfg.pts.map(([x, y]) => ({ x: right.x + x * right.s, y: right.y + y * right.s })); },
        hit(x, y, w, h) {
          const cs = this.rCoords(w, h), tier = getPrecisionTier();
          const r = Math.max(28, Math.min(w, h) * (tier === 3 ? 0.056 : tier === 2 ? 0.064 : 0.074));
          let best = -1, bestD = r;
          for (let i = 0; i < cs.length; i++) {
            const d = Math.hypot(x - cs[i].x, y - cs[i].y);
            if (d <= bestD) { bestD = d; best = i; }
          }
          return best;
        },
        spawnEdgeBurst(p1, p2) {
          const cols = ['#fde047', '#38bdf8', '#4ade80', '#f472b6', '#ffffff'];
          for (let i = 0; i < 18; i++) {
            const f = Math.random();
            const ang = Math.random() * Math.PI * 2;
            const spd = 45 + Math.random() * 140;
            this.particles.push({
              x: p1.x + (p2.x - p1.x) * f, y: p1.y + (p2.y - p1.y) * f,
              vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 30,
              r: 3 + Math.random() * 4.5, col: cols[i % cols.length], life: 0.55 + Math.random() * 0.3, maxLife: 0.85
            });
          }
          this.floats.push({ x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 - 10, txt: '+2 ⭐', life: 0.85, maxLife: 0.85 });
        },
        tryConnect(a, b, w, h) {
          const k = edgeKey(a, b);
          if (this.done.has(k)) return false;
          const rc = this.rCoords(w, h);
          if (this.cfg.edges.some(([u, v]) => edgeKey(u, v) === k)) {
            this.done.add(k); this.wrongCount = 0;
            if (this.hintEdge && edgeKey(this.hintEdge[0], this.hintEdge[1]) === k) this.hintEdge = null;
            const note = this.scaleNotes[(this.done.size - 1) % this.scaleNotes.length];
            SoundFX.tone(note, 0.14, 'triangle', 0.14, 0);
            SoundFX.tone(note * 1.25, 0.16, 'sine', 0.08, 0.05);
            this.spawnEdgeBurst(rc[a], rc[b]);
            host.addStars(2);
            if (this.done.size === this.cfg.edges.length) {
              this.celebrateT = 1.1;
              host.clearLevel();
            }
            return true;
          }
          this.wrongFlash = { p1: rc[a], p2: rc[b], t: 0.45 };
          this.wrongCount++;
          SoundFX.wrong();
          if (this.wrongCount >= 2 && !this.hintEdge) {
            for (const [u, v] of this.cfg.edges) if (!this.done.has(edgeKey(u, v))) { this.hintEdge = [u, v]; break; }
          }
          return false;
        },
        onHint() {
          for (const [a, b] of this.cfg.edges) if (!this.done.has(edgeKey(a, b))) { this.hintEdge = [a, b]; SoundFX.tone(660, 0.12); return; }
        },
        onDown(x, y, w, h) {
          this.px = x; this.py = y;
          this.dragConnected = false;
          const idx = this.hit(x, y, w, h);
          if (idx !== -1) {
            if (this.selIdx !== -1 && this.selIdx !== idx) {
              if (this.tryConnect(this.selIdx, idx, w, h)) {
                this.dragConnected = true;
                this.selIdx = -1; this.startIdx = idx; this.dragging = true;
              } else {
                this.selIdx = idx; this.startIdx = idx; this.dragging = true;
              }
            } else {
              this.dragging = true; this.startIdx = idx; this.selIdx = idx;
              SoundFX.tone(440, 0.06, 'sine', 0.06);
            }
          } else { this.selIdx = -1; this.dragging = false; }
        },
        onMove(x, y, w, h) {
          if (!this.dragging) return;
          this.px = x; this.py = y;
          const idx = this.hit(x, y, w, h);
          this.hoverIdx = (idx !== -1 && idx !== this.startIdx) ? idx : -1;
          if (idx !== -1 && idx !== this.startIdx && this.tryConnect(this.startIdx, idx, w, h)) {
            this.dragConnected = true;
            this.startIdx = idx; this.selIdx = idx; this.hoverIdx = -1;
          }
        },
        onUp() {
          if (this.dragConnected) this.selIdx = -1;
          this.dragging = false; this.startIdx = -1; this.hoverIdx = -1; this.dragConnected = false;
        },
        update(dt) {
          if (this.celebrateT > 0) this.celebrateT = Math.max(0, this.celebrateT - dt);
          if (this.wrongFlash) { this.wrongFlash.t -= dt; if (this.wrongFlash.t <= 0) this.wrongFlash = null; }
          for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; p.life -= dt;
            if (p.life <= 0) this.particles.splice(i, 1);
          }
          for (let i = this.floats.length - 1; i >= 0; i--) {
            const f = this.floats[i];
            f.y -= 48 * dt; f.life -= dt;
            if (f.life <= 0) this.floats.splice(i, 1);
          }
        },
        render(ctx, w, h, t) {
          drawGrating(ctx, w, h, t, Math.floor(t / 6), Math.min(1.5, 1 + host.level * 0.04));
          const lay = this.layout(w, h), tier = getPrecisionTier();
          const sizeMul = tier === 3 ? 0.72 : tier === 2 ? 0.90 : 1.08;
          const lw = Math.max(5, Math.min(w, h) * 0.011 * sizeMul), dr = Math.max(9, Math.min(w, h) * 0.02 * sizeMul);

          // Center soft dashed divider + subtle top pill guide
          ctx.save();
          ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 3; ctx.setLineDash([10, 10]);
          ctx.beginPath();
          if (lay.vertical) { ctx.moveTo(w * 0.08, h / 2); ctx.lineTo(w * 0.92, h / 2); }
          else { ctx.moveTo(w / 2, h * 0.06); ctx.lineTo(w / 2, h * 0.94); }
          ctx.stroke(); ctx.restore();

          const drawLabel = (cx, y, txt, bg) => {
            const fs = Math.max(12, Math.round(Math.min(w, h) * 0.032));
            ctx.save(); ctx.font = `800 ${fs}px sans-serif`;
            const tw = ctx.measureText(txt).width + 22, th = fs + 12;
            ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(cx - tw / 2, y - th / 2, tw, th, 999); ctx.fill();
            ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, cx, y);
            ctx.restore();
          };
          const rem = this.cfg.edges.length - this.done.size;
          drawLabel(lay.left.x + lay.left.s / 2, Math.max(22, lay.left.y - 16), `📖 参照图形 · ${this.cfg.name}`, 'rgba(15,23,42,0.78)');
          drawLabel(lay.right.x + lay.right.s / 2, Math.max(22, lay.right.y - 16), rem > 0 ? `✏️ 动手连线（还差 ${rem} 条）` : '🎉 太棒啦！', rem > 0 ? 'rgba(14,165,160,0.88)' : 'rgba(245,158,11,0.94)');

          // Left reference shape
          const lc = this.cfg.pts.map(([x, y]) => ({ x: lay.left.x + x * lay.left.s, y: lay.left.y + y * lay.left.s }));
          ctx.save();
          ctx.fillStyle = this.cfg.color; ctx.beginPath();
          lc.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
          ctx.closePath(); ctx.fill(); ctx.restore();
          this.cfg.edges.forEach(([a, b]) => drawGlowLine(ctx, lc[a].x, lc[a].y, lc[b].x, lc[b].y, '#38bdf8', lw));
          lc.forEach(p => drawBlueDot(ctx, p.x, p.y, dr * 0.86, false));

          // Right interactive canvas
          const rc = this.rCoords(w, h);
          if (this.done.size === this.cfg.edges.length) {
            ctx.save(); ctx.fillStyle = this.cfg.color; ctx.beginPath();
            rc.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
            ctx.closePath(); ctx.fill(); ctx.restore();
          }
          if (this.hintEdge) {
            ctx.save(); ctx.setLineDash([12, 10]); ctx.strokeStyle = `rgba(251,191,36,${0.6 + 0.4 * Math.sin(t * 9)})`;
            ctx.lineWidth = lw + 4; ctx.beginPath(); ctx.moveTo(rc[this.hintEdge[0]].x, rc[this.hintEdge[0]].y); ctx.lineTo(rc[this.hintEdge[1]].x, rc[this.hintEdge[1]].y); ctx.stroke(); ctx.restore();
          }
          if (this.wrongFlash) {
            ctx.save(); ctx.setLineDash([8, 8]); ctx.strokeStyle = `rgba(239,68,68,${this.wrongFlash.t * 2})`;
            ctx.lineWidth = lw + 2; ctx.beginPath(); ctx.moveTo(this.wrongFlash.p1.x, this.wrongFlash.p1.y); ctx.lineTo(this.wrongFlash.p2.x, this.wrongFlash.p2.y); ctx.stroke(); ctx.restore();
          }
          this.done.forEach(k => { const [a, b] = k.split('-').map(Number); drawGlowLine(ctx, rc[a].x, rc[a].y, rc[b].x, rc[b].y, '#38bdf8', lw); });
          if (this.dragging && this.startIdx !== -1) {
            drawGlowLine(ctx, rc[this.startIdx].x, rc[this.startIdx].y, this.px, this.py, '#fbbf24', lw);
            ctx.save(); ctx.font = `${Math.max(20, Math.round(dr * 2.1))}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText('✏️', this.px + dr * 0.7, this.py - dr * 0.9); ctx.restore();
          }
          // High-contrast halo behind every interactive dot so it pops over any grating
          rc.forEach((p, i) => {
            const active = i === this.selIdx || i === this.hoverIdx || (this.hintEdge && (i === this.hintEdge[0] || i === this.hintEdge[1]));
            ctx.save(); ctx.beginPath(); ctx.arc(p.x, p.y, dr * (active ? 1.85 : 1.42), 0, Math.PI * 2);
            ctx.fillStyle = active ? 'rgba(251,191,36,0.42)' : 'rgba(15,23,42,0.52)'; ctx.fill(); ctx.restore();
            drawBlueDot(ctx, p.x, p.y, dr * (i === this.hoverIdx ? 1.18 : 1.0), active);
          });
          // Sparkle particles & floating +2 stars
          this.particles.forEach(p => {
            ctx.save(); ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
            drawStarShape(ctx, p.x, p.y, p.r, p.col); ctx.restore();
          });
          this.floats.forEach(f => {
            ctx.save(); ctx.globalAlpha = Math.max(0, f.life / f.maxLife);
            ctx.font = `900 ${Math.max(16, Math.round(Math.min(w, h) * 0.044))}px sans-serif`;
            ctx.textAlign = 'center'; ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 4;
            ctx.strokeText(f.txt, f.x, f.y); ctx.fillText(f.txt, f.x, f.y); ctx.restore();
          });
        }
      };

      // === TEMPLATE 02: 'catch' ===
      if (type === 'catch') return {
        px: 0.5, dir: 0, dragActive: false, balls: [], particles: [], floats: [],
        caught: 0, goal: 6, combo: 0, shieldOn: false, hintOn: false, spawnT: 0, shieldCd: 8,
        heroNames: ['红金火焰铠甲', '疾风蓝光铠甲', '银白闪电铠甲', '黑金大地铠甲', '金色帝皇铠甲'],
        scaleNotes: [523.3, 587.3, 659.3, 698.5, 784.0, 880.0, 987.8, 1046.5],
        loadLevel(lv) {
          this.balls = []; this.particles = []; this.floats = [];
          this.caught = 0; this.goal = 5 + Math.min(5, lv); this.combo = 0;
          this.hintOn = false; this.spawnT = 0.25; this.shieldCd = 7;
          const hName = this.heroNames[(lv - 1) % this.heroNames.length];
          host.setLevelMeta(`${hName} · 接球 ${this.goal} 个`, 50);
        },
        onHint() { this.hintOn = true; SoundFX.tone(660, 0.12); },
        onDown(x, y, w, h) {
          const btnY = h * 0.56, btnR = Math.min(w, h) * 0.095;
          if (Math.hypot(x - w * 0.09, y - btnY) <= btnR) { this.dir = -1; this.dragActive = false; return; }
          if (Math.hypot(x - w * 0.91, y - btnY) <= btnR) { this.dir = 1; this.dragActive = false; return; }
          this.dir = 0; this.dragActive = true;
          this.px = Math.max(0.08, Math.min(0.92, x / w));
        },
        onMove(x, y, w) {
          if (this.dragActive) this.px = Math.max(0.08, Math.min(0.92, x / w));
        },
        onUp() { this.dir = 0; this.dragActive = false; },
        spawnBurst(nx, ny, cols, txt) {
          for (let i = 0; i < 16; i++) {
            const a = Math.random() * Math.PI * 2, spd = 0.14 + Math.random() * 0.3;
            this.particles.push({ x: nx, y: ny, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 0.08, r: 4 + Math.random() * 4, col: cols[i % cols.length], life: 0.55, maxLife: 0.55 });
          }
          if (txt) this.floats.push({ x: nx, y: ny - 0.04, txt, life: 0.9, maxLife: 0.9 });
        },
        update(dt) {
          this.px = Math.max(0.08, Math.min(0.92, this.px + this.dir * dt * 0.72));
          this.spawnT -= dt;
          this.shieldCd -= dt;
          const tier = getPrecisionTier();
          if (this.spawnT <= 0 && this.balls.length < 3) {
            let kind = 'energy';
            if (!this.shieldOn && this.shieldCd <= 0 && Math.random() < 0.38) {
              kind = 'shield'; this.shieldCd = 14;
            } else if (host.level >= 2 && Math.random() < 0.25) {
              kind = 'bad';
            }
            const energyCols = ['#22c55e', '#38bdf8', '#facc15'];
            this.balls.push({
              x: 0.14 + Math.random() * 0.72, y: 0.06,
              vx: (Math.random() - 0.5) * (0.2 + tier * 0.04),
              vy: 0.23 + Math.min(0.16, host.level * 0.022) + (tier - 1) * 0.03,
              kind,
              color: kind === 'bad' ? '#ef4444' : kind === 'shield' ? '#38bdf8' : energyCols[Math.floor(Math.random() * energyCols.length)]
            });
            this.spawnT = Math.max(1.05, 1.95 - host.level * 0.08);
          }
          const catchW = tier === 3 ? 0.088 : tier === 2 ? 0.098 : 0.112;
          for (let i = this.balls.length - 1; i >= 0; i--) {
            const b = this.balls[i];
            b.x += b.vx * dt; b.y += b.vy * dt;
            if (b.x < 0.08 || b.x > 0.92) b.vx *= -1;
            if (b.y > 0.75 && b.y < 0.91 && Math.abs(b.x - this.px) < catchW) {
              this.balls.splice(i, 1);
              if (b.kind === 'bad') {
                if (this.shieldOn) {
                  this.shieldOn = false;
                  SoundFX.tone(784, 0.16);
                  this.spawnBurst(this.px, 0.78, ['#38bdf8', '#facc15', '#ffffff'], '🛡️ 护盾挡住啦!');
                } else {
                  this.combo = 0;
                  SoundFX.wrong();
                  this.spawnBurst(this.px, 0.78, ['#ef4444', '#fb923c'], '⚡ 小心闪电!');
                }
              } else if (b.kind === 'shield') {
                this.shieldOn = true;
                host.addStars(2);
                SoundFX.tone(880, 0.2);
                this.spawnBurst(this.px, 0.78, ['#38bdf8', '#bae6fd', '#ffffff'], '🛡️ 光影护盾!');
              } else if (b.kind === 'gold') {
                this.caught++; this.combo += 2;
                host.addStars(6);
                SoundFX.tone(1046.5, 0.22);
                this.spawnBurst(b.x, b.y, ['#fde047', '#f59e0b', '#ffffff'], '🌟 双倍星核 +6⭐!');
                if (this.caught >= this.goal) host.clearLevel();
              } else {
                this.caught++; this.combo++;
                host.addStars(3);
                const nf = this.scaleNotes[(this.caught - 1) % this.scaleNotes.length];
                SoundFX.tone(nf, 0.15);
                const label = this.combo >= 3 ? `🔥 ${this.combo}连击 +3⭐` : '+3 ⭐';
                this.spawnBurst(b.x, b.y, ['#fde047', '#38bdf8', '#4ade80', '#ffffff'], label);
                if (this.caught >= this.goal) host.clearLevel();
              }
            } else if (b.y > 1.05) {
              this.balls.splice(i, 1);
            }
          }
          for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
            if (p.life <= 0) this.particles.splice(i, 1);
          }
          for (let i = this.floats.length - 1; i >= 0; i--) {
            const f = this.floats[i]; f.y -= dt * 0.08; f.life -= dt;
            if (f.life <= 0) this.floats.splice(i, 1);
          }
        },
        render(ctx, w, h, t) {
          drawGrating(ctx, w, h, t, Math.floor(t / 6), Math.min(1.5, 1 + host.level * 0.05));
          const tier = getPrecisionTier();
          const ballScale = tier === 3 ? 0.042 : tier === 2 ? 0.052 : 0.06;
          // Star-Ocean Armor Energy Deck
          ctx.fillStyle = 'rgba(15,23,42,0.88)'; ctx.fillRect(0, h * 0.88, w, h * 0.12);
          ctx.fillStyle = '#38bdf8'; ctx.fillRect(0, h * 0.88, w, Math.max(4, h * 0.012));
          // Balls (Energy Orbs, Shield Bubble, Shadow Lightning)
          this.balls.forEach(b => {
            const bx = b.x * w, by = b.y * h, r = Math.min(w, h) * ballScale * (b.kind === 'gold' ? 0.84 : 1);
            if (this.hintOn && b.kind !== 'bad') {
              ctx.save(); ctx.strokeStyle = '#fde047'; ctx.lineWidth = 4; ctx.setLineDash([8, 6]);
              ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, h * 0.84); ctx.stroke(); ctx.restore();
            }
            ctx.save();
            // Outer glow
            ctx.beginPath(); ctx.arc(bx, by, r * 1.22, 0, Math.PI * 2);
            ctx.fillStyle = b.kind === 'bad' ? 'rgba(239,68,68,0.34)' : 'rgba(255,255,255,0.28)'; ctx.fill();
            ctx.beginPath(); ctx.arc(bx, by, r, 0, Math.PI * 2);
            ctx.fillStyle = b.color; ctx.fill();
            ctx.lineWidth = 3.5; ctx.strokeStyle = '#ffffff'; ctx.stroke();
            if (b.kind === 'bad') {
              // Lightning bolt icon
              ctx.fillStyle = '#fef08a';
              ctx.beginPath();
              ctx.moveTo(bx + r * 0.1, by - r * 0.55); ctx.lineTo(bx - r * 0.35, by + r * 0.05);
              ctx.lineTo(bx, by + r * 0.05); ctx.lineTo(bx - r * 0.12, by + r * 0.58);
              ctx.lineTo(bx + r * 0.38, by - r * 0.06); ctx.lineTo(bx + r * 0.05, by - r * 0.06);
              ctx.closePath(); ctx.fill();
            } else if (b.kind === 'shield') {
              // Shield emblem
              ctx.fillStyle = '#ffffff';
              ctx.font = `900 ${Math.round(r * 1.1)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
              ctx.fillText('🛡️', bx, by + 1);
            } else {
              // Radiant energy star core (double concentric star for gold core)
              if (b.kind === 'gold') {
                drawStarShape(ctx, bx, by, r * 0.72, '#fef08a');
                drawStarShape(ctx, bx, by, r * 0.38, '#ffffff');
              } else {
                drawStarShape(ctx, bx, by, r * 0.52, '#ffffff');
              }
            }
            ctx.restore();
          });
          // Armor Hero Character (rotates through all 5 Armor Heroes by level!)
          const cx = this.px * w, cy = h * 0.80, heroSize = Math.min(w, h) * 0.22;
          const heroCh = (host.level - 1) % 5;
          // Glowing catcher pad under feet
          ctx.save();
          ctx.fillStyle = 'rgba(250,204,21,0.35)';
          ctx.beginPath(); ctx.ellipse(cx, h * 0.875, heroSize * 0.58, heroSize * 0.12, 0, 0, Math.PI * 2); ctx.fill();
          drawArmorHero(ctx, cx, cy, heroSize, t, heroCh);
          // Active Protective Shield Bubble around Armor Hero!
          if (this.shieldOn) {
            ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4;
            ctx.fillStyle = 'rgba(56,189,248,0.22)';
            ctx.beginPath(); ctx.arc(cx, cy, heroSize * 0.58 + Math.sin(t * 6) * 3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
          ctx.restore();
          // Particles & Floating Texts
          this.particles.forEach(p => {
            ctx.save(); ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
            ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          });
          this.floats.forEach(f => {
            ctx.save(); ctx.globalAlpha = Math.max(0, f.life / f.maxLife);
            ctx.font = `900 ${Math.max(16, Math.round(Math.min(w, h) * 0.044))}px sans-serif`;
            ctx.textAlign = 'center'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 4;
            ctx.strokeText(f.txt, f.x * w, f.y * h);
            ctx.fillStyle = '#fde047'; ctx.fillText(f.txt, f.x * w, f.y * h);
            ctx.restore();
          });
          // Left/Right on-screen arrows
          [[w * 0.09, '◀'], [w * 0.91, '▶']].forEach(([ax, sym]) => {
            ctx.fillStyle = 'rgba(255,255,255,0.84)'; ctx.beginPath(); ctx.arc(ax, h * 0.56, Math.min(w, h) * 0.056, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#0f172a'; ctx.font = `900 ${Math.round(Math.min(w, h) * 0.052)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(sym, ax, h * 0.56);
          });
        }
      };

      // === TEMPLATE 03: 'penalty' ===
      if (type === 'penalty') return {
        mode: 'shoot', score: 0, goal: 4, combo: 0, ultReady: false, swapEye: true,
        aimX: 0.5, aimY: 0.39, aimT: 0,
        saveX: 0.65, saveY: 0.38, saveTimer: 0, saveDur: 2.8,
        kpX: 0.5, kpBaseX: 0.5, kpDiveX: 0, kpDive: 0,
        kickAnim: null, reboundAnim: null,
        netRippleT: 0, netHitX: 0.5, netHitY: 0.38,
        shakeT: 0, speedLineT: 0, crowdCheerT: 0,
        shockwaves: [], particles: [], floats: [],
        feedback: '', fbT: 0, nudgeT: 0, nudgeTxt: '', slowHint: false,
        rounds: ['1/32 铠甲热身赛', '1/16 强对决', '1/8 淘汰赛', '1/4 晋级赛', '世界杯半决赛', '🏆 铠甲总决赛'],
        loadLevel(lv) {
          this.score = 0; this.goal = 4; this.combo = 0; this.ultReady = false;
          this.mode = 'shoot'; this.swapEye = (lv % 2 === 1);
          this.slowHint = false; this.fbT = 0; this.nudgeT = 0; this.nudgeTxt = '';
          this.kpDive = 0; this.kpDiveX = 0; this.kickAnim = null; this.reboundAnim = null;
          this.netRippleT = 0; this.shakeT = 0; this.speedLineT = 0; this.crowdCheerT = 0;
          this.shockwaves = []; this.particles = []; this.floats = [];
          this.saveTimer = 0;
          host.setLevelMeta(`${this.rounds[(lv - 1) % this.rounds.length]} (${this.score}/${this.goal})`, 60);
        },
        onHint() { this.slowHint = true; SoundFX.tone(660, 0.12); },
        spawnFX(nx, ny, txt, big) {
          const count = big ? 28 : 18;
          for (let i = 0; i < count; i++) {
            const a = Math.random() * Math.PI * 2;
            const sp = (big ? 0.18 : 0.12) + Math.random() * (big ? 0.36 : 0.25);
            this.particles.push({
              x: nx, y: ny, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.08,
              r: (big ? 5.5 : 4) + Math.random() * 4.5,
              star: i % 3 === 0,
              life: big ? 0.72 : 0.56, maxLife: big ? 0.72 : 0.56
            });
          }
          this.shockwaves.push({ x: nx, y: ny, p: 0, maxR: big ? 0.22 : 0.14 });
          if (txt) this.floats.push({ x: nx, y: Math.max(0.22, ny - 0.05), txt, life: 1.05, maxLife: 1.05 });
        },
        startSaveTurn() {
          const tier = getPrecisionTier();
          this.mode = 'save';
          this.saveX = 0.25 + Math.random() * 0.50;
          this.saveY = 0.28 + Math.random() * 0.21;
          this.saveDur = this.slowHint ? 3.8 : (tier === 3 ? 2.45 : tier === 2 ? 2.8 : 3.2);
          this.saveTimer = this.saveDur;
        },
        onDown(x, y, w, h) {
          if (this.fbT > 0 || this.kickAnim || this.reboundAnim) return;
          const tier = getPrecisionTier();
          if (this.mode === 'shoot') {
            // Must tap directly on the moving target reticle (blocks blind-tapping the bottom soccer ball!)
            const dist = Math.hypot(x - this.aimX * w, y - this.aimY * h);
            const okR = Math.min(w, h) * (this.slowHint ? 0.175 : tier === 3 ? 0.125 : tier === 2 ? 0.14 : 0.155);
            if (dist > okR) {
              this.nudgeT = 0.95;
              this.nudgeTxt = '点球门里会跑的靶心射门哦！';
              SoundFX.tone(360, 0.08, 'sine', 0.09);
              return;
            }
            const isUlt = this.ultReady;
            const inGoal = this.aimX > 0.185 && this.aimX < 0.815 && this.aimY > 0.19 && this.aimY < 0.58;
            // Ultimate shot narrows keeper block radius so it feels truly unstoppable!
            const blockTol = isUlt ? 0.036 : (tier === 3 ? 0.068 : 0.056);
            const hitKeeper = Math.abs(this.aimX - this.kpX) < blockTol;
            const scored = inGoal && !hitKeeper;
            const isCorner = scored && (this.aimX < 0.30 || this.aimX > 0.70) && this.aimY < 0.36;
            const diveDir = this.aimX >= this.kpX ? 1 : -1;
            const diveTargetX = scored
              ? Math.max(0.24, Math.min(0.76, this.kpX + diveDir * 0.13))
              : this.aimX;
            this.kpDive = diveDir;
            this.kickAnim = {
              sx: 0.5, sy: 0.84, tx: this.aimX, ty: this.aimY,
              p: 0, scored, isUlt, isCorner, kind: 'shoot',
              kpStartX: this.kpX, kpEndX: diveTargetX
            };
            if (isUlt) {
              SoundFX.tone(520, 0.08, 'triangle', 0.16);
              setTimeout(() => SoundFX.tone(880, 0.14, 'triangle', 0.16), 70);
            } else {
              SoundFX.tone(scored ? 660 : 340, 0.12);
            }
          } else {
            const dist = Math.hypot(x - this.saveX * w, y - this.saveY * h);
            const okR = Math.min(w, h) * (this.slowHint ? 0.18 : tier === 3 ? 0.125 : tier === 2 ? 0.14 : 0.155);
            if (dist > okR * 1.45 && y > h * 0.68) {
              this.nudgeT = 0.9;
              this.nudgeTxt = '快点球门里的落点圈扑救！';
              SoundFX.tone(360, 0.08, 'sine', 0.09);
              return;
            }
            const saved = dist <= okR;
            const diveDir = this.saveX >= this.kpX ? 1 : -1;
            this.kpDive = diveDir;
            const prog = Math.max(0.15, Math.min(0.92, 1 - this.saveTimer / Math.max(0.1, this.saveDur)));
            const curBx = 0.5 + (this.saveX - 0.5) * prog;
            const curBy = 0.84 + (this.saveY - 0.84) * prog;
            this.kickAnim = {
              sx: curBx, sy: curBy, tx: this.saveX, ty: this.saveY,
              p: 0, scored: saved, isUlt: false, isCorner: false, kind: 'save',
              kpStartX: this.kpX, kpEndX: saved ? this.saveX : Math.max(0.24, Math.min(0.76, this.kpX + diveDir * 0.1))
            };
            SoundFX.tone(saved ? 740 : 280, 0.12);
          }
        },
        onMove() {}, onUp() {},
        update(dt) {
          const tier = getPrecisionTier();
          if (this.fbT > 0) this.fbT = Math.max(0, this.fbT - dt);
          if (this.nudgeT > 0) this.nudgeT = Math.max(0, this.nudgeT - dt);
          if (this.netRippleT > 0) this.netRippleT = Math.max(0, this.netRippleT - dt);
          if (this.shakeT > 0) this.shakeT = Math.max(0, this.shakeT - dt);
          if (this.speedLineT > 0) this.speedLineT = Math.max(0, this.speedLineT - dt);
          if (this.crowdCheerT > 0) this.crowdCheerT = Math.max(0, this.crowdCheerT - dt);

          const spd = (this.slowHint ? 0.58 : 0.86 + Math.min(6, host.level) * 0.075 + (tier - 1) * 0.11);
          this.aimT += dt * spd;

          if (!this.kickAnim && !this.reboundAnim) {
            if (this.mode === 'shoot') {
              const lv = host.level || 1;
              this.aimX = 0.5 + Math.sin(this.aimT) * 0.26;
              this.aimY = 0.375 + Math.cos(this.aimT * (lv >= 4 ? 1.48 : 1.24)) * 0.115;
              this.kpX = 0.5 + Math.sin(this.aimT * 0.72 + 1.1) * 0.17;
              this.kpDive *= Math.max(0, 1 - dt * 6);
            } else {
              // Live incoming shot countdown in save mode!
              this.kpX = 0.5 + Math.sin(this.aimT * 0.55) * 0.08;
              this.kpDive *= Math.max(0, 1 - dt * 6);
              if (this.fbT <= 0 && this.saveTimer > 0) {
                this.saveTimer -= dt;
                if (this.saveTimer <= 0) {
                  // Ball flew into the net before tap
                  this.combo = 0; this.ultReady = false;
                  this.netRippleT = 0.7; this.netHitX = this.saveX; this.netHitY = this.saveY;
                  SoundFX.wrong();
                  this.feedback = '球飞进啦，下次早点点落点圈扑救！';
                  this.fbT = 0.9;
                  this.swapEye = !this.swapEye;
                  this.mode = 'shoot';
                }
              }
            }
          }

          if (this.kickAnim) {
            const kSpeed = this.kickAnim.isUlt ? 3.8 : 3.2;
            this.kickAnim.p += dt * kSpeed;
            const ep = Math.min(1, this.kickAnim.p);
            const easeOut = 1 - Math.pow(1 - ep, 3);
            this.kpX = this.kickAnim.kpStartX + (this.kickAnim.kpEndX - this.kickAnim.kpStartX) * easeOut;

            if (this.kickAnim.p >= 1) {
              const ka = this.kickAnim; this.kickAnim = null;
              if (ka.scored) {
                this.score++; this.combo++;
                const bonusStars = (ka.isUlt || ka.isCorner) ? 6 : 4;
                host.addStars(bonusStars);
                SoundFX.ok();
                this.shakeT = ka.isUlt ? 0.34 : 0.20;
                this.crowdCheerT = 1.35;
                if (ka.kind === 'shoot') {
                  this.netRippleT = 0.95; this.netHitX = ka.tx; this.netHitY = ka.ty;
                  if (ka.isUlt) this.speedLineT = 0.72;
                  const msg = ka.isUlt
                    ? `⚡ 铠甲必杀破门 +${bonusStars}⭐`
                    : ka.isCorner
                    ? `🎯 死角世界波 +${bonusStars}⭐`
                    : (this.combo >= 2 ? `🔥 ${this.combo}连进 +${bonusStars}⭐` : `⚽ 超级进球 +${bonusStars}⭐`);
                  this.feedback = msg;
                  this.spawnFX(ka.tx, ka.ty, msg, ka.isUlt || ka.isCorner);
                } else {
                  this.speedLineT = 0.45;
                  this.reboundAnim = {
                    x: ka.tx, y: ka.ty,
                    vx: (ka.tx < 0.5 ? -0.42 : 0.42), vy: -0.22,
                    p: 0
                  };
                  const msg = this.combo >= 2 ? `🧤 铠甲连扑 +${bonusStars}⭐` : `🧤 飞身神扑 +${bonusStars}⭐`;
                  this.feedback = msg;
                  this.spawnFX(ka.tx, ka.ty, msg, true);
                }
                this.ultReady = (!ka.isUlt && this.combo >= 2);
                host.setLevelMeta(`${this.rounds[(host.level - 1) % this.rounds.length]} (${this.score}/${this.goal})`, 60);
              } else {
                this.combo = 0; this.ultReady = false;
                SoundFX.wrong();
                this.shakeT = 0.16;
                if (ka.kind === 'shoot') {
                  // Ball deflects off keeper gloves!
                  this.reboundAnim = {
                    x: ka.tx, y: ka.ty,
                    vx: (ka.tx >= this.kpX ? 0.35 : -0.35), vy: 0.26,
                    p: 0
                  };
                  this.feedback = '被铠甲门将挡出啦，瞄准空当再来！';
                } else {
                  this.netRippleT = 0.75; this.netHitX = ka.tx; this.netHitY = ka.ty;
                  this.feedback = '差一点点，下次点准落点圈！';
                }
              }
              this.fbT = 0.85;
              this.swapEye = !this.swapEye; // Strict 1:1 balanced binocular alternation every turn!
              if (this.score >= this.goal) { host.clearLevel(); return; }
              if (ka.kind === 'shoot') {
                this.startSaveTurn();
              } else {
                this.mode = 'shoot';
              }
            }
          }

          if (this.reboundAnim) {
            this.reboundAnim.p += dt * 2.4;
            this.reboundAnim.x += this.reboundAnim.vx * dt;
            this.reboundAnim.y += this.reboundAnim.vy * dt;
            this.reboundAnim.vy += 0.65 * dt;
            if (this.reboundAnim.p >= 1) this.reboundAnim = null;
          }

          for (let i = this.shockwaves.length - 1; i >= 0; i--) {
            this.shockwaves[i].p += dt * 2.6;
            if (this.shockwaves[i].p >= 1) this.shockwaves.splice(i, 1);
          }
          for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 0.35 * dt; p.life -= dt;
            if (p.life <= 0) this.particles.splice(i, 1);
          }
          for (let i = this.floats.length - 1; i >= 0; i--) {
            const f = this.floats[i]; f.y -= dt * 0.075; f.life -= dt;
            if (f.life <= 0) this.floats.splice(i, 1);
          }
        },
        // Pure single-channel dichoptic Armor Hero Goalkeeper (Zero opposite-eye color bleed!)
        drawArmorKeeper(ctx, cx, cy, scale, col, isFlame, t, dive) {
          ctx.save();
          ctx.translate(cx, cy);
          // True dynamic horizontal diving tilt + slight stretch
          const tilt = Math.max(-0.55, Math.min(0.55, dive * 0.48));
          ctx.rotate(tilt);
          const s = scale;
          const bob = Math.sin(t * 5.2) * s * 0.04;
          const armWave = Math.sin(t * 6.5) * s * 0.14;
          ctx.translate(0, bob);

          // Ground shadow ellipse (pure neutral light gray, binocular anchor)
          ctx.save();
          ctx.rotate(-tilt);
          ctx.fillStyle = '#e2e8f0';
          ctx.beginPath(); ctx.ellipse(0, s * 1.28, s * 0.72, s * 0.14, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();

          // 1. Back aura: Flame cape (Red Flame Armor) vs Twin Wind Wings (Blue Wind Armor)
          ctx.save();
          ctx.globalAlpha = 0.24;
          ctx.fillStyle = col;
          if (isFlame) {
            ctx.beginPath();
            ctx.moveTo(-s * 0.65, -s * 0.2);
            ctx.quadraticCurveTo(-s * 1.18, s * 0.45, -s * 0.88, s * 1.25);
            ctx.lineTo(-s * 0.35, s * 0.98);
            ctx.lineTo(0, s * 1.34);
            ctx.lineTo(s * 0.35, s * 0.98);
            ctx.lineTo(s * 0.88, s * 1.25);
            ctx.quadraticCurveTo(s * 1.18, s * 0.45, s * 0.65, -s * 0.2);
            ctx.closePath(); ctx.fill();
          } else {
            for (const dir of [-1, 1]) {
              ctx.beginPath();
              ctx.moveTo(dir * s * 0.35, -s * 0.15);
              ctx.quadraticCurveTo(dir * s * 1.48, -s * 0.72, dir * s * 1.68, -s * 0.12);
              ctx.lineTo(dir * s * 1.25, s * 0.18);
              ctx.lineTo(dir * s * 1.44, s * 0.42);
              ctx.lineTo(dir * s * 0.45, s * 0.38);
              ctx.closePath(); ctx.fill();
            }
          }
          ctx.restore();

          // 2. Armored Legs & Greaves
          ctx.fillStyle = col;
          for (const dir of [-1, 1]) {
            ctx.beginPath();
            ctx.roundRect(dir * s * 0.24 - s * 0.16, s * 0.56, s * 0.32, s * 0.72, s * 0.1);
            ctx.fill();
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(2, s * 0.06);
            ctx.beginPath();
            ctx.moveTo(dir * s * 0.24 - s * 0.1, s * 0.88);
            ctx.lineTo(dir * s * 0.24, s * 0.97);
            ctx.lineTo(dir * s * 0.24 + s * 0.1, s * 0.88);
            ctx.stroke();
          }

          // 3. Heroic Torso & Chest Plate
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.moveTo(-s * 0.56, -s * 0.18);
          ctx.lineTo(s * 0.56, -s * 0.18);
          ctx.lineTo(s * 0.38, s * 0.62);
          ctx.lineTo(-s * 0.38, s * 0.62);
          ctx.closePath(); ctx.fill();

          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(2, s * 0.065);
          ctx.beginPath();
          ctx.moveTo(-s * 0.44, s * 0.04); ctx.lineTo(0, s * 0.24); ctx.lineTo(s * 0.44, s * 0.04);
          ctx.moveTo(-s * 0.36, s * 0.44); ctx.lineTo(s * 0.36, s * 0.44);
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          if (isFlame) {
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
              const a = i * Math.PI / 3 - Math.PI / 6;
              const px = Math.cos(a) * s * 0.18, py = s * 0.12 + Math.sin(a) * s * 0.18;
              if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath(); ctx.fill();
            ctx.fillStyle = col;
            ctx.beginPath(); ctx.arc(0, s * 0.12, s * 0.075, 0, Math.PI * 2); ctx.fill();
          } else {
            ctx.beginPath();
            ctx.moveTo(0, -s * 0.08); ctx.lineTo(s * 0.18, s * 0.12);
            ctx.lineTo(0, s * 0.32); ctx.lineTo(-s * 0.18, s * 0.12);
            ctx.closePath(); ctx.fill();
            ctx.fillStyle = col;
            ctx.beginPath(); ctx.arc(0, s * 0.12, s * 0.07, 0, Math.PI * 2); ctx.fill();
          }

          // 4. Sculpted Shoulder Pauldrons
          ctx.fillStyle = col;
          for (const dir of [-1, 1]) {
            ctx.beginPath();
            if (isFlame) {
              ctx.moveTo(dir * s * 0.42, -s * 0.24);
              ctx.lineTo(dir * s * 0.92, -s * 0.38);
              ctx.lineTo(dir * s * 0.84, s * 0.04);
              ctx.lineTo(dir * s * 0.48, s * 0.08);
            } else {
              ctx.moveTo(dir * s * 0.42, -s * 0.22);
              ctx.lineTo(dir * s * 1.02, -s * 0.48);
              ctx.lineTo(dir * s * 0.86, -s * 0.04);
              ctx.lineTo(dir * s * 0.46, s * 0.06);
            }
            ctx.closePath(); ctx.fill();
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(1.8, s * 0.05); ctx.stroke();
          }

          // 5. Dynamic Arms & Big Energy Goalkeeper Gloves (stretch further in dive direction!)
          ctx.strokeStyle = col; ctx.lineWidth = Math.max(5, s * 0.22); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
          for (const dir of [-1, 1]) {
            const reach = (dir * dive > 0.15) ? 1.28 : 1.0;
            const ex = dir * s * 0.88 * reach, ey = s * 0.12 + (dir === -1 ? armWave : -armWave) * 0.4;
            const hx = dir * s * 1.24 * reach, hy = -s * 0.34 + (dir === -1 ? armWave : -armWave);
            ctx.beginPath(); ctx.moveTo(dir * s * 0.56, -s * 0.06); ctx.lineTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
            ctx.fillStyle = col;
            ctx.beginPath(); ctx.arc(hx, hy, s * 0.22, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(2, s * 0.06);
            ctx.beginPath(); ctx.arc(hx, hy, s * 0.11, 0, Math.PI * 2); ctx.stroke();
          }

          // 6. Heroic Armor Helmet & Crest
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(0, -s * 0.58, s * 0.40, 0, Math.PI * 2);
          ctx.fill();
          if (isFlame) {
            ctx.beginPath();
            ctx.moveTo(-s * 0.34, -s * 0.80);
            ctx.lineTo(-s * 0.44, -s * 1.24);
            ctx.lineTo(-s * 0.14, -s * 0.96);
            ctx.lineTo(0, -s * 1.38);
            ctx.lineTo(s * 0.14, -s * 0.96);
            ctx.lineTo(s * 0.44, -s * 1.24);
            ctx.lineTo(s * 0.34, -s * 0.80);
            ctx.closePath(); ctx.fill();
          } else {
            ctx.beginPath();
            ctx.moveTo(0, -s * 0.92);
            ctx.lineTo(-s * 0.62, -s * 1.26);
            ctx.lineTo(-s * 0.32, -s * 0.78);
            ctx.lineTo(0, -s * 1.18);
            ctx.lineTo(s * 0.32, -s * 0.78);
            ctx.lineTo(s * 0.62, -s * 1.26);
            ctx.closePath(); ctx.fill();
          }
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.moveTo(-s * 0.28, -s * 0.62); ctx.lineTo(-s * 0.04, -s * 0.54); ctx.lineTo(-s * 0.22, -s * 0.48);
          ctx.closePath(); ctx.fill();
          ctx.beginPath();
          ctx.moveTo(s * 0.28, -s * 0.62); ctx.lineTo(s * 0.04, -s * 0.54); ctx.lineTo(s * 0.22, -s * 0.48);
          ctx.closePath(); ctx.fill();
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(1.8, s * 0.05);
          ctx.beginPath(); ctx.moveTo(-s * 0.16, -s * 0.34); ctx.lineTo(0, -s * 0.28); ctx.lineTo(s * 0.16, -s * 0.34); ctx.stroke();

          ctx.restore();
        },
        drawSoccerBall(ctx, bx, by, br, col, spin, isUlt) {
          ctx.save();
          ctx.translate(bx, by);
          // Ultimate glowing pulsing energy aura (pure single-channel actCol!)
          if (isUlt) {
            ctx.save();
            ctx.globalAlpha = 0.22 + Math.sin(spin * 2) * 0.08;
            ctx.fillStyle = col;
            ctx.beginPath(); ctx.arc(0, 0, br * 1.48, 0, Math.PI * 2); ctx.fill();
            ctx.globalAlpha = 0.55;
            ctx.strokeStyle = col; ctx.lineWidth = 3;
            ctx.setLineDash([7, 5]);
            ctx.beginPath(); ctx.arc(0, 0, br * 1.28, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();
          }
          ctx.rotate(spin);
          ctx.fillStyle = col;
          ctx.beginPath(); ctx.arc(0, 0, br, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(2, br * 0.11);
          ctx.beginPath(); ctx.arc(0, 0, br * 0.94, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          for (let i = 0; i < 5; i++) {
            const a = i * (Math.PI * 2 / 5) - Math.PI / 2;
            const px = Math.cos(a) * br * 0.38, py = Math.sin(a) * br * 0.38;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath(); ctx.fill();
          for (let i = 0; i < 5; i++) {
            const a = i * (Math.PI * 2 / 5) - Math.PI / 2;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a) * br * 0.36, Math.sin(a) * br * 0.36);
            ctx.lineTo(Math.cos(a) * br * 0.92, Math.sin(a) * br * 0.92);
            ctx.stroke();
          }
          ctx.restore();
        },
        drawStadiumBackdrop(ctx, w, h, t) {
          // Pure calibrated white dichoptic base + strictly neutral grayscale manga-tech stadium (zero color bleed!)
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);

          // 1. Subtle stadium floodlight beams (neutral #f1f5f9)
          ctx.save();
          ctx.fillStyle = '#f1f5f9';
          ctx.beginPath();
          ctx.moveTo(w * 0.04, 0); ctx.lineTo(w * 0.12, 0);
          ctx.lineTo(w * 0.44, h * 0.59); ctx.lineTo(w * 0.20, h * 0.59);
          ctx.closePath(); ctx.fill();
          ctx.beginPath();
          ctx.moveTo(w * 0.96, 0); ctx.lineTo(w * 0.88, 0);
          ctx.lineTo(w * 0.56, h * 0.59); ctx.lineTo(w * 0.80, h * 0.59);
          ctx.closePath(); ctx.fill();

          // Floodlight lamp heads
          ctx.fillStyle = '#cbd5e1';
          ctx.beginPath(); ctx.roundRect(w * 0.03, h * 0.02, w * 0.07, h * 0.032, 4); ctx.fill();
          ctx.beginPath(); ctx.roundRect(w * 0.90, h * 0.02, w * 0.07, h * 0.032, 4); ctx.fill();
          ctx.restore();

          // 2. Curved Stadium Stands & Cheering Crowd Silhouettes behind touchline
          const horizonY = h * 0.59;
          ctx.save();
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(0, h * 0.42, w, horizonY - h * 0.42);
          ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(0, h * 0.42); ctx.lineTo(w, h * 0.42);
          ctx.moveTo(0, h * 0.49); ctx.lineTo(w, h * 0.49);
          ctx.moveTo(0, h * 0.55); ctx.lineTo(w, h * 0.55);
          ctx.stroke();

          // Tiny neutral crowd heads along the stands (jump when cheering!)
          const cheerBounce = this.crowdCheerT > 0 ? Math.abs(Math.sin(t * 18)) * 6 : 0;
          ctx.fillStyle = '#e2e8f0';
          const step = Math.max(16, w / 34);
          for (let x = step * 0.5; x < w; x += step) {
            if (x > w * 0.16 && x < w * 0.84) continue; // Keep behind-goal clean for crystal-clear dichoptic target!
            const phase = (x * 0.13) % 3.14;
            const hop = this.crowdCheerT > 0 ? Math.abs(Math.sin(t * 16 + phase)) * 7 : Math.sin(t * 2 + phase) * 1;
            ctx.beginPath(); ctx.arc(x, h * 0.465 - hop, 4.2, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(x + step * 0.4, h * 0.525 - hop * 0.8, 4.5, 0, Math.PI * 2); ctx.fill();
          }

          // Stadium LED Advertising Board strip on left & right wings
          ctx.fillStyle = '#f1f5f9';
          ctx.fillRect(0, horizonY - 12, w * 0.165, 12);
          ctx.fillRect(w * 0.835, horizonY - 12, w * 0.165, 12);
          ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.5;
          ctx.strokeRect(0, horizonY - 12, w * 0.165, 12);
          ctx.strokeRect(w * 0.835, horizonY - 12, w * 0.165, 12);
          ctx.restore();

          // 3. Perspective Pitch Stripes (ultra-light #f8fafc alternating with #ffffff)
          ctx.save();
          ctx.fillStyle = '#f8fafc';
          const bands = [
            [0.59, 0.65],
            [0.72, 0.79],
            [0.87, 0.96]
          ];
          for (const [y1, y2] of bands) {
            ctx.fillRect(0, h * y1, w, h * (y2 - y1));
          }
          // Subtle perspective radial pitch mowing lines
          ctx.strokeStyle = '#f1f5f9'; ctx.lineWidth = 2;
          for (let i = -3; i <= 3; i++) {
            ctx.beginPath();
            ctx.moveTo(w * (0.5 + i * 0.10), horizonY);
            ctx.lineTo(w * (0.5 + i * 0.24), h);
            ctx.stroke();
          }

          // Crisp Penalty Box, 6-Yard Box, Penalty Arc & Penalty Spot (Binocular Anchor Lines)
          ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.moveTo(0, horizonY); ctx.lineTo(w, horizonY); ctx.stroke();
          // Outer penalty box (trapezoid perspective!)
          ctx.beginPath();
          ctx.moveTo(w * 0.14, horizonY);
          ctx.lineTo(w * 0.06, h * 0.85);
          ctx.lineTo(w * 0.94, h * 0.85);
          ctx.lineTo(w * 0.86, horizonY);
          ctx.stroke();
          // Inner 6-yard box
          ctx.beginPath();
          ctx.moveTo(w * 0.26, horizonY);
          ctx.lineTo(w * 0.22, h * 0.71);
          ctx.lineTo(w * 0.78, h * 0.71);
          ctx.lineTo(w * 0.74, horizonY);
          ctx.stroke();
          // Penalty arc
          ctx.beginPath();
          ctx.arc(w * 0.5, h * 0.85, Math.min(w, h) * 0.11, 0, Math.PI);
          ctx.stroke();
          // Penalty spot
          ctx.fillStyle = '#94a3b8';
          ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.84, 7, 3.5, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        },
        drawScoreboardHUD(ctx, w, h, isFlameKeeper, actCol) {
          // Sleek neutral grayscale HUD bar at top (visible to both eyes)
          const padX = Math.max(14, w * 0.04);
          const pillW = Math.min(w - padX * 2, 560);
          const pillX = (w - pillW) * 0.5;
          const pillY = h * 0.022;
          const pillH = Math.max(46, h * 0.095);

          ctx.save();
          ctx.fillStyle = '#f8fafc';
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.roundRect(pillX, pillY, pillW, pillH, 14); ctx.fill(); ctx.stroke();

          // Top main status line
          const keeperLabel = isFlameKeeper ? '🔥 火焰铠甲守门' : '🦅 疾风铠甲守门';
          const targetColorTxt = isFlameKeeper ? '蓝靶' : '红靶';
          const topTxt = this.fbT > 0 ? this.feedback
            : this.nudgeT > 0 ? `👆 ${this.nudgeTxt}`
            : this.mode === 'shoot'
              ? (this.ultReady ? `⚡ 必杀就绪！点中${targetColorTxt}轰出必杀球！` : `${keeperLabel} · 点中移动${targetColorTxt}射门`)
              : `🧤 来球啦！快点球门里的落点圈扑救！`;

          ctx.fillStyle = '#0f172a';
          ctx.font = `800 ${Math.max(14, Math.round(Math.min(w, h) * 0.036))}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText(topTxt, w * 0.5, pillY + pillH * 0.44);

          // Bottom sub-row: Score dots (left) + Ultimate charge meter (right)
          const subY = pillY + pillH * 0.78;
          const dotR = Math.max(4.5, pillH * 0.09);
          const leftStartX = pillX + 18;
          ctx.font = `700 ${Math.max(11, Math.round(pillH * 0.22))}px sans-serif`;
          ctx.textAlign = 'left';
          ctx.fillStyle = '#475569';
          ctx.fillText('进球', leftStartX, subY + 4);
          for (let i = 0; i < this.goal; i++) {
            const dx = leftStartX + 36 + i * (dotR * 2.9);
            ctx.beginPath(); ctx.arc(dx, subY, dotR, 0, Math.PI * 2);
            if (i < this.score) {
              ctx.fillStyle = '#0f172a'; ctx.fill();
            } else {
              ctx.fillStyle = '#e2e8f0'; ctx.fill();
              ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5; ctx.stroke();
            }
          }

          // Right side: Ultimate charge indicator
          const ultBarW = Math.min(90, pillW * 0.22);
          const ultBarX = pillX + pillW - ultBarW - 16;
          const ultFill = this.ultReady ? 1 : Math.min(1, this.combo / 2);
          ctx.textAlign = 'right';
          ctx.fillStyle = this.ultReady ? '#0f172a' : '#64748b';
          ctx.fillText(this.ultReady ? '⚡必杀MAX' : '必杀蓄力', ultBarX - 8, subY + 4);
          ctx.fillStyle = '#e2e8f0';
          ctx.beginPath(); ctx.roundRect(ultBarX, subY - 5, ultBarW, 10, 5); ctx.fill();
          if (ultFill > 0) {
            ctx.fillStyle = '#334155';
            ctx.beginPath(); ctx.roundRect(ultBarX, subY - 5, ultBarW * ultFill, 10, 5); ctx.fill();
          }
          ctx.restore();
        },
        render(ctx, w, h, t) {
          const cal = getAnaglyphCal();
          const colR = anaglyphRedColor(cal), colB = anaglyphBlueColor(cal);
          // Strict 1:1 alternating dichoptic layers:
          // swapEye=true  -> Red Flame Armor Goalie + Goal (colR) vs Blue Energy Target + Ball (colB)
          // swapEye=false -> Blue Wind Armor Goalie + Goal (colB) vs Red Energy Target + Ball (colR)
          const isFlameKeeper = this.swapEye;
          const goalCol = isFlameKeeper ? colR : colB;
          const actCol = isFlameKeeper ? colB : colR;

          ctx.save();
          // Crisp micro screen-shake on big impacts
          if (this.shakeT > 0) {
            const mag = this.shakeT * 18;
            ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
          }

          // 1. Manga-Tech Neutral Grayscale Stadium Backdrop (Zero color bleed!)
          this.drawStadiumBackdrop(ctx, w, h, t);

          // 2. 3D Perspective Stadium Goal & Elastic Rippling Net in Eye Layer A (goalCol)
          const gx = w * 0.17, gy = h * 0.19, gw = w * 0.66, gh = h * 0.40;
          const insetX = gw * 0.055, insetY = gh * 0.10;
          const rippleAmp = this.netRippleT > 0 ? Math.sin(this.netRippleT * 28) * this.netRippleT * 14 : 0;
          const hitPx = this.netHitX * w, hitPy = this.netHitY * h;

          ctx.save();
          ctx.strokeStyle = goalCol; ctx.globalAlpha = 0.44; ctx.lineWidth = 1.7;
          // Vertical net strands with elastic bulge near hit point
          const vStep = Math.max(22, gw / 14);
          for (let x = gx + insetX; x <= gx + gw - insetX; x += vStep) {
            ctx.beginPath();
            for (let s = 0; s <= 6; s++) {
              const py = gy + insetY + (gh - insetY) * (s / 6);
              let dx = 0;
              if (rippleAmp !== 0) {
                const d = Math.hypot(x - hitPx, py - hitPy);
                dx = Math.exp(-d / (gw * 0.25)) * rippleAmp;
              }
              if (s === 0) ctx.moveTo(x + dx, py); else ctx.lineTo(x + dx, py);
            }
            ctx.stroke();
          }
          // Horizontal net strands with elastic bulge
          const hStep = Math.max(20, gh / 7);
          for (let y = gy + insetY; y <= gy + gh; y += hStep) {
            ctx.beginPath();
            for (let s = 0; s <= 10; s++) {
              const px = gx + insetX + (gw - insetX * 2) * (s / 10);
              let dy = 0;
              if (rippleAmp !== 0) {
                const d = Math.hypot(px - hitPx, y - hitPy);
                dy = Math.exp(-d / (gw * 0.25)) * rippleAmp * 0.85;
              }
              if (s === 0) ctx.moveTo(px, y + dy); else ctx.lineTo(px, y + dy);
            }
            ctx.stroke();
          }
          // Perspective side & top depth lines
          ctx.beginPath();
          ctx.moveTo(gx, gy); ctx.lineTo(gx + insetX, gy + insetY);
          ctx.moveTo(gx + gw, gy); ctx.lineTo(gx + gw - insetX, gy + insetY);
          ctx.moveTo(gx, gy + gh); ctx.lineTo(gx + insetX, gy + gh);
          ctx.moveTo(gx + gw, gy + gh); ctx.lineTo(gx + gw - insetX, gy + gh);
          ctx.strokeRect(gx + insetX, gy + insetY, gw - insetX * 2, gh - insetY);
          ctx.stroke();

          // Bold front goal posts & crossbar with subtle inner highlight
          ctx.globalAlpha = 1; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(gx, gy + gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.lineTo(gx + gw, gy + gh);
          ctx.stroke();
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(gx, gy + gh - 3); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.lineTo(gx + gw, gy + gh - 3);
          ctx.stroke();
          ctx.restore();

          // Subtle Top-Corner Bonus Indicators from Round 2+ (in goalCol so both eyes must coordinate!)
          if ((host.level || 1) >= 2 && this.mode === 'shoot') {
            ctx.save();
            ctx.strokeStyle = goalCol; ctx.globalAlpha = 0.28 + Math.sin(t * 4) * 0.1; ctx.lineWidth = 2.5;
            ctx.setLineDash([5, 4]);
            const cr = Math.min(w, h) * 0.048;
            ctx.beginPath(); ctx.arc(gx + insetX + cr * 1.15, gy + insetY + cr * 1.15, cr, 0, Math.PI * 2); ctx.stroke();
            ctx.beginPath(); ctx.arc(gx + gw - insetX - cr * 1.15, gy + insetY + cr * 1.15, cr, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();
          }

          // 3. Heroic Red Flame Armor or Blue Wind Armor Goalkeeper in Eye Layer A (goalCol)
          const kx = this.kpX * w, ky = gy + gh * 0.56;
          const kScale = Math.min(w, h) * 0.118;
          this.drawArmorKeeper(ctx, kx, ky, kScale, goalCol, isFlameKeeper, t, this.kpDive);

          // 4. Scoreboard HUD (neutral grayscale)
          this.drawScoreboardHUD(ctx, w, h, isFlameKeeper, actCol);

          // 5. Target Reticle (Shoot) or Live-Incoming Save Zone (Save) in Eye Layer B (actCol)
          const szScale = getPrecisionTier() === 3 ? 0.84 : getPrecisionTier() === 2 ? 0.93 : 1.04;
          if (this.mode === 'shoot') {
            const ax = this.aimX * w, ay = this.aimY * h, ar = Math.min(w, h) * 0.068 * szScale;
            ctx.save();
            ctx.translate(ax, ay);
            if (this.nudgeT > 0) {
              ctx.save();
              ctx.globalAlpha = Math.min(0.85, this.nudgeT);
              ctx.strokeStyle = actCol; ctx.lineWidth = 4;
              ctx.beginPath(); ctx.arc(0, 0, ar * (1.25 + (1 - this.nudgeT) * 0.55), 0, Math.PI * 2); ctx.stroke();
              ctx.restore();
            }
            // Rotating Armor Lock-On Ring
            ctx.strokeStyle = actCol; ctx.lineWidth = this.ultReady ? 7.5 : 6;
            ctx.save();
            ctx.rotate(t * (this.ultReady ? 4.2 : 2.4));
            for (let i = 0; i < 4; i++) {
              ctx.beginPath();
              ctx.arc(0, 0, ar, i * Math.PI / 2 + 0.22, (i + 1) * Math.PI / 2 - 0.22);
              ctx.stroke();
            }
            ctx.restore();
            // Inner crosshair & bullseye
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(-ar * 0.65, 0); ctx.lineTo(-ar * 0.22, 0);
            ctx.moveTo(ar * 0.22, 0); ctx.lineTo(ar * 0.65, 0);
            ctx.moveTo(0, -ar * 0.65); ctx.lineTo(0, -ar * 0.22);
            ctx.moveTo(0, ar * 0.22); ctx.lineTo(0, ar * 0.65);
            ctx.stroke();
            ctx.fillStyle = actCol;
            ctx.beginPath(); ctx.arc(0, 0, ar * 0.18, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          } else {
            // Dynamic Save Zone with shrinking countdown ring!
            const sx = this.saveX * w, sy = this.saveY * h;
            const sr = Math.min(w, h) * (this.slowHint ? 0.115 : 0.092) * szScale;
            const ratio = Math.max(0, Math.min(1, this.saveTimer / Math.max(0.1, this.saveDur)));
            ctx.save();
            ctx.translate(sx, sy);
            // Outer closing timing ring
            if (!this.kickAnim && this.fbT <= 0) {
              ctx.save();
              ctx.globalAlpha = 0.42;
              ctx.strokeStyle = actCol; ctx.lineWidth = 3.5;
              ctx.beginPath(); ctx.arc(0, 0, sr * (1 + ratio * 0.85), 0, Math.PI * 2); ctx.stroke();
              ctx.restore();
            }
            ctx.strokeStyle = actCol; ctx.lineWidth = 6.5;
            ctx.setLineDash([12, 8]);
            ctx.beginPath(); ctx.arc(0, 0, sr, 0, Math.PI * 2); ctx.stroke();
            ctx.setLineDash([]);
            ctx.globalAlpha = 0.2; ctx.fillStyle = actCol;
            ctx.beginPath(); ctx.arc(0, 0, sr * 0.72, 0, Math.PI * 2); ctx.fill();
            // Glove icon / bullseye inside save ring
            ctx.globalAlpha = 1; ctx.fillStyle = actCol;
            ctx.beginPath(); ctx.arc(0, 0, sr * 0.18, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          }

          // 6. Energy Soccer Ball (Shoot, Live-Incoming Save, Kick Flight, or Rebound Deflection!)
          let bx = w * 0.5, by = h * 0.84, br = Math.min(w, h) * 0.056, spin = t * 1.4;
          let drawBall = true;
          let ballUlt = (this.mode === 'shoot' && this.ultReady);

          if (this.kickAnim) {
            const p = this.kickAnim.p;
            bx = (this.kickAnim.sx + (this.kickAnim.tx - this.kickAnim.sx) * p) * w;
            by = (this.kickAnim.sy + (this.kickAnim.ty - this.kickAnim.sy) * p - Math.sin(p * Math.PI) * 0.13) * h;
            br *= (1 - p * 0.36);
            spin = t * 18;
            ballUlt = !!this.kickAnim.isUlt;
            const trailN = ballUlt ? 7 : 4;
            for (let k = 1; k <= trailN; k++) {
              const tp = Math.max(0, p - k * 0.05);
              const tx = (this.kickAnim.sx + (this.kickAnim.tx - this.kickAnim.sx) * tp) * w;
              const ty = (this.kickAnim.sy + (this.kickAnim.ty - this.kickAnim.sy) * tp - Math.sin(tp * Math.PI) * 0.13) * h;
              ctx.save(); ctx.globalAlpha = ((trailN + 1 - k) / (trailN + 1)) * (ballUlt ? 0.45 : 0.32);
              ctx.fillStyle = actCol;
              ctx.beginPath(); ctx.arc(tx, ty, br * (1 - k * 0.1), 0, Math.PI * 2); ctx.fill();
              ctx.restore();
            }
          } else if (this.reboundAnim) {
            bx = this.reboundAnim.x * w;
            by = this.reboundAnim.y * h;
            br *= 0.68;
            spin = t * 22;
            ballUlt = false;
          } else if (this.mode === 'save' && this.fbT <= 0) {
            // Live incoming ball flying toward the save ring!
            const prog = Math.max(0, Math.min(1, 1 - this.saveTimer / Math.max(0.1, this.saveDur)));
            const easeIn = prog * prog * 0.55 + prog * 0.45;
            bx = (0.5 + (this.saveX - 0.5) * easeIn) * w;
            by = (0.86 + (this.saveY - 0.86) * easeIn - Math.sin(easeIn * Math.PI) * 0.08) * h;
            br *= (1.05 - easeIn * 0.38);
            spin = t * 12;
            ballUlt = false;
          } else if (this.fbT > 0) {
            drawBall = false;
          }

          if (drawBall) {
            // Subtle ball shadow on pitch when grounded
            if (!this.kickAnim && !this.reboundAnim && this.mode === 'shoot') {
              ctx.fillStyle = '#cbd5e1';
              ctx.beginPath(); ctx.ellipse(bx, by + br * 0.92, br * 0.85, br * 0.24, 0, 0, Math.PI * 2); ctx.fill();
            }
            this.drawSoccerBall(ctx, bx, by, br, actCol, spin, ballUlt);
          }

          // 7. Shockwaves, Particles & Manga Speed Lines (strictly actCol / neutral grayscale!)
          this.shockwaves.forEach(sw => {
            ctx.save();
            ctx.globalAlpha = Math.max(0, (1 - sw.p) * 0.65);
            ctx.strokeStyle = actCol; ctx.lineWidth = 5 * (1 - sw.p * 0.6);
            ctx.beginPath(); ctx.arc(sw.x * w, sw.y * h, sw.p * Math.min(w, h) * sw.maxR, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();
          });

          if (this.speedLineT > 0) {
            ctx.save();
            ctx.globalAlpha = Math.min(0.35, this.speedLineT * 0.55);
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.5;
            const cx = w * 0.5, cy = h * 0.42;
            for (let i = 0; i < 20; i++) {
              const a = (i / 20) * Math.PI * 2 + t * 0.8;
              const r1 = Math.max(w, h) * 0.36;
              const r2 = Math.max(w, h) * 0.68;
              ctx.beginPath();
              ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
              ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
              ctx.stroke();
            }
            ctx.restore();
          }

          this.particles.forEach(p => {
            ctx.save();
            ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
            ctx.fillStyle = actCol;
            ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          });

          this.floats.forEach(f => {
            ctx.save();
            ctx.globalAlpha = Math.max(0, f.life / f.maxLife);
            ctx.font = `900 ${Math.max(17, Math.round(Math.min(w, h) * 0.044))}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.lineWidth = 4; ctx.strokeStyle = '#ffffff';
            ctx.strokeText(f.txt, f.x * w, f.y * h);
            ctx.fillStyle = '#0f172a';
            ctx.fillText(f.txt, f.x * w, f.y * h);
            ctx.restore();
          });

          ctx.restore();
        }
      };

      // === TEMPLATE 04: 'pipes' ===
      if (type === 'pipes') return {
        cols: 4, rows: 3, cells: [], pathIdx: [], powered: new Set(), starsHit: new Set(),
        bossIdx: 0, bossHp: 3, bossMaxHp: 3, emperorCrystals: 0,
        laserAnim: 0, bossHitT: 0, bossDeadT: 0, shakeT: 0, idleT: 0, guideIdx: -1,
        bolts: [], particles: [], floats: [],
        scaleNotes: [523.3, 587.3, 659.3, 698.5, 784.0, 880.0, 987.8, 1046.5],
        BOSSES: [
          { name: '冰晶巨蝎', col: '#0284c7', dark: '#0c4a6e', eye: '#fef08a', accent: '#67e8f9', kind: 'scorpion' },
          { name: '熔岩晶魔', col: '#dc2626', dark: '#7f1d1d', eye: '#fde047', accent: '#fb923c', kind: 'golem' },
          { name: '暗影晶王', col: '#7e22ce', dark: '#3b0764', eye: '#f43f5e', accent: '#c084fc', kind: 'king' }
        ],
        // Bitmask connections: U=1, R=2, D=4, L=8
        rotMask(mask, turns) {
          let m = mask;
          for (let i = 0; i < ((turns % 4) + 4) % 4; i++) {
            m = ((m & 1) << 1) | ((m & 2) << 1) | ((m & 4) << 1) | ((m & 8) >> 3);
          }
          return m;
        },
        buildSolvableBoard(lv) {
          // Kid-friendly gentle progression: 4x3 first 4 levels, 5x3 / 5x4 later (no decoy clutter!)
          this.cols = lv >= 5 ? 5 : 4;
          this.rows = lv >= 7 ? 4 : 3;
          const C = this.cols, R = this.rows;
          const startR = (lv - 1) % R;
          let r = startR, c = 0;
          const path = [[r, c]];
          const visited = new Set([r * C + c]);
          while (c < C - 1) {
            const opts = [];
            if (r > 0 && !visited.has((r - 1) * C + c) && path.length < C + 2) opts.push([r - 1, c]);
            if (r < R - 1 && !visited.has((r + 1) * C + c) && path.length < C + 2) opts.push([r + 1, c]);
            opts.push([r, c + 1]);
            opts.push([r, c + 1]); // Smooth rightward flow easy for 5yo eyes to follow
            const pick = opts[Math.floor(Math.random() * opts.length)];
            r = pick[0]; c = pick[1];
            path.push([r, c]);
            visited.add(r * C + c);
          }
          this.pathIdx = path.map(([pr, pc]) => pr * C + pc);
          const cells = [];
          for (let i = 0; i < R * C; i++) {
            cells.push({
              baseMask: 0, rot: 0, solRot: 0,
              fixed: true, locked: false,
              role: 'decoy', hasStar: false, pulse: 0
            });
          }
          for (let i = 0; i < path.length; i++) {
            const [pr, pc] = path[i];
            const idx = pr * C + pc;
            let mask = 0;
            if (i === 0) mask |= 8;
            if (i === path.length - 1) mask |= 2;
            if (i > 0) {
              const [ar, ac] = path[i - 1];
              if (ar < pr) mask |= 1; else if (ac > pc) mask |= 2; else if (ar > pr) mask |= 4; else if (ac < pc) mask |= 8;
            }
            if (i < path.length - 1) {
              const [br, bc] = path[i + 1];
              if (br < pr) mask |= 1; else if (bc > pc) mask |= 2; else if (br > pr) mask |= 4; else if (bc < pc) mask |= 8;
            }
            const isEnd = (i === 0 || i === path.length - 1);
            cells[idx] = {
              baseMask: mask, rot: 0, solRot: 0,
              fixed: isEnd, locked: isEnd,
              role: i === 0 ? 'start' : (i === path.length - 1 ? 'end' : 'path'),
              hasStar: false, pulse: 0
            };
          }
          const midIndices = this.pathIdx.slice(1, -1);
          if (midIndices.length >= 1) cells[midIndices[Math.floor(midIndices.length / 2)]].hasStar = true;
          if (midIndices.length >= 3 && lv >= 3) cells[midIndices[midIndices.length - 1]].hasStar = true;

          // Gentle scramble: 2 tiles on Lv1-2, 3 tiles on Lv3-5, up to 4 tiles later
          const targetScramble = lv <= 2 ? 2 : (lv <= 5 ? 3 : 4);
          const scrambleCount = Math.min(midIndices.length, Math.max(1, targetScramble));
          const shuffled = midIndices.slice().sort(() => Math.random() - 0.5);
          for (let k = 0; k < scrambleCount; k++) {
            const idx = shuffled[k];
            const m = cells[idx].baseMask;
            const isStraight = (m === 5 || m === 10);
            // Keep rotations 1-2 taps away so 5yo succeeds rapidly!
            cells[idx].rot = isStraight ? 1 : (Math.random() < 0.65 ? 3 : 2);
          }
          this.cells = cells;
        },
        recomputeFlow(silent) {
          const C = this.cols, R = this.rows;
          const prevSize = this.powered.size;
          const nextPow = new Set();
          const startIdx = this.pathIdx[0];
          const endIdx = this.pathIdx[this.pathIdx.length - 1];
          const q = [startIdx];
          nextPow.add(startIdx);
          const dirs = [[-1, 0, 1, 4], [0, 1, 2, 8], [1, 0, 4, 1], [0, -1, 8, 2]];
          while (q.length) {
            const cur = q.shift();
            const cr = Math.floor(cur / C), cc = cur % C;
            const cm = this.rotMask(this.cells[cur].baseMask, this.cells[cur].rot);
            for (const [dr, dc, bit, opp] of dirs) {
              if (!(cm & bit)) continue;
              const nr = cr + dr, nc = cc + dc;
              if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;
              const nIdx = nr * C + nc;
              if (nextPow.has(nIdx) || this.cells[nIdx].role === 'decoy') continue;
              const nm = this.rotMask(this.cells[nIdx].baseMask, this.cells[nIdx].rot);
              if (nm & opp) {
                nextPow.add(nIdx);
                q.push(nIdx);
              }
            }
          }
          this.powered = nextPow;

          // Auto-lock aligned energized path tiles (prevents accidental double-tap overshoot!) + fire mini Boss bolt!
          let newlyLocked = 0;
          for (const idx of this.pathIdx) {
            const cell = this.cells[idx];
            if (!cell.fixed && !cell.locked && nextPow.has(idx)) {
              const curM = this.rotMask(cell.baseMask, cell.rot);
              if (curM === cell.baseMask) {
                cell.locked = true;
                cell.pulse = 1;
                newlyLocked++;
                if (!silent) {
                  const r = Math.floor(idx / C), c = idx % C;
                  const sx = 0.22 + (c + 0.5) / C * 0.56;
                  const sy = 0.36 + (r + 0.5) / R * 0.52;
                  this.bolts.push({ sx, sy, tx: 0.5, ty: 0.16, p: 0 });
                  host.addStars(1);
                }
              }
            }
          }

          if (!silent && (nextPow.size > prevSize || newlyLocked > 0)) {
            const note = this.scaleNotes[Math.min(this.scaleNotes.length - 1, nextPow.size - 1)];
            SoundFX.tone(note, 0.14, 'triangle', 0.17);
          }

          for (const idx of nextPow) {
            if (this.cells[idx].hasStar && !this.starsHit.has(idx)) {
              this.starsHit.add(idx);
              if (!silent) {
                host.addStars(2);
                SoundFX.tone(1046.5, 0.16, 'sine', 0.18);
                const r = Math.floor(idx / C), c = idx % C;
                this.spawnFX(0.2 + (c + 0.5) / C * 0.6, 0.36 + (r + 0.5) / R * 0.52, ['#fde047', '#38bdf8', '#ffffff'], '⭐ 星核 +2!');
              }
            }
          }

          if (nextPow.has(endIdx) && this.laserAnim <= 0) {
            this.triggerCannonBlast();
          }
        },
        triggerCannonBlast() {
          this.laserAnim = 1.35;
          this.bossHitT = 0.75;
          this.shakeT = 0.45;
          this.guideIdx = -1;
          this.bossHp = Math.max(0, this.bossHp - 1);
          const bossDefeated = this.bossHp === 0;
          if (bossDefeated) {
            this.bossDeadT = 1.25;
            this.emperorCrystals = Math.min(5, this.emperorCrystals + 1);
            host.addStars(6);
            SoundFX.tone(523.3, 0.10, 'sawtooth', 0.14);
            setTimeout(() => SoundFX.tone(784.0, 0.14, 'triangle', 0.18), 90);
            setTimeout(() => SoundFX.tone(1046.5, 0.24, 'triangle', 0.20), 200);
            const msg = this.emperorCrystals >= 5
              ? '👑 帝皇终极合体必杀! +6⭐'
              : `💥 击破${this.BOSSES[this.bossIdx].name}! +1💎`;
            this.spawnFX(0.5, 0.18, ['#fde047', '#38bdf8', '#f472b6', '#ffffff'], msg, 32);
          } else {
            host.addStars(3);
            SoundFX.tone(660, 0.10, 'sawtooth', 0.14);
            setTimeout(() => SoundFX.tone(880, 0.18, 'triangle', 0.16), 80);
            this.spawnFX(0.5, 0.18, ['#fde047', '#38bdf8', '#ffffff'], `⚡ 超级激光炮! 护盾 -1`, 22);
          }
        },
        spawnFX(nx, ny, cols, txt, count = 16) {
          for (let i = 0; i < count; i++) {
            const a = Math.random() * Math.PI * 2, sp = 0.14 + Math.random() * 0.34;
            this.particles.push({ x: nx, y: ny, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.06, r: 4 + Math.random() * 5, col: cols[i % cols.length], life: 0.65, maxLife: 0.65 });
          }
          if (txt) this.floats.push({ x: nx, y: ny, txt, life: 1.15, maxLife: 1.15 });
        },
        findNextGuideTile() {
          for (const idx of this.pathIdx) {
            const cell = this.cells[idx];
            if (cell.fixed || cell.locked) continue;
            const curM = this.rotMask(cell.baseMask, cell.rot);
            if (curM !== cell.baseMask) return idx;
          }
          return -1;
        },
        loadLevel(lv) {
          const bossCycle = Math.floor((lv - 1) / 3);
          this.bossIdx = bossCycle % this.BOSSES.length;
          const stageInBoss = (lv - 1) % 3;
          this.bossMaxHp = 3;
          this.bossHp = 3 - stageInBoss;
          if (this.emperorCrystals >= 5 && stageInBoss === 0) this.emperorCrystals = 0;
          this.laserAnim = 0; this.bossHitT = 0; this.bossDeadT = 0; this.shakeT = 0;
          this.idleT = 0; this.guideIdx = -1;
          this.bolts = []; this.particles = []; this.floats = []; this.starsHit = new Set(); this.powered = new Set();
          this.buildSolvableBoard(lv);
          this.recomputeFlow(true);
          const bName = this.BOSSES[this.bossIdx].name;
          host.setLevelMeta(`激战${bName} · 护盾${this.bossHp}/3`, 65);
        },
        onHint() {
          this.guideIdx = this.findNextGuideTile();
          this.idleT = 0;
          SoundFX.tone(740, 0.14);
        },
        getBoardRect(w, h) {
          const tier = getPrecisionTier();
          const topY = h * 0.30;
          const availH = h * 0.64;
          const availW = w * (tier === 3 ? 0.66 : tier === 2 ? 0.74 : 0.80);
          const cellSize = Math.min(availW / this.cols, availH / this.rows);
          const bw = cellSize * this.cols, bh = cellSize * this.rows;
          return { bx: (w - bw) / 2, by: topY + (availH - bh) / 2, bw, bh, cellSize };
        },
        onDown(x, y, w, h) {
          if (this.laserAnim > 0) return;
          const { bx, by, cellSize } = this.getBoardRect(w, h);
          const c = Math.floor((x - bx) / cellSize);
          const r = Math.floor((y - by) / cellSize);
          if (c < 0 || c >= this.cols || r < 0 || r >= this.rows) return;
          const idx = r * this.cols + c;
          const cell = this.cells[idx];
          if (cell.role === 'decoy') return;
          if (cell.fixed || cell.locked) {
            SoundFX.tone(520, 0.05, 'sine', 0.08);
            return;
          }
          cell.rot = (cell.rot + 1) % 4;
          cell.pulse = 1;
          this.idleT = 0;
          if (this.guideIdx === idx && this.rotMask(cell.baseMask, cell.rot) === cell.baseMask) this.guideIdx = -1;
          SoundFX.tone(460, 0.07, 'sine', 0.11);
          this.recomputeFlow(false);
        },
        onMove() {}, onUp() {},
        update(dt) {
          dt = Math.max(0, Math.min(0.05, dt || 0));
          if (this.shakeT > 0) this.shakeT = Math.max(0, this.shakeT - dt);
          if (this.bossHitT > 0) this.bossHitT = Math.max(0, this.bossHitT - dt);
          if (this.bossDeadT > 0) this.bossDeadT = Math.max(0, this.bossDeadT - dt);
          this.cells.forEach(c => { if (c.pulse > 0) c.pulse = Math.max(0, c.pulse - dt * 3.5); });
          for (let i = this.bolts.length - 1; i >= 0; i--) {
            const bt = this.bolts[i];
            bt.p += dt * 3.4;
            if (bt.p >= 1) {
              this.bossHitT = Math.max(this.bossHitT, 0.22);
              this.shakeT = Math.max(this.shakeT, 0.10);
              this.spawnFX(0.5, 0.17, ['#fde047', '#67e8f9'], '✨ 能量命中 +1⭐', 10);
              this.bolts.splice(i, 1);
            }
          }
          if (this.laserAnim > 0) {
            this.laserAnim -= dt;
            if (this.laserAnim <= 0) {
              this.laserAnim = 0;
              host.clearLevel();
              return;
            }
          } else {
            this.idleT += dt;
            // Fast 3.2-second zero-frustration Armor Guide!
            if (this.idleT >= 3.2 && this.guideIdx === -1) {
              this.guideIdx = this.findNextGuideTile();
            }
          }
          for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
            if (p.life <= 0) this.particles.splice(i, 1);
          }
          for (let i = this.floats.length - 1; i >= 0; i--) {
            const f = this.floats[i]; f.y -= dt * 0.07; f.life -= dt;
            if (f.life <= 0) this.floats.splice(i, 1);
          }
        },
        drawBoss(ctx, bx, by, s, t, boss) {
          ctx.save();
          ctx.translate(bx, by + Math.sin(t * 3.2) * s * 0.06);
          if (this.bossHitT > 0) ctx.translate((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 6);
          const deadScale = this.bossDeadT > 0 ? Math.max(0.05, this.bossDeadT / 1.25) : 1;
          ctx.scale(deadScale, deadScale);

          ctx.fillStyle = this.bossHitT > 0 ? 'rgba(255,255,255,0.65)' : 'rgba(15,23,42,0.55)';
          ctx.beginPath(); ctx.ellipse(0, 0, s * 1.05, s * 0.72, 0, 0, Math.PI * 2); ctx.fill();

          ctx.fillStyle = this.bossHitT > 0 ? '#ffffff' : boss.col;
          ctx.strokeStyle = boss.accent; ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(-s * 0.78, -s * 0.10); ctx.lineTo(-s * 0.52, -s * 0.62);
          ctx.lineTo(0, -s * 0.78); ctx.lineTo(s * 0.52, -s * 0.62);
          ctx.lineTo(s * 0.78, -s * 0.10); ctx.lineTo(s * 0.58, s * 0.52);
          ctx.lineTo(-s * 0.58, s * 0.52); ctx.closePath();
          ctx.fill(); ctx.stroke();

          const clawW = Math.sin(t * 5) * s * 0.08;
          ctx.fillStyle = boss.dark;
          ctx.beginPath(); ctx.moveTo(-s * 0.72, 0); ctx.lineTo(-s * 1.18, -s * 0.34 + clawW); ctx.lineTo(-s * 0.92, s * 0.25); ctx.closePath(); ctx.fill();
          ctx.beginPath(); ctx.moveTo(s * 0.72, 0); ctx.lineTo(s * 1.18, -s * 0.34 - clawW); ctx.lineTo(s * 0.92, s * 0.25); ctx.closePath(); ctx.fill();

          ctx.fillStyle = boss.eye;
          ctx.beginPath(); ctx.moveTo(-s * 0.38, -s * 0.16); ctx.lineTo(-s * 0.10, -s * 0.05); ctx.lineTo(-s * 0.32, s * 0.06); ctx.closePath(); ctx.fill();
          ctx.beginPath(); ctx.moveTo(s * 0.38, -s * 0.16); ctx.lineTo(s * 0.10, -s * 0.05); ctx.lineTo(s * 0.32, s * 0.06); ctx.closePath(); ctx.fill();

          if (this.bossHp > 0) {
            ctx.strokeStyle = this.bossHp === 1 ? '#f43f5e' : '#38bdf8';
            ctx.lineWidth = 3;
            ctx.setLineDash(this.bossHp === 1 ? [8, 8] : []);
            ctx.beginPath(); ctx.arc(0, 0, s * 1.14, 0, Math.PI * 2); ctx.stroke();
            ctx.setLineDash([]);
          }
          ctx.restore();
        },
        render(ctx, w, h, t) {
          // 100% Unobstructed 8-Mode Dynamic CAM Grating
          drawGrating(ctx, w, h, t, Math.floor(t / 6), Math.min(1.5, 1 + host.level * 0.05));

          ctx.save();
          if (this.shakeT > 0) {
            ctx.translate((Math.random() - 0.5) * this.shakeT * 18, (Math.random() - 0.5) * this.shakeT * 14);
          }

          // 1. Top Boss Arena Banner
          const boss = this.BOSSES[this.bossIdx];
          const bossX = w * 0.5, bossY = h * 0.145, bossS = Math.min(w, h) * 0.095;
          ctx.save();
          const barW = Math.min(w * 0.38, 260), barH = 14, barX = bossX - barW / 2, barY = h * 0.245;
          ctx.fillStyle = 'rgba(15,23,42,0.86)';
          ctx.beginPath(); ctx.roundRect(barX - 6, barY - 4, barW + 12, barH + 8, 10); ctx.fill();
          for (let hp = 0; hp < this.bossMaxHp; hp++) {
            const segW = (barW - 8) / this.bossMaxHp;
            ctx.fillStyle = hp < this.bossHp ? '#38bdf8' : 'rgba(255,255,255,0.16)';
            ctx.beginPath(); ctx.roundRect(barX + hp * (segW + 4), barY, segW, barH, 5); ctx.fill();
          }
          ctx.restore();
          this.drawBoss(ctx, bossX, bossY, bossS, t, boss);

          // Emperor Crystal 5-Slot Collector
          ctx.save();
          const slotW = Math.min(w * 0.24, 170), slotH = 30, slotX = w - slotW - 16, slotY = h * 0.05;
          ctx.fillStyle = 'rgba(15,23,42,0.82)';
          ctx.beginPath(); ctx.roundRect(slotX, slotY, slotW, slotH, 15); ctx.fill();
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2; ctx.stroke();
          for (let k = 0; k < 5; k++) {
            const cxS = slotX + 20 + k * ((slotW - 40) / 4), cyS = slotY + slotH / 2;
            drawStarShape(ctx, cxS, cyS, 9, k < this.emperorCrystals ? '#fde047' : 'rgba(255,255,255,0.20)');
          }
          ctx.restore();

          // 2. Crystal Conduit Energy Grid
          const { bx, by, bw, bh, cellSize } = this.getBoardRect(w, h);
          ctx.fillStyle = 'rgba(15,23,42,0.74)';
          ctx.beginPath(); ctx.roundRect(bx - 10, by - 10, bw + 20, bh + 20, 18); ctx.fill();
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3; ctx.stroke();

          const startIdx = this.pathIdx[0], endIdx = this.pathIdx[this.pathIdx.length - 1];
          const sr = Math.floor(startIdx / this.cols), er = Math.floor(endIdx / this.cols);
          const heroX = Math.max(42, bx - cellSize * 0.62), heroY = by + (sr + 0.5) * cellSize;
          const canX = Math.min(w - 42, bx + bw + cellSize * 0.62), canY = by + (er + 0.5) * cellSize;
          drawArmorHero(ctx, heroX, heroY, Math.min(w, h) * 0.14, t, (host.level - 1) % 5);

          ctx.save();
          ctx.translate(canX, canY);
          ctx.fillStyle = this.laserAnim > 0 ? '#fde047' : '#1e293b';
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(0, 0, cellSize * 0.34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#fde047';
          ctx.font = `900 ${Math.round(cellSize * 0.34)}px sans-serif`;
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('🚀', 0, 1);
          ctx.restore();

          // Highlight the next unaligned tile subtly with live spark cue!
          const nextIdx = this.findNextGuideTile();
          const tier = getPrecisionTier();
          const pipeW = Math.max(7, cellSize * (tier === 3 ? 0.19 : 0.24));

          for (let i = 0; i < this.cells.length; i++) {
            const cell = this.cells[i];
            const r = Math.floor(i / this.cols), c = i % this.cols;
            const tx = bx + c * cellSize, ty = by + r * cellSize;
            const cxT = tx + cellSize / 2, cyT = ty + cellSize / 2;
            const pad = Math.max(3, cellSize * 0.06);

            ctx.save();
            // Dormant non-path crystal base (zero decoy confusion!)
            if (cell.role === 'decoy') {
              ctx.fillStyle = 'rgba(15,23,42,0.34)';
              ctx.beginPath(); ctx.roundRect(tx + pad, ty + pad, cellSize - pad * 2, cellSize - pad * 2, 10); ctx.fill();
              ctx.fillStyle = 'rgba(148,163,184,0.16)';
              ctx.beginPath(); ctx.arc(cxT, cyT, cellSize * 0.07, 0, Math.PI * 2); ctx.fill();
              ctx.restore();
              continue;
            }

            const isPow = this.powered.has(i);
            const isGuide = (this.guideIdx === i);
            const isNextSpark = (nextIdx === i);
            const m = this.rotMask(cell.baseMask, cell.rot);

            ctx.fillStyle = cell.fixed
              ? 'rgba(30,58,138,0.90)'
              : (cell.locked ? 'rgba(6,95,70,0.78)' : (isPow ? 'rgba(14,116,144,0.72)' : 'rgba(30,41,59,0.92)'));
            ctx.beginPath(); ctx.roundRect(tx + pad, ty + pad, cellSize - pad * 2, cellSize - pad * 2, 10); ctx.fill();
            ctx.strokeStyle = isGuide ? '#fde047' : (cell.locked ? '#34d399' : (isNextSpark ? '#fbbf24' : '#64748b'));
            ctx.lineWidth = isGuide ? (4.5 + Math.sin(t * 9) * 1.5) : (isNextSpark ? (3 + Math.sin(t * 6) * 0.8) : 2.2);
            ctx.stroke();

            // Pipe Arms
            ctx.strokeStyle = isPow ? '#fde047' : '#cbd5e1';
            ctx.lineWidth = pipeW; ctx.lineCap = 'round';
            const half = cellSize * 0.46;
            if (m & 1) { ctx.beginPath(); ctx.moveTo(cxT, cyT); ctx.lineTo(cxT, cyT - half); ctx.stroke(); }
            if (m & 2) { ctx.beginPath(); ctx.moveTo(cxT, cyT); ctx.lineTo(cxT + half, cyT); ctx.stroke(); }
            if (m & 4) { ctx.beginPath(); ctx.moveTo(cxT, cyT); ctx.lineTo(cxT, cyT + half); ctx.stroke(); }
            if (m & 8) { ctx.beginPath(); ctx.moveTo(cxT, cyT); ctx.lineTo(cxT - half, cyT); ctx.stroke(); }

            if (isPow) {
              ctx.strokeStyle = '#ffffff'; ctx.lineWidth = pipeW * 0.36;
              if (m & 1) { ctx.beginPath(); ctx.moveTo(cxT, cyT); ctx.lineTo(cxT, cyT - half); ctx.stroke(); }
              if (m & 2) { ctx.beginPath(); ctx.moveTo(cxT, cyT); ctx.lineTo(cxT + half, cyT); ctx.stroke(); }
              if (m & 4) { ctx.beginPath(); ctx.moveTo(cxT, cyT); ctx.lineTo(cxT, cyT + half); ctx.stroke(); }
              if (m & 8) { ctx.beginPath(); ctx.moveTo(cxT, cyT); ctx.lineTo(cxT - half, cyT); ctx.stroke(); }
            }

            // Center Hub / Star-Core / Locked Spark / Guide Pointer
            ctx.fillStyle = cell.locked ? '#10b981' : (isPow ? '#38bdf8' : '#475569');
            ctx.beginPath(); ctx.arc(cxT, cyT, pipeW * 0.56, 0, Math.PI * 2); ctx.fill();
            if (cell.role === 'start') {
              ctx.fillStyle = '#fef08a'; ctx.font = `900 ${Math.round(cellSize * 0.30)}px sans-serif`;
              ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('⚡', cxT, cyT + 1);
            } else if (cell.role === 'end') {
              ctx.fillStyle = '#fde047'; ctx.font = `900 ${Math.round(cellSize * 0.30)}px sans-serif`;
              ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🎯', cxT, cyT + 1);
            } else if (cell.hasStar) {
              drawStarShape(ctx, cxT, cyT, cellSize * (isPow ? 0.22 : 0.17), isPow ? '#fde047' : '#f59e0b');
            }

            if (isGuide) {
              ctx.font = `900 ${Math.round(cellSize * 0.28)}px sans-serif`;
              ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
              ctx.fillText('👆', cxT, ty + cellSize * 0.80 + Math.sin(t * 8) * 3);
            }
            ctx.restore();
          }

          // Mini Energy Bolts flying into Boss on every aligned tile!
          this.bolts.forEach(bt => {
            const x = (bt.sx + (bt.tx - bt.sx) * bt.p) * w;
            const y = (bt.sy + (bt.ty - bt.sy) * bt.p) * h;
            ctx.save();
            ctx.fillStyle = '#fde047';
            ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          });

          // 3. Blazing Laser Cannon Beam Shooting Straight Into Boss!
          if (this.laserAnim > 0) {
            ctx.save();
            const p = Math.min(1, this.laserAnim / 1.1);
            ctx.strokeStyle = this.emperorCrystals >= 5 ? '#facc15' : '#38bdf8';
            ctx.lineWidth = Math.max(12, Math.min(w, h) * 0.045 * p);
            ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(canX, canY); ctx.lineTo(bossX, bossY); ctx.stroke();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = Math.max(5, Math.min(w, h) * 0.018 * p);
            ctx.beginPath(); ctx.moveTo(canX, canY); ctx.lineTo(bossX, bossY); ctx.stroke();
            ctx.restore();
          }

          // 4. Particles & Floating Combat Texts
          this.particles.forEach(p => {
            ctx.save(); ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
            ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          });
          this.floats.forEach(f => {
            ctx.save(); ctx.globalAlpha = Math.max(0, f.life / f.maxLife);
            ctx.font = `900 ${Math.max(17, Math.round(Math.min(w, h) * 0.044))}px sans-serif`;
            ctx.textAlign = 'center'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 4;
            ctx.strokeText(f.txt, f.x * w, f.y * h);
            ctx.fillStyle = '#fde047'; ctx.fillText(f.txt, f.x * w, f.y * h);
            ctx.restore();
          });
          ctx.restore();
        }
      };

      // === TEMPLATE 05: 'bricks' ===
      if (type === 'bricks') return {
        padX: 0.5, padW: 0.24, basePadW: 0.24, wideTimer: 0, fireTimer: 0, laserTimer: 0, laserCD: 0,
        balls: [], bricks: [], powerups: [], lasers: [], particles: [], shockwaves: [], floats: [],
        combo: 0, maxCombo: 0, totalBricks: 1, levelIdx: 0, safetyFlash: 0, shakeT: 0, clearDelay: 0, levelCleared: false,
        energy: 0, energyMax: 6,
        boss: null,
        bossDefs: [
          { name: '风暴铁甲艇', hull: '#64748b', accent: '#38bdf8', eye: '#facc15', core: '#ef4444' },
          { name: '雷云轰炸艇', hull: '#4c1d95', accent: '#a855f7', eye: '#67e8f9', core: '#f97316' },
          { name: '暗影帝皇舰', hull: '#1e293b', accent: '#f59e0b', eye: '#ef4444', core: '#fde047' }
        ],
        heroThemes: [
          { name: '风鹰铠甲', pad: '#0284c7', padDark: '#075985', trim: '#67e8f9', ball: '#38bdf8', laser: '#67e8f9' },
          { name: '火焰铠甲', pad: '#ef4444', padDark: '#991b1b', trim: '#fde047', ball: '#fb923c', laser: '#fde047' },
          { name: '雪獒铠甲', pad: '#6366f1', padDark: '#3730a3', trim: '#a5f3fc', ball: '#e0f2fe', laser: '#a5f3fc' },
          { name: '黑犀铠甲', pad: '#a855f7', padDark: '#6b21a8', trim: '#facc15', ball: '#e879f9', laser: '#facc15' },
          { name: '帝皇铠甲', pad: '#eab308', padDark: '#a16207', trim: '#fef9c3', ball: '#fde047', laser: '#fef08a' }
        ],
        FORMATIONS: [
          { name: '云海前哨阵', rows: ['11..11', '12S21.', '111111'] },
          { name: '彩虹双翼阵', rows: ['21..12', '12S121', '.1111.'] },
          { name: '风鹰突击阵', rows: ['112211', '.1S11.', '21..12'] },
          { name: '云端堡垒阵', rows: ['211112', '12S221', '.1111.'] },
          { name: '闪电阶梯阵', rows: ['12..21', '11S111', '.2112.'] },
          { name: '星光双塔阵', rows: ['22..22', '11S111', '121121'] },
          { name: '钻石云晶阵', rows: ['..2S2..', '.12121.', '1112111'] },
          { name: '帝皇云殿阵', rows: ['22.S.22', '2122212', '1211121'] }
        ],
        BRICK_COLS: ['#ef4444', '#f97316', '#facc15', '#22c55e', '#38bdf8', '#a855f7'],
        spawnBall(x, y, vx, vy) {
          this.balls.push({ x, y, vx, vy, trail: [] });
        },
        getTierMetrics(lv) {
          const tier = getPrecisionTier();
          const basePadW = tier === 3
            ? Math.max(0.165, 0.205 - Math.min(4, lv - 1) * 0.008)
            : tier === 2
              ? Math.max(0.195, 0.235 - Math.min(4, lv - 1) * 0.008)
              : Math.max(0.225, 0.270 - Math.min(4, lv - 1) * 0.009);
          const ballRFrac = tier === 3 ? 0.019 : tier === 2 ? 0.022 : 0.025;
          const speedMul = tier === 3 ? 1.12 : tier === 2 ? 1.04 : 0.96;
          return { tier, basePadW, ballRFrac, speedMul };
        },
        loadLevel(lv) {
          this.levelIdx = (lv - 1) % this.FORMATIONS.length;
          const form = this.FORMATIONS[this.levelIdx];
          const m = this.getTierMetrics(lv);
          this.padX = 0.5;
          this.basePadW = m.basePadW;
          this.padW = this.basePadW;
          this.wideTimer = 0; this.fireTimer = 0; this.laserTimer = 0; this.laserCD = 0;
          this.combo = 0; this.maxCombo = 0; this.safetyFlash = 0; this.shakeT = 0; this.clearDelay = 0; this.levelCleared = false;
          this.energy = 0;
          this.balls = []; this.powerups = []; this.lasers = []; this.particles = []; this.shockwaves = []; this.floats = [];
          const spd = (0.46 + Math.min(0.14, (lv - 1) * 0.015)) * m.speedMul;
          this.spawnBall(0.5, 0.76, (Math.random() < 0.5 ? 1 : -1) * 0.23, -spd);

          // Sky-Storm Airship Boss patrolling above the brick formation!
          const bDef = this.bossDefs[(lv - 1) % this.bossDefs.length];
          const maxHp = 5 + Math.min(5, Math.floor((lv - 1) / 2));
          this.boss = {
            def: bDef,
            x: 0.5, y: 0.165,
            w: m.tier === 3 ? 0.21 : 0.24,
            h: 0.072,
            vx: (0.13 + Math.min(0.08, lv * 0.01)) * (lv % 2 === 0 ? -1 : 1),
            hp: maxHp, maxHp,
            alive: true, hitFlash: 0, propAng: 0, hitsSinceDrop: 0
          };

          this.bricks = [];
          const rows = form.rows;
          const cols = rows[0].length;
          const marginX = 0.065;
          const cellW = (1 - marginX * 2) / cols;
          const bw = cellW * (m.tier === 3 ? 0.84 : 0.89);
          const bh = m.tier === 3 ? 0.052 : 0.058;
          for (let r = 0; r < rows.length; r++) {
            for (let c = 0; c < cols; c++) {
              const ch = rows[r][c];
              if (ch === '.') continue;
              const isStar = ch === 'S';
              const hp = ch === '2' ? 2 : 1;
              this.bricks.push({
                x: marginX + c * cellW + (cellW - bw) / 2,
                y: 0.26 + r * (bh + 0.014),
                w: bw, h: bh,
                hp, maxHp: hp, hitFlash: 0,
                star: isStar,
                alive: true,
                color: isStar ? '#facc15' : this.BRICK_COLS[(r + c) % this.BRICK_COLS.length]
              });
            }
          }
          this.totalBricks = Math.max(1, this.bricks.length);
          const hero = this.heroThemes[this.levelIdx % this.heroThemes.length];
          host.setLevelMeta(`第${lv}关 · ${hero.name} · 击破${bDef.name}`, 75);
        },
        onHint() {
          this.wideTimer = Math.max(this.wideTimer, 12);
          this.laserTimer = Math.max(this.laserTimer, 7);
          this.padW = Math.min(0.42, this.basePadW + 0.14);
          this.floats.push({ x: this.padX, y: 0.78, text: '🛡️ 宽盾 + 双联激光支援！', col: '#fde047', life: 1.3 });
          SoundFX.tone(660, 0.12);
        },
        onDown(x, y, w) { this.padX = Math.max(this.padW / 2, Math.min(1 - this.padW / 2, x / w)); },
        onMove(x, y, w) { this.padX = Math.max(this.padW / 2, Math.min(1 - this.padW / 2, x / w)); },
        onUp() {},
        spawnBurst(nx, ny, col, big) {
          const n = big ? 18 : 9;
          for (let i = 0; i < n; i++) {
            const a = (i / n) * Math.PI * 2 + Math.random() * 0.45;
            const sp = (big ? 0.26 : 0.17) + Math.random() * 0.24;
            this.particles.push({
              x: nx, y: ny, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.05,
              life: big ? 0.62 : 0.44, maxLife: big ? 0.62 : 0.44,
              col, rect: i % 2 === 0, sz: big ? 7 : 5
            });
          }
          if (big) this.shockwaves.push({ x: nx, y: ny, p: 0, col });
        },
        chargeEnergy(nx, ny) {
          this.energy++;
          if (this.energy >= this.energyMax) {
            this.energy = 0;
            this.laserTimer = Math.max(this.laserTimer, 5.5);
            this.fireTimer = Math.max(this.fireTimer, 5.5);
            this.shakeT = Math.max(this.shakeT, 0.16);
            this.shockwaves.push({ x: this.padX, y: 0.85, p: 0, col: '#fde047' });
            this.floats.push({ x: nx, y: Math.max(0.24, ny - 0.04), text: '⚡ 满能爆发 · 激光+火球！', col: '#fde047', life: 1.35 });
            SoundFX.ok();
          }
        },
        hitBoss(fromLaser) {
          if (!this.boss || !this.boss.alive) return;
          this.boss.hp--;
          this.boss.hitFlash = 0.22;
          this.boss.hitsSinceDrop++;
          this.shakeT = Math.max(this.shakeT, 0.16);
          host.addStars(3);
          this.spawnBurst(this.boss.x, this.boss.y, this.boss.def.accent, true);
          SoundFX.tone(fromLaser ? 780 : 620, 0.1, 'triangle', 0.15);
          if (this.boss.hp <= 0) {
            this.boss.alive = false;
            this.shakeT = 0.34;
            host.addStars(12);
            this.spawnBurst(this.boss.x, this.boss.y, '#fde047', true);
            this.spawnBurst(this.boss.x - 0.06, this.boss.y, '#f97316', true);
            this.spawnBurst(this.boss.x + 0.06, this.boss.y, '#38bdf8', true);
            this.floats.push({ x: this.boss.x, y: this.boss.y + 0.04, text: `💥 击沉${this.boss.def.name} +12⭐`, col: '#fde047', life: 1.5 });
            // Drop celebratory multi-ball & laser!
            this.powerups.push({ x: Math.max(0.18, this.boss.x - 0.05), y: this.boss.y, kind: 'multi', vy: 0.24 });
            this.powerups.push({ x: Math.min(0.82, this.boss.x + 0.05), y: this.boss.y, kind: 'laser', vy: 0.24 });
            // Chain-clear if <= 3 stray bricks remain
            const aliveBricks = this.bricks.filter(b => b.alive);
            if (aliveBricks.length <= 3) {
              aliveBricks.forEach(bk => { bk.alive = false; this.spawnBurst(bk.x + bk.w / 2, bk.y + bk.h / 2, bk.color, true); });
            }
            SoundFX.ok();
          } else {
            this.floats.push({ x: this.boss.x, y: this.boss.y + 0.05, text: `💥 护盾 -${1}（余${this.boss.hp}）`, col: '#67e8f9', life: 0.85 });
            if (this.boss.hitsSinceDrop >= 2) {
              this.boss.hitsSinceDrop = 0;
              const kinds = ['multi', 'laser', 'fire', 'wide'];
              this.powerups.push({ x: this.boss.x, y: this.boss.y + 0.04, kind: kinds[Math.floor(Math.random() * kinds.length)], vy: 0.25 });
            }
          }
        },
        hitBrick(bk, fromLaser) {
          const scaleNotes = [523.3, 587.3, 659.3, 784.0, 880.0, 1046.5];
          bk.hp--;
          bk.hitFlash = 0.18;
          if (bk.hp <= 0) {
            bk.alive = false;
            this.combo++;
            if (this.combo > this.maxCombo) this.maxCombo = this.combo;
            const bonus = bk.star ? 4 : (this.combo >= 5 ? 3 : 2);
            host.addStars(bonus);
            this.spawnBurst(bk.x + bk.w / 2, bk.y + bk.h / 2, bk.color, bk.star || this.combo >= 5);
            if (bk.star || this.fireTimer > 0) this.shakeT = Math.max(this.shakeT, 0.14);
            SoundFX.tone(scaleNotes[Math.min(scaleNotes.length - 1, this.combo - 1)], 0.085, 'triangle', 0.13);
            this.chargeEnergy(bk.x + bk.w / 2, bk.y);
            if (this.combo > 0 && this.combo % 5 === 0) {
              this.floats.push({ x: bk.x + bk.w / 2, y: bk.y, text: `🔥 ${this.combo}连击！`, col: '#fde047', life: 1.0 });
            }
            if (bk.star || (!fromLaser && Math.random() < 0.20)) {
              const kinds = ['multi', 'wide', 'fire', 'laser'];
              const kind = bk.star ? (Math.random() < 0.6 ? 'multi' : 'laser') : kinds[Math.floor(Math.random() * kinds.length)];
              this.powerups.push({ x: bk.x + bk.w / 2, y: bk.y + bk.h / 2, kind, vy: 0.25 });
            }
          } else {
            SoundFX.tone(420, 0.06, 'sine', 0.11);
            this.spawnBurst(bk.x + bk.w / 2, bk.y + bk.h / 2, '#fde047', false);
          }
        },
        update(dt) {
          dt = Math.max(0, Math.min(0.05, dt || 0));
          const m = this.getTierMetrics(host.level || 1);
          this.basePadW = m.basePadW;
          if (this.wideTimer > 0) {
            this.wideTimer = Math.max(0, this.wideTimer - dt);
            this.padW = this.wideTimer > 0 ? Math.min(0.42, this.basePadW + 0.13) : this.basePadW;
          } else {
            this.padW = this.basePadW;
          }
          if (this.fireTimer > 0) this.fireTimer = Math.max(0, this.fireTimer - dt);
          if (this.safetyFlash > 0) this.safetyFlash = Math.max(0, this.safetyFlash - dt);
          if (this.shakeT > 0) this.shakeT = Math.max(0, this.shakeT - dt);

          for (const bk of this.bricks) {
            if (bk.hitFlash > 0) bk.hitFlash = Math.max(0, bk.hitFlash - dt);
          }

          // Boss Airship patrol
          if (this.boss && this.boss.alive) {
            this.boss.propAng += dt * 18;
            if (this.boss.hitFlash > 0) this.boss.hitFlash = Math.max(0, this.boss.hitFlash - dt);
            this.boss.x += this.boss.vx * dt;
            const halfW = this.boss.w * 0.5 + 0.05;
            if (this.boss.x < halfW) { this.boss.x = halfW; this.boss.vx = Math.abs(this.boss.vx); }
            if (this.boss.x > 1 - halfW) { this.boss.x = 1 - halfW; this.boss.vx = -Math.abs(this.boss.vx); }
          }

          // Twin Armor Laser Cannons auto-fire!
          if (this.laserTimer > 0 && this.clearDelay <= 0) {
            this.laserTimer = Math.max(0, this.laserTimer - dt);
            this.laserCD -= dt;
            if (this.laserCD <= 0) {
              this.laserCD = 0.40;
              const off = this.padW * 0.38;
              this.lasers.push({ x: this.padX - off, y: 0.85, vy: -1.18 });
              this.lasers.push({ x: this.padX + off, y: 0.85, vy: -1.18 });
              SoundFX.tone(920, 0.04, 'triangle', 0.06);
            }
          }

          // Update lasers
          for (let li = this.lasers.length - 1; li >= 0; li--) {
            const lz = this.lasers[li];
            lz.y += lz.vy * dt;
            if (lz.y < 0.08) { this.lasers.splice(li, 1); continue; }
            let hit = false;
            if (this.boss && this.boss.alive) {
              const bx0 = this.boss.x - this.boss.w / 2, bx1 = this.boss.x + this.boss.w / 2;
              const by0 = this.boss.y - this.boss.h / 2, by1 = this.boss.y + this.boss.h / 2;
              if (lz.x >= bx0 && lz.x <= bx1 && lz.y >= by0 && lz.y <= by1) {
                this.hitBoss(true);
                this.lasers.splice(li, 1);
                hit = true;
              }
            }
            if (hit) continue;
            for (const bk of this.bricks) {
              if (!bk.alive) continue;
              if (lz.x >= bk.x && lz.x <= bk.x + bk.w && lz.y >= bk.y && lz.y <= bk.y + bk.h) {
                this.hitBrick(bk, true);
                this.lasers.splice(li, 1);
                break;
              }
            }
          }

          const rx = m.ballRFrac * 0.78, ry = m.ballRFrac * 0.92;
          for (let bi = this.balls.length - 1; bi >= 0; bi--) {
            const b = this.balls[bi];
            b.trail.push({ x: b.x, y: b.y });
            if (b.trail.length > 8) b.trail.shift();

            b.x += b.vx * dt;
            b.y += b.vy * dt;
            if (b.x < 0.025 || b.x > 0.975) { b.vx *= -1; b.x = Math.max(0.025, Math.min(0.975, b.x)); SoundFX.tone(360, 0.04); }
            if (b.y < 0.095) { b.vy = Math.abs(b.vy); b.y = 0.095; SoundFX.tone(420, 0.04); }

            // Paddle collision
            if (b.vy > 0 && b.y >= 0.83 && b.y <= 0.90 && Math.abs(b.x - this.padX) <= this.padW * 0.56) {
              b.vy = -Math.max(0.38, Math.abs(b.vy));
              const offset = (b.x - this.padX) / (this.padW * 0.5);
              b.vx = Math.max(-0.56, Math.min(0.56, offset * 0.48));
              this.combo = 0;
              SoundFX.tone(480, 0.07);
            }

            // Bottom handling: extra balls vanish; last ball gets gentle zero-frustration energy trampoline bounce!
            if (b.y > 0.98) {
              if (this.balls.length > 1) {
                this.balls.splice(bi, 1);
                continue;
              } else {
                b.x = this.padX; b.y = 0.81; b.vy = -Math.max(0.42, Math.abs(b.vy));
                b.vx = (Math.random() < 0.5 ? 1 : -1) * 0.22;
                this.combo = 0;
                this.safetyFlash = 0.72;
                this.floats.push({ x: this.padX, y: 0.83, text: '⚡ 能量护盾弹回！', col: '#67e8f9', life: 0.9 });
                SoundFX.tone(330, 0.08);
              }
            }

            // Boss Airship collision
            if (this.boss && this.boss.alive) {
              const bx0 = this.boss.x - this.boss.w / 2, bx1 = this.boss.x + this.boss.w / 2;
              const by0 = this.boss.y - this.boss.h / 2, by1 = this.boss.y + this.boss.h / 2;
              if (b.x + rx > bx0 && b.x - rx < bx1 && b.y + ry > by0 && b.y - ry < by1) {
                b.vy = b.y < this.boss.y ? -Math.abs(b.vy) : Math.abs(b.vy);
                if (Math.abs(b.vy) < 0.30) b.vy = (b.vy >= 0 ? 1 : -1) * 0.30;
                this.hitBoss(false);
              }
            }

            // Accurate AABB brick collision
            for (const bk of this.bricks) {
              if (!bk.alive) continue;
              if (b.x + rx > bk.x && b.x - rx < bk.x + bk.w && b.y + ry > bk.y && b.y - ry < bk.y + bk.h) {
                if (this.fireTimer <= 0) {
                  const overlapL = (b.x + rx) - bk.x;
                  const overlapR = (bk.x + bk.w) - (b.x - rx);
                  const overlapT = (b.y + ry) - bk.y;
                  const overlapB = (bk.y + bk.h) - (b.y - ry);
                  const minX = Math.min(overlapL, overlapR);
                  const minY = Math.min(overlapT, overlapB);
                  if (minX < minY) b.vx *= -1;
                  else b.vy *= -1;
                  if (Math.abs(b.vy) < 0.28) b.vy = (b.vy >= 0 ? 1 : -1) * 0.28;
                }
                this.hitBrick(bk, false);
                break;
              }
            }
          }

          // Update falling powerups
          for (let i = this.powerups.length - 1; i >= 0; i--) {
            const p = this.powerups[i];
            p.y += p.vy * dt;
            if (p.y >= 0.82 && p.y <= 0.92 && Math.abs(p.x - this.padX) <= this.padW * 0.66) {
              if (p.kind === 'multi') {
                const ref = this.balls[0] || { x: this.padX, y: 0.78, vy: -0.46 };
                if (this.balls.length < 5) {
                  this.spawnBall(ref.x, ref.y, -0.26, -Math.abs(ref.vy));
                  this.spawnBall(ref.x, ref.y, 0.26, -Math.abs(ref.vy));
                }
                this.floats.push({ x: p.x, y: 0.77, text: '✨ 三连能量球！', col: '#fde047', life: 1.25 });
              } else if (p.kind === 'wide') {
                this.wideTimer = 12; this.padW = Math.min(0.42, this.basePadW + 0.13);
                this.floats.push({ x: p.x, y: 0.77, text: '🛡️ 超级宽盾！', col: '#67e8f9', life: 1.25 });
              } else if (p.kind === 'laser') {
                this.laserTimer = 7.5; this.laserCD = 0.05;
                this.floats.push({ x: p.x, y: 0.77, text: '⚡ 铠甲双激光！', col: '#fef08a', life: 1.25 });
              } else {
                this.fireTimer = 8;
                this.floats.push({ x: p.x, y: 0.77, text: '🔥 穿透火球！', col: '#fb923c', life: 1.25 });
              }
              this.shockwaves.push({ x: this.padX, y: 0.86, p: 0, col: '#fde047' });
              SoundFX.ok();
              this.powerups.splice(i, 1);
            } else if (p.y > 1.05) {
              this.powerups.splice(i, 1);
            }
          }

          for (let i = this.shockwaves.length - 1; i >= 0; i--) {
            this.shockwaves[i].p += dt * 2.6;
            if (this.shockwaves[i].p >= 1) this.shockwaves.splice(i, 1);
          }
          for (let i = this.particles.length - 1; i >= 0; i--) {
            const pt = this.particles[i];
            pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 0.35 * dt; pt.life -= dt;
            if (pt.life <= 0) this.particles.splice(i, 1);
          }
          for (let i = this.floats.length - 1; i >= 0; i--) {
            const fl = this.floats[i];
            fl.y -= dt * 0.075; fl.life -= dt;
            if (fl.life <= 0) this.floats.splice(i, 1);
          }

          const allDone = (!this.boss || !this.boss.alive) && this.bricks.every(bk => !bk.alive);
          if (this.clearDelay > 0) {
            this.clearDelay -= dt;
            if (this.clearDelay <= 0 && !this.levelCleared) {
              this.levelCleared = true;
              host.clearLevel();
              return;
            }
          } else if (!this.levelCleared && allDone) {
            this.clearDelay = 0.55;
            host.addStars(8);
            this.floats.push({ x: 0.5, y: 0.45, text: '🏆 空战大捷 +8⭐', col: '#fde047', life: 1.1 });
            SoundFX.ok();
          }
        },
        render(ctx, w, h, t) {
          // 8-mode dynamic clinical grating background
          drawGrating(ctx, w, h, t, Math.floor(t / 6), 0.92);
          ctx.fillStyle = 'rgba(7,11,24,0.50)';
          ctx.fillRect(0, 0, w, h);

          const hero = this.heroThemes[this.levelIdx % this.heroThemes.length];
          const m = this.getTierMetrics(host.level || 1);

          ctx.save();
          if (this.shakeT > 0) {
            const mag = this.shakeT * 26;
            ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
          }

          // Top Sleek HUD Pill (Boss HP + Energy Burst + Buffs)
          const aliveCnt = this.bricks.reduce((s, bk) => s + (bk.alive ? 1 : 0), 0);
          ctx.save();
          const hudW = Math.min(w * 0.92, 580), hudH = Math.max(32, h * 0.064);
          const hudX = (w - hudW) / 2, hudY = h * 0.015;
          ctx.fillStyle = 'rgba(15,23,42,0.88)';
          ctx.strokeStyle = 'rgba(148,163,184,0.45)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.roundRect(hudX, hudY, hudW, hudH, 12); ctx.fill(); ctx.stroke();

          // Energy burst dots on left
          const dotStart = hudX + 14;
          for (let i = 0; i < this.energyMax; i++) {
            ctx.fillStyle = i < this.energy ? '#fde047' : 'rgba(255,255,255,0.18)';
            ctx.beginPath(); ctx.arc(dotStart + i * 13, hudY + hudH * 0.52, 4.5, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = '#f8fafc';
          ctx.font = `800 ${Math.max(12, Math.round(hudH * 0.36))}px sans-serif`;
          ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
          const statusTxt = this.boss && this.boss.alive
            ? `🛸${this.boss.def.name} ${this.boss.hp}/${this.boss.maxHp} · 余${aliveCnt}砖`
            : `🛸飞艇已击沉 · 余${aliveCnt}砖`;
          ctx.fillText(statusTxt, dotStart + this.energyMax * 13 + 8, hudY + hudH * 0.52);

          const buffs = [];
          if (this.wideTimer > 0) buffs.push(`🛡️${Math.ceil(this.wideTimer)}s`);
          if (this.fireTimer > 0) buffs.push(`🔥${Math.ceil(this.fireTimer)}s`);
          if (this.laserTimer > 0) buffs.push(`⚡${Math.ceil(this.laserTimer)}s`);
          ctx.textAlign = 'right';
          ctx.fillStyle = buffs.length ? '#fde047' : '#cbd5e1';
          const rightTxt = buffs.length ? buffs.join(' ') : (this.combo >= 2 ? `🔥 ${this.combo}连击` : '滑动护盾打飞艇');
          ctx.fillText(rightTxt, hudX + hudW - 14, hudY + hudH * 0.52);
          ctx.restore();

          // Render Patrolling Sky-Storm Airship Boss!
          if (this.boss && this.boss.alive) {
            const b = this.boss;
            const bx = b.x * w, by = b.y * h + Math.sin(t * 3.2) * 3;
            const bw = b.w * w, bh = b.h * h;
            ctx.save();
            // Energy shield aura
            ctx.strokeStyle = b.hitFlash > 0 ? '#ffffff' : b.def.accent;
            ctx.lineWidth = 3;
            ctx.beginPath(); ctx.ellipse(bx, by, bw * 0.55, bh * 0.62, 0, 0, Math.PI * 2); ctx.stroke();
            // Side propellers
            for (const side of [-1, 1]) {
              const px = bx + side * bw * 0.52;
              const pLen = bh * 0.34 * Math.abs(Math.sin(b.propAng));
              ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 3;
              ctx.beginPath(); ctx.moveTo(px, by - pLen); ctx.lineTo(px, by + pLen); ctx.stroke();
            }
            // Main armored airship hull
            ctx.fillStyle = b.hitFlash > 0 ? '#ffffff' : b.def.hull;
            ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.ellipse(bx, by, bw * 0.48, bh * 0.48, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            // Glowing stripe + cockpit visor
            ctx.fillStyle = b.def.accent;
            ctx.beginPath(); ctx.roundRect(bx - bw * 0.34, by - bh * 0.14, bw * 0.68, bh * 0.24, bh * 0.12); ctx.fill();
            // Glowing core eye
            ctx.fillStyle = b.def.core;
            ctx.beginPath(); ctx.arc(bx, by, bh * 0.22, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(bx - bh * 0.06, by - bh * 0.06, bh * 0.07, 0, Math.PI * 2); ctx.fill();
            // Mini Boss HP bar right above hull
            const hpW = bw * 0.72, hpH = 6;
            ctx.fillStyle = 'rgba(15,23,42,0.85)';
            ctx.beginPath(); ctx.roundRect(bx - hpW / 2, by - bh * 0.76, hpW, hpH, 3); ctx.fill();
            ctx.fillStyle = b.hp > b.maxHp * 0.4 ? '#38bdf8' : '#ef4444';
            ctx.beginPath(); ctx.roundRect(bx - hpW / 2, by - bh * 0.76, hpW * (b.hp / b.maxHp), hpH, 3); ctx.fill();
            ctx.restore();
          }

          // Safety trampoline electric arc glow on bottom bounce
          if (this.safetyFlash > 0) {
            ctx.save();
            ctx.fillStyle = `rgba(56,189,248,${this.safetyFlash * 0.35})`;
            ctx.fillRect(0, h * 0.935, w, h * 0.065);
            ctx.strokeStyle = `rgba(103,232,249,${this.safetyFlash})`;
            ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(0, h * 0.94); ctx.lineTo(w, h * 0.94); ctx.stroke();
            ctx.restore();
          }

          // Render 3D glossy armored bricks
          this.bricks.forEach(bk => {
            if (!bk.alive) return;
            const rx = bk.x * w, ry = bk.y * h, rw = bk.w * w, rh = bk.h * h;
            ctx.save();
            ctx.fillStyle = bk.hitFlash > 0 ? '#ffffff' : bk.color;
            ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 8); ctx.fill();
            ctx.fillStyle = 'rgba(255,255,255,0.28)';
            ctx.beginPath(); ctx.roundRect(rx + 4, ry + 3, rw - 8, rh * 0.36, 5); ctx.fill();
            ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 8); ctx.stroke();
            ctx.strokeStyle = bk.hp > 1 ? '#fef08a' : 'rgba(255,255,255,0.72)';
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.roundRect(rx + 2, ry + 2, rw - 4, rh - 4, 6); ctx.stroke();
            if (bk.maxHp > 1 && bk.hp === 1) {
              ctx.strokeStyle = 'rgba(15,23,42,0.85)'; ctx.lineWidth = 2.2;
              ctx.beginPath();
              ctx.moveTo(rx + rw * 0.25, ry + 3);
              ctx.lineTo(rx + rw * 0.44, ry + rh * 0.48);
              ctx.lineTo(rx + rw * 0.36, ry + rh * 0.72);
              ctx.lineTo(rx + rw * 0.58, ry + rh - 3);
              ctx.stroke();
            }
            if (bk.star || bk.hp > 1) {
              ctx.fillStyle = '#0f172a';
              ctx.font = `900 ${Math.max(12, Math.round(rh * 0.56))}px sans-serif`;
              ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
              ctx.fillText(bk.star ? '★' : String(bk.hp), rx + rw / 2, ry + rh / 2 + 1);
            }
            ctx.restore();
          });

          // Render Laser Bolts
          this.lasers.forEach(lz => {
            ctx.save();
            ctx.shadowColor = hero.laser; ctx.shadowBlur = 10;
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(lz.x * w, lz.y * h); ctx.lineTo(lz.x * w, (lz.y + 0.045) * h); ctx.stroke();
            ctx.strokeStyle = hero.laser; ctx.lineWidth = 2.5;
            ctx.stroke();
            ctx.restore();
          });

          // Render falling powerups
          this.powerups.forEach(p => {
            const px = p.x * w, py = p.y * h, pr = Math.min(w, h) * 0.034;
            const pCol = p.kind === 'multi' ? '#facc15' : p.kind === 'wide' ? '#38bdf8' : p.kind === 'laser' ? '#a855f7' : '#f97316';
            ctx.save();
            ctx.shadowColor = pCol; ctx.shadowBlur = 12;
            ctx.fillStyle = pCol;
            ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.font = `900 ${Math.round(pr * 1.15)}px sans-serif`;
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(p.kind === 'multi' ? '✨' : p.kind === 'wide' ? '🛡️' : p.kind === 'laser' ? '⚡' : '🔥', px, py + 1);
            ctx.restore();
          });

          // Render 3D Armor Hero Energy Paddle
          const px = (this.padX - this.padW / 2) * w, py = h * 0.86, pw = this.padW * w, ph = h * 0.042;
          ctx.save();
          ctx.fillStyle = hero.trim; ctx.globalAlpha = 0.28 + Math.sin(t * 14) * 0.1;
          ctx.beginPath(); ctx.ellipse(this.padX * w, py + ph + 4, pw * 0.36, 5, 0, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 1;
          if (this.laserTimer > 0) {
            ctx.fillStyle = hero.trim; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2;
            for (const dir of [-1, 1]) {
              const cx = (this.padX + dir * this.padW * 0.38) * w;
              ctx.beginPath(); ctx.roundRect(cx - 5, py - 12, 10, 14, 3); ctx.fill(); ctx.stroke();
            }
          }
          const pGrad = ctx.createLinearGradient(px, py, px, py + ph);
          pGrad.addColorStop(0, hero.pad); pGrad.addColorStop(1, hero.padDark);
          ctx.fillStyle = pGrad;
          ctx.strokeStyle = hero.trim; ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.roundRect(px, py, pw, ph, ph / 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = 'rgba(255,255,255,0.28)';
          ctx.beginPath(); ctx.roundRect(px + 10, py + 3, pw - 20, ph * 0.34, ph / 4); ctx.fill();
          ctx.fillStyle = hero.trim;
          ctx.beginPath(); ctx.arc(this.padX * w, py + ph / 2, ph * 0.36, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(this.padX * w, py + ph / 2, ph * 0.16, 0, Math.PI * 2); ctx.fill();
          ctx.restore();

          // Render Energy Balls & Comet Trails (Tier-scaled!)
          const br = Math.min(w, h) * m.ballRFrac;
          this.balls.forEach(b => {
            b.trail.forEach((tp, idx) => {
              ctx.save();
              ctx.globalAlpha = ((idx + 1) / b.trail.length) * 0.38;
              ctx.fillStyle = this.fireTimer > 0 ? '#f97316' : hero.ball;
              ctx.beginPath(); ctx.arc(tp.x * w, tp.y * h, br * (0.45 + 0.5 * idx / b.trail.length), 0, Math.PI * 2); ctx.fill();
              ctx.restore();
            });
            ctx.save();
            ctx.shadowColor = this.fireTimer > 0 ? '#fb923c' : hero.trim; ctx.shadowBlur = 12;
            ctx.fillStyle = this.fireTimer > 0 ? '#fb923c' : '#ffffff';
            ctx.strokeStyle = this.fireTimer > 0 ? '#fef08a' : hero.trim;
            ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(b.x * w, b.y * h, br, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.restore();
          });

          // Render Shockwaves
          this.shockwaves.forEach(sw => {
            ctx.save();
            ctx.globalAlpha = Math.max(0, (1 - sw.p) * 0.7);
            ctx.strokeStyle = sw.col; ctx.lineWidth = 4 * (1 - sw.p * 0.5);
            ctx.beginPath(); ctx.arc(sw.x * w, sw.y * h, sw.p * Math.min(w, h) * 0.14, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();
          });

          // Render shatter particles
          this.particles.forEach(pt => {
            ctx.save();
            ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
            ctx.fillStyle = pt.col;
            if (pt.rect) ctx.fillRect(pt.x * w - pt.sz / 2, pt.y * h - pt.sz / 2, pt.sz, pt.sz);
            else { ctx.beginPath(); ctx.arc(pt.x * w, pt.y * h, pt.sz * 0.65, 0, Math.PI * 2); ctx.fill(); }
            ctx.restore();
          });

          // Render float notifications
          this.floats.forEach(fl => {
            ctx.save();
            ctx.globalAlpha = Math.min(1, fl.life * 1.4);
            ctx.font = `900 ${Math.max(15, Math.round(Math.min(w, h) * 0.040))}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 5;
            ctx.strokeText(fl.text, fl.x * w, fl.y * h);
            ctx.fillStyle = fl.col;
            ctx.fillText(fl.text, fl.x * w, fl.y * h);
            ctx.restore();
          });

          ctx.restore();
        }
      };

      // === TEMPLATE 06: 'cards' ===
      if (type === 'cards') return {
        // DAY 006 (v5.5.0): 《铠甲红蓝双瞳防空战》
        // Designed specifically for a 5-year-old who does NOT read:
        // - ZERO text instructions needed (100% visual & audio instinct)
        // - Dedicated bottom touch-slide dock (fingers NEVER block targets!)
        // - Neutral grayscale manga-tech forest skyline (ZERO chromatic bleed!)
        // - Eye A: Player Armor Fighter + Sight Beam + Auto-Firing Lasers
        // - Eye B: Descending Cartoon Monster UFOs + Boss Mothership + Falling Bonus Stars
        // - Strict 1:1 Red/Blue Eye Swap every level; Tier 1-3 precision scaling
        shipX: 0.5, targetShipX: 0.5, dragging: false,
        lasers: [], ufos: [], boss: null, drops: [], particles: [], bursts: [],
        levelNum: 1, phase: 'wave', ufoTotal: 6, ufoCleared: 0,
        fireCooldown: 0, superTimer: 0, superCharge: 0,
        hintTimer: 0, clearing: false,

        tierCfg() {
          const tier = getPrecisionTier();
          if (tier === 3) return { ufoR: 0.044, laserW: 0.011, spd: 0.068, sway: 0.075, fireRate: 0.25 };
          if (tier === 2) return { ufoR: 0.054, laserW: 0.015, spd: 0.056, sway: 0.055, fireRate: 0.27 };
          return { ufoR: 0.064, laserW: 0.019, spd: 0.046, sway: 0.040, fireRate: 0.29 };
        },

        spawnWave(lv) {
          const cfg = this.tierCfg();
          const count = Math.min(8, 5 + Math.floor((lv - 1) / 2));
          this.ufoTotal = count;
          this.ufoCleared = 0;
          this.ufos = [];
          this.boss = null;
          this.phase = 'wave';
          const cols = Math.min(4, count);
          for (let i = 0; i < count; i++) {
            const col = i % cols;
            const row = Math.floor(i / cols);
            const baseX = 0.18 + (col / Math.max(1, cols - 1)) * 0.64;
            this.ufos.push({
              x: baseX,
              baseX,
              y: -0.06 - row * 0.20 - (col % 2) * 0.07,
              r: cfg.ufoR,
              hp: lv >= 3 && i % 3 === 0 ? 2 : 1,
              maxHp: lv >= 3 && i % 3 === 0 ? 2 : 1,
              phase: i * 1.35,
              kind: i % 3, // 0: saucer, 1: horned invader, 2: squid drone
              hitFlash: 0,
              alive: true
            });
          }
        },

        spawnBoss(lv) {
          const cfg = this.tierCfg();
          this.phase = 'boss';
          const maxHp = Math.min(12, 7 + lv);
          this.boss = {
            x: 0.5, y: 0.24,
            vx: 0.16 + Math.min(0.12, lv * 0.018),
            r: cfg.ufoR * 1.75,
            hp: maxHp,
            maxHp,
            hitFlash: 0
          };
          [392, 493.9, 587.3].forEach((f, idx) => SoundFX.tone(f, 0.14, 'triangle', 0.13, idx * 0.07));
        },

        loadLevel(lv) {
          this.levelNum = lv;
          this.clearing = false;
          this.lasers = [];
          this.drops = [];
          this.particles = [];
          this.bursts = [];
          this.fireCooldown = 0.15;
          this.superTimer = 0;
          this.superCharge = 0;
          this.hintTimer = 0;
          this.shipX = 0.5;
          this.targetShipX = 0.5;
          this.dragging = false;
          this.spawnWave(lv);
          host.setLevelMeta(`第${lv}关 · 红蓝防空战`, 80);
        },

        onHint() {
          this.hintTimer = 3.0;
          SoundFX.tone(660, 0.12);
        },

        onDown(x, y, w) {
          this.dragging = true;
          this.targetShipX = Math.max(0.08, Math.min(0.92, x / w));
        },
        onMove(x, y, w) {
          if (!this.dragging) return;
          this.targetShipX = Math.max(0.08, Math.min(0.92, x / w));
        },
        onUp() {
          this.dragging = false;
        },

        explode(nx, ny, count, big = false) {
          this.bursts.push({ x: nx, y: ny, r: 0.015, maxR: big ? 0.22 : 0.11, life: 1.0 });
          for (let k = 0; k < count; k++) {
            const a = (k / count) * Math.PI * 2 + Math.random() * 0.3;
            const spd = (big ? 0.28 : 0.18) + Math.random() * 0.18;
            this.particles.push({
              x: nx, y: ny,
              vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
              sz: (big ? 5.5 : 3.8) + Math.random() * 3,
              life: 0.48 + Math.random() * 0.2
            });
          }
        },

        update(dt) {
          const cfg = this.tierCfg();
          if (this.hintTimer > 0) this.hintTimer = Math.max(0, this.hintTimer - dt);
          if (this.superTimer > 0) this.superTimer = Math.max(0, this.superTimer - dt);

          // Crisp responsive horizontal steering
          const follow = this.dragging ? Math.min(1, dt * 28) : Math.min(1, dt * 16);
          this.shipX += (this.targetShipX - this.shipX) * follow;

          // Particles & shockwaves
          for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
            if (p.life <= 0) this.particles.splice(i, 1);
          }
          for (let i = this.bursts.length - 1; i >= 0; i--) {
            const b = this.bursts[i];
            b.life -= dt * 2.4;
            b.r = b.maxR * (1 - Math.max(0, b.life));
            if (b.life <= 0) this.bursts.splice(i, 1);
          }

          if (this.clearing) return;

          // Auto-fire upward lasers (zero extra button for 5yo!)
          this.fireCooldown -= dt;
          if (this.fireCooldown <= 0) {
            const isSuper = this.superTimer > 0;
            this.fireCooldown = isSuper ? cfg.fireRate * 0.72 : cfg.fireRate;
            const sy = 0.72;
            if (isSuper) {
              this.lasers.push({ x: this.shipX, y: sy, vx: 0, vy: -1.15 });
              this.lasers.push({ x: this.shipX - 0.035, y: sy + 0.015, vx: -0.14, vy: -1.12 });
              this.lasers.push({ x: this.shipX + 0.035, y: sy + 0.015, vx: 0.14, vy: -1.12 });
              SoundFX.tone(840, 0.045, 'triangle', 0.05);
            } else {
              this.lasers.push({ x: this.shipX, y: sy, vx: 0, vy: -1.08 });
              SoundFX.tone(660, 0.04, 'sine', 0.045);
            }
          }

          // Move lasers
          for (let i = this.lasers.length - 1; i >= 0; i--) {
            const l = this.lasers[i];
            l.x += l.vx * dt; l.y += l.vy * dt;
            if (l.y < 0.04 || l.x < 0.02 || l.x > 0.98) this.lasers.splice(i, 1);
          }

          // Move falling bonus stars (Eye B) and check catch by ship (Eye A) -> pure dichoptic catch!
          for (let i = this.drops.length - 1; i >= 0; i--) {
            const d = this.drops[i];
            d.y += d.vy * dt;
            d.rot += dt * 3.5;
            if (Math.abs(d.x - this.shipX) < 0.085 && Math.abs(d.y - 0.76) < 0.075) {
              this.drops.splice(i, 1);
              host.addStars(3);
              this.superCharge++;
              if (this.superCharge >= 3) {
                this.superCharge = 0;
                this.superTimer = 5.5;
                [523.3, 659.3, 784.0, 1046.5].forEach((f, idx) => SoundFX.tone(f, 0.14, 'triangle', 0.14, idx * 0.055));
                this.explode(this.shipX, 0.75, 16, false);
              } else {
                SoundFX.tone(920, 0.1, 'triangle', 0.11);
              }
            } else if (d.y > 0.86) {
              this.drops.splice(i, 1);
            }
          }

          // Wave phase: descending swaying Monster UFOs
          if (this.phase === 'wave') {
            let aliveLeft = 0;
            for (const u of this.ufos) {
              if (!u.alive) continue;
              aliveLeft++;
              if (u.hitFlash > 0) u.hitFlash = Math.max(0, u.hitFlash - dt);
              u.phase += dt * 1.9;
              u.y += cfg.spd * dt;
              u.x = Math.max(0.10, Math.min(0.90, u.baseX + Math.sin(u.phase) * cfg.sway));
              // Forgiving bounce back to top if reaching shield line (never punishes 5yo!)
              if (u.y > 0.65) {
                u.y = 0.12;
                SoundFX.tone(240, 0.08, 'sine', 0.05);
              }
              // Check laser collisions
              for (let li = this.lasers.length - 1; li >= 0; li--) {
                const l = this.lasers[li];
                if (Math.hypot(l.x - u.x, l.y - u.y) < u.r * 1.12) {
                  this.lasers.splice(li, 1);
                  u.hp--;
                  u.hitFlash = 0.18;
                  if (u.hp <= 0) {
                    u.alive = false;
                    aliveLeft--;
                    this.ufoCleared++;
                    host.addStars(3);
                    SoundFX.ok();
                    this.explode(u.x, u.y, 14, false);
                    // Drop a glowing catchable bonus star!
                    if (Math.random() < 0.72) {
                      this.drops.push({ x: u.x, y: u.y, vy: 0.24, rot: 0 });
                    }
                  } else {
                    SoundFX.tone(520, 0.07, 'triangle', 0.08);
                    this.explode(l.x, l.y, 5, false);
                  }
                  break;
                }
              }
            }
            if (aliveLeft === 0) {
              this.spawnBoss(this.levelNum);
            }
          } else if (this.phase === 'boss' && this.boss) {
            const b = this.boss;
            if (b.hitFlash > 0) b.hitFlash = Math.max(0, b.hitFlash - dt);
            b.x += b.vx * dt;
            if (b.x < 0.18 || b.x > 0.82) {
              b.vx *= -1;
              b.x = Math.max(0.18, Math.min(0.82, b.x));
            }
            b.y = 0.24 + Math.sin(performance.now() / 650) * 0.04;

            for (let li = this.lasers.length - 1; li >= 0; li--) {
              const l = this.lasers[li];
              if (Math.hypot(l.x - b.x, l.y - b.y) < b.r * 1.05) {
                this.lasers.splice(li, 1);
                b.hp--;
                b.hitFlash = 0.16;
                SoundFX.tone(560 + (b.maxHp - b.hp) * 35, 0.08, 'triangle', 0.10);
                this.explode(l.x, l.y, 6, false);
                if (b.hp <= 0 && !this.clearing) {
                  this.clearing = true;
                  host.addStars(10);
                  this.explode(b.x, b.y, 30, true);
                  setTimeout(() => { if (this.clearing) host.clearLevel(); }, 550);
                  break;
                }
              }
            }
          }
        },

        // Draw cute unmistakable cartoon Monster UFO strictly in targetCol (zero bleed)
        drawUFO(ctx, x, y, r, kind, col, hitFlash, t) {
          ctx.save();
          ctx.translate(x, y);
          const sc = hitFlash > 0 ? 1.14 : 1.0;
          ctx.scale(sc, sc);
          ctx.fillStyle = '#ffffff';
          ctx.strokeStyle = col;
          ctx.lineWidth = Math.max(3, r * 0.13);
          ctx.lineJoin = 'round';
          ctx.lineCap = 'round';

          if (kind === 0) {
            // Classic Flying Saucer with dome + 3 windows
            ctx.beginPath(); ctx.arc(0, -r * 0.18, r * 0.56, Math.PI, 0); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(0, r * 0.08, r * 1.02, r * 0.42, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = col;
            [-0.48, 0, 0.48].forEach(wx => {
              ctx.beginPath(); ctx.arc(wx * r, r * 0.08, r * 0.14, 0, Math.PI * 2); ctx.fill();
            });
          } else if (kind === 1) {
            // Cute Horned Space Monster
            ctx.beginPath();
            ctx.moveTo(-r * 0.55, -r * 0.35); ctx.lineTo(-r * 0.72, -r * 0.92); ctx.lineTo(-r * 0.22, -r * 0.58);
            ctx.moveTo(r * 0.55, -r * 0.35); ctx.lineTo(r * 0.72, -r * 0.92); ctx.lineTo(r * 0.22, -r * 0.58);
            ctx.stroke();
            ctx.beginPath(); ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = col;
            ctx.beginPath(); ctx.arc(-r * 0.28, -r * 0.08, r * 0.15, 0, Math.PI * 2); ctx.arc(r * 0.28, -r * 0.08, r * 0.15, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(0, r * 0.18, r * 0.26, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
          } else {
            // Bouncy Octopus Space Drone with waving tentacles
            ctx.beginPath(); ctx.arc(0, -r * 0.12, r * 0.70, Math.PI, 0); ctx.lineTo(r * 0.70, r * 0.36); ctx.lineTo(-r * 0.70, r * 0.36); ctx.closePath(); ctx.fill(); ctx.stroke();
            for (let leg = -1; leg <= 1; leg++) {
              const wag = Math.sin(t * 7 + leg * 1.5) * r * 0.16;
              ctx.beginPath(); ctx.moveTo(leg * r * 0.42, r * 0.36); ctx.quadraticCurveTo(leg * r * 0.42 + wag, r * 0.65, leg * r * 0.42 - wag, r * 0.86); ctx.stroke();
            }
            ctx.fillStyle = col;
            ctx.beginPath(); ctx.arc(-r * 0.25, -r * 0.12, r * 0.14, 0, Math.PI * 2); ctx.arc(r * 0.25, -r * 0.12, r * 0.14, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        },

        // Draw cool Armor Defender Ship strictly in shipCol (zero bleed)
        drawArmorShip(ctx, x, y, r, col, isSuper, t) {
          ctx.save();
          ctx.translate(x, y);
          ctx.fillStyle = '#ffffff';
          ctx.strokeStyle = col;
          ctx.lineWidth = Math.max(3.2, r * 0.11);
          ctx.lineJoin = 'round';

          // Twin wing cannons (wider when Super Triple-Laser active!)
          const wingSpan = isSuper ? r * 1.38 : r * 1.12;
          ctx.beginPath();
          ctx.moveTo(0, -r * 1.12);
          ctx.lineTo(r * 0.42, -r * 0.18);
          ctx.lineTo(wingSpan, r * 0.56);
          ctx.lineTo(r * 0.38, r * 0.46);
          ctx.lineTo(0, r * 0.74);
          ctx.lineTo(-r * 0.38, r * 0.46);
          ctx.lineTo(-wingSpan, r * 0.56);
          ctx.lineTo(-r * 0.42, -r * 0.18);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Cockpit visor & armor core
          ctx.fillStyle = col;
          ctx.beginPath(); ctx.ellipse(0, -r * 0.22, r * 0.22, r * 0.36, 0, 0, Math.PI * 2); ctx.fill();

          // Engine thruster flame pulse
          const fl = r * (0.42 + 0.22 * Math.sin(t * 28));
          ctx.beginPath();
          ctx.moveTo(-r * 0.24, r * 0.62);
          ctx.lineTo(0, r * 0.62 + fl);
          ctx.lineTo(r * 0.24, r * 0.62);
          ctx.closePath();
          ctx.fill();

          // Super mode twin wing aura rings
          if (isSuper) {
            ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.arc(0, 0, r * (1.35 + 0.12 * Math.sin(t * 10)), 0, Math.PI * 2); ctx.stroke();
          }
          ctx.restore();
        },

        render(ctx, w, h, t) {
          const cal = getAnaglyphCal();
          const minDim = Math.min(w, h);
          const swap = (this.levelNum % 2 === 0);
          // Strict 1:1 eye channel swap every level!
          const targetCol = swap ? anaglyphBlueColor(cal) : anaglyphRedColor(cal);
          const shipCol = swap ? anaglyphRedColor(cal) : anaglyphBlueColor(cal);

          // 1. Pure white clinical dichoptic sky + Manga-Tech Neutral-Grayscale Forest Base Backdrop (ZERO chromatic bleed!)
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);

          // Subtle neutral-grayscale clouds & distant mountains (gives rich game world without contaminating red/blue!)
          ctx.save();
          ctx.fillStyle = '#f1f5f9';
          // Distant rolling hills
          ctx.beginPath();
          ctx.moveTo(0, h * 0.80);
          ctx.quadraticCurveTo(w * 0.22, h * 0.64, w * 0.48, h * 0.76);
          ctx.quadraticCurveTo(w * 0.76, h * 0.62, w, h * 0.78);
          ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();

          // Soft floating manga clouds
          ctx.fillStyle = '#f8fafc';
          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = 2;
          [[0.16, 0.20], [0.82, 0.18], [0.52, 0.36]].forEach(([cx, cy], i) => {
            const mx = ((cx + t * 0.012 * (i % 2 === 0 ? 1 : -1)) % 1.1 + 1.1) % 1.1 - 0.05;
            ctx.beginPath();
            ctx.arc(mx * w, cy * h, minDim * 0.045, 0, Math.PI * 2);
            ctx.arc(mx * w + minDim * 0.038, cy * h + 4, minDim * 0.036, 0, Math.PI * 2);
            ctx.arc(mx * w - minDim * 0.036, cy * h + 5, minDim * 0.034, 0, Math.PI * 2);
            ctx.fill(); ctx.stroke();
          });

          // Pine tree silhouettes along horizon
          ctx.fillStyle = '#e2e8f0';
          for (let tx = 0.06; tx < 0.98; tx += 0.11) {
            const px = tx * w, py = h * 0.81;
            ctx.beginPath(); ctx.moveTo(px, py - minDim * 0.085); ctx.lineTo(px - minDim * 0.036, py); ctx.lineTo(px + minDim * 0.036, py); ctx.closePath(); ctx.fill();
          }

          // Dedicated Bottom Control Dock (clear visual rail so 5yo naturally slides finger HERE without blocking the sky!)
          const dockY = h * 0.84;
          ctx.fillStyle = '#f1f5f9';
          ctx.fillRect(0, dockY, w, h - dockY);
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(0, dockY); ctx.lineTo(w, dockY); ctx.stroke();

          // Horizontal slider track + tactile thumb knob synced to shipX
          const trackY = dockY + (h - dockY) * 0.52;
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 10;
          ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(w * 0.09, trackY); ctx.lineTo(w * 0.91, trackY); ctx.stroke();
          // Tactile gray thumb handle (neutral grayscale)
          const knobX = this.shipX * w;
          ctx.fillStyle = '#334155';
          ctx.beginPath(); ctx.roundRect(knobX - 34, trackY - 18, 68, 36, 18); ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '900 18px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('◀ ▶', knobX, trackY + 1);
          ctx.restore();

          // 2. Minimal Zero-Text Visual Top Progress Strip (Wave dots + Super-Charge 3-Star Gauge)
          ctx.save();
          const dotGap = 20;
          const totalDots = this.ufoTotal + 1; // +1 for Boss skull/crown
          const startDotX = w / 2 - ((totalDots - 1) * dotGap) / 2;
          for (let i = 0; i < totalDots; i++) {
            const dx = startDotX + i * dotGap;
            const isBossDot = (i === totalDots - 1);
            const filled = isBossDot ? (this.clearing) : (i < this.ufoCleared);
            ctx.fillStyle = filled ? '#334155' : '#cbd5e1';
            ctx.beginPath(); ctx.arc(dx, 20, isBossDot ? 7.5 : 5.5, 0, Math.PI * 2); ctx.fill();
          }
          // Left: Visual Super-Laser 3-Star charge gauge
          for (let s = 0; s < 3; s++) {
            const sx = 24 + s * 22;
            const lit = this.superTimer > 0 || s < this.superCharge;
            ctx.fillStyle = lit ? '#334155' : '#cbd5e1';
            ctx.font = '900 17px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText('★', sx, 20);
          }
          ctx.restore();

          // 3. Eye B Layer — Monster UFOs, Boss Mothership, and Falling Catchable Stars (targetCol)
          let hintTarget = null;
          if (this.phase === 'wave') {
            for (const u of this.ufos) {
              if (!u.alive) continue;
              const ux = u.x * w, uy = u.y * h, ur = u.r * minDim;
              if (!hintTarget || uy > hintTarget.y) hintTarget = { x: ux, y: uy };
              this.drawUFO(ctx, ux, uy, ur, u.kind, targetCol, u.hitFlash, t);
              if (u.maxHp > 1) {
                // Visual mini HP bar above 2-HP UFO (no text)
                ctx.fillStyle = '#ffffff'; ctx.strokeStyle = targetCol; ctx.lineWidth = 2;
                ctx.fillRect(ux - ur * 0.5, uy - ur * 1.15, ur, 6);
                ctx.strokeRect(ux - ur * 0.5, uy - ur * 1.15, ur, 6);
                ctx.fillStyle = targetCol;
                ctx.fillRect(ux - ur * 0.5, uy - ur * 1.15, ur * (u.hp / u.maxHp), 6);
              }
            }
          } else if (this.phase === 'boss' && this.boss) {
            const b = this.boss;
            const bx = b.x * w, by = b.y * h, br = b.r * minDim;
            hintTarget = { x: bx, y: by };
            this.drawUFO(ctx, bx, by, br, 1, targetCol, b.hitFlash, t);
            // Big visual Boss HP bar right above Boss (no text needed!)
            const bw = br * 2.1, bh = 11;
            ctx.fillStyle = '#ffffff'; ctx.strokeStyle = targetCol; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.roundRect(bx - bw / 2, by - br * 1.25, bw, bh, 5); ctx.fill(); ctx.stroke();
            ctx.fillStyle = targetCol;
            ctx.beginPath(); ctx.roundRect(bx - bw / 2, by - br * 1.25, bw * Math.max(0, b.hp / b.maxHp), bh, 5); ctx.fill();
          }

          // Falling Catchable Stars (Eye B — targetCol)
          for (const d of this.drops) {
            const dx = d.x * w, dy = d.y * h, dr = minDim * 0.034;
            ctx.save();
            ctx.translate(dx, dy);
            ctx.rotate(d.rot);
            ctx.fillStyle = targetCol;
            ctx.beginPath();
            for (let i = 0; i < 10; i++) {
              const a = (i * Math.PI) / 5 - Math.PI / 2;
              const rr = i % 2 === 0 ? dr : dr * 0.45;
              if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
              else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
            }
            ctx.closePath(); ctx.fill();
            ctx.restore();
          }

          // 4. Optional Hint neutral dashed vertical guide
          if (this.hintTimer > 0 && hintTarget) {
            ctx.save();
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3; ctx.setLineDash([8, 8]);
            ctx.beginPath(); ctx.moveTo(hintTarget.x, hintTarget.y); ctx.lineTo(hintTarget.x, dockY); ctx.stroke();
            ctx.setLineDash([]); ctx.restore();
          }

          // 5. Eye A Layer — Faint Vertical Sight Guide + Lasers + Armor Fighter Ship (shipCol)
          const sx = this.shipX * w, sy = h * 0.76, sr = minDim * 0.056;
          ctx.save();
          // Dashed vertical aiming laser sight line (helps 5yo fuse X-alignment with UFOs effortlessly!)
          ctx.strokeStyle = shipCol;
          ctx.globalAlpha = 0.28;
          ctx.lineWidth = 2.5;
          ctx.setLineDash([8, 10]);
          ctx.beginPath(); ctx.moveTo(sx, sy - sr); ctx.lineTo(sx, 36); ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();

          // Upward firing lasers (shipCol)
          const cfg = this.tierCfg();
          const lw = Math.max(5, cfg.laserW * minDim);
          ctx.save();
          ctx.fillStyle = shipCol;
          for (const l of this.lasers) {
            ctx.beginPath();
            ctx.roundRect(l.x * w - lw / 2, l.y * h - lw * 1.9, lw, lw * 3.4, lw / 2);
            ctx.fill();
          }
          ctx.restore();

          // Player Armor Fighter Ship (shipCol)
          this.drawArmorShip(ctx, sx, sy, sr, shipCol, this.superTimer > 0, t);

          // 6. Explosion shockwaves & particles (shipCol, zero color bleed)
          for (const b of this.bursts) {
            ctx.save();
            ctx.strokeStyle = shipCol;
            ctx.globalAlpha = Math.max(0, b.life);
            ctx.lineWidth = Math.max(2.5, b.life * 7);
            ctx.beginPath(); ctx.arc(b.x * w, b.y * h, b.r * minDim, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();
          }
          if (this.particles.length) {
            ctx.save();
            ctx.fillStyle = shipCol;
            for (const p of this.particles) {
              ctx.globalAlpha = Math.max(0, p.life * 1.7);
              ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.sz, 0, Math.PI * 2); ctx.fill();
            }
            ctx.restore();
          }
        }
      };

      // === TEMPLATE 07: 'maze' ===
      if (type === 'maze') return {
        rows: 5, cols: 5, walls: [], painted: [], totalCorridors: 0, paintedCount: 0,
        br: 0, bc: 0, slideAnim: null, queuedDir: null, hintDir: null,
        particles: [], trailPts: [], dragStart: null, levelIdx: 0,
        squashT: 0, squashAxis: 'x', clearing: false,
        heroThemes: [
          { name: '火焰铠甲', paint: '#ef4444', paintHi: '#fb923c', glow: '#fde047', ball: '#f97316' },
          { name: '风鹰铠甲', paint: '#0284c7', paintHi: '#38bdf8', glow: '#67e8f9', ball: '#38bdf8' },
          { name: '雪獒铠甲', paint: '#6366f1', paintHi: '#a5b4fc', glow: '#e0e7ff', ball: '#c7d2fe' },
          { name: '黑犀铠甲', paint: '#9333ea', paintHi: '#c084fc', glow: '#facc15', ball: '#c084fc' },
          { name: '帝皇铠甲', paint: '#d97706', paintHi: '#facc15', glow: '#fef9c3', ball: '#fde047' }
        ],
        // 15 clean, 100%-BFS-verified Roller-Splat mazes
        MAZES: [
          { name: '星光入门道', map: ['S....', '####.', '.....', '.####', '.....'] },
          { name: '火焰回字湾', map: ['S....', '.###.', '.###.', '.###.', '.....'] },
          { name: '风鹰双折道', map: ['S####', '.#..#', '.#.##', '.#...', '.....'] },
          { name: '水晶阶梯阵', map: ['S....', '.####', '....#', '###.#', '....#'] },
          { name: '彩虹中庭路', map: ['S....', '####.', '..##.', '.###.', '.....'] },
          { name: '闪电绕柱阵', map: ['S...#', '.#..#', '....#', '.#.##', '...##'] },
          { name: '深海双岛湾', map: ['S..##', '.....', '#.##.', '#....', '###..'] },
          { name: '恐龙山谷道', map: ['S#...', '...#.', '...#.', '...##', '..###'] },
          { name: '铠甲十字廊', map: ['S....#', '.###..', '......', '.#.#.#', '##....'] },
          { name: '极光双环路', map: ['S#..##', '....##', '..####', '......', '#.....'] },
          { name: '云端穿梭阵', map: ['S..#..', '.##...', '.##...', '.####.', '......'] },
          { name: '宝石宫殿道', map: ['S....#', '.###.#', '......', '#.###.', '#.....'] },
          { name: '星芒大回路', map: ['S.....', '..#...', '..#.##', '..#..#', '##...#'] },
          { name: '森林迷踪阵', map: ['S.....', '....#.', '#...##', '#.....', '#..###'] },
          { name: '帝皇总巡游', map: ['S#####', '..#..#', '#.#..#', '......', '..#...', '..#...'] }
        ],
        DIRS: { U: [-1, 0], D: [1, 0], L: [0, -1], R: [0, 1] },
        loadLevel(lv) {
          this.levelIdx = (lv - 1) % this.MAZES.length;
          const spec = this.MAZES[this.levelIdx];
          this.rows = spec.map.length;
          this.cols = spec.map[0].length;
          this.walls = [];
          this.painted = [];
          this.totalCorridors = 0;
          this.paintedCount = 0;
          for (let r = 0; r < this.rows; r++) {
            this.walls[r] = [];
            this.painted[r] = [];
            for (let c = 0; c < this.cols; c++) {
              const ch = spec.map[r][c];
              const isWall = ch === '#';
              this.walls[r][c] = isWall;
              this.painted[r][c] = false;
              if (!isWall) this.totalCorridors++;
              if (ch === 'S') { this.br = r; this.bc = c; }
            }
          }
          this.painted[this.br][this.bc] = true;
          this.paintedCount = 1;
          this.slideAnim = null;
          this.queuedDir = null;
          this.hintDir = null;
          this.particles = [];
          this.trailPts = [];
          this.dragStart = null;
          this.squashT = 0;
          this.clearing = false;
          const hero = this.heroThemes[this.levelIdx % this.heroThemes.length];
          host.setLevelMeta(`第${lv}关 · ${hero.name}`, 70);
        },
        slideTarget(r, c, dir) {
          const [dr, dc] = this.DIRS[dir];
          let nr = r, nc = c;
          const trail = [];
          while (true) {
            const tr = nr + dr, tc = nc + dc;
            if (tr < 0 || tr >= this.rows || tc < 0 || tc >= this.cols || this.walls[tr][tc]) break;
            nr = tr; nc = tc;
            trail.push([nr, nc]);
          }
          return { nr, nc, trail };
        },
        solveNextDir() {
          const idxMap = [];
          let id = 0;
          for (let r = 0; r < this.rows; r++) {
            idxMap[r] = [];
            for (let c = 0; c < this.cols; c++) idxMap[r][c] = this.walls[r][c] ? -1 : id++;
          }
          const fullMask = (1n << BigInt(this.totalCorridors)) - 1n;
          let initMask = 0n;
          for (let r = 0; r < this.rows; r++)
            for (let c = 0; c < this.cols; c++)
              if (!this.walls[r][c] && this.painted[r][c]) initMask |= (1n << BigInt(idxMap[r][c]));
          if (initMask === fullMask) return null;

          const queue = [{ r: this.br, c: this.bc, m: initMask, first: null, d: 0 }];
          const seen = new Set([`${this.br},${this.bc},${initMask}`]);
          const dirKeys = ['R', 'D', 'L', 'U'];
          let expanded = 0;
          while (queue.length && expanded < 4500) {
            const cur = queue.shift();
            expanded++;
            if (cur.d >= 14) continue;
            for (const dk of dirKeys) {
              const { nr, nc, trail } = this.slideTarget(cur.r, cur.c, dk);
              if (!trail.length) continue;
              let nm = cur.m;
              for (const [tr, tc] of trail) nm |= (1n << BigInt(idxMap[tr][tc]));
              const first = cur.first || dk;
              if (nm === fullMask) return first;
              const key = `${nr},${nc},${nm}`;
              if (!seen.has(key)) {
                seen.add(key);
                queue.push({ r: nr, c: nc, m: nm, first, d: cur.d + 1 });
              }
            }
          }
          for (const dk of dirKeys) {
            const { trail } = this.slideTarget(this.br, this.bc, dk);
            if (trail.some(([tr, tc]) => !this.painted[tr][tc])) return dk;
          }
          return null;
        },
        spawnSplash(r, c, count, col) {
          for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2 + Math.random() * 0.5;
            const spd = 1.4 + Math.random() * 2.2;
            this.particles.push({
              r: r + 0.5, c: c + 0.5,
              vr: Math.sin(a) * spd, vc: Math.cos(a) * spd,
              sz: 0.08 + Math.random() * 0.09,
              col, life: 0.42 + Math.random() * 0.2
            });
          }
        },
        triggerSlide(dir) {
          if (this.clearing) return;
          if (this.slideAnim) {
            this.queuedDir = dir;
            return;
          }
          const { nr, nc, trail } = this.slideTarget(this.br, this.bc, dir);
          if (!trail.length) {
            this.squashT = 0.16;
            this.squashAxis = (dir === 'L' || dir === 'R') ? 'x' : 'y';
            SoundFX.tone(240, 0.05);
            return;
          }
          this.hintDir = null;
          this.slideAnim = { fromR: this.br, fromC: this.bc, toR: nr, toC: nc, dir, trail, p: 0 };
          SoundFX.ok();
        },
        onHint() {
          this.hintDir = this.solveNextDir();
          SoundFX.tone(660, 0.12);
        },
        gridBox(w, h) {
          const cell = Math.min((w * 0.82) / this.cols, (h * 0.76) / this.rows);
          const gw = cell * this.cols, gh = cell * this.rows;
          return { x: (w - gw) / 2, y: (h - gh) / 2 + h * 0.03, cell, gw, gh };
        },
        onDown(x, y, w, h) {
          this.dragStart = { x, y };
          const g = this.gridBox(w, h);
          const c = Math.floor((x - g.x) / g.cell), r = Math.floor((y - g.y) / g.cell);
          if (r >= 0 && r < this.rows && c >= 0 && c < this.cols && !(r === this.br && c === this.bc)) {
            if (r === this.br) { this.triggerSlide(c > this.bc ? 'R' : 'L'); this.dragStart = null; }
            else if (c === this.bc) { this.triggerSlide(r > this.br ? 'D' : 'U'); this.dragStart = null; }
          }
        },
        onMove(x, y) {
          if (!this.dragStart) return;
          const dx = x - this.dragStart.x, dy = y - this.dragStart.y;
          if (Math.hypot(dx, dy) >= 22) {
            const dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'R' : 'L') : (dy > 0 ? 'D' : 'U');
            this.dragStart = { x, y };
            this.triggerSlide(dir);
          }
        },
        onUp() { this.dragStart = null; },
        update(dt) {
          const hero = this.heroThemes[this.levelIdx % this.heroThemes.length];
          if (this.squashT > 0) this.squashT = Math.max(0, this.squashT - dt);
          for (let i = this.trailPts.length - 1; i >= 0; i--) {
            this.trailPts[i].life -= dt * 3.8;
            if (this.trailPts[i].life <= 0) this.trailPts.splice(i, 1);
          }
          if (this.slideAnim) {
            const distCells = Math.max(1, this.slideAnim.trail.length);
            const speed = Math.max(5.5, 13.5 / Math.sqrt(distCells));
            this.slideAnim.p = Math.min(1, this.slideAnim.p + dt * speed);
            const p = this.slideAnim.p, ease = p * (2 - p);
            const curR = this.slideAnim.fromR + (this.slideAnim.toR - this.slideAnim.fromR) * ease;
            const curC = this.slideAnim.fromC + (this.slideAnim.toC - this.slideAnim.fromC) * ease;
            this.trailPts.push({ r: curR + 0.5, c: curC + 0.5, life: 1.0 });

            const stepsDone = Math.ceil(this.slideAnim.p * this.slideAnim.trail.length);
            for (let i = 0; i < Math.min(stepsDone, this.slideAnim.trail.length); i++) {
              const [tr, tc] = this.slideAnim.trail[i];
              if (!this.painted[tr][tc]) {
                this.painted[tr][tc] = true;
                this.paintedCount++;
                host.addStars(1);
                this.spawnSplash(tr, tc, 7, hero.glow);
                SoundFX.tone(520 + Math.min(14, this.paintedCount) * 28, 0.055, 'triangle', 0.07);
              }
            }
            if (this.slideAnim.p >= 1) {
              this.br = this.slideAnim.toR;
              this.bc = this.slideAnim.toC;
              this.squashT = 0.18;
              this.squashAxis = (this.slideAnim.dir === 'L' || this.slideAnim.dir === 'R') ? 'x' : 'y';
              this.spawnSplash(this.br, this.bc, 9, '#ffffff');
              this.slideAnim = null;
              if (this.paintedCount >= this.totalCorridors && !this.clearing) {
                this.clearing = true;
                this.queuedDir = null;
                host.addStars(8);
                this.spawnSplash(this.br, this.bc, 22, '#facc15');
                SoundFX.tone(880, 0.16, 'triangle', 0.14);
                host.clearLevel();
              } else if (this.queuedDir) {
                const nextD = this.queuedDir;
                this.queuedDir = null;
                this.triggerSlide(nextD);
              }
            }
          }
          for (let i = this.particles.length - 1; i >= 0; i--) {
            const pt = this.particles[i];
            pt.r += pt.vr * dt; pt.c += pt.vc * dt; pt.life -= dt;
            if (pt.life <= 0) this.particles.splice(i, 1);
          }
        },
        render(ctx, w, h, t) {
          // High-contrast dynamic clinical grating background (scaled by Tier 1-3 precision!)
          drawGrating(ctx, w, h, t, Math.floor(t / 6), 0.94);
          ctx.fillStyle = 'rgba(7,11,24,0.52)';
          ctx.fillRect(0, 0, w, h);

          const hero = this.heroThemes[this.levelIdx % this.heroThemes.length];
          const g = this.gridBox(w, h);

          // Zero-Reading Visual Energy Progress Bar above maze
          const barW = Math.min(g.gw * 0.78, 280), barH = 14;
          const barX = w / 2 - barW / 2, barY = Math.max(14, g.y - 30);
          const pct = Math.min(1, this.paintedCount / Math.max(1, this.totalCorridors));
          ctx.save();
          ctx.fillStyle = 'rgba(15,23,42,0.85)';
          ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.roundRect(barX, barY, barW, barH, 7); ctx.fill(); ctx.stroke();
          const bGrad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
          bGrad.addColorStop(0, hero.paint); bGrad.addColorStop(1, hero.glow);
          ctx.fillStyle = bGrad;
          if (pct > 0) {
            ctx.beginPath(); ctx.roundRect(barX + 2, barY + 2, Math.max(10, (barW - 4) * pct), barH - 4, 5); ctx.fill();
          }
          drawStarShape(ctx, barX + barW + 14, barY + barH / 2, 10, pct >= 1 ? '#facc15' : 'rgba(255,255,255,0.5)');
          ctx.restore();

          // Maze outer armored crystal frame
          ctx.save();
          ctx.fillStyle = 'rgba(15,23,42,0.94)';
          ctx.strokeStyle = hero.glow; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.roundRect(g.x - 10, g.y - 10, g.gw + 20, g.gh + 20, 18); ctx.fill(); ctx.stroke();
          ctx.restore();

          // Render 3D beveled walls & neon glowing corridors
          for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
              const tx = g.x + c * g.cell, ty = g.y + r * g.cell;
              if (this.walls[r][c]) {
                // 3D beveled armored metallic block
                ctx.fillStyle = '#1e293b';
                ctx.beginPath(); ctx.roundRect(tx + 3, ty + 3, g.cell - 6, g.cell - 6, 10); ctx.fill();
                const wg = ctx.createLinearGradient(tx, ty, tx, ty + g.cell);
                wg.addColorStop(0, '#475569'); wg.addColorStop(1, '#334155');
                ctx.fillStyle = wg;
                ctx.beginPath(); ctx.roundRect(tx + 5, ty + 5, g.cell - 10, g.cell - 13, 8); ctx.fill();
                ctx.strokeStyle = 'rgba(148,163,184,0.42)'; ctx.lineWidth = 1.6; ctx.stroke();
              } else if (this.painted[r][c]) {
                // Glossy neon painted energy conduit
                const pg = ctx.createLinearGradient(tx, ty, tx + g.cell, ty + g.cell);
                pg.addColorStop(0, hero.paint); pg.addColorStop(1, hero.paintHi);
                ctx.fillStyle = pg;
                ctx.beginPath(); ctx.roundRect(tx + 2, ty + 2, g.cell - 4, g.cell - 4, 9); ctx.fill();
                ctx.fillStyle = 'rgba(255,255,255,0.22)';
                ctx.beginPath(); ctx.roundRect(tx + 6, ty + 5, g.cell - 12, g.cell * 0.28, 5); ctx.fill();
                ctx.strokeStyle = hero.glow; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.roundRect(tx + 2, ty + 2, g.cell - 4, g.cell - 4, 9); ctx.stroke();
              } else {
                // Unpainted dark channel with pulsing golden energy dot
                ctx.fillStyle = '#0b1120';
                ctx.beginPath(); ctx.roundRect(tx + 3, ty + 3, g.cell - 6, g.cell - 6, 9); ctx.fill();
                ctx.strokeStyle = 'rgba(148,163,184,0.22)'; ctx.lineWidth = 1.4; ctx.stroke();
                const pulse = 0.72 + 0.28 * Math.sin(t * 4.5 + r + c);
                ctx.fillStyle = `rgba(253,224,71,${0.48 * pulse})`;
                ctx.beginPath(); ctx.arc(tx + g.cell / 2, ty + g.cell / 2, g.cell * (0.11 * pulse), 0, Math.PI * 2); ctx.fill();
              }
            }
          }

          // Render glowing comet trail behind sliding Armor Ball
          for (const tp of this.trailPts) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, tp.life * 0.55);
            ctx.fillStyle = hero.glow;
            ctx.beginPath(); ctx.arc(g.x + tp.c * g.cell, g.y + tp.r * g.cell, g.cell * 0.24 * tp.life, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          }

          // Render 3D Glossy Armor Energy Core Ball with squash-and-stretch!
          let drawR = this.br, drawC = this.bc;
          if (this.slideAnim) {
            const p = this.slideAnim.p, ease = p * (2 - p);
            drawR = this.slideAnim.fromR + (this.slideAnim.toR - this.slideAnim.fromR) * ease;
            drawC = this.slideAnim.fromC + (this.slideAnim.toC - this.slideAnim.fromC) * ease;
          }
          const bx = g.x + (drawC + 0.5) * g.cell, by = g.y + (drawR + 0.5) * g.cell;
          const ballR = g.cell * 0.33;
          ctx.save();
          ctx.translate(bx, by);
          if (this.squashT > 0) {
            const sq = Math.sin((this.squashT / 0.18) * Math.PI) * 0.22;
            ctx.scale(this.squashAxis === 'x' ? 1 - sq : 1 + sq, this.squashAxis === 'y' ? 1 - sq : 1 + sq);
          }
          ctx.shadowColor = hero.glow; ctx.shadowBlur = 16;
          const bg = ctx.createRadialGradient(-ballR * 0.3, -ballR * 0.3, ballR * 0.1, 0, 0, ballR);
          bg.addColorStop(0, '#ffffff'); bg.addColorStop(0.35, hero.glow); bg.addColorStop(1, hero.paint);
          ctx.fillStyle = bg;
          ctx.beginPath(); ctx.arc(0, 0, ballR, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.stroke();
          // Spinning inner armor star core
          ctx.rotate(t * 2.8);
          drawStarShape(ctx, 0, 0, ballR * 0.44, '#ffffff');
          ctx.restore();

          // Render bright paint-splash particles
          for (const pt of this.particles) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, pt.life * 2.1);
            ctx.fillStyle = pt.col;
            ctx.beginPath(); ctx.arc(g.x + pt.c * g.cell, g.y + pt.r * g.cell, pt.sz * g.cell, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          }

          // Render crisp pulsing visual BFS Hint Arrow (zero text)
          if (this.hintDir && !this.slideAnim) {
            const [dr, dc] = this.DIRS[this.hintDir];
            const ax = bx + dc * g.cell * 0.72, ay = by + dr * g.cell * 0.72;
            const ang = Math.atan2(dr, dc);
            ctx.save();
            ctx.translate(ax, ay); ctx.rotate(ang);
            ctx.globalAlpha = 0.65 + 0.35 * Math.sin(t * 9);
            ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
            const ar = g.cell * 0.28;
            ctx.beginPath(); ctx.moveTo(ar, 0); ctx.lineTo(-ar * 0.6, -ar * 0.75); ctx.lineTo(-ar * 0.25, 0); ctx.lineTo(-ar * 0.6, ar * 0.75); ctx.closePath();
            ctx.fill(); ctx.stroke();
            ctx.restore();
          }
        }
      };

      // === TEMPLATE 08: 'mole' ===
      if (type === 'mole') return {
        holes: [], score: 0, goal: 12, spawnT: 0.3, particles: [], rings: [], bolts: [], flyingHelmets: [],
        combo: 0, shakeT: 0, freezeT: 0, feverT: 0, hintIdx: -1, clearing: false, cols: 3, rows: 3,
        boss: null, bossTriggered: false, themeIdx: 0,
        themes: [
          { name: '极地蓝冰舱', rim: '#38bdf8', bolt: '#38bdf8', podTop: '#1e3a5f', podBot: '#082f49', barA: '#38bdf8', barB: '#818cf8' },
          { name: '火焰熔岩舱', rim: '#f97316', bolt: '#fb923c', podTop: '#5c1f0e', podBot: '#290d06', barA: '#f97316', barB: '#ef4444' },
          { name: '黄金帝皇舱', rim: '#facc15', bolt: '#facc15', podTop: '#523b08', podBot: '#241904', barA: '#facc15', barB: '#f59e0b' }
        ],
        loadLevel(lv) {
          this.score = 0; this.goal = 10 + Math.min(8, lv * 2); this.spawnT = 0.25;
          this.particles = []; this.rings = []; this.bolts = []; this.flyingHelmets = [];
          this.combo = 0; this.shakeT = 0; this.freezeT = 0; this.feverT = 0; this.hintIdx = -1; this.clearing = false;
          this.boss = null; this.bossTriggered = false;
          this.themeIdx = Math.floor((lv - 1) / 3) % this.themes.length;
          this.cols = lv >= 4 ? 4 : 3; this.rows = 3;
          this.holes = Array.from({ length: this.cols * this.rows }, () => ({
            state: 0, timer: 0, dur: 2.0, kind: 'bad', hp: 1, hitT: 0, bounceT: 0
          }));
          const isBossLv = (lv % 2 === 0);
          host.setLevelMeta(`第 ${lv} 关 · ${this.themes[this.themeIdx].name}${isBossLv ? ' · Boss战' : ''}`, 70);
        },
        spawnBolt(x, y, h, col) {
          const segs = [];
          for (let s = 0; s <= 6; s++) {
            const u = s / 6;
            segs.push({ x: x + (s > 0 && s < 6 ? (Math.random() - 0.5) * 44 : 0), y: h * 0.08 + u * (y - h * 0.08) });
          }
          this.bolts.push({ segs, col, life: 0.24, maxLife: 0.24 });
        },
        spawnBurst(x, y, col, count = 16) {
          for (let k = 0; k < count; k++) {
            const a = (k / count) * Math.PI * 2 + Math.random() * 0.25;
            const spd = 120 + Math.random() * 200;
            this.particles.push({
              x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 90,
              col: k % 3 === 0 ? '#ffffff' : (k % 2 ? '#facc15' : col),
              sz: 4 + Math.random() * 4.5, life: 0.58
            });
          }
        },
        triggerBoss() {
          this.bossTriggered = true;
          this.holes.forEach(h => { h.state = 0; });
          const maxHp = Math.min(9, 5 + Math.floor(host.level / 2));
          this.boss = { hp: maxHp, maxHp, hitT: 0, pop: 0 };
          SoundFX.tone(440, 0.16);
        },
        onHint() {
          if (this.boss) { SoundFX.tone(660, 0.1); return; }
          const idx = this.holes.findIndex(h => h.state === 2 && h.kind !== 'ally');
          if (idx >= 0) this.hintIdx = idx;
          else {
            const empty = this.holes.findIndex(h => h.state === 0);
            if (empty >= 0) {
              this.holes[empty] = { state: 2, timer: 3.0, dur: 3.0, kind: 'gold', hp: 1, hitT: 0, bounceT: 0 };
              this.hintIdx = empty;
            }
          }
          SoundFX.tone(660, 0.1);
        },
        update(dt) {
          if (this.shakeT > 0) this.shakeT = Math.max(0, this.shakeT - dt);
          if (this.freezeT > 0) this.freezeT = Math.max(0, this.freezeT - dt);
          if (this.feverT > 0) this.feverT = Math.max(0, this.feverT - dt);
          if (this.clearing) { this.updateFX(dt); return; }
          if (this.boss) {
            this.boss.pop = Math.min(1, this.boss.pop + dt * 3.5);
            if (this.boss.hitT > 0) this.boss.hitT = Math.max(0, this.boss.hitT - dt);
            this.updateFX(dt);
            return;
          }
          const frozen = this.freezeT > 0;
          if (!frozen) {
            this.spawnT -= dt;
            const active = this.holes.filter(h => h.state > 0).length;
            const maxActive = Math.min(3, 1 + Math.floor((host.level + 1) / 2));
            if (this.spawnT <= 0 && active < maxActive) {
              const empties = [];
              this.holes.forEach((h, i) => { if (h.state === 0) empties.push(i); });
              if (empties.length) {
                const idx = empties[Math.floor(Math.random() * empties.length)];
                const r = Math.random();
                let kind = 'bad', hp = 1;
                if (host.level >= 2 && r < 0.14) kind = 'ally';
                else if (r < 0.26) kind = 'freeze';
                else if (r < 0.44) { kind = 'armored'; hp = 2; }
                else if (r < 0.62) kind = 'gold';
                const tSpd = [1, 1.0, 0.93, 0.86][typeof getPrecisionTier === 'function' ? getPrecisionTier() : 1] || 1.0;
                const dur = (Math.max(1.65, 2.85 - host.level * 0.10) + (kind === 'armored' ? 0.7 : 0)) * tSpd;
                this.holes[idx] = { state: 1, timer: 0.24, dur, kind, hp, hitT: 0, bounceT: 0 };
              }
              this.spawnT = Math.max(0.46, 1.0 - host.level * 0.05);
            }
          }
          this.holes.forEach((h, i) => {
            if (h.state === 1) {
              h.timer -= dt;
              if (h.timer <= 0) { h.state = 2; h.timer = h.dur; }
            } else if (h.state === 2 && !frozen) {
              h.timer -= dt;
              if (h.timer <= 0) { h.state = 0; if (this.hintIdx === i) this.hintIdx = -1; }
            }
            if (h.hitT > 0) h.hitT = Math.max(0, h.hitT - dt);
            if (h.bounceT > 0) h.bounceT = Math.max(0, h.bounceT - dt);
          });
          this.updateFX(dt);
        },
        updateFX(dt) {
          this.particles.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 460 * dt; p.life -= dt; });
          this.particles = this.particles.filter(p => p.life > 0);
          this.rings.forEach(r => { r.t += dt * 2.8; });
          this.rings = this.rings.filter(r => r.t < 1);
          this.bolts.forEach(b => { b.life -= dt; });
          this.bolts = this.bolts.filter(b => b.life > 0);
          this.flyingHelmets.forEach(f => { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 680 * dt; f.rot += f.vr * dt; f.life -= dt; });
          this.flyingHelmets = this.flyingHelmets.filter(f => f.life > 0);
        },
        layout(w, h) {
          const padX = w * 0.09, topY = h * 0.15, botY = h * 0.91;
          const cellW = (w - padX * 2) / this.cols, cellH = (botY - topY) / this.rows;
          const tScale = [1, 1.0, 0.86, 0.74][typeof getPrecisionTier === 'function' ? getPrecisionTier() : 1] || 1.0;
          const rad = Math.min(cellW, cellH) * 0.37 * tScale;
          return { padX, topY, cellW, cellH, rad };
        },
        onDown(x, y, w, h) {
          if (this.clearing) return;
          const th = this.themes[this.themeIdx];
          // Giant Mecha Boss Battle tap check
          if (this.boss) {
            const bcx = w * 0.5, bcy = h * 0.54, brad = Math.min(w, h) * 0.24;
            if (Math.hypot(x - bcx, y - bcy) <= brad * 1.25) {
              this.boss.hp--; this.boss.hitT = 0.22; this.shakeT = 0.14;
              host.addStars(3); SoundFX.ok();
              this.spawnBolt(x, y, h, '#facc15');
              this.rings.push({ x, y, r: brad * 0.45, t: 0, col: '#facc15' });
              this.spawnBurst(x, y, '#facc15', 14);
              if (this.boss.hp <= 0) {
                this.score = this.goal;
                this.spawnBurst(bcx, bcy, '#facc15', 36);
                this.boss = null; this.clearing = true;
                host.addStars(8); SoundFX.levelUp();
                setTimeout(() => host.clearLevel(), 420);
              }
            }
            return;
          }

          const L = this.layout(w, h);
          for (let i = 0; i < this.holes.length; i++) {
            const c = i % this.cols, r = Math.floor(i / this.cols);
            const cx = L.padX + (c + 0.5) * L.cellW, cy = L.topY + (r + 0.5) * L.cellH;
            if (Math.hypot(x - cx, y - cy) <= L.rad * 1.32) {
              const hole = this.holes[i];
              if (hole.state === 2) {
                if (this.hintIdx === i) this.hintIdx = -1;
                if (hole.kind === 'ally') {
                  hole.state = 0; hole.bounceT = 0.35; this.combo = 0;
                  SoundFX.tone(360, 0.12);
                  this.rings.push({ x: cx, y: cy, r: L.rad * 0.9, t: 0, col: '#4ade80' });
                  return;
                }
                if (hole.kind === 'freeze') {
                  hole.state = 0; this.freezeT = 4.0; this.shakeT = 0.10;
                  host.addStars(3); SoundFX.ok();
                  this.spawnBolt(cx, cy, h, '#67e8f9');
                  this.rings.push({ x: cx, y: cy, r: L.rad * 1.4, t: 0, col: '#67e8f9' });
                  this.spawnBurst(cx, cy, '#67e8f9', 22);
                  return;
                }
                if (hole.kind === 'armored' && hole.hp > 1) {
                  // Knock helmet flying!
                  hole.hp = 1; hole.hitT = 0.25; this.shakeT = 0.08;
                  SoundFX.tone(620, 0.09);
                  this.flyingHelmets.push({ x: cx, y: cy - L.rad * 0.7, vx: (Math.random() < 0.5 ? -1 : 1) * 180, vy: -320, rot: 0, vr: 9, r: L.rad * 0.55, life: 0.7 });
                  this.spawnBurst(cx, cy - L.rad * 0.5, '#e2e8f0', 10);
                  return;
                }
                // Defeat monster!
                hole.state = 0; hole.hitT = 0.32; this.combo++; this.shakeT = 0.12;
                const pts = (hole.kind === 'gold' || hole.kind === 'armored') ? 2 : 1;
                this.score = Math.min(this.goal, this.score + pts);
                host.addStars(pts * 2); SoundFX.ok();
                const boltCol = hole.kind === 'gold' ? '#facc15' : th.bolt;
                this.spawnBolt(cx, cy, h, boltCol);
                this.rings.push({ x: cx, y: cy, r: L.rad, t: 0, col: boltCol });
                this.spawnBurst(cx, cy - L.rad * 0.15, boltCol, 16);

                // 5-Combo Emperor Fever Lightning: auto-zap ALL other active monsters!
                if (this.combo >= 5) {
                  this.combo = 0; this.feverT = 0.65;
                  this.holes.forEach((oh, oi) => {
                    if (oh.state === 2 && oh.kind !== 'ally') {
                      const oc = oi % this.cols, or = Math.floor(oi / this.cols);
                      const ox = L.padX + (oc + 0.5) * L.cellW, oy = L.topY + (or + 0.5) * L.cellH;
                      oh.state = 0;
                      this.score = Math.min(this.goal, this.score + 1);
                      host.addStars(2);
                      this.spawnBolt(ox, oy, h, '#facc15');
                      this.spawnBurst(ox, oy, '#facc15', 14);
                    }
                  });
                }

                // Trigger Boss on even levels at 65% progress, or clear level
                if (host.level % 2 === 0 && !this.bossTriggered && this.score >= Math.ceil(this.goal * 0.65)) {
                  this.triggerBoss();
                } else if (this.score >= this.goal) {
                  this.clearing = true;
                  setTimeout(() => host.clearLevel(), 320);
                }
              }
              return;
            }
          }
        },
        onMove() {}, onUp() {},
        render(ctx, w, h, t) {
          const th = this.themes[this.themeIdx];
          drawGrating(ctx, w, h, t, Math.floor(t / 6), Math.min(1.5, 1 + host.level * 0.05));
          ctx.save();
          if (this.shakeT > 0) {
            const mag = (this.shakeT / 0.14) * 6;
            ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
          }

          // Top Zero-Reading Segmented Glowing Energy Bar + Combo Dots
          const bw = Math.min(w * 0.52, 360), bh = 18, bx = (w - bw) / 2, by = h * 0.052;
          ctx.fillStyle = 'rgba(15,23,42,0.88)'; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 9); ctx.fill();
          const fillW = Math.max(0, (bw - 6) * (this.score / this.goal));
          if (fillW > 2) {
            const bg = ctx.createLinearGradient(bx, by, bx + bw, by);
            bg.addColorStop(0, th.barA); bg.addColorStop(1, th.barB);
            ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(bx + 3, by + 3, fillW, bh - 6, 6); ctx.fill();
          }
          ctx.strokeStyle = this.combo >= 4 ? '#facc15' : th.rim; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 9); ctx.stroke();
          drawStarShape(ctx, bx + bw + 14, by + bh / 2, 12, '#facc15');
          // 5 visual combo sparks under bar
          for (let ci = 0; ci < 5; ci++) {
            ctx.fillStyle = ci < this.combo ? '#facc15' : 'rgba(148,163,184,0.35)';
            ctx.beginPath(); ctx.arc(bx + bw * 0.5 + (ci - 2) * 18, by + bh + 11, ci < this.combo ? 5.5 : 4, 0, Math.PI * 2); ctx.fill();
          }

          // Freeze screen tint
          if (this.freezeT > 0) {
            ctx.fillStyle = 'rgba(56,189,248,0.16)'; ctx.fillRect(0, 0, w, h);
          }
          // Fever golden flash
          if (this.feverT > 0) {
            ctx.fillStyle = `rgba(250,204,21,${(this.feverT / 0.65) * 0.28})`; ctx.fillRect(0, 0, w, h);
          }

          if (this.boss) {
            // Render Giant 4-Cell Mecha Boss Monster in center!
            const bcx = w * 0.5, bcy = h * 0.56, brad = Math.min(w, h) * 0.22 * this.boss.pop;
            // Giant glowing pedestal
            ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.ellipse(bcx, bcy + brad * 0.72, brad * 1.45, brad * 0.45, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            // Boss HP bar above head (zero text)
            const hpw = brad * 1.9, hph = 16, hpx = bcx - hpw / 2, hpy = bcy - brad * 1.35;
            ctx.fillStyle = 'rgba(15,23,42,0.9)'; ctx.beginPath(); ctx.roundRect(hpx, hpy, hpw, hph, 8); ctx.fill();
            ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.roundRect(hpx + 3, hpy + 3, (hpw - 6) * (this.boss.hp / this.boss.maxHp), hph - 6, 5); ctx.fill();
            ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(hpx, hpy, hpw, hph, 8); ctx.stroke();
            // Boss Body
            const bob = Math.sin(t * 6) * 8;
            const mg = ctx.createRadialGradient(bcx - brad * 0.25, bcy - brad * 0.25 + bob, brad * 0.1, bcx, bcy + bob, brad);
            mg.addColorStop(0, this.boss.hitT > 0 ? '#ffffff' : '#fb7185');
            mg.addColorStop(0.6, this.boss.hitT > 0 ? '#fde047' : '#be123c');
            mg.addColorStop(1, '#4c0519');
            // Giant horns + golden crown
            ctx.fillStyle = '#facc15';
            ctx.beginPath(); ctx.moveTo(bcx - brad * 0.55, bcy - brad * 0.45 + bob); ctx.lineTo(bcx - brad * 0.9, bcy - brad * 1.05 + bob); ctx.lineTo(bcx - brad * 0.18, bcy - brad * 0.72 + bob); ctx.closePath(); ctx.fill();
            ctx.beginPath(); ctx.moveTo(bcx + brad * 0.55, bcy - brad * 0.45 + bob); ctx.lineTo(bcx + brad * 0.9, bcy - brad * 1.05 + bob); ctx.lineTo(bcx + brad * 0.18, bcy - brad * 0.72 + bob); ctx.closePath(); ctx.fill();
            ctx.fillStyle = mg; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.arc(bcx, bcy + bob, brad, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            // Fierce glowing eyes
            ctx.fillStyle = '#fef08a';
            ctx.beginPath(); ctx.arc(bcx - brad * 0.32, bcy - brad * 0.12 + bob, brad * 0.20, 0, Math.PI * 2); ctx.arc(bcx + brad * 0.32, bcy - brad * 0.12 + bob, brad * 0.20, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.arc(bcx - brad * 0.30, bcy - brad * 0.12 + bob, brad * 0.09, 0, Math.PI * 2); ctx.arc(bcx + brad * 0.30, bcy - brad * 0.12 + bob, brad * 0.09, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.arc(bcx, bcy + brad * 0.25 + bob, brad * 0.28, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
          } else {
            const L = this.layout(w, h);
            for (let i = 0; i < this.holes.length; i++) {
              const c = i % this.cols, r = Math.floor(i / this.cols);
              const cx = L.padX + (c + 0.5) * L.cellW, cy = L.topY + (r + 0.5) * L.cellH;
              const hole = this.holes[i];
              const isHint = i === this.hintIdx;

              const podG = ctx.createLinearGradient(cx, cy - L.rad * 0.3, cx, cy + L.rad * 0.85);
              podG.addColorStop(0, th.podTop); podG.addColorStop(1, th.podBot);
              ctx.fillStyle = podG;
              ctx.beginPath(); ctx.ellipse(cx, cy + L.rad * 0.34, L.rad * 1.04, L.rad * 0.56, 0, 0, Math.PI * 2); ctx.fill();
              ctx.strokeStyle = isHint ? '#facc15' : (hole.state === 1 ? '#facc15' : th.rim);
              ctx.lineWidth = isHint ? 5 : 3; ctx.stroke();

              ctx.fillStyle = hole.state === 1 ? 'rgba(250,204,21,0.38)' : '#020617';
              ctx.beginPath(); ctx.ellipse(cx, cy + L.rad * 0.30, L.rad * 0.82, L.rad * 0.40, 0, 0, Math.PI * 2); ctx.fill();

              if (hole.state === 1) {
                const p = 1 - hole.timer / 0.24;
                ctx.strokeStyle = hole.kind === 'ally' ? '#4ade80' : '#facc15'; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.ellipse(cx, cy + L.rad * 0.30, L.rad * (0.45 + p * 0.42), L.rad * (0.22 + p * 0.20), 0, 0, Math.PI * 2); ctx.stroke();
              }

              if (hole.state === 2) {
                const pop = this.freezeT > 0 ? 1 : Math.min(1, (hole.dur - hole.timer) * 7.5, hole.timer * 5.5);
                const bob = this.freezeT > 0 ? 0 : Math.sin(t * 9 + i) * L.rad * 0.04;
                const my = cy + L.rad * 0.32 - pop * L.rad * 0.62 + bob;
                const mr = L.rad * 0.72;

                if (hole.kind === 'ally') {
                  ctx.strokeStyle = 'rgba(74,222,128,0.65)'; ctx.lineWidth = 4;
                  ctx.beginPath(); ctx.arc(cx, my, mr * 1.12, 0, Math.PI * 2); ctx.stroke();
                  ctx.fillStyle = '#22c55e'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.5;
                  ctx.beginPath(); ctx.arc(cx, my, mr * 0.92, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                  ctx.fillStyle = '#ffffff';
                  ctx.beginPath(); ctx.moveTo(cx, my - mr * 0.46); ctx.lineTo(cx + mr * 0.34, my - mr * 0.20); ctx.lineTo(cx + mr * 0.26, my + mr * 0.28); ctx.lineTo(cx, my + mr * 0.44); ctx.lineTo(cx - mr * 0.26, my + mr * 0.28); ctx.lineTo(cx - mr * 0.34, my - mr * 0.20); ctx.closePath(); ctx.fill();
                } else if (hole.kind === 'freeze') {
                  // Sparkling Cyan Ice Crystal
                  ctx.save(); ctx.translate(cx, my); ctx.rotate(Math.sin(t * 4) * 0.12);
                  ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.5;
                  ctx.beginPath(); ctx.moveTo(0, -mr * 1.05); ctx.lineTo(mr * 0.75, 0); ctx.lineTo(0, mr * 0.95); ctx.lineTo(-mr * 0.75, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
                  ctx.fillStyle = '#e0f2fe'; ctx.beginPath(); ctx.arc(0, 0, mr * 0.26, 0, Math.PI * 2); ctx.fill();
                  ctx.restore();
                } else {
                  const isGold = hole.kind === 'gold';
                  const isArm = hole.kind === 'armored';
                  const mg = ctx.createRadialGradient(cx - mr * 0.28, my - mr * 0.28, mr * 0.12, cx, my, mr);
                  if (isGold) { mg.addColorStop(0, '#fef08a'); mg.addColorStop(0.6, '#facc15'); mg.addColorStop(1, '#d97706'); }
                  else if (isArm) { mg.addColorStop(0, '#fb923c'); mg.addColorStop(0.6, '#ea580c'); mg.addColorStop(1, '#7c2d12'); }
                  else { mg.addColorStop(0, '#e879f9'); mg.addColorStop(0.6, '#9333ea'); mg.addColorStop(1, '#4c1d95'); }
                  ctx.fillStyle = mg; ctx.strokeStyle = this.freezeT > 0 ? '#67e8f9' : '#ffffff'; ctx.lineWidth = 3.5;
                  ctx.beginPath(); ctx.arc(cx, my, mr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                  if (isGold) {
                    ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
                    ctx.beginPath(); ctx.moveTo(cx - mr * 0.34, my - mr * 0.76); ctx.lineTo(cx - mr * 0.28, my - mr * 1.14); ctx.lineTo(cx, my - mr * 0.92); ctx.lineTo(cx + mr * 0.28, my - mr * 1.14); ctx.lineTo(cx + mr * 0.34, my - mr * 0.76); ctx.closePath(); ctx.fill(); ctx.stroke();
                  }
                  if (isArm && hole.hp > 1) {
                    // Silver Metallic Hard-Hat Helmet
                    ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
                    ctx.beginPath(); ctx.arc(cx, my - mr * 0.22, mr * 0.92, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
                    ctx.fillStyle = '#64748b'; ctx.fillRect(cx - mr * 1.02, my - mr * 0.26, mr * 2.04, mr * 0.16);
                  }
                  ctx.fillStyle = '#ffffff';
                  ctx.beginPath(); ctx.arc(cx - mr * 0.30, my - mr * 0.08, mr * 0.21, 0, Math.PI * 2); ctx.arc(cx + mr * 0.30, my - mr * 0.08, mr * 0.21, 0, Math.PI * 2); ctx.fill();
                  ctx.fillStyle = '#0f172a';
                  ctx.beginPath(); ctx.arc(cx - mr * 0.28, my - mr * 0.08, mr * 0.10, 0, Math.PI * 2); ctx.arc(cx + mr * 0.28, my - mr * 0.08, mr * 0.10, 0, Math.PI * 2); ctx.fill();
                  ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
                  ctx.beginPath(); ctx.arc(cx, my + mr * 0.18, mr * 0.22, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
                }
              }
            }
          }

          // Flying knocked-off helmets
          this.flyingHelmets.forEach(f => {
            ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot);
            ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.arc(0, 0, f.r, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.restore();
          });
          // Lightning bolts, rings, particles
          this.bolts.forEach(b => {
            ctx.save(); ctx.globalAlpha = b.life / b.maxLife;
            ctx.strokeStyle = b.col; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
            ctx.beginPath(); b.segs.forEach((p, idx) => idx ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke();
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
          });
          this.rings.forEach(rg => {
            ctx.save(); ctx.globalAlpha = 1 - rg.t; ctx.strokeStyle = rg.col; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.arc(rg.x, rg.y, rg.r * (0.65 + rg.t * 1.15), 0, Math.PI * 2); ctx.stroke(); ctx.restore();
          });
          this.particles.forEach(p => { ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, p.sz || 5, 0, Math.PI * 2); ctx.fill(); });
          ctx.restore();
        }
      };

      // === TEMPLATE 09: 'bubble' ===
      if (type === 'bubble') return {
        colors: ['#ef4444', '#38bdf8', '#22c55e', '#facc15', '#a855f7'],
        themes: [
          { name: '彩虹水晶炮', rim: '#38bdf8', plate: 'rgba(15,23,42,0.36)', cannon: '#1e293b' },
          { name: '炎龙熔岩炮', rim: '#f97316', plate: 'rgba(41,13,6,0.38)', cannon: '#451a03' },
          { name: '帝皇黄金炮', rim: '#facc15', plate: 'rgba(30,22,4,0.38)', cannon: '#422006' }
        ],
        bubbles: [], curItem: { kind: 'color', col: 0 }, nextItem: { kind: 'color', col: 1 },
        shotCount: 0, aimAng: -Math.PI / 2, shot: null, dragging: false,
        particles: [], rings: [], hintTarget: null, clearing: false, shakeT: 0,
        boss: null, themeIdx: 0, totalBubbles: 1,
        loadLevel(lv) {
          this.bubbles = []; this.shot = null; this.particles = []; this.rings = [];
          this.hintTarget = null; this.clearing = false; this.shakeT = 0; this.shotCount = 0;
          this.themeIdx = Math.floor((lv - 1) / 3) % this.themes.length;
          const isBossLv = (lv % 2 === 0);
          this.boss = isBossLv ? { nx: 0.50, ny: 0.23, hp: Math.min(6, 3 + Math.floor(lv / 2)), maxHp: Math.min(6, 3 + Math.floor(lv / 2)), hitT: 0 } : null;
          const cols = 7, rows = Math.min(4, 2 + Math.floor((lv + 1) / 2));
          const tier = typeof getPrecisionTier === 'function' ? getPrecisionTier() : 1;
          const nColors = Math.min(5, (tier >= 3 ? 4 : 3) + Math.floor(lv / 3));
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const nx = 0.16 + (c + (r % 2) * 0.35) * 0.11;
              const ny = 0.15 + r * 0.095;
              if (this.boss && Math.hypot(nx - this.boss.nx, ny - this.boss.ny) < 0.13) continue;
              const colIdx = Math.floor((r * 2 + c + lv) % nColors);
              const armored = (lv >= 3 && r === 0 && (c === 1 || c === 3 || c === 5));
              this.bubbles.push({ nx, ny, col: colIdx, alive: true, hp: armored ? 2 : 1 });
            }
          }
          this.totalBubbles = Math.max(1, this.bubbles.length);
          this.curItem = this.rollItem(true);
          this.nextItem = this.rollItem(true);
          host.setLevelMeta(`第 ${lv} 关 · ${this.themes[this.themeIdx].name}${isBossLv ? ' · 熔岩Boss' : ''}`, 75);
        },
        rollItem(forceColor = false) {
          const alive = this.bubbles.filter(b => b.alive);
          const col = alive.length ? alive[Math.floor(Math.random() * alive.length)].col : 0;
          if (!forceColor) {
            if (this.shotCount > 0 && this.shotCount % 6 === 0) return { kind: 'bomb', col };
            if (this.shotCount > 0 && this.shotCount % 4 === 0) return { kind: 'rainbow', col };
          }
          return { kind: 'color', col };
        },
        advanceAmmo() {
          this.shotCount++;
          const alive = this.bubbles.filter(b => b.alive);
          if (this.nextItem.kind === 'color' && alive.length && !alive.some(b => b.col === this.nextItem.col)) {
            this.nextItem.col = alive[Math.floor(Math.random() * alive.length)].col;
          }
          this.curItem = this.nextItem;
          this.nextItem = this.rollItem(false);
        },
        onHint() {
          if (this.boss && this.boss.hp > 0) {
            this.aimAng = Math.atan2(this.boss.ny - 0.84, this.boss.nx - 0.5);
            SoundFX.tone(660, 0.1);
            return;
          }
          const t = (this.curItem.kind === 'color' ? this.bubbles.find(b => b.alive && b.col === this.curItem.col) : null) || this.bubbles.find(b => b.alive);
          if (t) { this.hintTarget = t; this.aimAng = Math.atan2(t.ny - 0.84, t.nx - 0.5); }
          SoundFX.tone(660, 0.1);
        },
        spawnPopFX(nx, ny, col, count = 8) {
          this.rings.push({ nx, ny, t: 0, col });
          for (let k = 0; k < count; k++) {
            const a = (k / count) * Math.PI * 2 + Math.random() * 0.3;
            const spd = 0.22 + Math.random() * 0.32;
            this.particles.push({ nx, ny, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, col, life: 0.48 });
          }
        },
        checkClear() {
          const allPopped = this.bubbles.every(b => !b.alive);
          const bossDead = !this.boss || this.boss.hp <= 0;
          if (allPopped && bossDead && !this.clearing) {
            this.clearing = true;
            SoundFX.levelUp();
            setTimeout(() => host.clearLevel(), 340);
          }
        },
        update(dt) {
          if (this.shakeT > 0) this.shakeT = Math.max(0, this.shakeT - dt);
          if (this.boss && this.boss.hp > 0) {
            if (this.boss.hitT > 0) this.boss.hitT = Math.max(0, this.boss.hitT - dt);
            if (host.level >= 4) {
              this.boss.vx = this.boss.vx || 0.11;
              this.boss.nx += this.boss.vx * dt;
              if (this.boss.nx < 0.26) { this.boss.nx = 0.26; this.boss.vx = Math.abs(this.boss.vx); }
              if (this.boss.nx > 0.74) { this.boss.nx = 0.74; this.boss.vx = -Math.abs(this.boss.vx); }
            }
          }
          if (this.shot && !this.clearing) {
            this.shot.x += this.shot.vx * dt;
            this.shot.y += this.shot.vy * dt;
            if (this.shot.x < 0.09 || this.shot.x > 0.91) {
              this.shot.vx *= -1;
              this.shot.x = Math.max(0.09, Math.min(0.91, this.shot.x));
              SoundFX.tone(420, 0.05);
            }
            // Check Boss hit first
            const tScale = [1, 1.0, 0.88, 0.78][typeof getPrecisionTier === 'function' ? getPrecisionTier() : 1] || 1.0;
            if (this.boss && this.boss.hp > 0 && Math.hypot(this.shot.x - this.boss.nx, this.shot.y - this.boss.ny) < 0.115 * tScale) {
              const dmg = this.shot.kind === 'bomb' ? 2 : 1;
              this.boss.hp = Math.max(0, this.boss.hp - dmg);
              this.boss.hitT = 0.25; this.shakeT = 0.14;
              host.addStars(4 * dmg); SoundFX.ok();
              this.spawnPopFX(this.boss.nx, this.boss.ny, '#facc15', this.boss.hp === 0 ? 28 : 14);
              if (this.boss.hp === 0) {
                // Boss explosion also clears nearby bubbles!
                this.bubbles.forEach(b => {
                  if (b.alive && Math.hypot(b.nx - this.boss.nx, b.ny - this.boss.ny) < 0.26) {
                    b.alive = false; this.spawnPopFX(b.nx, b.ny, this.colors[b.col], 6); host.addStars(2);
                  }
                });
              }
              this.shot = null; this.hintTarget = null;
              this.checkClear();
              if (!this.clearing) this.advanceAmmo();
            } else {
              let hit = null;
              for (const b of this.bubbles) {
                if (!b.alive) continue;
                if (Math.hypot(this.shot.x - b.nx, this.shot.y - b.ny) < 0.085 * tScale) { hit = b; break; }
              }
              if (hit || this.shot.y < 0.10) {
                if (hit) {
                  if (this.shot.kind === 'bomb') {
                    // Big blast radius!
                    this.shakeT = 0.16;
                    let poppedCnt = 0;
                    this.bubbles.forEach(b => {
                      if (b.alive && Math.hypot(b.nx - hit.nx, b.ny - hit.ny) < 0.24) {
                        b.alive = false; poppedCnt++;
                        this.spawnPopFX(b.nx, b.ny, '#f97316', 7);
                      }
                    });
                    host.addStars(poppedCnt * 2 + 2); SoundFX.ok();
                  } else if (this.shot.kind === 'rainbow' || hit.col === this.shot.col) {
                    const targetCol = hit.col;
                    const q = [hit]; const popped = new Set([hit]);
                    while (q.length) {
                      const u = q.shift(); u.alive = false;
                      for (const v of this.bubbles) {
                        if (v.alive && !popped.has(v) && v.col === targetCol && Math.hypot(v.nx - u.nx, v.ny - u.ny) < 0.175) {
                          popped.add(v); q.push(v);
                        }
                      }
                    }
                    host.addStars(popped.size * 2); SoundFX.ok();
                    popped.forEach(b => this.spawnPopFX(b.nx, b.ny, this.colors[b.col], 7));
                  } else {
                    SoundFX.tone(340, 0.09);
                  }
                }
                this.shot = null; this.hintTarget = null;
                this.checkClear();
                if (!this.clearing) this.advanceAmmo();
              }
            }
          }
          this.particles.forEach(p => { p.nx += p.vx * dt; p.ny += p.vy * dt; p.life -= dt; });
          this.particles = this.particles.filter(p => p.life > 0);
          this.rings.forEach(r => { r.t += dt * 2.8; });
          this.rings = this.rings.filter(r => r.t < 1);
        },
        updateAim(x, y, w, h) {
          const sx = w * 0.5, sy = h * 0.84;
          let ang = Math.atan2(y - sy, x - sx);
          if (ang > -0.22) ang = -0.22;
          if (ang < -Math.PI + 0.22) ang = -Math.PI + 0.22;
          this.aimAng = ang;
        },
        onDown(x, y, w, h) {
          if (this.shot || this.clearing) return;
          // Tap next-bubble preview or cannon center to swap colors!
          const sx = w * 0.5, sy = h * 0.84, rad = Math.min(w, h) * 0.055;
          if (Math.hypot(x - (sx + rad * 2.6), y - sy) <= rad * 1.4) {
            const tmp = this.curItem; this.curItem = this.nextItem; this.nextItem = tmp;
            SoundFX.tone(600, 0.07);
            return;
          }
          this.dragging = true;
          this.updateAim(x, y, w, h);
        },
        onMove(x, y, w, h) { if (!this.dragging) return; this.updateAim(x, y, w, h); },
        onUp() {
          if (!this.dragging || this.shot) return;
          this.dragging = false;
          const spd = 1.32;
          this.shot = {
            x: 0.5, y: 0.84,
            vx: Math.cos(this.aimAng) * spd, vy: Math.sin(this.aimAng) * spd,
            kind: this.curItem.kind, col: this.curItem.col
          };
          SoundFX.tone(540, 0.08);
        },
        drawBubbleOrb(ctx, x, y, r, item, t, isHint = false) {
          if (item.kind === 'rainbow') {
            const rg = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, r * 0.1, x, y, r);
            rg.addColorStop(0, '#ffffff'); rg.addColorStop(0.35, '#facc15'); rg.addColorStop(0.7, '#38bdf8'); rg.addColorStop(1, '#ec4899');
            ctx.fillStyle = rg; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.arc(x, y, r * (1.05 + 0.06 * Math.sin(t * 9)), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            drawStarShape(ctx, x, y, r * 0.52, '#ffffff');
          } else if (item.kind === 'bomb') {
            ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#f97316'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(x, y, r * 1.05, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(x, y, r * (0.45 + 0.12 * Math.sin(t * 14)), 0, Math.PI * 2); ctx.fill();
          } else {
            const col = this.colors[item.col % this.colors.length];
            ctx.fillStyle = col; ctx.strokeStyle = isHint ? '#facc15' : '#ffffff'; ctx.lineWidth = isHint ? 5 : 2.5;
            ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = 'rgba(255,255,255,0.48)';
            ctx.beginPath(); ctx.arc(x - r * 0.30, y - r * 0.30, r * 0.28, 0, Math.PI * 2); ctx.fill();
          }
        },
        render(ctx, w, h, t) {
          const th = this.themes[this.themeIdx];
          drawGrating(ctx, w, h, t, Math.floor(t / 6), Math.min(1.5, 1 + host.level * 0.05));
          ctx.save();
          if (this.shakeT > 0) {
            const mag = (this.shakeT / 0.16) * 6;
            ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
          }
          const tScale = [1, 1.0, 0.88, 0.78][typeof getPrecisionTier === 'function' ? getPrecisionTier() : 1] || 1.0;
          const rad = Math.min(w, h) * 0.044 * tScale;
          // Playfield translucent plate
          ctx.fillStyle = th.plate; ctx.strokeStyle = th.rim; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.roundRect(w * 0.06, h * 0.075, w * 0.88, h * 0.87, 18); ctx.fill(); ctx.stroke();

          // Top zero-reading progress bar
          const aliveCnt = this.bubbles.filter(b => b.alive).length;
          const prog = 1 - aliveCnt / this.totalBubbles;
          const bw = Math.min(w * 0.50, 340), bh = 12, bx = (w - bw) / 2, by = h * 0.04;
          ctx.fillStyle = 'rgba(15,23,42,0.86)'; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 6); ctx.fill();
          ctx.fillStyle = th.rim; ctx.beginPath(); ctx.roundRect(bx + 2, by + 2, (bw - 4) * prog, bh - 4, 4); ctx.fill();

          // Wall-bouncing dotted laser sight
          const sx = w * 0.5, sy = h * 0.84;
          const aimCol = this.curItem.kind === 'rainbow' ? '#facc15' : (this.curItem.kind === 'bomb' ? '#f97316' : this.colors[this.curItem.col]);
          ctx.save(); ctx.strokeStyle = aimCol; ctx.lineWidth = 4; ctx.setLineDash([10, 10]);
          let rx = 0.5, ry = 0.84, rvx = Math.cos(this.aimAng) * 0.03, rvy = Math.sin(this.aimAng) * 0.03;
          ctx.beginPath(); ctx.moveTo(sx, sy);
          for (let step = 0; step < 26; step++) {
            rx += rvx; ry += rvy;
            if (rx < 0.09) { rx = 0.09; rvx *= -1; }
            if (rx > 0.91) { rx = 0.91; rvx *= -1; }
            ctx.lineTo(rx * w, ry * h);
            if (ry < 0.14) break;
          }
          ctx.stroke(); ctx.restore();

          // Boss Core (even levels)
          if (this.boss && this.boss.hp > 0) {
            const bcx = this.boss.nx * w, bcy = this.boss.ny * h, brad = rad * 2.15;
            const bg = ctx.createRadialGradient(bcx - brad * 0.2, bcy - brad * 0.2, brad * 0.1, bcx, bcy, brad);
            bg.addColorStop(0, this.boss.hitT > 0 ? '#ffffff' : '#fde047');
            bg.addColorStop(0.55, this.boss.hitT > 0 ? '#facc15' : '#f97316');
            bg.addColorStop(1, '#991b1b');
            ctx.fillStyle = bg; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 4.5;
            ctx.beginPath(); ctx.arc(bcx, bcy, brad * (1 + 0.04 * Math.sin(t * 7)), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            // Boss eyes + HP bar (zero text)
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(bcx - brad * 0.30, bcy - brad * 0.10, brad * 0.18, 0, Math.PI * 2); ctx.arc(bcx + brad * 0.30, bcy - brad * 0.10, brad * 0.18, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.arc(bcx - brad * 0.28, bcy - brad * 0.10, brad * 0.08, 0, Math.PI * 2); ctx.arc(bcx + brad * 0.28, bcy - brad * 0.10, brad * 0.08, 0, Math.PI * 2); ctx.fill();
            const hpw = brad * 2.1, hph = 11, hpx = bcx - hpw / 2, hpy = bcy - brad - 18;
            ctx.fillStyle = 'rgba(15,23,42,0.88)'; ctx.beginPath(); ctx.roundRect(hpx, hpy, hpw, hph, 5); ctx.fill();
            ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.roundRect(hpx + 2, hpy + 2, (hpw - 4) * (this.boss.hp / this.boss.maxHp), hph - 4, 3); ctx.fill();
          }

          // Bubbles
          this.bubbles.forEach(b => {
            if (!b.alive) return;
            this.drawBubbleOrb(ctx, b.nx * w, b.ny * h, rad, { kind: 'color', col: b.col }, t, b === this.hintTarget);
          });
          // Active shot
          if (this.shot) {
            this.drawBubbleOrb(ctx, this.shot.x * w, this.shot.y * h, rad, this.shot, t, false);
          }

          // Armor Rainbow Cannon + Next-Bubble Swap Dock
          ctx.fillStyle = th.cannon; ctx.strokeStyle = th.rim; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(sx, sy, rad * 1.55, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          this.drawBubbleOrb(ctx, sx, sy, rad * 0.96, this.curItem, t, false);
          // Next bubble orb on right side (tap to swap)
          const nx = sx + rad * 2.9, ny = sy;
          ctx.fillStyle = 'rgba(15,23,42,0.75)'; ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(nx, ny, rad * 0.92, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          this.drawBubbleOrb(ctx, nx, ny, rad * 0.64, this.nextItem, t, false);

          // FX rings & particles
          this.rings.forEach(rg => {
            ctx.save(); ctx.globalAlpha = 1 - rg.t; ctx.strokeStyle = rg.col; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(rg.nx * w, rg.ny * h, rad * (0.8 + rg.t * 1.8), 0, Math.PI * 2); ctx.stroke(); ctx.restore();
          });
          this.particles.forEach(p => { ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.nx * w, p.ny * h, 5, 0, Math.PI * 2); ctx.fill(); });
          ctx.restore();
        }
      };

      // === TEMPLATE 10: 'bowling' ===
      if (type === 'bowling') return {
        ballX: 0.5, aimIdx: 1, // 0=left-bank(-0.42), 1=straight(0), 2=right-bank(+0.42)
        aimAngles: [-0.58, 0, 0.58],
        balls: [], pins: [], bumpers: [], boss: null,
        draggingSlider: false, clearing: false, hintOn: false, swap: false,
        rollCount: 0, curKind: 'normal', themeIdx: 0, shakeT: 0, bankHits: 0,
        fxRings: [], fxStars: [],
        themes: [
          { name: '星际对接球道', laneBg: '#f8fafc', laneStripe: '#e2e8f0', rail: '#64748b' },
          { name: '光栅装甲球道', laneBg: '#f1f5f9', laneStripe: '#cbd5e1', rail: '#475569' },
          { name: '帝皇星环球道', laneBg: '#f8fafc', laneStripe: '#dbe2ea', rail: '#334155' }
        ],
        loadLevel(lv) {
          this.swap = (lv % 2 === 0);
          this.themeIdx = Math.floor((lv - 1) / 3) % this.themes.length;
          this.ballX = 0.5; this.aimIdx = 1; this.balls = []; this.draggingSlider = false;
          this.clearing = false; this.hintOn = false; this.shakeT = 0; this.bankHits = 0;
          this.fxRings = []; this.fxStars = [];
          this.curKind = this.computeNextBallKind(this.rollCount);
          const isBossLv = (lv % 2 === 0);
          const bossHp = Math.min(5, 3 + Math.floor((lv - 2) / 2));
          this.boss = isBossLv ? {
            x: 0.50, y: 0.21, vx: (lv >= 4 ? 0.14 : 0.095),
            hp: bossHp, maxHp: bossHp, hitT: 0, alive: true
          } : null;

          // Neutral-grayscale bumper pillars & sliding gates (make bank shots & angle control genuinely useful!)
          this.bumpers = [];
          if (lv === 2) {
            this.bumpers.push({ x: 0.50, y: 0.45, w: 0.16, h: 0.045, baseX: 0.50, amp: 0, spd: 0, hitT: 0 });
          } else if (lv === 3) {
            this.bumpers.push({ x: 0.34, y: 0.44, w: 0.13, h: 0.042, baseX: 0.34, amp: 0, spd: 0, hitT: 0 });
            this.bumpers.push({ x: 0.66, y: 0.44, w: 0.13, h: 0.042, baseX: 0.66, amp: 0, spd: 0, hitT: 0 });
          } else if (lv >= 4) {
            this.bumpers.push({ x: 0.50, y: 0.47, w: 0.17, h: 0.045, baseX: 0.50, amp: 0.14, spd: 1.35 + Math.min(0.8, lv * 0.1), hitT: 0 });
            if (lv >= 5) {
              this.bumpers.push({ x: 0.32, y: 0.36, w: 0.10, h: 0.040, baseX: 0.32, amp: 0, spd: 0, hitT: 0 });
              this.bumpers.push({ x: 0.68, y: 0.36, w: 0.10, h: 0.040, baseX: 0.68, amp: 0, spd: 0, hitT: 0 });
            }
          }

          this.pins = [];
          if (isBossLv) {
            const guards = [0.28, 0.72, 0.36, 0.64];
            guards.forEach((px, idx) => {
              this.pins.push({
                x: px, y: idx < 2 ? 0.29 : 0.37, baseX: px,
                hp: (lv >= 4 && idx < 2) ? 2 : 1, maxHp: (lv >= 4 && idx < 2) ? 2 : 1,
                moveAmp: lv >= 4 ? 0.03 : 0, moveSpd: 1.5 + idx * 0.2,
                alive: true, fly: false, vx: 0, vy: 0, rot: 0, vrot: 0, alpha: 1
              });
            });
          } else {
            const formations = [
              [[0.36, 0.50, 0.64], [0.43, 0.57]],
              [[0.29, 0.43, 0.57, 0.71], [0.36, 0.50, 0.64]],
              [[0.28, 0.42, 0.58, 0.72], [0.35, 0.50, 0.65], [0.50]]
            ];
            const form = formations[Math.min(formations.length - 1, Math.floor((lv - 1) / 2))];
            form.forEach((xs, ri) => xs.forEach((px, ci) => {
              const armored = (lv >= 3 && ri === 0 && (ci === 0 || ci === xs.length - 1)) || (lv >= 5 && ri === 0);
              this.pins.push({
                x: px, y: 0.17 + ri * 0.095, baseX: px,
                hp: armored ? 2 : 1, maxHp: armored ? 2 : 1,
                moveAmp: (lv >= 3 && ri === 0) ? 0.04 : 0, moveSpd: 1.4 + ci * 0.25,
                alive: true, fly: false, vx: 0, vy: 0, rot: 0, vrot: 0, alpha: 1
              });
            }));
          }
          host.setLevelMeta(`第 ${lv} 关 · ${this.swap ? '蓝球红瓶' : '红球蓝瓶'}${isBossLv ? ' · 机甲Boss' : ''}`, 75);
        },
        computeNextBallKind(cnt) {
          if (cnt > 0 && cnt % 5 === 0) return 'split';
          if (cnt > 0 && cnt % 3 === 0) return 'mega';
          return 'normal';
        },
        onHint() {
          if (this.balls.length > 0 || this.clearing) return;
          if (this.boss && this.boss.alive) {
            // If center bumper is blocking straight shot, hint bank shot!
            this.aimIdx = this.bumpers.length ? 0 : 1;
            this.ballX = this.bumpers.length ? 0.28 : Math.max(0.24, Math.min(0.76, this.boss.x));
            this.hintOn = true;
          } else {
            const p = this.pins.find(k => k.alive);
            if (p) { this.aimIdx = 1; this.ballX = Math.max(0.24, Math.min(0.76, p.x)); this.hintOn = true; }
          }
          SoundFX.tone(660, 0.1);
        },
        spawnImpactFX(nx, ny, count = 8, big = false) {
          this.fxRings.push({ x: nx, y: ny, t: 0, big });
          for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2 + Math.random() * 0.3;
            const spd = (big ? 0.34 : 0.20) + Math.random() * 0.18;
            this.fxStars.push({ x: nx, y: ny, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, life: 0.45, sz: big ? 6 : 4 });
          }
        },
        damagePin(p, dmg, dirX, isBankShot) {
          if (!p.alive) return;
          p.hp = Math.max(0, p.hp - dmg);
          if (p.hp > 0) {
            // Armored pin cracked!
            SoundFX.tone(360, 0.08);
            this.spawnImpactFX(p.x, p.y, 6, false);
            return;
          }
          p.alive = false; p.fly = true;
          p.vx = (dirX || (Math.random() < 0.5 ? -1 : 1)) * (0.35 + Math.random() * 0.25);
          p.vy = -(0.45 + Math.random() * 0.25);
          p.vrot = (p.vx >= 0 ? 1 : -1) * 9.5;
          host.addStars(isBankShot ? 6 : 3);
          if (isBankShot) this.bankHits++;
          this.spawnImpactFX(p.x, p.y, isBankShot ? 12 : 6, isBankShot);
        },
        launch() {
          if (this.balls.length > 0 || this.clearing) return;
          this.hintOn = false;
          const baseVx = this.aimAngles[this.aimIdx] || 0;
          const speed = 1.15;
          const kind = this.curKind;
          if (kind === 'split') {
            [-0.36, 0, 0.36].forEach((dvx, idx) => {
              this.balls.push({
                x: this.ballX, y: 0.72,
                vx: baseVx + dvx, vy: speed * (idx === 1 ? 1.0 : 0.96),
                kind: 'split', radScale: idx === 1 ? 1.0 : 0.85,
                bounced: false, hitBoss: false, spin: 0
              });
            });
            SoundFX.tone(740, 0.12);
          } else if (kind === 'mega') {
            this.balls.push({
              x: this.ballX, y: 0.72,
              vx: baseVx * 0.85, vy: speed * 0.92,
              kind: 'mega', radScale: 1.55,
              bounced: false, hitBoss: false, spin: 0
            });
            SoundFX.tone(420, 0.14);
          } else {
            this.balls.push({
              x: this.ballX, y: 0.72,
              vx: baseVx, vy: speed,
              kind: 'normal', radScale: 1.0,
              bounced: false, hitBoss: false, spin: 0
            });
            SoundFX.tone(540, 0.10);
          }
          this.rollCount++;
        },
        checkClear() {
          const pinsDone = this.pins.every(p => !p.alive);
          const bossDone = !this.boss || !this.boss.alive;
          if (pinsDone && bossDone && !this.clearing) {
            this.clearing = true;
            SoundFX.levelUp();
            setTimeout(() => host.clearLevel(), 360);
          }
        },
        update(dt) {
          if (this.shakeT > 0) this.shakeT = Math.max(0, this.shakeT - dt);
          const nowT = performance.now ? performance.now() * 0.001 : 0;

          if (this.boss && this.boss.alive) {
            if (this.boss.hitT > 0) this.boss.hitT = Math.max(0, this.boss.hitT - dt);
            this.boss.x += this.boss.vx * dt;
            if (this.boss.x < 0.30) { this.boss.x = 0.30; this.boss.vx = Math.abs(this.boss.vx); }
            if (this.boss.x > 0.70) { this.boss.x = 0.70; this.boss.vx = -Math.abs(this.boss.vx); }
          }
          this.bumpers.forEach(bm => {
            if (bm.hitT > 0) bm.hitT = Math.max(0, bm.hitT - dt);
            if (bm.amp > 0) bm.x = Math.max(0.28, Math.min(0.72, bm.baseX + Math.sin(nowT * bm.spd) * bm.amp));
          });
          this.pins.forEach(p => {
            if (p.alive && p.moveAmp > 0) {
              p.x = Math.max(0.24, Math.min(0.76, p.baseX + Math.sin(nowT * p.moveSpd) * p.moveAmp));
            } else if (p.fly) {
              p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vrot * dt; p.alpha = Math.max(0, p.alpha - dt * 2.2);
              if (p.alpha <= 0) p.fly = false;
            }
          });

          const tScale = [1, 1.0, 0.86, 0.74][typeof getPrecisionTier === 'function' ? getPrecisionTier() : 1] || 1.0;

          if (this.balls.length > 0 && !this.clearing) {
            for (const b of this.balls) {
              b.x += b.vx * dt;
              b.y -= b.vy * dt;
              b.spin += dt * 14;

              // Alley rail bank-shot bounce! (0.21 .. 0.79)
              if (b.x < 0.215) {
                b.x = 0.215; b.vx = Math.abs(b.vx); b.bounced = true;
                SoundFX.tone(460, 0.06); this.spawnImpactFX(b.x, b.y, 4, false);
              } else if (b.x > 0.785) {
                b.x = 0.785; b.vx = -Math.abs(b.vx); b.bounced = true;
                SoundFX.tone(460, 0.06); this.spawnImpactFX(b.x, b.y, 4, false);
              }

              // Bumper pillar deflection (Mega ball smashes straight through!)
              if (b.kind !== 'mega') {
                for (const bm of this.bumpers) {
                  if (Math.abs(b.x - bm.x) < bm.w * 0.56 && Math.abs(b.y - bm.y) < bm.h * 0.72) {
                    bm.hitT = 0.20; this.shakeT = 0.08;
                    b.vy = -Math.abs(b.vy) * 0.88; // bounce back out!
                    b.y = bm.y + bm.h * 0.80;
                    SoundFX.tone(240, 0.10);
                    this.spawnImpactFX(b.x, b.y, 5, false);
                  }
                }
              }

              const hitR = 0.075 * tScale * b.radScale;
              for (const p of this.pins) {
                if (p.alive && Math.hypot(b.x - p.x, b.y - p.y) < hitR) {
                  this.damagePin(p, b.kind === 'mega' ? 2 : 1, p.x >= b.x ? 1 : -1, b.bounced);
                  SoundFX.ok();
                  // Domino splash knocks adjacent pin
                  for (const adj of this.pins) {
                    if (adj.alive && Math.hypot(adj.x - p.x, adj.y - p.y) < (b.kind === 'mega' ? 0.16 : 0.115)) {
                      this.damagePin(adj, 1, adj.x >= p.x ? 1 : -1, b.bounced);
                    }
                  }
                }
              }

              if (this.boss && this.boss.alive && !b.hitBoss && Math.hypot(b.x - this.boss.x, b.y - this.boss.y) < hitR + 0.045) {
                b.hitBoss = true;
                const dmg = (b.kind === 'mega' ? 2 : 1) + (b.bounced ? 1 : 0);
                this.boss.hp = Math.max(0, this.boss.hp - dmg);
                this.boss.hitT = 0.28; this.shakeT = 0.18;
                host.addStars(5 * dmg); SoundFX.ok();
                this.spawnImpactFX(this.boss.x, this.boss.y, this.boss.hp === 0 ? 24 : 10, this.boss.hp === 0 || b.bounced);
                if (this.boss.hp === 0) {
                  this.boss.alive = false;
                  this.pins.forEach(p => { if (p.alive) this.damagePin(p, 9, p.x >= this.boss.x ? 1 : -1, true); });
                }
              }
            }

            this.balls = this.balls.filter(b => b.y > 0.07 && b.y < 0.80);
            if (this.balls.length === 0) {
              this.curKind = this.computeNextBallKind(this.rollCount);
              this.checkClear();
            }
          }

          this.fxRings.forEach(r => { r.t += dt * 2.5; });
          this.fxRings = this.fxRings.filter(r => r.t < 1);
          this.fxStars.forEach(s => { s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt; });
          this.fxStars = this.fxStars.filter(s => s.life > 0);
        },
        setBallFromSliderX(nx) {
          // Map slider dock range (0.14..0.52) cleanly onto alley range (0.24..0.76)
          const u = Math.max(0, Math.min(1, (nx - 0.14) / 0.38));
          this.ballX = 0.24 + u * 0.52;
        },
        onDown(x, y, w, h) {
          if (this.balls.length > 0 || this.clearing) return;
          const nx = x / w, ny = y / h;
          // STRICT NON-OCCLUDING BOTTOM DOCK ONLY (tapping upper alley never blocks pins or auto-shoots!)
          if (ny < 0.78) return;
          if (nx >= 0.74) { this.launch(); return; } // BIG right Launch button
          if (nx >= 0.56 && nx < 0.73) {
            // Bank-shot angle selector: ↖ / ↑ / ↗
            this.aimIdx = (this.aimIdx + 1) % 3;
            this.hintOn = false;
            SoundFX.tone([520, 620, 520][this.aimIdx], 0.06);
            return;
          }
          if (nx >= 0.08 && nx < 0.56) {
            this.draggingSlider = true;
            this.hintOn = false;
            this.setBallFromSliderX(nx);
          }
        },
        onMove(x, y, w, h) {
          if (!this.draggingSlider || this.balls.length > 0) return;
          this.setBallFromSliderX(x / w);
        },
        onUp() {
          // Releasing the slider keeps your chosen aim — tap BIG ▲ button to fire!
          this.draggingSlider = false;
        },
        traceAimPath(x0, y0, vx0, vy0) {
          const pts = [{ x: x0, y: y0 }];
          let x = x0, y = y0, vx = vx0, vy = vy0;
          const dt = 0.016;
          for (let i = 0; i < 60; i++) {
            x += vx * dt; y -= vy * dt;
            if (x < 0.215) { x = 0.215; vx = Math.abs(vx); pts.push({ x, y }); }
            else if (x > 0.785) { x = 0.785; vx = -Math.abs(vx); pts.push({ x, y }); }
            if (y <= 0.12) { pts.push({ x, y: 0.12 }); break; }
            if (this.curKind !== 'mega' && this.bumpers.some(bm => Math.abs(x - bm.x) < bm.w * 0.56 && Math.abs(y - bm.y) < bm.h * 0.72)) {
              pts.push({ x, y }); break;
            }
            if (i % 4 === 0) pts.push({ x, y });
          }
          return pts;
        },
        render(ctx, w, h, t) {
          // STRICT ZERO-BLEED RED-BLUE DICHOPTIC CANVAS: Pure #ffffff + neutral grayscale ONLY!
          ctx.save();
          if (this.shakeT > 0) ctx.translate((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9);
          ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);

          const th = this.themes[this.themeIdx];
          const laneX = w * 0.18, laneW = w * 0.64, laneY = h * 0.07, laneH = h * 0.71;
          ctx.fillStyle = th.laneBg; ctx.fillRect(laneX, laneY, laneW, laneH);
          for (let i = 1; i < 6; i++) {
            ctx.strokeStyle = th.laneStripe; ctx.lineWidth = 2;
            const lx = laneX + (laneW / 6) * i;
            ctx.beginPath(); ctx.moveTo(lx, laneY); ctx.lineTo(lx, laneY + laneH); ctx.stroke();
          }
          ctx.strokeStyle = th.rail; ctx.lineWidth = 6;
          ctx.strokeRect(laneX, laneY, laneW, laneH);

          // Bumper pillars / sliding gates (neutral grayscale)
          this.bumpers.forEach(bm => {
            const bx = bm.x * w, by = bm.y * h, bw = bm.w * w, bh = bm.h * h;
            ctx.save();
            ctx.translate(bx, by);
            if (bm.hitT > 0) ctx.scale(1.06, 0.92);
            ctx.fillStyle = '#334155'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 8); ctx.fill(); ctx.stroke();
            // White diagonal hazard stripes
            ctx.fillStyle = '#cbd5e1';
            for (let s = -1; s <= 1; s++) ctx.fillRect(s * bw * 0.25 - 6, -bh * 0.35, 12, bh * 0.70);
            ctx.restore();
          });

          const cal = getAnaglyphCal();
          const ballCol = this.swap ? anaglyphBlueColor(cal) : anaglyphRedColor(cal);
          const pinCol = this.swap ? anaglyphRedColor(cal) : anaglyphBlueColor(cal);
          const tScale = [1, 1.0, 0.86, 0.74][typeof getPrecisionTier === 'function' ? getPrecisionTier() : 1] || 1.0;
          const r = Math.min(w, h) * 0.044 * tScale;

          // Wall-bouncing dotted aim preview (ball eye)
          if (this.balls.length === 0) {
            const baseVx = this.aimAngles[this.aimIdx] || 0;
            const paths = this.curKind === 'split'
              ? [baseVx - 0.36, baseVx, baseVx + 0.36]
              : [baseVx];
            paths.forEach((vx, idx) => {
              const pts = this.traceAimPath(this.ballX, 0.72, vx, 1.15);
              ctx.save();
              ctx.strokeStyle = ballCol;
              ctx.lineWidth = this.curKind === 'mega' ? 5.5 : (idx === 1 || paths.length === 1 ? 3.8 : 2.5);
              ctx.setLineDash([10, 10]);
              ctx.beginPath();
              pts.forEach((pt, i) => i ? ctx.lineTo(pt.x * w, pt.y * h) : ctx.moveTo(pt.x * w, pt.y * h));
              ctx.stroke();
              ctx.restore();
            });
          }

          // Pins (pin eye) — supports Armored 2-HP pins with white shield ring!
          this.pins.forEach(p => {
            if (!p.alive && !p.fly) return;
            const px = p.x * w, py = p.y * h;
            ctx.save();
            ctx.globalAlpha = p.fly ? p.alpha : 1;
            ctx.translate(px, py);
            if (p.fly) ctx.rotate(p.rot);
            ctx.fillStyle = pinCol;
            ctx.beginPath(); ctx.ellipse(0, r * 0.22, r * 0.56, r * 0.88, 0, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(0, -r * 0.66, r * 0.38, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(-r * 0.34, -r * 0.30, r * 0.68, r * 0.14);
            ctx.beginPath(); ctx.arc(-r * 0.13, -r * 0.68, r * 0.09, 0, Math.PI * 2); ctx.arc(r * 0.13, -r * 0.68, r * 0.09, 0, Math.PI * 2); ctx.fill();
            if (p.hp >= 2) {
              // Armored helmet crown stripe
              ctx.strokeStyle = pinCol; ctx.lineWidth = 3;
              ctx.beginPath(); ctx.arc(0, -r * 0.66, r * 0.54, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
            }
            ctx.restore();
          });

          // Giant Mecha Pin Boss (pin eye + neutral-grayscale HP bar)
          if (this.boss && this.boss.alive) {
            const bx = this.boss.x * w, by = this.boss.y * h, br = r * 1.45;
            ctx.save();
            ctx.translate(bx, by);
            if (this.boss.hitT > 0) ctx.scale(1.12, 0.88);
            ctx.fillStyle = pinCol;
            ctx.beginPath(); ctx.ellipse(0, br * 0.18, br * 0.68, br * 0.92, 0, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(0, -br * 0.58, br * 0.48, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath();
            ctx.moveTo(-br * 0.42, -br * 0.92); ctx.lineTo(-br * 0.24, -br * 1.24);
            ctx.lineTo(0, -br * 0.98); ctx.lineTo(br * 0.24, -br * 1.24);
            ctx.lineTo(br * 0.42, -br * 0.92); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.roundRect(-br * 0.32, -br * 0.68, br * 0.64, br * 0.20, 4); ctx.fill();
            ctx.fillRect(-br * 0.46, -br * 0.16, br * 0.92, br * 0.14);
            ctx.restore();
            const bw = br * 2.1, bh = 10, hpRatio = this.boss.hp / this.boss.maxHp;
            ctx.fillStyle = '#e2e8f0'; ctx.beginPath(); ctx.roundRect(bx - bw / 2, by - br * 1.48, bw, bh, 5); ctx.fill();
            ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.roundRect(bx - bw / 2, by - br * 1.48, bw * hpRatio, bh, 5); ctx.fill();
            ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(bx - bw / 2, by - br * 1.48, bw, bh, 5); ctx.stroke();
          }

          const drawBall = (bx, by, rad, kind, spin) => {
            ctx.save(); ctx.translate(bx, by);
            ctx.fillStyle = ballCol; ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.fill();
            ctx.rotate(spin); ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#ffffff';
            if (kind === 'mega') {
              ctx.lineWidth = Math.max(3, rad * 0.14);
              ctx.beginPath(); ctx.arc(0, 0, rad * 0.62, 0, Math.PI * 2); ctx.stroke();
              ctx.beginPath(); ctx.arc(0, 0, rad * 0.24, 0, Math.PI * 2); ctx.fill();
            } else if (kind === 'split') {
              ctx.lineWidth = Math.max(2.5, rad * 0.14);
              ctx.beginPath();
              ctx.moveTo(rad * 0.12, -rad * 0.55); ctx.lineTo(-rad * 0.22, 0);
              ctx.lineTo(rad * 0.08, 0); ctx.lineTo(-rad * 0.14, rad * 0.55); ctx.stroke();
            } else {
              ctx.beginPath();
              ctx.arc(-rad * 0.24, -rad * 0.18, rad * 0.14, 0, Math.PI * 2);
              ctx.arc(rad * 0.24, -rad * 0.18, rad * 0.14, 0, Math.PI * 2);
              ctx.arc(0, rad * 0.20, rad * 0.14, 0, Math.PI * 2); ctx.fill();
            }
            ctx.restore();
          };
          if (this.balls.length > 0) this.balls.forEach(b => drawBall(b.x * w, b.y * h, r * b.radScale, b.kind, b.spin));
          else drawBall(this.ballX * w, h * 0.72, r * (this.curKind === 'mega' ? 1.48 : 1.0), this.curKind, Math.sin(t * 2.5) * 0.25);

          // Neutral-grayscale impact FX
          this.fxRings.forEach(rg => {
            ctx.save(); ctx.globalAlpha = 1 - rg.t;
            ctx.strokeStyle = '#334155'; ctx.lineWidth = rg.big ? 5 : 3;
            ctx.beginPath(); ctx.arc(rg.x * w, rg.y * h, r * (0.6 + rg.t * (rg.big ? 3.8 : 2.1)), 0, Math.PI * 2); ctx.stroke();
            ctx.restore();
          });
          this.fxStars.forEach(st => {
            ctx.save(); ctx.globalAlpha = Math.max(0, st.life * 2.2);
            ctx.fillStyle = '#475569'; ctx.beginPath(); ctx.arc(st.x * w, st.y * h, st.sz, 0, Math.PI * 2); ctx.fill(); ctx.restore();
          });

          // === STRICT BOTTOM 3-PART CONTROL DOCK (Neutral Grayscale, Zero Bleed, Real Purpose!) ===
          // 1) Left Slider (0.09..0.55) — aim X smoothly without auto-shooting
          ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.roundRect(w * 0.09, h * 0.82, w * 0.46, h * 0.12, 18); ctx.fill(); ctx.stroke();
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 4; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(w * 0.14, h * 0.88); ctx.lineTo(w * 0.50, h * 0.88); ctx.stroke();
          const u = (this.ballX - 0.24) / 0.52;
          const knobX = w * (0.14 + u * 0.36);
          ctx.fillStyle = this.draggingSlider ? '#0f172a' : '#334155'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(knobX, h * 0.88, h * 0.044, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

          // 2) Middle Bank-Shot Angle Button (0.57..0.72) — cycles ↖ / ↑ / ↗
          ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.roundRect(w * 0.57, h * 0.82, w * 0.15, h * 0.12, 18); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#0f172a'; ctx.font = `900 ${Math.round(h * 0.052)}px sans-serif`;
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(['↖', '↑', '↗'][this.aimIdx], w * 0.645, h * 0.88);

          // 3) Right BIG Launch Button (0.74..0.91) — actual fire trigger!
          ctx.fillStyle = this.balls.length > 0 ? '#64748b' : '#1e293b'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.roundRect(w * 0.74, h * 0.82, w * 0.17, h * 0.12, 18); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#ffffff'; ctx.font = `900 ${Math.round(h * 0.052)}px sans-serif`;
          ctx.fillText('▲', w * 0.825, h * 0.88);

          ctx.restore();
        }
      };

      // === TEMPLATE 11: 'memory' ===
      if (type === 'memory') return {
        cards: [], flipped: [], lockT: 0, previewT: 0, cols: 3, rows: 2, hintPair: [], clearing: false,
        combo: 0, beams: [], particles: [], shards: [],
        // All symbols rendered in unified clinical high-contrast black ink (#0f172a) on pure white (#ffffff)
        // Zero color shortcuts — forces genuine foveal resolution of orientation, gap direction, stripe angle & detail count!
        // Symbol IDs:
        // 0..3: Landolt-C Ring (gap Right, Down, Left, Up)
        // 4..7: Oriented Rocket Silhouette (Up, Right, Down, Left)
        // 8..11: High-Contrast Spatial Grating Disc (0°, 45°, 90°, 135°)
        // 12..13: Crown (3-point vs 5-point)
        // 14..15: Concentric Target (1 ring vs 2 rings)
        // 16..17: Star Count (1 large star vs 3 small stars)
        drawClinicalSymbol(ctx, id, cx, cy, r) {
          ctx.save();
          ctx.translate(cx, cy);
          const ink = '#0f172a';
          ctx.fillStyle = ink;
          ctx.strokeStyle = ink;
          ctx.lineCap = 'butt';
          ctx.lineJoin = 'round';

          if (id >= 0 && id <= 3) {
            // Landolt-C Ring (clinical gap orientation: 0=Right, 1=Down, 2=Left, 3=Up)
            const dir = id * (Math.PI / 2);
            const gapHalf = 0.24 * Math.PI;
            ctx.lineWidth = Math.max(4, r * 0.28);
            ctx.beginPath();
            ctx.arc(0, 0, r * 0.72, dir + gapHalf, dir + Math.PI * 2 - gapHalf);
            ctx.stroke();
          } else if (id >= 4 && id <= 7) {
            // Directional Rocket Silhouette (Up, Right, Down, Left)
            ctx.rotate((id - 4) * (Math.PI / 2));
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.88);
            ctx.quadraticCurveTo(r * 0.44, -r * 0.24, r * 0.34, r * 0.44);
            ctx.lineTo(r * 0.62, r * 0.70); ctx.lineTo(r * 0.26, r * 0.64);
            ctx.lineTo(0, r * 0.86); ctx.lineTo(-r * 0.26, r * 0.64);
            ctx.lineTo(-r * 0.62, r * 0.70); ctx.lineTo(-r * 0.34, r * 0.44);
            ctx.quadraticCurveTo(-r * 0.44, -r * 0.24, 0, -r * 0.88);
            ctx.closePath(); ctx.fill();
            // Crisp white porthole dot for internal detail
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(0, -r * 0.14, r * 0.16, 0, Math.PI * 2); ctx.fill();
          } else if (id >= 8 && id <= 11) {
            // Circular High-Contrast Spatial Grating (0°, 45°, 90°, 135° orientation)
            ctx.save();
            ctx.beginPath(); ctx.arc(0, 0, r * 0.80, 0, Math.PI * 2); ctx.clip();
            ctx.rotate((id - 8) * (Math.PI / 4));
            const stripes = 7;
            const sw = (r * 1.6) / stripes;
            for (let i = -1; i <= stripes; i++) {
              if (i % 2 === 0) ctx.fillRect(-r * 0.85 + i * sw, -r, sw, r * 2);
            }
            ctx.restore();
            ctx.lineWidth = Math.max(2.5, r * 0.08);
            ctx.beginPath(); ctx.arc(0, 0, r * 0.80, 0, Math.PI * 2); ctx.stroke();
          } else if (id === 12 || id === 13) {
            // 3-Point vs 5-Point Crown (fine peak-count discrimination)
            const pts = id === 12 ? 3 : 5;
            ctx.beginPath();
            ctx.moveTo(-r * 0.78, r * 0.54);
            ctx.lineTo(-r * 0.82, -r * 0.38);
            for (let k = 0; k < pts; k++) {
              const px = -r * 0.82 + ((k + 0.5) / pts) * (r * 1.64);
              const vx = -r * 0.82 + ((k + 1) / pts) * (r * 1.64);
              ctx.lineTo(px, -r * 0.68);
              if (k < pts - 1) ctx.lineTo(vx, -r * 0.05);
            }
            ctx.lineTo(r * 0.82, -r * 0.38);
            ctx.lineTo(r * 0.78, r * 0.54);
            ctx.closePath(); ctx.fill();
            // White dot count cue along crown band
            ctx.fillStyle = '#ffffff';
            const dots = id === 12 ? 1 : 3;
            for (let d = 0; d < dots; d++) {
              const dx = dots === 1 ? 0 : (d - 1) * r * 0.42;
              ctx.beginPath(); ctx.arc(dx, r * 0.24, r * 0.11, 0, Math.PI * 2); ctx.fill();
            }
          } else if (id === 14 || id === 15) {
            // Single Thick Ring vs Double Fine Concentric Rings (spatial frequency & ring-count)
            if (id === 14) {
              ctx.lineWidth = Math.max(4, r * 0.24);
              ctx.beginPath(); ctx.arc(0, 0, r * 0.66, 0, Math.PI * 2); ctx.stroke();
              ctx.beginPath(); ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2); ctx.fill();
            } else {
              ctx.lineWidth = Math.max(2.5, r * 0.12);
              ctx.beginPath(); ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2); ctx.stroke();
              ctx.beginPath(); ctx.arc(0, 0, r * 0.44, 0, Math.PI * 2); ctx.stroke();
              ctx.beginPath(); ctx.arc(0, 0, r * 0.14, 0, Math.PI * 2); ctx.fill();
            }
          } else {
            // 1 Large Star vs 3 Small Stars (size & count discrimination)
            if (id === 16) {
              drawStarShape(ctx, 0, 0, r * 0.78, ink);
            } else {
              drawStarShape(ctx, 0, -r * 0.40, r * 0.34, ink);
              drawStarShape(ctx, -r * 0.44, r * 0.34, r * 0.34, ink);
              drawStarShape(ctx, r * 0.44, r * 0.34, r * 0.34, ink);
            }
          }
          ctx.restore();
        },
        loadLevel(lv) {
          const tier = typeof getPrecisionTier === 'function' ? getPrecisionTier() : 1;
          // Curated clinical progression: every level forces real shape/orientation/detail discrimination (zero color cheats!)
          let chosen;
          if (lv === 1) {
            this.cols = 3; this.rows = 2; // 3 pairs: distinct silhouettes in pure black-on-white
            chosen = [0, 4, 16];
          } else if (lv === 2) {
            this.cols = 4; this.rows = 2; // 4 pairs: Landolt-C gap directions + Rocket directions
            chosen = [0, 2, 4, 5];
          } else if (lv === 3) {
            this.cols = 4; this.rows = 3; // 6 pairs: Look-alike detail pairs (Crowns, Rings, Stars)
            chosen = [12, 13, 14, 15, 16, 17];
          } else if (lv === 4) {
            this.cols = 4; this.rows = 3; // 6 pairs: 4-way Landolt-C + 2 Grating orientations
            chosen = [0, 1, 2, 3, 8, 10];
          } else {
            this.cols = 4; this.rows = 4; // 8 pairs: Full clinical mix (4-way Landolt-C + 4-way Gratings or Rockets)
            chosen = lv % 2 === 1 ? [0, 1, 2, 3, 8, 9, 10, 11] : [4, 5, 6, 7, 12, 13, 14, 15];
          }
          const deck = [];
          chosen.forEach(sym => { deck.push(sym, sym); });
          for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
          // Add 2-4 stone-sealed cards on Lv3+ for tactile engagement
          const sealCount = lv >= 3 ? Math.min(4, lv - 1) : 0;
          const sealSet = new Set();
          while (sealSet.size < sealCount && sealSet.size < deck.length) {
            sealSet.add(Math.floor(Math.random() * deck.length));
          }
          this.cards = deck.map((sym, idx) => ({
            sym, open: false, matched: false, flip: 1, targetFlip: 1,
            sealed: sealSet.has(idx), popT: 0, vanishT: 0
          }));
          this.flipped = []; this.lockT = 0; this.hintPair = []; this.clearing = false;
          this.combo = 0; this.beams = []; this.particles = []; this.shards = [];
          this.previewT = tier === 3 ? 1.5 : (tier === 2 ? 1.9 : 2.3);
          const stageName = lv === 1 ? '黑白轮廓热身' : (lv === 2 ? '缺口与方向分辨' : (lv === 3 ? '细微结构辨形' : '视标朝向精细战'));
          host.setLevelMeta(`第 ${lv} 关 · ${stageName}`, 85);
        },
        onHint() {
          if (this.previewT > 0) return;
          const map = new Map();
          for (let i = 0; i < this.cards.length; i++) {
            const c = this.cards[i]; if (c.matched) continue;
            if (map.has(c.sym)) { this.hintPair = [map.get(c.sym), i]; SoundFX.tone(660, 0.1); return; }
            map.set(c.sym, i);
          }
        },
        spawnBurst(x, y, col, n = 14) {
          for (let k = 0; k < n; k++) {
            const a = (k / n) * Math.PI * 2 + Math.random() * 0.25;
            const spd = 90 + Math.random() * 170;
            this.particles.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 60, col: k % 3 === 0 ? '#ffffff' : col, sz: 4 + Math.random() * 4, life: 0.55 });
          }
        },
        update(dt) {
          if (this.previewT > 0) {
            this.previewT = Math.max(0, this.previewT - dt);
            if (this.previewT === 0) {
              this.cards.forEach(c => { if (!c.matched && !c.open) c.targetFlip = 0; });
            }
          }
          if (this.lockT > 0) {
            this.lockT -= dt;
            if (this.lockT <= 0) {
              this.flipped.forEach(i => { if (!this.cards[i].matched) { this.cards[i].open = false; this.cards[i].targetFlip = 0; } });
              this.flipped = [];
            }
          }
          this.cards.forEach(c => {
            const want = (this.previewT > 0 || c.open || c.matched) ? 1 : 0;
            c.targetFlip = want;
            c.flip += (c.targetFlip - c.flip) * Math.min(1, dt * 14);
            if (c.popT > 0) c.popT = Math.max(0, c.popT - dt);
            if (c.matched && c.vanishT > 0) c.vanishT = Math.max(0, c.vanishT - dt);
          });
          this.beams.forEach(b => { b.life -= dt; });
          this.beams = this.beams.filter(b => b.life > 0);
          this.particles.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 380 * dt; p.life -= dt; });
          this.particles = this.particles.filter(p => p.life > 0);
          this.shards.forEach(s => { s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 520 * dt; s.rot += s.vr * dt; s.life -= dt; });
          this.shards = this.shards.filter(s => s.life > 0);
        },
        layout(w, h) {
          const padX = w * 0.09, topY = h * 0.145, botY = h * 0.92;
          const cw = (w - padX * 2) / this.cols, ch = (botY - topY) / this.rows;
          return { padX, topY, cw, ch };
        },
        cardCenter(i, L) {
          const c = i % this.cols, r = Math.floor(i / this.cols);
          return { x: L.padX + (c + 0.5) * L.cw, y: L.topY + (r + 0.5) * L.ch };
        },
        onDown(x, y, w, h) {
          if (this.previewT > 0 || this.lockT > 0 || this.clearing) return;
          const L = this.layout(w, h);
          const c = Math.floor((x - L.padX) / L.cw), r = Math.floor((y - L.topY) / L.ch);
          if (c < 0 || c >= this.cols || r < 0 || r >= this.rows) return;
          const idx = r * this.cols + c;
          const card = this.cards[idx];
          if (!card || card.open || card.matched) return;
          const pt = this.cardCenter(idx, L);
          if (card.sealed) {
            card.sealed = false; card.popT = 0.22;
            SoundFX.tone(320, 0.09);
            for (let k = 0; k < 8; k++) {
              const a = (k / 8) * Math.PI * 2;
              this.shards.push({ x: pt.x, y: pt.y, vx: Math.cos(a) * 150, vy: Math.sin(a) * 130 - 90, rot: 0, vr: (Math.random() - 0.5) * 10, sz: 8 + Math.random() * 6, life: 0.48 });
            }
            return;
          }
          card.open = true; card.popT = 0.18;
          this.flipped.push(idx);
          SoundFX.tone(540 + this.flipped.length * 80, 0.08);
          if (this.flipped.length === 2) {
            const [a, b] = this.flipped;
            const ca = this.cards[a], cb = this.cards[b];
            if (ca.sym === cb.sym) {
              ca.matched = cb.matched = true; ca.popT = cb.popT = 0.16; ca.vanishT = cb.vanishT = 0.38;
              this.flipped = []; this.hintPair = [];
              this.combo++;
              const pa = this.cardCenter(a, L), pb = this.cardCenter(b, L);
              this.beams.push({ x1: pa.x, y1: pa.y, x2: pb.x, y2: pb.y, life: 0.55, maxLife: 0.55, col: '#facc15' });
              this.spawnBurst(pa.x, pa.y, '#34d399', 14);
              this.spawnBurst(pb.x, pb.y, '#34d399', 14);
              host.addStars(3 + Math.min(3, this.combo - 1)); SoundFX.ok();
              if (this.cards.every(k => k.matched)) {
                this.clearing = true;
                SoundFX.levelUp();
                setTimeout(() => host.clearLevel(), 520);
              }
            } else {
              this.combo = 0;
              const tier = typeof getPrecisionTier === 'function' ? getPrecisionTier() : 1;
              this.lockT = tier === 3 ? 0.62 : 0.78;
            }
          }
        },
        onMove() {}, onUp() {},
        render(ctx, w, h, t) {
          const tier = typeof getPrecisionTier === 'function' ? getPrecisionTier() : 1;
          // Tier 3 tightens visual optotype size to 0.68x for genuine foveal acuity training (tap area stays full-size!)
          const optoScale = tier === 3 ? 0.68 : (tier === 2 ? 0.84 : 1.0);
          // Full unobstructed 8-mode dynamic high-contrast CAM grating
          drawGrating(ctx, w, h, t, Math.floor(t / 6), Math.min(1.5, 1 + host.level * 0.05));

          // Top Zero-Reading Progress Bar + Combo Sparks
          const matchedCount = this.cards.filter(c => c.matched).length;
          const prog = this.cards.length ? matchedCount / this.cards.length : 0;
          const bw = Math.min(w * 0.50, 340), bh = 16, bx = (w - bw) / 2, by = h * 0.048;
          ctx.fillStyle = 'rgba(15,23,42,0.88)'; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 8); ctx.fill();
          if (prog > 0) {
            ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.roundRect(bx + 3, by + 3, (bw - 6) * prog, bh - 6, 5); ctx.fill();
          }
          ctx.strokeStyle = this.previewT > 0 ? '#fde047' : '#facc15'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 8); ctx.stroke();
          drawStarShape(ctx, bx + bw + 14, by + bh / 2, 11, '#facc15');
          for (let ci = 0; ci < 4; ci++) {
            ctx.fillStyle = ci < this.combo ? '#facc15' : 'rgba(148,163,184,0.38)';
            ctx.beginPath(); ctx.arc(bx + bw * 0.5 + (ci - 1.5) * 18, by + bh + 11, ci < this.combo ? 5 : 3.5, 0, Math.PI * 2); ctx.fill();
          }

          const L = this.layout(w, h);
          const gap = Math.min(L.cw, L.ch) * 0.11;
          this.cards.forEach((card, i) => {
            if (card.matched && card.vanishT <= 0) return; // Vanished: exposes 8-mode dynamic grating underneath!
            const c = i % this.cols, r = Math.floor(i / this.cols);
            const cx = L.padX + (c + 0.5) * L.cw, cy = L.topY + (r + 0.5) * L.ch;
            const cw = L.cw - gap * 2, ch = L.ch - gap * 2;
            const isHint = this.hintPair.includes(i);
            const scaleX = Math.max(0.06, Math.abs(Math.cos((1 - card.flip) * Math.PI * 0.5)));
            const showFace = card.flip >= 0.5;
            const pop = 1 + Math.sin((card.popT / 0.25) * Math.PI) * 0.08;
            // Smooth 0.38s vanish: 0.12s hold with green glow -> 0.26s shrink & fade out
            const vanishProg = card.matched ? Math.min(1, card.vanishT / 0.26) : 1;

            ctx.save();
            ctx.globalAlpha = vanishProg;
            ctx.translate(cx, cy);
            ctx.scale(scaleX * pop * (0.25 + 0.75 * vanishProg), pop * (0.25 + 0.75 * vanishProg));
            if (showFace) {
              // Pure clinical high-contrast white card face (green-tinted only AFTER matched)
              ctx.fillStyle = card.matched ? 'rgba(220,252,231,0.90)' : '#ffffff';
              ctx.strokeStyle = card.matched ? '#22c55e' : '#0f172a';
              ctx.lineWidth = 3.2;
              ctx.beginPath(); ctx.roundRect(-cw / 2, -ch / 2, cw, ch, 14); ctx.fill(); ctx.stroke();
              const er = Math.min(cw, ch) * 0.34 * optoScale;
              this.drawClinicalSymbol(ctx, card.sym, 0, 0, er);
            } else {
              ctx.fillStyle = '#0f172a';
              ctx.strokeStyle = isHint ? '#facc15' : '#eab308';
              ctx.lineWidth = isHint ? 5.5 : 3.2;
              ctx.beginPath(); ctx.roundRect(-cw / 2, -ch / 2, cw, ch, 14); ctx.fill(); ctx.stroke();
              const cr = Math.min(cw, ch) * 0.20;
              ctx.strokeStyle = 'rgba(250,204,21,0.75)'; ctx.lineWidth = 2.2;
              ctx.beginPath(); ctx.moveTo(0, -cr); ctx.lineTo(cr, 0); ctx.lineTo(0, cr); ctx.lineTo(-cr, 0); ctx.closePath(); ctx.stroke();
              ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(0, 0, cr * 0.28, 0, Math.PI * 2); ctx.fill();
              if (card.sealed) {
                ctx.fillStyle = 'rgba(148,163,184,0.44)';
                ctx.beginPath(); ctx.roundRect(-cw / 2 + 4, -ch / 2 + 4, cw - 8, ch - 8, 11); ctx.fill();
                ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.moveTo(-cw * 0.32, -ch * 0.28); ctx.lineTo(cw * 0.32, ch * 0.28);
                ctx.moveTo(cw * 0.32, -ch * 0.28); ctx.lineTo(-cw * 0.32, ch * 0.28); ctx.stroke();
              }
            }
            ctx.restore();
          });

          // Golden energy beams linking matched pairs
          this.beams.forEach(b => {
            const a = Math.max(0, b.life / b.maxLife);
            ctx.save();
            ctx.globalAlpha = a;
            ctx.strokeStyle = b.col; ctx.lineWidth = 10 * a; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(b.x1, b.y1); ctx.lineTo(b.x2, b.y2); ctx.stroke();
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4 * a;
            ctx.beginPath(); ctx.moveTo(b.x1, b.y1); ctx.lineTo(b.x2, b.y2); ctx.stroke();
            ctx.restore();
          });
          this.shards.forEach(s => {
            ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.rot);
            ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.5;
            ctx.fillRect(-s.sz / 2, -s.sz / 2, s.sz, s.sz * 0.75); ctx.strokeRect(-s.sz / 2, -s.sz / 2, s.sz, s.sz * 0.75);
            ctx.restore();
          });
          this.particles.forEach(p => {
            ctx.fillStyle = p.col; ctx.globalAlpha = Math.max(0, p.life / 0.55);
            ctx.beginPath(); ctx.arc(p.x, p.y, p.sz, 0, Math.PI * 2); ctx.fill();
          });
          ctx.globalAlpha = 1;
        }
      };

      // === TEMPLATE 12: 'trace' ===
      if (type === 'trace') return {
        pts: [], nextIdx: 1, paceFloat: 1.6, dragging: false, offTrackT: 0, boostT: 0, gateBlockT: 0,
        clearing: false, hintT: 0, levelTime: 0, particles: [], shipTier: 0,
        modeNames: [
          '正弦波浪轨', '无限8字轨', '闪电山峰轨', '五角星轨',
          '星际螺旋轨', '爱心光轨', '三叶草轨', '钻石菱环轨',
          '皇冠山脉轨', '双峰过山车', '蝴蝶结轨', '超级六芒星'
        ],
        buildPolyline(verts, ptsPerSeg) {
          const out = [];
          for (let s = 0; s < verts.length - 1; s++) {
            const a = verts[s], b = verts[s + 1];
            for (let j = 0; j < ptsPerSeg; j++) {
              const u = j / ptsPerSeg;
              out.push({ nx: a.x + (b.x - a.x) * u, ny: a.y + (b.y - a.y) * u });
            }
          }
          out.push({ nx: verts[verts.length - 1].x, ny: verts[verts.length - 1].y });
          return out;
        },
        loadLevel(lv) {
          this.pts = []; this.nextIdx = 1; this.paceFloat = 1.6;
          this.dragging = false; this.offTrackT = 0; this.boostT = 0; this.gateBlockT = 0;
          this.clearing = false; this.hintT = 0; this.levelTime = 0; this.particles = [];
          this.shipTier = Math.min(2, Math.floor((lv - 1) / 4));
          const mode = (lv - 1) % 12;
          const cycle = Math.floor((lv - 1) / 12);
          const n = 18 + Math.min(10, Math.floor(lv * 0.8));
          let raw = [];

          if (mode === 0) {
            for (let i = 0; i < n; i++) { const u = i / (n - 1); raw.push({ nx: 0.14 + u * 0.72, ny: 0.54 + Math.sin(u * Math.PI * 2) * 0.25 }); }
          } else if (mode === 1) {
            for (let i = 0; i < n; i++) { const a = (i / (n - 1)) * Math.PI * 2; raw.push({ nx: 0.5 + Math.cos(a) * 0.33, ny: 0.54 + Math.sin(a * 2) * 0.24 }); }
          } else if (mode === 2) {
            const v = [
              { x: 0.14, y: 0.72 }, { x: 0.28, y: 0.26 }, { x: 0.42, y: 0.74 },
              { x: 0.58, y: 0.24 }, { x: 0.72, y: 0.74 }, { x: 0.86, y: 0.30 }
            ];
            raw = this.buildPolyline(v, 4);
          } else if (mode === 3) {
            const v = [];
            for (let k = 0; k <= 5; k++) { const a = -Math.PI / 2 + ((k * 2) % 5) * (Math.PI * 2 / 5); v.push({ x: 0.5 + Math.cos(a) * 0.30, y: 0.55 + Math.sin(a) * 0.31 }); }
            raw = this.buildPolyline(v, 4);
          } else if (mode === 4) {
            for (let i = 0; i < n + 4; i++) { const u = i / (n + 3); const a = u * Math.PI * 3.5; const rr = 0.06 + u * 0.28; raw.push({ nx: 0.5 + Math.cos(a) * rr, ny: 0.54 + Math.sin(a) * rr * 0.88 }); }
          } else if (mode === 5) {
            // Heart Loop
            for (let i = 0; i < n + 4; i++) {
              const t = (i / (n + 3)) * Math.PI * 2;
              const hx = 16 * Math.pow(Math.sin(t), 3) / 16;
              const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16;
              raw.push({ nx: 0.5 + hx * 0.31, ny: 0.52 + hy * 0.29 });
            }
          } else if (mode === 6) {
            // 3-Leaf Clover Rose Curve
            for (let i = 0; i < n + 6; i++) {
              const a = (i / (n + 5)) * Math.PI * 2;
              const rr = 0.08 + 0.24 * Math.abs(Math.sin(1.5 * a));
              raw.push({ nx: 0.5 + Math.cos(a) * rr * 1.08, ny: 0.54 + Math.sin(a) * rr });
            }
          } else if (mode === 7) {
            // Double Diamond Crest
            const v = [
              { x: 0.16, y: 0.54 }, { x: 0.34, y: 0.24 }, { x: 0.50, y: 0.54 },
              { x: 0.66, y: 0.24 }, { x: 0.84, y: 0.54 }, { x: 0.66, y: 0.82 },
              { x: 0.50, y: 0.54 }, { x: 0.34, y: 0.82 }, { x: 0.16, y: 0.54 }
            ];
            raw = this.buildPolyline(v, 3);
          } else if (mode === 8) {
            // Royal Crown
            const v = [
              { x: 0.16, y: 0.76 }, { x: 0.14, y: 0.32 }, { x: 0.32, y: 0.54 },
              { x: 0.50, y: 0.22 }, { x: 0.68, y: 0.54 }, { x: 0.86, y: 0.32 },
              { x: 0.84, y: 0.76 }, { x: 0.16, y: 0.76 }
            ];
            raw = this.buildPolyline(v, 3);
          } else if (mode === 9) {
            // Twin-Peak Roller Coaster
            for (let i = 0; i < n + 4; i++) {
              const u = i / (n + 3);
              const nx = 0.14 + u * 0.72;
              const ny = 0.56 - Math.sin(u * Math.PI * 3) * 0.22 - Math.sin(u * Math.PI) * 0.08;
              raw.push({ nx, ny });
            }
          } else if (mode === 10) {
            // Butterfly Bowtie
            for (let i = 0; i < n + 4; i++) {
              const a = (i / (n + 3)) * Math.PI * 2;
              raw.push({ nx: 0.5 + Math.sin(a) * 0.33, ny: 0.54 + Math.sin(a) * Math.cos(a) * 0.56 });
            }
          } else {
            // Hexagram Star (6-point continuous path)
            const v = [
              { x: 0.50, y: 0.22 }, { x: 0.78, y: 0.70 }, { x: 0.22, y: 0.70 }, { x: 0.50, y: 0.22 },
              { x: 0.50, y: 0.84 }, { x: 0.22, y: 0.36 }, { x: 0.78, y: 0.36 }, { x: 0.50, y: 0.84 }
            ];
            raw = this.buildPolyline(v, 3);
          }

          // Mirror / reverse on cycle >= 1 so Lv13+ stays fresh!
          if (cycle % 2 === 1) raw = raw.map(p => ({ nx: 1 - p.nx, ny: p.ny })).reverse();
          else if (cycle >= 2) raw = raw.reverse();

          const len = raw.length;
          const boostIdx = lv >= 2 ? Math.floor(len * 0.34) : -1;
          const gateIdx = lv >= 3 ? Math.floor(len * 0.62) : -1;
          const bonusIdx = lv >= 4 ? Math.floor(len * 0.82) : -1;
          this.pts = raw.map((p, i) => ({
            nx: p.nx, ny: p.ny, done: i === 0,
            kind: i === boostIdx ? 'boost' : (i === gateIdx ? 'gate' : (i === bonusIdx ? 'bonus' : 'normal'))
          }));
          const extraTag = lv >= 3 ? ' · 绿灯闸门' : (lv >= 2 ? ' · 加速门' : '');
          host.setLevelMeta(`第 ${lv} 关 · ${this.modeNames[mode]}${cycle > 0 ? '镜像' : ''}${extraTag}`, 75);
        },
        isGateOpen() {
          // Gentle 3.3s cycle: 2.2s GREEN (open) + 1.1s RED (closed)
          return (this.levelTime % 3.3) < 2.2;
        },
        onHint() { this.hintT = 2.5; SoundFX.tone(660, 0.1); },
        spawnSpark(x, y, colA = '#facc15', colB = '#38bdf8', cnt = 8) {
          for (let k = 0; k < cnt; k++) {
            const a = (k / cnt) * Math.PI * 2 + Math.random() * 0.3;
            const spd = 95 + Math.random() * 90;
            this.particles.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, col: k % 2 ? colA : colB, sz: 3.5 + Math.random() * 3.5, life: 0.46 });
          }
        },
        update(dt) {
          this.levelTime += dt;
          if (this.hintT > 0) this.hintT = Math.max(0, this.hintT - dt);
          if (this.offTrackT > 0) this.offTrackT = Math.max(0, this.offTrackT - dt);
          if (this.boostT > 0) this.boostT = Math.max(0, this.boostT - dt);
          if (this.gateBlockT > 0) this.gateBlockT = Math.max(0, this.gateBlockT - dt);
          const tier = typeof getPrecisionTier === 'function' ? getPrecisionTier() : 1;
          const baseSpd = tier === 3 ? 3.3 : (tier === 2 ? 2.9 : 2.5);
          const paceSpeed = this.boostT > 0 ? baseSpd * 1.85 : baseSpd;
          const maxLead = Math.min(this.pts.length - 1, this.nextIdx + (this.boostT > 0 ? 2.6 : 1.7));
          if (this.paceFloat < maxLead) {
            this.paceFloat = Math.min(maxLead, this.paceFloat + dt * paceSpeed);
          }
          this.particles.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; });
          this.particles = this.particles.filter(p => p.life > 0);
        },
        tryCollect(x, y, w, h) {
          if (this.clearing || this.nextIdx >= this.pts.length) return;
          if (this.nextIdx > Math.floor(this.paceFloat) + 1) return;
          const tier = typeof getPrecisionTier === 'function' ? getPrecisionTier() : 1;
          const hitRad = Math.min(w, h) * (tier === 3 ? 0.054 : (tier === 2 ? 0.068 : 0.085));
          const target = this.pts[this.nextIdx];
          const tx = target.nx * w, ty = target.ny * h;
          const dist = Math.hypot(x - tx, y - ty);
          if (dist <= hitRad) {
            // Check pulsing barrier gate (wait for GREEN light!)
            if (target.kind === 'gate' && !this.isGateOpen()) {
              if (this.gateBlockT <= 0) {
                this.gateBlockT = 0.45;
                SoundFX.tone(260, 0.10);
              }
              return;
            }
            target.done = true;
            this.nextIdx++;
            this.offTrackT = 0;
            if (target.kind === 'boost') {
              this.boostT = 2.4;
              this.spawnSpark(tx, ty, '#c084fc', '#fde047', 16);
              host.addStars(3); SoundFX.ok();
            } else if (target.kind === 'gate') {
              this.spawnSpark(tx, ty, '#4ade80', '#ffffff', 16);
              host.addStars(3); SoundFX.ok();
            } else if (target.kind === 'bonus') {
              this.spawnSpark(tx, ty, '#facc15', '#fb7185', 18);
              host.addStars(4); SoundFX.ok();
            } else {
              this.spawnSpark(tx, ty);
              host.addStars(1); SoundFX.ok();
            }
            if (this.nextIdx >= this.pts.length) {
              this.clearing = true;
              SoundFX.levelUp();
              setTimeout(() => host.clearLevel(), 360);
            }
          } else if (dist > hitRad * 2.1) {
            this.offTrackT = 0.45;
          }
        },
        onDown(x, y, w, h) { this.dragging = true; this.tryCollect(x, y, w, h); },
        onMove(x, y, w, h) { if (this.dragging) this.tryCollect(x, y, w, h); },
        onUp() { this.dragging = false; },
        render(ctx, w, h, t) {
          const tier = typeof getPrecisionTier === 'function' ? getPrecisionTier() : 1;
          const szScale = tier === 3 ? 0.72 : (tier === 2 ? 0.85 : 1.0);
          // 100% UNOBSTRUCTED 8-mode high-contrast dynamic CAM grating
          drawGrating(ctx, w, h, t, Math.floor(t / 6), Math.min(1.5, 1 + host.level * 0.05));

          // Top Zero-Reading Progress Bar
          const prog = this.pts.length > 1 ? (this.nextIdx - 1) / (this.pts.length - 1) : 0;
          const bw = Math.min(w * 0.50, 340), bh = 16, bx = (w - bw) / 2, by = h * 0.048;
          ctx.fillStyle = 'rgba(15,23,42,0.88)'; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 8); ctx.fill();
          if (prog > 0) {
            ctx.fillStyle = this.boostT > 0 ? '#c084fc' : '#38bdf8';
            ctx.beginPath(); ctx.roundRect(bx + 3, by + 3, (bw - 6) * prog, bh - 6, 5); ctx.fill();
          }
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 8); ctx.stroke();
          drawStarShape(ctx, bx + bw + 14, by + bh / 2, 11, '#facc15');

          // High-contrast double-bordered track rail
          const railW = Math.round(14 * szScale);
          ctx.save();
          ctx.lineCap = 'round'; ctx.lineJoin = 'round';
          ctx.strokeStyle = '#0f172a'; ctx.lineWidth = railW + 8;
          ctx.beginPath(); this.pts.forEach((p, i) => i ? ctx.lineTo(p.nx * w, p.ny * h) : ctx.moveTo(p.nx * w, p.ny * h)); ctx.stroke();
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = railW;
          ctx.beginPath(); this.pts.forEach((p, i) => i ? ctx.lineTo(p.nx * w, p.ny * h) : ctx.moveTo(p.nx * w, p.ny * h)); ctx.stroke();
          ctx.strokeStyle = this.boostT > 0 ? '#c084fc' : '#0ea5e9'; ctx.lineWidth = railW;
          ctx.beginPath(); for (let i = 0; i < this.nextIdx; i++) { const p = this.pts[i]; i ? ctx.lineTo(p.nx * w, p.ny * h) : ctx.moveTo(p.nx * w, p.ny * h); } ctx.stroke();
          ctx.restore();

          // Precision Star Beads + Special Interactive Nodes (Boost Gate, Pulsing Green/Red Gate, Bonus Star!)
          const r = Math.min(w, h) * 0.025 * szScale;
          const gateOpen = this.isGateOpen();
          this.pts.forEach((p, i) => {
            const isNext = i === this.nextIdx;
            const px = p.nx * w, py = p.ny * h;
            if (!p.done && p.kind === 'boost') {
              // Purple-Gold Boost Gate ring
              ctx.strokeStyle = '#c084fc'; ctx.lineWidth = 5;
              ctx.beginPath(); ctx.arc(px, py, r * (1.85 + 0.18 * Math.sin(t * 9)), 0, Math.PI * 2); ctx.stroke();
              ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
              ctx.beginPath(); ctx.arc(px, py, r * 1.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            } else if (!p.done && p.kind === 'gate') {
              // Pulsing Traffic Barrier Gate (Green = Go, Red = Wait!)
              ctx.fillStyle = gateOpen ? '#22c55e' : '#ef4444';
              ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3.5;
              ctx.beginPath(); ctx.arc(px, py, r * 1.55, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
              ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.5;
              if (gateOpen) {
                // Crisp open checkmark / ring
                ctx.beginPath(); ctx.arc(px, py, r * 0.78, 0, Math.PI * 2); ctx.stroke();
              } else {
                // Crisp stop bar
                ctx.beginPath(); ctx.moveTo(px - r * 0.8, py); ctx.lineTo(px + r * 0.8, py); ctx.stroke();
              }
            } else if (!p.done && p.kind === 'bonus') {
              drawStarShape(ctx, px, py, r * (1.85 + 0.2 * Math.sin(t * 8)), '#facc15');
            } else {
              ctx.fillStyle = p.done ? '#38bdf8' : (isNext ? '#facc15' : '#fef08a');
              ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
              ctx.beginPath(); ctx.arc(px, py, isNext ? r * (1.28 + 0.2 * Math.sin(t * 7)) : r * 0.86, 0, Math.PI * 2);
              ctx.fill(); ctx.stroke();
            }
            if (isNext) {
              ctx.strokeStyle = this.gateBlockT > 0 ? '#ef4444' : (this.offTrackT > 0 ? '#f97316' : '#facc15');
              ctx.lineWidth = (this.offTrackT > 0 || this.gateBlockT > 0) ? 4.5 : 3.5;
              ctx.beginPath(); ctx.arc(px, py, r * (2.0 + 0.32 * Math.sin(t * 7)), 0, Math.PI * 2); ctx.stroke();
            }
          });

          // Smooth-Pursuit Golden Pacer Ring
          const pi = Math.min(this.pts.length - 1, Math.floor(this.paceFloat));
          const pi2 = Math.min(this.pts.length - 1, pi + 1);
          const frac = this.paceFloat - pi;
          const pacerX = (this.pts[pi].nx + (this.pts[pi2].nx - this.pts[pi].nx) * frac) * w;
          const pacerY = (this.pts[pi].ny + (this.pts[pi2].ny - this.pts[pi].ny) * frac) * h;
          if (!this.clearing) {
            ctx.strokeStyle = this.boostT > 0 ? '#c084fc' : '#fde047'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(pacerX, pacerY, r * 1.48, 0, Math.PI * 2); ctx.stroke();
          }

          // 3-Tier Upgrading Vector Armor Star-Glider (Lv1-4 Flame Red -> Lv5-8 Ice Cyan -> Lv9+ Emperor Gold!)
          const curIdx = Math.max(0, this.nextIdx - 1);
          const cur = this.pts[curIdx];
          const nxt = this.pts[Math.min(this.pts.length - 1, curIdx + 1)];
          const ang = Math.atan2((nxt.ny - cur.ny) * h, (nxt.nx - cur.nx) * w);
          const gx = cur.nx * w, gy = cur.ny * h, gr = r * 1.95;
          const shipCols = ['#f97316', '#0ea5e9', '#eab308'];
          ctx.save();
          ctx.translate(gx, gy); ctx.rotate(ang);
          ctx.fillStyle = shipCols[this.shipTier]; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(gr * 1.05, 0); ctx.lineTo(-gr * 0.72, -gr * 0.78);
          ctx.lineTo(-gr * 0.32, 0); ctx.lineTo(-gr * 0.72, gr * 0.78);
          ctx.closePath(); ctx.fill(); ctx.stroke();
          if (this.shipTier >= 1) {
            // Twin side wing pods for upgraded ships
            ctx.fillStyle = this.shipTier === 2 ? '#fef08a' : '#7dd3fc';
            ctx.beginPath(); ctx.arc(-gr * 0.35, -gr * 0.42, gr * 0.22, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(-gr * 0.35, gr * 0.42, gr * 0.22, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(gr * 0.14, 0, gr * 0.26, 0, Math.PI * 2); ctx.fill();
          ctx.restore();

          // Sparkle particles
          this.particles.forEach(p => {
            ctx.fillStyle = p.col; ctx.globalAlpha = Math.max(0, p.life / 0.46);
            ctx.beginPath(); ctx.arc(p.x, p.y, p.sz, 0, Math.PI * 2); ctx.fill();
          });
          ctx.globalAlpha = 1;
        }
      };

      // === TEMPLATE 13: 'claw' ===
      if (type === 'claw') return {
        clawX: 0.5, clawY: 0.17, targetY: 0.68, state: 'idle', grabbed: null, prizes: [],
        dragging: false, swap: false, clearing: false, beltSpeed: 0, bumper: null, levelT: 0, sparks: [],
        loadLevel(lv) {
          this.swap = (lv % 2 === 0);
          this.clawX = 0.5; this.clawY = 0.17; this.targetY = 0.68;
          this.state = 'idle'; this.grabbed = null; this.clearing = false; this.dragging = false;
          this.levelT = 0; this.sparks = [];
          // Lv2+ activates gentle moving neutral-gray conveyor belt!
          this.beltSpeed = lv >= 2 ? (0.045 + Math.min(0.040, (lv - 2) * 0.010)) * (lv % 2 === 0 ? -1 : 1) : 0;
          // Lv4+ activates patrolling neutral-gray mid-air bumper shield!
          this.bumper = lv >= 4 ? { x: 0.5, y: 0.40, w: 0.14, dir: 1, spd: 0.16 + Math.min(0.10, (lv - 4) * 0.025) } : null;

          const cnt = Math.min(6, 3 + Math.floor(lv / 2));
          const twoTier = lv >= 3;
          this.prizes = Array.from({ length: cnt }, (_, i) => {
            const upper = twoTier && (i % 2 === 1);
            const isGift = lv >= 3 && i === 0;
            const isArmored = lv >= 5 && i === cnt - 1;
            return {
              x: 0.22 + (i + 0.5) * (0.56 / cnt),
              y: upper ? 0.54 : 0.68,
              hp: isArmored ? 2 : 1,
              maxHp: isArmored ? 2 : 1,
              kind: isGift ? 'gift' : (isArmored ? 'armored' : 'capsule'),
              alive: true, upper
            };
          });
          const modeLabel = lv >= 4 ? '挡板+传送带' : (lv >= 3 ? '双层+星礼盒' : (lv >= 2 ? '动态传送带' : '静态热身'));
          host.setLevelMeta(`第 ${lv} 关 · ${this.swap ? '蓝爪红蛋' : '红爪蓝蛋'} · ${modeLabel}`, 75);
        },
        onHint() {
          const p = this.prizes.find(k => k.alive);
          if (p && this.state === 'idle') this.clawX = Math.max(0.18, Math.min(0.82, p.x));
          SoundFX.tone(660, 0.1);
        },
        dropClaw() {
          if (this.state !== 'idle' || this.clearing) return;
          this.state = 'down'; SoundFX.tone(480, 0.1);
        },
        spawnGraySpark(x, y, n = 10) {
          for (let k = 0; k < n; k++) {
            const a = (k / n) * Math.PI * 2;
            this.sparks.push({ x, y, vx: Math.cos(a) * 0.22, vy: Math.sin(a) * 0.22, life: 0.36 });
          }
        },
        update(dt) {
          this.levelT += dt;
          // Move conveyor-belt prizes smoothly (wrapping softly inside cabinet walls)
          if (this.beltSpeed !== 0) {
            this.prizes.forEach(p => {
              if (!p.alive) return;
              const spd = p.upper ? -this.beltSpeed * 0.85 : this.beltSpeed;
              p.x += spd * dt;
              if (p.x > 0.82) p.x = 0.18;
              if (p.x < 0.18) p.x = 0.82;
            });
          }
          // Move mid-air patrolling neutral-gray bumper
          if (this.bumper) {
            this.bumper.x += this.bumper.dir * this.bumper.spd * dt;
            if (this.bumper.x > 0.74) { this.bumper.x = 0.74; this.bumper.dir = -1; }
            if (this.bumper.x < 0.26) { this.bumper.x = 0.26; this.bumper.dir = 1; }
          }
          this.sparks.forEach(s => { s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt; });
          this.sparks = this.sparks.filter(s => s.life > 0);

          if (this.clearing) return;
          const tier = typeof getPrecisionTier === 'function' ? getPrecisionTier() : 1;
          const grabTol = tier === 3 ? 0.050 : (tier === 2 ? 0.064 : 0.082);

          if (this.state === 'down') {
            this.clawY += 1.05 * dt;
            // Check neutral-gray mid-air bumper collision (gentle bounce back up!)
            if (this.bumper && Math.abs(this.clawY - this.bumper.y) < 0.032 && Math.abs(this.clawX - this.bumper.x) < this.bumper.w * 0.56) {
              this.spawnGraySpark(this.clawX, this.clawY, 8); SoundFX.tone(240, 0.12);
              this.state = 'up';
              return;
            }
            // Check hitting any alive prize at matching height
            const hit = this.prizes.find(p => p.alive && Math.abs(p.y - this.clawY) < 0.045 && Math.abs(p.x - this.clawX) <= grabTol);
            if (hit) {
              if (hit.hp > 1) {
                hit.hp--;
                this.spawnGraySpark(hit.x, hit.y, 10); SoundFX.tone(380, 0.11);
                this.state = 'up';
                return;
              }
              this.grabbed = hit; hit.alive = false;
              host.addStars(hit.kind === 'gift' ? 6 : (hit.kind === 'armored' ? 5 : 4));
              this.spawnGraySpark(hit.x, hit.y, 12); SoundFX.ok();
              this.state = 'up';
              return;
            }
            if (this.clawY >= 0.70) {
              SoundFX.tone(290, 0.10);
              this.state = 'up';
            }
          } else if (this.state === 'up') {
            this.clawY -= 1.10 * dt;
            if (this.clawY <= 0.17) {
              this.clawY = 0.17; this.state = 'idle'; this.grabbed = null;
              if (this.prizes.every(p => !p.alive)) {
                this.clearing = true;
                SoundFX.levelUp();
                setTimeout(() => host.clearLevel(), 300);
              }
            }
          }
        },
        onDown(x, y, w, h) {
          if (this.state !== 'idle' || this.clearing) return;
          // STRICT NON-OCCLUDING BOTTOM DOCK ONLY (y >= h * 0.78): ignore touches inside upper glass cabinet!
          if (y < h * 0.78) return;
          if (x >= w * 0.74) { this.dropClaw(); return; }
          this.dragging = true;
          this.clawX = Math.max(0.18, Math.min(0.82, (x - w * 0.16) / (w * 0.50) * 0.64 + 0.18));
        },
        onMove(x, y, w, h) {
          if (!this.dragging || this.state !== 'idle') return;
          this.clawX = Math.max(0.18, Math.min(0.82, (x - w * 0.16) / (w * 0.50) * 0.64 + 0.18));
        },
        onUp() { this.dragging = false; },
        render(ctx, w, h, t) {
          const tier = typeof getPrecisionTier === 'function' ? getPrecisionTier() : 1;
          const pScale = tier === 3 ? 0.78 : (tier === 2 ? 0.88 : 1.0);
          // 100% Pure #ffffff white + strictly neutral grayscale cabinet (ZERO chromatic bleed!)
          ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 4;
          ctx.strokeRect(w * 0.12, h * 0.08, w * 0.76, h * 0.68);
          // Top gantry bar + bottom shelf
          ctx.fillStyle = '#e2e8f0'; ctx.fillRect(w * 0.12, h * 0.08, w * 0.76, h * 0.05);
          ctx.fillStyle = '#cbd5e1'; ctx.fillRect(w * 0.12, h * 0.71, w * 0.76, h * 0.05);
          // Moving belt chevron marks (neutral grayscale)
          if (this.beltSpeed !== 0) {
            ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.5;
            const shift = ((t * this.beltSpeed * 2.2) % 1 + 1) % 1;
            for (let k = 0; k < 10; k++) {
              const bx = w * (0.14 + ((k / 10 + shift) % 1) * 0.72);
              ctx.beginPath(); ctx.moveTo(bx, h * 0.72); ctx.lineTo(bx + 6, h * 0.75); ctx.stroke();
            }
          }
          // Upper shelf rail if two-tier level
          if (this.prizes.some(p => p.upper)) {
            ctx.fillStyle = '#e2e8f0'; ctx.fillRect(w * 0.15, h * 0.57, w * 0.70, h * 0.025);
          }
          // Mid-air patrolling neutral-gray bumper shield (Lv4+)
          if (this.bumper) {
            const bx = this.bumper.x * w, by = this.bumper.y * h, bw = this.bumper.w * w, bh = h * 0.036;
            ctx.fillStyle = '#475569'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.roundRect(bx - bw / 2, by - bh / 2, bw, bh, 8); ctx.fill(); ctx.stroke();
          }

          const cal = getAnaglyphCal();
          const clawCol = this.swap ? anaglyphBlueColor(cal) : anaglyphRedColor(cal);
          const prizeCol = this.swap ? anaglyphRedColor(cal) : anaglyphBlueColor(cal);
          const r = Math.min(w, h) * 0.044 * pScale;
          const cx = this.clawX * w, cy = this.clawY * h;

          // Precision-tier scaled aiming guideline (Tier 3 shows ONLY short claw-tip crosshair to force true red-blue alignment!)
          ctx.save(); ctx.strokeStyle = clawCol; ctx.lineWidth = 2.5; ctx.setLineDash([7, 7]);
          const guideEnd = tier === 3 ? (cy + h * 0.08) : (tier === 2 ? (cy + h * 0.24) : h * 0.71);
          ctx.beginPath(); ctx.moveTo(cx, cy + r * 0.4); ctx.lineTo(cx, guideEnd); ctx.stroke(); ctx.restore();

          // Rope + Mechanical Claw (claw eye)
          ctx.strokeStyle = clawCol; ctx.lineWidth = 4.5;
          ctx.beginPath(); ctx.moveTo(cx, h * 0.13); ctx.lineTo(cx, cy); ctx.stroke();
          ctx.fillStyle = clawCol;
          ctx.beginPath(); ctx.roundRect(cx - r * 0.45, cy - r * 0.35, r * 0.90, r * 0.40, 5); ctx.fill();
          const spread = this.grabbed ? 0.58 : 0.92;
          ctx.beginPath();
          ctx.moveTo(cx - r * spread, cy + r * 0.80); ctx.lineTo(cx - r * 0.55, cy);
          ctx.lineTo(cx + r * 0.55, cy); ctx.lineTo(cx + r * spread, cy + r * 0.80);
          ctx.stroke();

          // Helper to draw a prize in prizeCol (zero-bleed monochrome tint!)
          const drawPrize = (px, py, p) => {
            ctx.fillStyle = prizeCol;
            if (p.kind === 'gift') {
              // Square ribbon star gift box (+6 stars!)
              ctx.beginPath(); ctx.roundRect(px - r * 0.78, py - r * 0.78, r * 1.56, r * 1.56, 6); ctx.fill();
              ctx.fillStyle = '#ffffff';
              ctx.fillRect(px - r * 0.78, py - 3, r * 1.56, 6);
              ctx.fillRect(px - 3, py - r * 0.78, 6, r * 1.56);
            } else {
              // Round gacha capsule
              ctx.beginPath(); ctx.arc(px, py, r * 0.80, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = '#ffffff'; ctx.fillRect(px - r * 0.78, py - 2.5, r * 1.56, 5);
              ctx.beginPath(); ctx.arc(px, py, r * 0.22, 0, Math.PI * 2); ctx.fill();
              if (p.hp > 1) {
                // Outer armor ring (requires 2 grabs!)
                ctx.strokeStyle = prizeCol; ctx.lineWidth = 3.5;
                ctx.beginPath(); ctx.arc(px, py, r * 1.08, 0, Math.PI * 2); ctx.stroke();
              }
            }
          };

          if (this.grabbed) drawPrize(cx, cy + r * 0.65, this.grabbed);
          this.prizes.forEach(p => { if (p.alive) drawPrize(p.x * w, p.y * h, p); });
          // Neutral-grayscale grab/bounce spark feedback (zero chromatic bleed)
          this.sparks.forEach(sp => {
            ctx.fillStyle = `rgba(71,85,105,${Math.max(0, Math.min(1, sp.life / 0.36)).toFixed(2)})`;
            ctx.beginPath(); ctx.arc(sp.x * w, sp.y * h, Math.max(2.5, r * 0.14), 0, Math.PI * 2); ctx.fill();
          });

          // Strict Non-Occluding Bottom Control Dock (pure neutral grayscale!)
          ctx.fillStyle = '#f1f5f9'; ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.roundRect(w * 0.12, h * 0.81, w * 0.58, h * 0.13, 18); ctx.fill(); ctx.stroke();
          // Slider knob mapped cleanly to clawX
          const knobX = w * (0.16 + ((this.clawX - 0.18) / 0.64) * 0.50);
          ctx.fillStyle = '#475569'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(knobX, h * 0.875, h * 0.045, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          // Big Drop-Claw Button on right
          ctx.fillStyle = this.state === 'idle' ? '#334155' : '#94a3b8';
          ctx.beginPath(); ctx.roundRect(w * 0.74, h * 0.81, w * 0.16, h * 0.13, 18); ctx.fill();
          ctx.fillStyle = '#ffffff'; ctx.font = `900 ${Math.round(h * 0.05)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('▼', w * 0.82, h * 0.875);
        }
      };

      // === TEMPLATE 14: 'slice' ===
      if (type === 'slice') return {
        fruits: [], halves: [], trail: [], particles: [], score: 0, goal: 12,
        spawnT: 0.3, slicing: false, clearing: false, slowT: 0, flashRed: 0, prevX: null, prevY: null,
        comboCount: 0, comboTimer: 0, comboMsg: '',
        loadLevel(lv) {
          this.fruits = []; this.halves = []; this.trail = []; this.particles = [];
          this.score = 0; this.goal = 10 + Math.min(10, lv * 2);
          this.spawnT = 0.25; this.slicing = false; this.clearing = false; this.prevX = null; this.prevY = null;
          this.slowT = 0; this.flashRed = 0; this.comboCount = 0; this.comboTimer = 0; this.comboMsg = '';
          const tag = lv >= 5 ? '连斩浪潮' : (lv >= 4 ? '冰晶慢镜' : (lv >= 3 ? '双刀装甲果' : (lv >= 2 ? '避炸弹辨认' : '高对比热身')));
          host.setLevelMeta(`第 ${lv} 关 · ${tag}`, 70);
        },
        onHint() {
          this.fruits.push({ x: 0.5, y: 0.90, vx: 0, vy: -1.02, r: 0.058, kind: 'crystal', hp: 1, rot: 0, vrot: 2, alive: true });
          SoundFX.tone(660, 0.1);
        },
        spawnWave(lv) {
          const tier = typeof getPrecisionTier === 'function' ? getPrecisionTier() : 1;
          const rScale = tier === 3 ? 0.78 : (tier === 2 ? 0.89 : 1.0);
          const count = (lv >= 5 && Math.random() < 0.45) ? 3 : ((lv >= 2 && Math.random() < 0.5) ? 2 : 1);
          const fruitKinds = ['watermelon', 'pineapple', 'strawberry', 'apple', 'crystal'];
          for (let i = 0; i < count; i++) {
            if (this.fruits.length >= 6) break;
            const left = Math.random() < 0.5;
            const roll = Math.random();
            let kind = fruitKinds[Math.floor(Math.random() * fruitKinds.length)];
            let hp = 1;
            const bombChance = lv >= 2 ? Math.min(0.28, 0.14 + (lv - 2) * 0.03 + (tier === 3 ? 0.04 : 0)) : 0;
            if (roll < bombChance) {
              kind = 'bomb';
            } else if (lv >= 4 && roll < bombChance + 0.14) {
              kind = 'ice';
            } else if (lv >= 3 && roll < bombChance + 0.30) {
              kind = 'coconut'; hp = 2;
            }
            this.fruits.push({
              x: left ? 0.18 + Math.random() * 0.26 : 0.56 + Math.random() * 0.26,
              y: 0.96 + i * 0.06,
              vx: (left ? 1 : -1) * (0.10 + Math.random() * 0.16),
              vy: -(0.96 + Math.random() * 0.20),
              r: 0.056 * rScale,
              kind, hp, hitCd: 0, rot: Math.random() * 6, vrot: (Math.random() - 0.5) * 3.5, alive: true
            });
          }
        },
        update(dt) {
          if (this.clearing) return;
          if (this.flashRed > 0) this.flashRed = Math.max(0, this.flashRed - dt);
          if (this.comboTimer > 0) {
            this.comboTimer -= dt;
            if (this.comboTimer <= 0) { this.comboCount = 0; this.comboMsg = ''; }
          }
          const timeScale = this.slowT > 0 ? 0.46 : 1.0;
          if (this.slowT > 0) this.slowT = Math.max(0, this.slowT - dt);
          const effDt = dt * timeScale;

          this.spawnT -= effDt;
          if (this.spawnT <= 0 && this.fruits.length < 5) {
            this.spawnWave(host.level);
            this.spawnT = Math.max(0.62, 1.18 - host.level * 0.05);
          }
          this.fruits.forEach(f => { f.x += f.vx * effDt; f.y += f.vy * effDt; f.vy += 1.00 * effDt; f.rot += f.vrot * effDt; if (f.hitCd > 0) f.hitCd = Math.max(0, f.hitCd - dt); });
          this.fruits = this.fruits.filter(f => f.alive && f.y < 1.14);
          this.halves.forEach(h => { h.x += h.vx * effDt; h.y += h.vy * effDt; h.vy += 1.25 * effDt; h.rot += h.vrot * effDt; h.life -= dt; });
          this.halves = this.halves.filter(h => h.life > 0);
          this.trail.forEach(pt => pt.life -= dt);
          this.trail = this.trail.filter(pt => pt.life > 0);
          this.particles.forEach(p => { p.x += p.vx * effDt; p.y += p.vy * effDt; p.vy += 0.9 * effDt; p.life -= dt; });
          this.particles = this.particles.filter(p => p.life > 0);
        },
        spawnSplash(x, y, col, n = 10) {
          for (let k = 0; k < n; k++) {
            const a = (k / n) * Math.PI * 2;
            this.particles.push({ x, y, vx: Math.cos(a) * 0.34, vy: Math.sin(a) * 0.34, col, life: 0.45 });
          }
        },
        distPointToSeg(px, py, x1, y1, x2, y2) {
          const dx = x2 - x1, dy = y2 - y1;
          const len2 = dx * dx + dy * dy;
          if (len2 <= 1e-6) return Math.hypot(px - x1, py - y1);
          const u = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len2));
          return Math.hypot(px - (x1 + u * dx), py - (y1 + u * dy));
        },
        checkSlice(x, y, w, h) {
          const x1 = this.prevX === null ? x : this.prevX;
          const y1 = this.prevY === null ? y : this.prevY;
          this.prevX = x; this.prevY = y;
          this.trail.push({ x, y, life: 0.18 });
          const tier = typeof getPrecisionTier === 'function' ? getPrecisionTier() : 1;
          const hitMul = tier === 3 ? 1.06 : (tier === 2 ? 1.18 : 1.32);
          const s = Math.min(w, h);

          for (const f of this.fruits) {
            if (!f.alive || f.hitCd > 0) continue;
            const fx = f.x * w, fy = f.y * h;
            const pxR = f.r * s * (f.kind === 'bomb' ? 0.92 : hitMul);
            if (this.distPointToSeg(fx, fy, x1, y1, x, y) <= pxR) {
              if (f.kind === 'bomb') {
                f.alive = false;
                this.score = Math.max(0, this.score - 2);
                this.flashRed = 0.38;
                this.comboCount = 0; this.comboMsg = '避开刺刺炸弹！'; this.comboTimer = 0.9;
                this.spawnSplash(f.x, f.y, '#1e293b', 14);
                SoundFX.wrong();
                continue;
              }
              if (f.hp > 1) {
                f.hp--; f.hitCd = 0.28; f.vy = Math.min(f.vy, -0.45);
                this.spawnSplash(f.x, f.y, '#fef08a', 8);
                SoundFX.tone(420, 0.09);
                continue;
              }
              f.alive = false;
              const pts = f.kind === 'crystal' ? 2 : 1;
              this.score = Math.min(this.goal, this.score + pts);
              this.comboCount++; this.comboTimer = 0.65;
              if (this.comboCount >= 3) {
                this.comboMsg = `${this.comboCount} 连斩！+3★`;
                host.addStars(3);
              }
              if (f.kind === 'ice') {
                this.slowT = 3.2;
                this.comboMsg = '冰晶慢动作！'; this.comboTimer = 1.1;
              }
              host.addStars(f.kind === 'crystal' ? 4 : (f.kind === 'coconut' ? 4 : 2));
              SoundFX.ok();
              const colMap = { watermelon: '#ef4444', pineapple: '#facc15', strawberry: '#f43f5e', apple: '#22c55e', crystal: '#38bdf8', coconut: '#a16207', ice: '#7dd3fc' };
              const c = colMap[f.kind] || '#facc15';
              this.halves.push({ x: f.x, y: f.y, vx: f.vx - 0.16, vy: f.vy - 0.10, r: f.r, kind: f.kind, col: c, side: -1, rot: f.rot, vrot: -4.2, life: 0.72 });
              this.halves.push({ x: f.x, y: f.y, vx: f.vx + 0.16, vy: f.vy - 0.10, r: f.r, kind: f.kind, col: c, side: 1, rot: f.rot, vrot: 4.2, life: 0.72 });
              this.spawnSplash(f.x, f.y, c, 10);
              if (this.score >= this.goal) {
                this.clearing = true; SoundFX.levelUp();
                setTimeout(() => host.clearLevel(), 300);
              }
            }
          }
        },
        onDown(x, y, w, h) { this.slicing = true; this.prevX = x; this.prevY = y; this.checkSlice(x, y, w, h); },
        onMove(x, y, w, h) { if (this.slicing) this.checkSlice(x, y, w, h); },
        onUp() { this.slicing = false; this.prevX = null; this.prevY = null; },
        drawTarget(ctx, px, py, r, f) {
          ctx.save(); ctx.translate(px, py); ctx.rotate(f.rot || 0);
          if (f.kind === 'bomb') {
            // High-contrast spiked black-red bomb (must NOT slice!)
            ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 3.5;
            ctx.beginPath();
            for (let k = 0; k < 16; k++) {
              const a = (k / 16) * Math.PI * 2;
              const rad = k % 2 === 0 ? r * 1.12 : r * 0.78;
              k === 0 ? ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad) : ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
            }
            ctx.closePath(); ctx.fill(); ctx.stroke();
            // Red X warning mark
            ctx.strokeStyle = '#ef4444'; ctx.lineWidth = Math.max(3, r * 0.16); ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(-r * 0.34, -r * 0.34); ctx.lineTo(r * 0.34, r * 0.34);
            ctx.moveTo(r * 0.34, -r * 0.34); ctx.lineTo(-r * 0.34, r * 0.34); ctx.stroke();
          } else if (f.kind === 'watermelon') {
            ctx.fillStyle = '#15803d'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#0f172a';
            for (let s = 0; s < 5; s++) { const a = (s / 5) * Math.PI * 2; ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.42, Math.sin(a) * r * 0.42, r * 0.08, 0, Math.PI * 2); ctx.fill(); }
          } else if (f.kind === 'pineapple') {
            ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.ellipse(0, r * 0.08, r * 0.80, r * 0.92, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#16a34a';
            ctx.beginPath(); ctx.moveTo(0, -r * 1.15); ctx.lineTo(-r * 0.38, -r * 0.68); ctx.lineTo(r * 0.38, -r * 0.68); ctx.closePath(); ctx.fill();
            ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(-r * 0.4, -r * 0.3); ctx.lineTo(r * 0.4, r * 0.5); ctx.moveTo(r * 0.4, -r * 0.3); ctx.lineTo(-r * 0.4, r * 0.5); ctx.stroke();
          } else if (f.kind === 'strawberry') {
            ctx.fillStyle = '#f43f5e'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.moveTo(0, r); ctx.quadraticCurveTo(r * 1.05, 0, r * 0.62, -r * 0.62); ctx.quadraticCurveTo(0, -r * 0.92, -r * 0.62, -r * 0.62); ctx.quadraticCurveTo(-r * 1.05, 0, 0, r); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#fef08a';
            [[-0.25, -0.1], [0.25, -0.1], [0, 0.32]].forEach(([sx, sy]) => { ctx.beginPath(); ctx.arc(sx * r, sy * r, r * 0.09, 0, Math.PI * 2); ctx.fill(); });
          } else if (f.kind === 'apple') {
            ctx.fillStyle = '#22c55e'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.arc(0, r * 0.05, r * 0.88, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ffffff'; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.arc(-r * 0.28, -r * 0.22, r * 0.24, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
          } else if (f.kind === 'crystal') {
            ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.moveTo(0, -r * 1.05); ctx.lineTo(r * 0.85, 0); ctx.lineTo(0, r * 1.05); ctx.lineTo(-r * 0.85, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
            drawStarShape(ctx, 0, 0, r * 0.42, '#fef08a');
          } else if (f.kind === 'ice') {
            ctx.fillStyle = '#7dd3fc'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
            for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.65, Math.sin(a) * r * 0.65); ctx.lineTo(-Math.cos(a) * r * 0.65, -Math.sin(a) * r * 0.65); ctx.stroke(); }
          } else {
            // Armored coconut (hp === 2 shows golden armor ring!)
            ctx.fillStyle = '#92400e'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#fef9c3'; ctx.beginPath(); ctx.arc(0, 0, r * 0.56, 0, Math.PI * 2); ctx.fill();
            if (f.hp > 1) {
              ctx.strokeStyle = '#facc15'; ctx.lineWidth = 4.5;
              ctx.beginPath(); ctx.arc(0, 0, r * 1.14, 0, Math.PI * 2); ctx.stroke();
            }
          }
          ctx.restore();
        },
        render(ctx, w, h, t) {
          // 100% Unobstructed 8-Mode Dynamic High-Contrast CAM Grating
          drawGrating(ctx, w, h, t, Math.floor(t / 6), Math.min(1.5, 1 + host.level * 0.05));

          // Slow-motion frost border cue
          if (this.slowT > 0) {
            ctx.strokeStyle = 'rgba(125,211,252,0.75)'; ctx.lineWidth = 10;
            ctx.strokeRect(5, 5, w - 10, h - 10);
          }
          // Brief red edge flash if bomb sliced
          if (this.flashRed > 0) {
            ctx.strokeStyle = `rgba(239,68,68,${(this.flashRed / 0.38).toFixed(2)})`; ctx.lineWidth = 14;
            ctx.strokeRect(7, 7, w - 14, h - 14);
          }

          // Top Energy Bar
          const bw = Math.min(w * 0.56, 360), bh = 16, bx = (w - bw) / 2, by = h * 0.055;
          ctx.fillStyle = 'rgba(15,23,42,0.85)'; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 8); ctx.fill();
          ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.roundRect(bx + 2, by + 2, (bw - 4) * (this.score / this.goal), bh - 4, 6); ctx.fill();
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 8); ctx.stroke();

          const s = Math.min(w, h);
          // Sliced flying halves
          this.halves.forEach(hf => {
            ctx.save(); ctx.translate(hf.x * w, hf.y * h); ctx.rotate(hf.rot);
            ctx.globalAlpha = Math.max(0, Math.min(1, hf.life / 0.72));
            ctx.fillStyle = hf.col; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
            ctx.beginPath();
            if (hf.side < 0) ctx.arc(0, 0, hf.r * s, Math.PI * 0.5, Math.PI * 1.5);
            else ctx.arc(0, 0, hf.r * s, -Math.PI * 0.5, Math.PI * 0.5);
            ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.restore();
          });

          // Active targets
          this.fruits.forEach(f => this.drawTarget(ctx, f.x * w, f.y * h, f.r * s, f));

          // Juice & crystal particles
          this.particles.forEach(p => {
            ctx.fillStyle = p.col;
            ctx.beginPath(); ctx.arc(p.x * w, p.y * h, 5.5, 0, Math.PI * 2); ctx.fill();
          });

          // Glowing Armor Blade Trail
          if (this.trail.length > 1) {
            ctx.save();
            ctx.strokeStyle = this.slowT > 0 ? '#7dd3fc' : '#fef08a';
            ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
            ctx.beginPath(); this.trail.forEach((pt, i) => i ? ctx.lineTo(pt.x, pt.y) : ctx.moveTo(pt.x, pt.y)); ctx.stroke();
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
            ctx.stroke();
            ctx.restore();
          }

          // Combo / Ice / Bomb feedback badge
          if (this.comboMsg && this.comboTimer > 0) {
            ctx.save();
            ctx.font = `900 ${Math.round(Math.min(w, h) * 0.042)}px sans-serif`;
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            const tw = ctx.measureText(this.comboMsg).width + 32;
            ctx.fillStyle = 'rgba(15,23,42,0.86)';
            ctx.beginPath(); ctx.roundRect(w / 2 - tw / 2, by + 26, tw, 36, 18); ctx.fill();
            ctx.fillStyle = '#fef08a';
            ctx.fillText(this.comboMsg, w / 2, by + 44);
            ctx.restore();
          }
        }
      };
      return null;
    }
