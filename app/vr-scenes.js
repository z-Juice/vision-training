/* Vision Training v7.0.0 — 14 Authoritative VR Scenes & Previews */
'use strict';
    
    // === TEMPLATE 01 FLAGSHIP NON-TEMPLATE 5-ACT VR: drawSpaceWormholeVR1 (v7.1.0) ===
    function drawSpaceSky1(ctx, x0, y0, box, t, topCol, botCol) {
      const bg = ctx.createLinearGradient(x0, y0, x0, y0 + box);
      bg.addColorStop(0, topCol); bg.addColorStop(1, botCol);
      ctx.fillStyle = bg; ctx.fillRect(x0, y0, box, box);
      for (let i = 0; i < 24; i++) {
        const sx = x0 + ((i * 71 + 13) % 94 + 3) / 100 * box;
        const sy = y0 + ((i * 43 + 9) % 88 + 4) / 100 * box;
        const tw = 0.45 + 0.55 * Math.sin(t * 2.2 + i * 1.3);
        ctx.fillStyle = `rgba(248,250,252,${tw.toFixed(2)})`;
        ctx.beginPath(); ctx.arc(sx, sy, (i % 4 === 0 ? 2.3 : 1.2), 0, Math.PI * 2); ctx.fill();
      }
    }

    function drawSpaceWormholeVR1(ctx, cx, cy, box, t, eyeSign) {
      const isLeft = eyeSign < 0;
      const x0 = cx - box / 2, y0 = cy - box / 2;
      const ch = Math.max(0, Math.min(4, Math.floor(Math.max(0, t) / 120)));
      const heroS = box * 0.048; // Compact half-scale dichoptic anchor
      const swap30 = Math.floor(t / 30) % 2 === 1;
      const showLeftHero = isLeft ? !swap30 : swap30;

      ctx.save();
      ctx.beginPath(); ctx.roundRect(x0, y0, box, box, 18); ctx.clip();

      if (ch === 0) {
        // ACT 1: Deep Space Wormhole Depth Rings (Binocular Depth Fusion)
        drawSpaceSky1(ctx, x0, y0, box, t, '#020617', '#0f172a');
        const vpx = cx + Math.sin(t * 0.6) * box * 0.05;
        const vpy = cy - box * 0.03 + Math.cos(t * 0.5) * box * 0.04;
        for (let k = 0; k < 12; k++) {
          const z = ((t * 0.34 + k / 12) % 1);
          const rad = box * (0.04 + z * z * 0.52);
          const rx = vpx + (cx - vpx) * z + eyeSign * box * 0.034 * z;
          const ry = vpy + (cy - vpy) * z;
          ctx.strokeStyle = k % 2 === 0 ? '#f8fafc' : '#38bdf8';
          ctx.globalAlpha = Math.min(1, z * 1.5) * (1 - Math.max(0, (z - 0.88) / 0.12));
          ctx.lineWidth = Math.max(1.5, box * 0.018 * z);
          ctx.beginPath(); ctx.arc(rx, ry, rad, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.globalAlpha = 1;
        // Center golden wormhole core star
        drawStarShape(ctx, vpx + eyeSign * box * 0.010, vpy, box * (0.055 + 0.012 * Math.sin(t * 4)), '#facc15');
        drawStarShape(ctx, vpx + eyeSign * box * 0.010, vpy, box * 0.025, '#ffffff');
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'flame', t, 0.10, 0.30);
        else drawVRArmorHero(ctx, cx + box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'wind', t + 0.4, -0.10, 0.30);

      } else if (ch === 1) {
        // ACT 2: Tilted 3D Saturn Rings Dual-Probe Flyby (Diagonal Depth Disparity)
        drawSpaceSky1(ctx, x0, y0, box, t, '#090d24', '#1e1b4b');
        const px = cx, py = cy - box * 0.03;
        const pAng = t * 0.85;
        const probeZ = Math.sin(pAng);
        const probeX = px + Math.cos(pAng) * box * 0.30 + eyeSign * box * 0.030 * probeZ;
        const probeY = py + Math.sin(pAng) * box * 0.11 - Math.cos(pAng) * box * 0.09;

        // Back half of Saturn ring
        ctx.save(); ctx.translate(px, py); ctx.rotate(-0.32);
        ctx.strokeStyle = 'rgba(254,240,138,0.68)'; ctx.lineWidth = box * 0.032;
        ctx.beginPath(); ctx.ellipse(0, 0, box * 0.33, box * 0.095, 0, Math.PI, Math.PI * 2); ctx.stroke();
        ctx.restore();
        if (probeZ < 0) drawCuteRocket(ctx, probeX, probeY, box * (0.09 + 0.04 * (probeZ + 1)), t, false);
        // Golden banded Saturn sphere
        const sg = ctx.createRadialGradient(px - box * 0.05, py - box * 0.05, box * 0.02, px, py, box * 0.15);
        sg.addColorStop(0, '#fef08a'); sg.addColorStop(0.55, '#f59e0b'); sg.addColorStop(1, '#92400e');
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(px + eyeSign * box * 0.010, py, box * 0.145, 0, Math.PI * 2); ctx.fill();
        // Front half of Saturn ring
        ctx.save(); ctx.translate(px, py); ctx.rotate(-0.32);
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = box * 0.034;
        ctx.beginPath(); ctx.ellipse(0, 0, box * 0.33, box * 0.095, 0, 0, Math.PI); ctx.stroke();
        ctx.strokeStyle = 'rgba(56,189,248,0.75)'; ctx.lineWidth = box * 0.010;
        ctx.beginPath(); ctx.ellipse(0, 0, box * 0.27, box * 0.075, 0, 0, Math.PI); ctx.stroke();
        ctx.restore();
        if (probeZ >= 0) drawCuteRocket(ctx, probeX, probeY, box * (0.09 + 0.04 * (probeZ + 1)), t, false);

        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'wind', t, 0.10, 0.30);
        else drawVRArmorHero(ctx, cx + box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'snow', t + 0.4, -0.10, 0.30);

      } else if (ch === 2) {
        // ACT 3: Stained-Glass Space Cabin UFO Recon + 10x10 60% 4-Second Plateau Alternation
        drawSpaceSky1(ctx, x0, y0, box, t, '#020617', '#1e293b');
        const ux = cx + Math.sin(t * 0.9) * box * 0.14 + eyeSign * box * 0.018;
        const uy = cy - box * 0.04 + Math.cos(t * 1.3) * box * 0.06;
        drawCuteUFO(ctx, ux, uy, box * 0.22, t);
        // Cabin frame corner brackets
        ctx.strokeStyle = 'rgba(148,163,184,0.55)'; ctx.lineWidth = 3;
        ctx.strokeRect(x0 + box * 0.06, y0 + box * 0.06, box * 0.88, box * 0.78);

        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'snow', t, 0.10, 0.30);
        else drawVRArmorHero(ctx, cx + box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'earth', t + 0.4, -0.10, 0.30);

        const cycleT = t % 8;
        const leftM = cycleT < 3.2 ? 1 : (cycleT < 4.0 ? 1 - (cycleT - 3.2) / 0.8 : (cycleT < 7.2 ? 0 : (cycleT - 7.2) / 0.8));
        drawParadeMosaic(ctx, x0, y0, box, t, isLeft ? leftM : (1 - leftM));

      } else if (ch === 3) {
        // ACT 4: Golden Hex-Shield Breathing Focus + Multi-Depth Meteor Shower
        drawSpaceSky1(ctx, x0, y0, box, t, '#0f172a', '#1e1b4b');
        // Multi-depth diagonal shooting stars
        for (let m = 0; m < 10; m++) {
          const near = m % 2 === 0;
          const p = ((t * (near ? 0.42 : 0.24) + m * 0.17) % 1);
          const mx = x0 + box * (0.08 + ((m * 29) % 70) / 100 + p * 0.35) + eyeSign * box * (near ? 0.022 : -0.008);
          const my = y0 + box * (0.05 + p * 0.78);
          ctx.strokeStyle = near ? 'rgba(254,240,138,0.88)' : 'rgba(125,211,252,0.50)';
          ctx.lineWidth = near ? 3.2 : 1.6; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx - box * (near ? 0.08 : 0.04), my - box * (near ? 0.08 : 0.04)); ctx.stroke();
        }
        // Breathing high-contrast hexagonal energy shield in center (foveal acuity target!)
        const sc = 0.82 + 0.24 * Math.sin(t * 0.9);
        const hcx = cx + eyeSign * box * 0.014, hcy = cy - box * 0.04;
        [0.24, 0.17, 0.10].forEach((rf, idx) => {
          const rad = box * rf * sc;
          ctx.strokeStyle = idx % 2 === 0 ? '#facc15' : '#ffffff';
          ctx.lineWidth = idx === 0 ? 4 : 3;
          ctx.beginPath();
          for (let v = 0; v < 6; v++) {
            const a = (v / 6) * Math.PI * 2 + t * (idx % 2 === 0 ? 0.25 : -0.35);
            const vx = hcx + Math.cos(a) * rad, vy = hcy + Math.sin(a) * rad;
            v === 0 ? ctx.moveTo(vx, vy) : ctx.lineTo(vx, vy);
          }
          ctx.closePath(); ctx.stroke();
        });
        ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(hcx, hcy, box * 0.042 * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'earth', t, 0.10, 0.32);
        else drawVRArmorHero(ctx, cx + box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'flame', t + 0.4, -0.10, 0.32);

      } else {
        // ACT 5: Blue Earth Orbital Relaxation Cruise (NO Fireworks!)
        drawSpaceSky1(ctx, x0, y0, box, t, '#020617', '#0c4a6e');
        // Serene curved blue Earth horizon
        const eg = ctx.createRadialGradient(cx, y0 + box * 1.25, box * 0.42, cx, y0 + box * 1.25, box * 0.78);
        eg.addColorStop(0, '#7dd3fc'); eg.addColorStop(0.55, '#0284c7'); eg.addColorStop(0.85, '#1e3a8a'); eg.addColorStop(1, 'rgba(2,6,23,0)');
        ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(cx, y0 + box * 1.25, box * 0.78, 0, Math.PI * 2); ctx.fill();
        // Soft drifting white clouds on Earth curve
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        for (let c = 0; c < 4; c++) {
          const clx = x0 + ((c * 28 + t * 4) % 90 + 5) / 100 * box;
          ctx.beginPath(); ctx.ellipse(clx, y0 + box * (0.72 + (c % 2) * 0.06), box * 0.10, box * 0.025, 0, 0, Math.PI * 2); ctx.fill();
        }
        // Gentle orbital station gliding smoothly left <-> right
        const sx = x0 + box * (0.5 + 0.28 * Math.sin(t * 0.30)) + eyeSign * box * 0.016;
        const sy = cy - box * 0.08 + Math.sin(t * 1.2) * box * 0.015;
        ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 1.5;
        ctx.fillRect(sx - box * 0.14, sy - box * 0.02, box * 0.28, box * 0.04);
        ctx.strokeRect(sx - box * 0.14, sy - box * 0.02, box * 0.28, box * 0.04);
        ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(sx - box * 0.045, sy - box * 0.05, box * 0.09, box * 0.10, 8); ctx.fill(); ctx.stroke();

        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.37 + eyeSign * box * 0.010, cy + box * 0.04, heroS, 'emperor', t, 0.10, 0.34);
        else drawVRArmorHero(ctx, cx + box * 0.37 + eyeSign * box * 0.010, cy + box * 0.04, heroS, 'wind', t + 0.4, -0.10, 0.32);
      }

      // Unified Bottom Act Caption Pill
      const meta = VR_THEME_META[1] || { chapters: [] };
      const actLabel = `第 ${ch + 1} 幕 · ${(meta.chapters && meta.chapters[ch]) || ''}`;
      ctx.save();
      ctx.font = `800 ${Math.max(10, Math.round(box * 0.038))}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const tw = ctx.measureText(actLabel).width + box * 0.06;
      const th = Math.max(18, box * 0.070);
      ctx.fillStyle = 'rgba(15,23,42,0.74)';
      ctx.beginPath(); ctx.roundRect(cx - tw / 2, y0 + box - th - box * 0.028, tw, th, th / 2); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.fillText(actLabel, cx, y0 + box - th / 2 - box * 0.028);
      ctx.restore();

      ctx.restore();
    }

    
    // =========================================================================
    // TEMPLATE 02 (v7.2.0): Non-Template 5-Act Deep Sea Submarine VR
    // =========================================================================
    function drawOceanBg2(ctx, x0, y0, box, t, topCol, botCol) {
      const g = ctx.createLinearGradient(x0, y0, x0, y0 + box);
      g.addColorStop(0, topCol);
      g.addColorStop(1, botCol);
      ctx.fillStyle = g;
      ctx.fillRect(x0, y0, box, box);
      // Soft underwater caustic shimmer bands
      ctx.save();
      ctx.globalAlpha = 0.08;
      ctx.fillStyle = '#7dd3fc';
      for (let i = 0; i < 4; i++) {
        const bx = x0 + box * (0.15 + i * 0.24) + Math.sin(t * 0.45 + i * 1.4) * box * 0.04;
        ctx.beginPath();
        ctx.moveTo(bx - box * 0.04, y0);
        ctx.lineTo(bx + box * 0.04, y0);
        ctx.lineTo(bx + box * 0.11, y0 + box);
        ctx.lineTo(bx - box * 0.11, y0 + box);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    function drawDeepSeaSubVR2(ctx, cx, cy, box, t, eyeSign) {
      const isLeft = eyeSign < 0;
      const x0 = cx - box / 2, y0 = cy - box / 2;
      const ch = Math.max(0, Math.min(4, Math.floor(Math.max(0, t) / 120)));
      const heroS = box * 0.048; // Compact half-scale dichoptic anchor (<= 22px @ 1024x512)
      const swap30 = Math.floor(t / 30) % 2 === 1;
      const showLeftHero = isLeft ? !swap30 : swap30;

      ctx.save();
      ctx.beginPath(); ctx.roundRect(x0, y0, box, box, 18); ctx.clip();

      if (ch === 0) {
        // ACT 1: Deep Sea Submarine Dive Rings (Binocular Depth Fusion)
        drawOceanBg2(ctx, x0, y0, box, t, '#021526', '#062c43');
        const vpx = cx + Math.sin(t * 0.55) * box * 0.045;
        const vpy = cy - box * 0.02 + Math.cos(t * 0.45) * box * 0.035;
        for (let k = 0; k < 12; k++) {
          const z = (t * 0.30 + k / 12) % 1;
          const rad = box * (0.04 + z * z * 0.52);
          const disp = eyeSign * box * 0.022 * (z - 0.35);
          ctx.strokeStyle = k % 3 === 0 ? 'rgba(250,204,21,' + (0.25 + z * 0.65).toFixed(2) + ')'
            : k % 2 === 0 ? 'rgba(56,189,248,' + (0.25 + z * 0.65).toFixed(2) + ')'
            : 'rgba(224,242,254,' + (0.2 + z * 0.55).toFixed(2) + ')';
          ctx.lineWidth = Math.max(1.5, z * box * 0.015);
          ctx.beginPath();
          ctx.arc(vpx + disp, vpy, rad, 0, Math.PI * 2);
          ctx.stroke();
        }
        // Dual-depth rising silver bubbles
        for (let i = 0; i < 18; i++) {
          const seed = i * 3.17;
          const near = i % 2 === 0;
          const prog = (t * (near ? 0.24 : 0.14) + (i * 0.19)) % 1;
          const bx = x0 + box * (0.12 + ((i * 37) % 76) / 100) + Math.sin(t * 1.6 + seed) * box * 0.025 + eyeSign * (near ? 5 : -3);
          const by = y0 + box * (1.05 - prog * 1.12);
          const br = box * (near ? 0.018 : 0.010);
          ctx.strokeStyle = near ? 'rgba(186,230,253,0.85)' : 'rgba(125,211,252,0.5)';
          ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = 'rgba(255,255,255,0.65)';
          ctx.beginPath(); ctx.arc(bx - br * 0.3, by - br * 0.3, br * 0.28, 0, Math.PI * 2); ctx.fill();
        }
        // Subtle submarine bow beacon at bottom center
        const subX = cx + eyeSign * 4, subY = y0 + box * 0.78 + Math.sin(t * 1.8) * box * 0.015;
        ctx.fillStyle = '#facc15';
        ctx.beginPath(); ctx.ellipse(subX, subY, box * 0.12, box * 0.055, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.arc(subX, subY, box * 0.028, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
      } else if (ch === 1) {
        // ACT 2: Bioluminescent Jellyfish Maze (Multi-Depth Stereopsis Pursuit)
        drawOceanBg2(ctx, x0, y0, box, t, '#071330', '#0c2340');
        const drawJelly = (jx, jy, jr, col, phase) => {
          const pulse = 1 + 0.12 * Math.sin(t * 3.2 + phase);
          ctx.save();
          ctx.fillStyle = col;
          ctx.globalAlpha = 0.78;
          ctx.beginPath();
          ctx.ellipse(jx, jy, jr * pulse, jr * 0.72 / pulse, 0, Math.PI, 0);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 1.6; ctx.stroke();
          // Waving tentacles
          ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.2, jr * 0.11);
          for (let k = -2; k <= 2; k++) {
            ctx.beginPath();
            ctx.moveTo(jx + k * jr * 0.32, jy);
            const wx = Math.sin(t * 3.5 + phase + k) * jr * 0.25;
            ctx.quadraticCurveTo(jx + k * jr * 0.32 + wx, jy + jr * 0.7, jx + k * jr * 0.26 - wx, jy + jr * 1.45);
            ctx.stroke();
          }
          ctx.restore();
        };
        // Far counter-drifting jellyfish layer (negative disparity)
        for (let i = 0; i < 4; i++) {
          const jx = cx + Math.sin(t * 0.45 + i * 1.6) * box * 0.32 - eyeSign * 5;
          const jy = y0 + box * (0.24 + (i % 2) * 0.38) + Math.cos(t * 0.9 + i) * box * 0.04;
          drawJelly(jx, jy, box * 0.042, i % 2 === 0 ? '#38bdf8' : '#a78bfa', i * 1.4);
        }
        // Near hero jellyfish for smooth horizontal pursuit (positive disparity)
        const leadX = cx + Math.sin(t * 0.65) * box * 0.28 + eyeSign * 8;
        const leadY = cy - box * 0.04 + Math.cos(t * 1.3) * box * 0.06;
        drawJelly(leadX, leadY, box * 0.082, '#f472b6', 0.2);
        // Cute companion jellyfish
        const compX = cx - Math.sin(t * 0.52) * box * 0.24 + eyeSign * 5;
        const compY = cy + box * 0.16 + Math.sin(t * 1.4) * box * 0.04;
        drawJelly(compX, compY, box * 0.055, '#2dd4bf', 2.1);
      } else if (ch === 2) {
        // ACT 3: Submarine Porthole Blue Whale Recon (10x10 60% Mosaic 4s Alternation)
        drawOceanBg2(ctx, x0, y0, box, t, '#03192e', '#082f49');
        const alt4 = Math.floor(t / 4) % 2 === 1;
        const phase = isLeft ? (alt4 ? 1 : 0) : (alt4 ? 0 : 1);
        const gridN = 10, winS = box * 0.64, wx0 = cx - winS / 2, wy0 = cy - winS / 2 - box * 0.02;
        const cell = winS / gridN;
        ctx.save();
        ctx.beginPath(); ctx.arc(cx, cy - box * 0.02, winS * 0.52, 0, Math.PI * 2); ctx.clip();
        // 10x10 60% brightness dichoptic mosaic
        for (let r = 0; r < gridN; r++) {
          for (let c = 0; c < gridN; c++) {
            const on = (r + c) % 2 === phase;
            ctx.fillStyle = on ? 'rgba(56,189,248,0.60)' : 'rgba(15,23,42,0.58)';
            ctx.fillRect(wx0 + c * cell, wy0 + r * cell, cell + 0.5, cell + 0.5);
          }
        }
        // Majestic Blue Whale gliding across the porthole
        const whaleX = cx + Math.sin(t * 0.42) * box * 0.22 + eyeSign * 6;
        const whaleY = cy - box * 0.02 + Math.cos(t * 0.85) * box * 0.04;
        const dir = Math.cos(t * 0.42) >= 0 ? 1 : -1;
        ctx.save();
        ctx.translate(whaleX, whaleY);
        ctx.scale(dir, 1);
        ctx.fillStyle = '#0284c7';
        ctx.beginPath(); ctx.ellipse(0, 0, box * 0.14, box * 0.068, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#bae6fd';
        ctx.beginPath(); ctx.ellipse(box * 0.02, box * 0.028, box * 0.10, box * 0.032, 0, 0, Math.PI); ctx.fill();
        // Tail fluke
        ctx.fillStyle = '#0369a1';
        ctx.beginPath();
        ctx.moveTo(-box * 0.12, 0);
        ctx.lineTo(-box * 0.20, -box * 0.055 + Math.sin(t * 4) * box * 0.015);
        ctx.lineTo(-box * 0.18, 0);
        ctx.lineTo(-box * 0.20, box * 0.055 + Math.sin(t * 4) * box * 0.015);
        ctx.closePath(); ctx.fill();
        // Friendly eye
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(box * 0.08, -box * 0.012, box * 0.013, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(box * 0.083, -box * 0.012, box * 0.006, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        // Golden scout fish
        const fx = cx - Math.sin(t * 0.8) * box * 0.18 + eyeSign * 9;
        const fy = cy + box * 0.11 + Math.sin(t * 2.1) * box * 0.025;
        ctx.fillStyle = '#facc15';
        ctx.beginPath(); ctx.ellipse(fx, fy, box * 0.032, box * 0.018, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        // Metallic submarine porthole bezel
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = Math.max(3, box * 0.016);
        ctx.beginPath(); ctx.arc(cx, cy - box * 0.02, winS * 0.52, 0, Math.PI * 2); ctx.stroke();
      } else if (ch === 3) {
        // ACT 4: Treasure Chest Hex-Shield & Playful Octopus (Central Breathing Focus)
        drawOceanBg2(ctx, x0, y0, box, t, '#091533', '#172554');
        const breath = 0.80 + 0.22 * Math.sin(t * 1.15);
        // Playful octopus waving tentacles on upper flank
        const ox = cx + Math.sin(t * 0.55) * box * 0.24 - eyeSign * 5;
        const oy = y0 + box * 0.24 + Math.cos(t * 1.1) * box * 0.03;
        ctx.fillStyle = '#a855f7';
        ctx.beginPath(); ctx.arc(ox, oy, box * 0.055, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#c084fc'; ctx.lineWidth = Math.max(2, box * 0.012);
        for (let k = -2; k <= 2; k++) {
          ctx.beginPath();
          ctx.moveTo(ox + k * box * 0.018, oy + box * 0.04);
          ctx.quadraticCurveTo(ox + k * box * 0.04 + Math.sin(t * 3 + k) * box * 0.02, oy + box * 0.09, ox + k * box * 0.05, oy + box * 0.13);
          ctx.stroke();
        }
        // Colorful bubble-ink rings expanding from octopus & bouncing off shield
        for (let b = 0; b < 5; b++) {
          const bp = (t * 0.45 + b * 0.2) % 1;
          const bx = ox + (cx - ox) * bp * 0.65 + eyeSign * 4;
          const by = oy + (cy - oy) * bp * 0.65;
          ctx.strokeStyle = b % 2 === 0 ? '#f472b6' : '#38bdf8';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(bx, by, box * (0.014 + bp * 0.022), 0, Math.PI * 2); ctx.stroke();
        }
        // Breathing Golden Hexagonal Shield around Treasure Chest
        const shieldR = box * 0.21 * breath;
        ctx.save();
        ctx.translate(cx + eyeSign * 5, cy + box * 0.03);
        ctx.rotate(t * 0.18);
        ctx.strokeStyle = '#facc15';
        ctx.fillStyle = 'rgba(250,204,21,0.12)';
        ctx.lineWidth = Math.max(2.5, box * 0.01);
        ctx.beginPath();
        for (let s = 0; s < 6; s++) {
          const a = s * Math.PI / 3;
          const px = Math.cos(a) * shieldR, py = Math.sin(a) * shieldR;
          if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
        // Golden Treasure Chest + Pulsing Starfish Summoner Focus Target
        const chestX = cx + eyeSign * 5, chestY = cy + box * 0.06;
        ctx.fillStyle = '#d97706';
        ctx.beginPath(); ctx.roundRect(chestX - box * 0.09, chestY - box * 0.04, box * 0.18, box * 0.10, 6); ctx.fill();
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2.5; ctx.stroke();
        drawStarShape(ctx, chestX, chestY - box * 0.02, box * (0.042 * breath), '#fde047');
      } else {
        // ACT 5: Glowing Coral Garden Gentle Relaxation Cruise (NO Fireworks!)
        drawOceanBg2(ctx, x0, y0, box, t, '#062038', '#0c3b5e');
        // Soft coral silhouettes along seabed
        const corals = [
          { x: 0.18, h: 0.16, col: '#fb7185' },
          { x: 0.34, h: 0.12, col: '#34d399' },
          { x: 0.66, h: 0.14, col: '#f472b6' },
          { x: 0.82, h: 0.17, col: '#fbbf24' }
        ];
        corals.forEach((cr, idx) => {
          const sway = Math.sin(t * 0.9 + idx) * box * 0.015;
          const bx = x0 + box * cr.x + eyeSign * 3, by = y0 + box * 0.86;
          ctx.strokeStyle = cr.col; ctx.lineWidth = Math.max(4, box * 0.022); ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx + sway, by - box * cr.h * 0.5, bx + sway * 1.4, by - box * cr.h); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(bx, by - box * cr.h * 0.45); ctx.lineTo(bx - box * 0.04 + sway, by - box * cr.h * 0.8); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(bx, by - box * cr.h * 0.45); ctx.lineTo(bx + box * 0.04 + sway, by - box * cr.h * 0.82); ctx.stroke();
        });
        // Slow peaceful sea turtle gliding across the middle
        const tx = cx + Math.sin(t * 0.32) * box * 0.22 + eyeSign * 5;
        const ty = cy - box * 0.05 + Math.cos(t * 0.6) * box * 0.04;
        ctx.fillStyle = '#10b981';
        ctx.beginPath(); ctx.ellipse(tx, ty, box * 0.075, box * 0.048, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#a7f3d0'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#34d399';
        ctx.beginPath(); ctx.arc(tx + box * 0.085, ty - box * 0.005, box * 0.024, 0, Math.PI * 2); ctx.fill();
        // Gentle school of pastel fish
        for (let f = 0; f < 6; f++) {
          const fx = x0 + ((t * 0.06 + f * 0.17) % 1) * box;
          const fy = y0 + box * (0.28 + (f % 3) * 0.14) + Math.sin(t * 1.2 + f) * box * 0.02;
          ctx.fillStyle = f % 2 === 0 ? 'rgba(186,230,253,0.75)' : 'rgba(253,224,71,0.70)';
          ctx.beginPath(); ctx.ellipse(fx, fy, box * 0.020, box * 0.010, 0, 0, Math.PI * 2); ctx.fill();
        }
      }

      // Compact half-scale Armor Hero: EXACTLY 1 per eye on opposite flanks, 30s 1:1 swap
      const heroPairs = [['flame', 'wind'], ['wind', 'snow'], ['snow', 'earth'], ['earth', 'emperor'], ['emperor', 'flame']];
      const pair = heroPairs[ch];
      const hType = showLeftHero ? pair[0] : pair[1];
      const hx = showLeftHero ? (cx - box * 0.37 + eyeSign * box * 0.010) : (cx + box * 0.37 + eyeSign * box * 0.010);
      const hy = cy + box * 0.06 + Math.sin(t * 2.0 + (showLeftHero ? 0 : 1.4)) * box * 0.02;
      drawVRArmorHero(ctx, hx, hy, heroS, hType, t + (showLeftHero ? 0 : 0.4), showLeftHero ? 0.10 : -0.10, 0.34);

      // Clinical-metric bottom caption pill
      const captions = [
        '第1幕 · 潜艇光环下潜（纵深融像）',
        '第2幕 · 荧光水母迷阵（立体追视）',
        '第3幕 · 舷窗蓝鲸侦察（4s脱抑制）',
        '第4幕 · 宝箱护盾聚焦（呼吸凝视）',
        '第5幕 · 发光珊瑚巡航（柔和放松）'
      ];
      const cap = captions[ch];
      ctx.save();
      ctx.font = `700 ${Math.max(10, Math.round(box * 0.036))}px sans-serif`;
      const tw = ctx.measureText(cap).width + box * 0.08;
      const th = Math.max(18, box * 0.068);
      ctx.fillStyle = 'rgba(2,6,23,0.72)';
      ctx.beginPath(); ctx.roundRect(cx - tw / 2, y0 + box - th - box * 0.028, tw, th, th / 2); ctx.fill();
      ctx.fillStyle = '#e0f2fe';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(cap, cx, y0 + box - th / 2 - box * 0.028);
      ctx.restore();

      ctx.restore();
    }

    
    // =========================================================================
    // TEMPLATE 03 (v7.4.0): Storybook-Grade 5-Act Dinosaur Valley Train VR
    // =========================================================================
    function drawDinoSky3(ctx, x0, y0, box, topCol, midCol, botCol) {
      const g = ctx.createLinearGradient(x0, y0, x0, y0 + box);
      g.addColorStop(0, topCol);
      if (botCol) {
        g.addColorStop(0.55, midCol);
        g.addColorStop(1, botCol);
      } else {
        g.addColorStop(1, midCol);
      }
      ctx.fillStyle = g;
      ctx.fillRect(x0, y0, box, box);
    }

    function dvr3_fern(ctx, fx, fy, s, sway, col, colLight) {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate(sway);
      // Center stem
      ctx.strokeStyle = colLight || '#4ade80';
      ctx.lineWidth = Math.max(1.5, s * 0.08);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(s * 0.08, -s * 0.55, 0, -s); ctx.stroke();
      // Leaf fronds
      ctx.fillStyle = col;
      for (let i = 0; i < 4; i++) {
        const yy = -s * (0.24 + i * 0.19);
        const w = s * (0.34 - i * 0.05);
        ctx.beginPath();
        ctx.ellipse(-w * 0.55, yy, w * 0.62, s * 0.085, -0.35, 0, Math.PI * 2);
        ctx.ellipse(w * 0.55, yy, w * 0.62, s * 0.085, 0.35, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function dvr3_bronto(ctx, bx, by, s, t, isSil, flip) {
      ctx.save();
      ctx.translate(bx, by);
      if (flip) ctx.scale(-1, 1);
      const bodyCol = isSil ? '#0f172a' : '#16a34a';
      const bellyCol = isSil ? '#0f172a' : '#86efac';
      const spotCol = isSil ? '#0f172a' : '#15803d';
      const neckSway = Math.sin(t * 1.1) * s * 0.08;
      const tailSway = Math.sin(t * 1.5) * s * 0.10;

      // Tail
      ctx.strokeStyle = bodyCol;
      ctx.lineWidth = Math.max(4, s * 0.24);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(s * 0.34, s * 0.05);
      ctx.quadraticCurveTo(s * 0.78, s * 0.12, s * 1.15, s * 0.30 + tailSway);
      ctx.stroke();

      // Back legs
      ctx.fillStyle = isSil ? '#0f172a' : '#15803d';
      ctx.beginPath(); ctx.roundRect(-s * 0.36, s * 0.14, s * 0.22, s * 0.52, s * 0.08); ctx.fill();
      ctx.beginPath(); ctx.roundRect(s * 0.18, s * 0.14, s * 0.22, s * 0.52, s * 0.08); ctx.fill();

      // Long neck
      ctx.strokeStyle = bodyCol;
      ctx.lineWidth = Math.max(5, s * 0.26);
      ctx.beginPath();
      ctx.moveTo(-s * 0.32, -s * 0.02);
      ctx.quadraticCurveTo(-s * 0.55, -s * 0.58, -s * 0.42 + neckSway, -s * 1.05);
      ctx.stroke();

      // Body
      ctx.fillStyle = bodyCol;
      ctx.beginPath(); ctx.ellipse(0, 0, s * 0.52, s * 0.30, 0, 0, Math.PI * 2); ctx.fill();
      if (!isSil) {
        ctx.fillStyle = bellyCol;
        ctx.beginPath(); ctx.ellipse(0, s * 0.14, s * 0.36, s * 0.12, 0, 0, Math.PI); ctx.fill();
        ctx.fillStyle = spotCol;
        ctx.beginPath(); ctx.arc(-s * 0.12, -s * 0.10, s * 0.075, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(s * 0.14, -s * 0.06, s * 0.06, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(s * 0.26, s * 0.02, s * 0.045, 0, Math.PI * 2); ctx.fill();
      }

      // Front legs
      ctx.fillStyle = bodyCol;
      ctx.beginPath(); ctx.roundRect(-s * 0.26, s * 0.18, s * 0.22, s * 0.50, s * 0.08); ctx.fill();
      ctx.beginPath(); ctx.roundRect(s * 0.08, s * 0.18, s * 0.22, s * 0.50, s * 0.08); ctx.fill();

      // Head
      const hx = -s * 0.46 + neckSway, hy = -s * 1.08;
      ctx.fillStyle = bodyCol;
      ctx.beginPath(); ctx.ellipse(hx, hy, s * 0.22, s * 0.14, -0.15, 0, Math.PI * 2); ctx.fill();
      if (!isSil) {
        const blink = (t % 3.6) > 3.44;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(hx - s * 0.05, hy - s * 0.03, s * 0.055, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a';
        if (blink) {
          ctx.fillRect(hx - s * 0.09, hy - s * 0.035, s * 0.08, Math.max(1.5, s * 0.018));
        } else {
          ctx.beginPath(); ctx.arc(hx - s * 0.06, hy - s * 0.03, s * 0.028, 0, Math.PI * 2); ctx.fill();
        }
        // Friendly smile
        ctx.strokeStyle = '#052e16'; ctx.lineWidth = Math.max(1.2, s * 0.02);
        ctx.beginPath(); ctx.arc(hx - s * 0.10, hy + s * 0.03, s * 0.065, 0.2, 1.3); ctx.stroke();
      }
      ctx.restore();
    }

    function dvr3_ptero(ctx, px, py, s, col, colDark, t, phase) {
      ctx.save();
      ctx.translate(px, py);
      const wy = Math.sin(t * 4.4 + phase) * s * 0.48;
      // Wings
      ctx.fillStyle = col;
      ctx.strokeStyle = colDark;
      ctx.lineWidth = Math.max(1.2, s * 0.06);
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.05);
      ctx.quadraticCurveTo(-s * 0.45, -s * 0.35 - wy * 0.4, -s * 1.10, -wy);
      ctx.quadraticCurveTo(-s * 0.65, s * 0.12 - wy * 0.2, -s * 0.18, s * 0.10);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, -s * 0.05);
      ctx.quadraticCurveTo(s * 0.45, -s * 0.35 - wy * 0.4, s * 1.10, -wy);
      ctx.quadraticCurveTo(s * 0.65, s * 0.12 - wy * 0.2, s * 0.18, s * 0.10);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Body
      ctx.fillStyle = colDark;
      ctx.beginPath(); ctx.ellipse(0, s * 0.06, s * 0.18, s * 0.11, 0, 0, Math.PI * 2); ctx.fill();
      // Crest & Beak
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.moveTo(-s * 0.06, -s * 0.02); ctx.lineTo(-s * 0.24, -s * 0.22); ctx.lineTo(s * 0.08, -s * 0.05); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.moveTo(s * 0.12, -s * 0.02); ctx.lineTo(s * 0.42, s * 0.05); ctx.lineTo(s * 0.12, s * 0.10); ctx.closePath(); ctx.fill();
      // Eye
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(s * 0.10, 0, s * 0.04, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(s * 0.11, 0, s * 0.02, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function dvr3_trex(ctx, rx, ry, s, t) {
      ctx.save();
      ctx.translate(rx, ry);
      const bob = Math.sin(t * 2.2) * s * 0.03;
      const jawOpen = 0.08 + Math.max(0, Math.sin(t * 2.8)) * 0.18;
      ctx.translate(0, bob);

      // Tail
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.moveTo(-s * 0.12, s * 0.08);
      ctx.quadraticCurveTo(-s * 0.65, s * 0.02, -s * 0.96, s * 0.22 + Math.sin(t * 2.4) * s * 0.06);
      ctx.quadraticCurveTo(-s * 0.55, s * 0.34, -s * 0.05, s * 0.34);
      ctx.closePath(); ctx.fill();

      // Muscular back leg
      ctx.fillStyle = '#166534';
      ctx.beginPath(); ctx.roundRect(-s * 0.22, s * 0.24, s * 0.24, s * 0.44, s * 0.09); ctx.fill();
      // Front leg
      ctx.fillStyle = '#16a34a';
      ctx.beginPath(); ctx.roundRect(s * 0.02, s * 0.26, s * 0.24, s * 0.44, s * 0.09); ctx.fill();
      // Feet claws
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath(); ctx.arc(s * 0.24, s * 0.68, s * 0.05, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(s * 0.01, s * 0.66, s * 0.045, 0, Math.PI * 2); ctx.fill();

      // Body
      ctx.fillStyle = '#16a34a';
      ctx.beginPath(); ctx.ellipse(0, s * 0.08, s * 0.34, s * 0.28, -0.35, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#86efac';
      ctx.beginPath(); ctx.ellipse(s * 0.10, s * 0.14, s * 0.18, s * 0.18, -0.2, -0.8, 1.4); ctx.fill();

      // Cute tiny arms
      ctx.strokeStyle = '#15803d'; ctx.lineWidth = Math.max(3, s * 0.10); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(s * 0.22, -s * 0.02); ctx.lineTo(s * 0.40, s * 0.08); ctx.stroke();

      // Big expressive head
      ctx.save();
      ctx.translate(s * 0.18, -s * 0.26);
      // Lower jaw
      ctx.save();
      ctx.rotate(jawOpen);
      ctx.fillStyle = '#15803d';
      ctx.beginPath(); ctx.roundRect(0, 0, s * 0.44, s * 0.14, s * 0.06); ctx.fill();
      ctx.restore();
      // Upper head
      ctx.fillStyle = '#22c55e';
      ctx.beginPath(); ctx.roundRect(-s * 0.12, -s * 0.24, s * 0.62, s * 0.28, s * 0.10); ctx.fill();
      // Teeth ridge
      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(s * (0.14 + i * 0.085), s * 0.03);
        ctx.lineTo(s * (0.175 + i * 0.085), s * 0.10);
        ctx.lineTo(s * (0.21 + i * 0.085), s * 0.03);
        ctx.closePath(); ctx.fill();
      }
      // Eye
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(s * 0.10, -s * 0.12, s * 0.065, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(s * 0.12, -s * 0.12, s * 0.032, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.restore();
    }

    function dvr3_steamTrain(ctx, tx, ty, s, t) {
      ctx.save();
      ctx.translate(tx, ty + Math.sin(t * 9) * s * 0.02);

      // Headlight warm beam cones shooting forward into the valley
      const beam = ctx.createRadialGradient(0, -s * 0.16, s * 0.06, 0, -s * 0.16, s * 1.15);
      beam.addColorStop(0, 'rgba(254,240,138,0.42)');
      beam.addColorStop(1, 'rgba(254,240,138,0)');
      ctx.fillStyle = beam;
      ctx.beginPath(); ctx.arc(0, -s * 0.16, s * 1.15, 0, Math.PI * 2); ctx.fill();

      // Animated steam puffs rising from smokestack
      for (let i = 0; i < 4; i++) {
        const sp = (t * 0.85 + i * 0.25) % 1;
        const sx = Math.sin(t * 2 + i * 1.7) * s * 0.16 * sp;
        const sy = -s * 0.72 - sp * s * 0.82;
        const sr = s * (0.12 + sp * 0.24);
        ctx.fillStyle = 'rgba(241,245,249,' + ((1 - sp) * 0.72).toFixed(2) + ')';
        ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
      }

      // Smokestack
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.moveTo(-s * 0.10, -s * 0.42); ctx.lineTo(-s * 0.16, -s * 0.70);
      ctx.lineTo(s * 0.16, -s * 0.70); ctx.lineTo(s * 0.10, -s * 0.42);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-s * 0.18, -s * 0.72, s * 0.36, s * 0.06);

      // Locomotive Cab Roof & Glowing Windows
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath(); ctx.roundRect(-s * 0.56, -s * 0.54, s * 1.12, s * 0.42, s * 0.10); ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-s * 0.62, -s * 0.58, s * 1.24, s * 0.08);
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.roundRect(-s * 0.44, -s * 0.44, s * 0.26, s * 0.22, s * 0.04); ctx.fill();
      ctx.beginPath(); ctx.roundRect(s * 0.18, -s * 0.44, s * 0.26, s * 0.22, s * 0.04); ctx.fill();

      // Main Round Boiler Face
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.roundRect(-s * 0.50, -s * 0.28, s * 1.00, s * 0.66, s * 0.22); ctx.fill();
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = Math.max(2, s * 0.05); ctx.stroke();

      // Boiler Front Plate (Dark Slate Circle + Golden Center Lamp)
      ctx.fillStyle = '#1e293b';
      ctx.beginPath(); ctx.arc(0, -s * 0.06, s * 0.28, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = Math.max(2, s * 0.045); ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(0, -s * 0.12, s * 0.11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(-s * 0.03, -s * 0.14, s * 0.045, 0, Math.PI * 2); ctx.fill();

      // Cowcatcher Grille
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(-s * 0.52, s * 0.34); ctx.lineTo(s * 0.52, s * 0.34);
      ctx.lineTo(s * 0.64, s * 0.58); ctx.lineTo(-s * 0.64, s * 0.58);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = Math.max(1.5, s * 0.035);
      for (let g = -2; g <= 2; g++) {
        ctx.beginPath();
        ctx.moveTo(g * s * 0.16, s * 0.34);
        ctx.lineTo(g * s * 0.22, s * 0.58);
        ctx.stroke();
      }
      ctx.restore();
    }

    function dvr3_sideTrain(ctx, x, y, s, t) {
      ctx.save();
      ctx.translate(x, y);
      // Puffing steam
      for (let i = 0; i < 3; i++) {
        const sp = (t * 0.7 + i * 0.33) % 1;
        ctx.fillStyle = 'rgba(255,255,255,' + ((1 - sp) * 0.65).toFixed(2) + ')';
        ctx.beginPath(); ctx.arc(s * 0.52 - sp * s * 0.7, -s * 0.42 - sp * s * 0.32, s * (0.08 + sp * 0.12), 0, Math.PI * 2); ctx.fill();
      }
      // Engine
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.roundRect(s * 0.18, -s * 0.24, s * 0.44, s * 0.28, 4); ctx.fill();
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(s * 0.18, -s * 0.38, s * 0.20, s * 0.16);
      ctx.fillStyle = '#334155';
      ctx.fillRect(s * 0.48, -s * 0.40, s * 0.08, s * 0.18);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(s * 0.22, -s * 0.34, s * 0.12, s * 0.10);
      // Passenger cars
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath(); ctx.roundRect(-s * 0.34, -s * 0.26, s * 0.44, s * 0.30, 4); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-s * 0.28, -s * 0.20, s * 0.12, s * 0.10);
      ctx.fillRect(-s * 0.10, -s * 0.20, s * 0.12, s * 0.10);
      // Car 2
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.roundRect(-s * 0.84, -s * 0.26, s * 0.44, s * 0.30, 4); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-s * 0.78, -s * 0.20, s * 0.12, s * 0.10);
      ctx.fillRect(-s * 0.60, -s * 0.20, s * 0.12, s * 0.10);
      // Wheels
      ctx.fillStyle = '#0f172a';
      for (const wx of [-0.72, -0.52, -0.22, -0.02, 0.26, 0.50]) {
        ctx.beginPath(); ctx.arc(s * wx, s * 0.06, s * 0.065, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    function drawDinoTrainVR3(ctx, cx, cy, box, t, eyeSign) {
      const isLeft = eyeSign < 0;
      const x0 = cx - box / 2, y0 = cy - box / 2;
      const ch = Math.max(0, Math.min(4, Math.floor(Math.max(0, t) / 120)));
      const heroS = box * 0.048; // Compact half-scale dichoptic anchor (<= 22px @ 1024x512)
      const swap30 = Math.floor(Math.max(0, t) / 30) % 2 === 1;
      const showLeftHero = isLeft ? !swap30 : swap30;

      ctx.save();
      ctx.beginPath(); ctx.roundRect(x0, y0, box, box, 18); ctx.clip();

      if (ch === 0) {
        // ACT 1: Tunnel Portal Opening Directly Into Lush Dinosaur Valley + Detailed Steam Train!
        drawDinoSky3(ctx, x0, y0, box, '#0f172a', '#1e293b');
        const vpx = cx + Math.sin(t * 0.45) * box * 0.03;
        const vpy = cy - box * 0.08 + Math.cos(t * 0.35) * box * 0.02;

        // Arched stone & crystal tunnel depth rings
        for (let k = 0; k < 10; k++) {
          const z = (t * 0.26 + k / 10) % 1;
          const rad = box * (0.14 + z * z * 0.50);
          const disp = eyeSign * box * 0.018 * (z - 0.3);
          ctx.strokeStyle = k % 2 === 0 ? 'rgba(250,204,21,' + (0.22 + z * 0.55).toFixed(2) + ')' : 'rgba(56,189,248,' + (0.22 + z * 0.55).toFixed(2) + ')';
          ctx.lineWidth = Math.max(2, z * box * 0.024);
          ctx.beginPath(); ctx.arc(vpx + disp, vpy + box * 0.08, rad, Math.PI * 0.92, Math.PI * 2.08); ctx.stroke();
        }

        // Bright Dinosaur Valley Portal Visible at Tunnel Exit!
        ctx.save();
        const pr = box * 0.24;
        ctx.beginPath(); ctx.arc(vpx, vpy + box * 0.06, pr, 0, Math.PI * 2); ctx.clip();
        drawDinoSky3(ctx, vpx - pr, vpy + box * 0.06 - pr, pr * 2, '#0284c7', '#7dd3fc', '#fef08a');
        // Far smoking volcano in valley
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.moveTo(vpx - pr * 0.55, vpy + box * 0.14);
        ctx.lineTo(vpx - pr * 0.12, vpy - pr * 0.55);
        ctx.lineTo(vpx + pr * 0.12, vpy - pr * 0.55);
        ctx.lineTo(vpx + pr * 0.55, vpy + box * 0.14);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fb923c';
        ctx.beginPath(); ctx.ellipse(vpx, vpy - pr * 0.54, pr * 0.13, pr * 0.05, 0, 0, Math.PI * 2); ctx.fill();
        // Green valley hills + peeking Brontosaurus!
        ctx.fillStyle = '#15803d';
        ctx.beginPath(); ctx.ellipse(vpx - pr * 0.35, vpy + pr * 0.55, pr * 0.85, pr * 0.45, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#22c55e';
        ctx.beginPath(); ctx.ellipse(vpx + pr * 0.45, vpy + pr * 0.58, pr * 0.85, pr * 0.45, 0, 0, Math.PI * 2); ctx.fill();
        dvr3_bronto(ctx, vpx + pr * 0.22, vpy + pr * 0.22, pr * 0.34, t, false, false);
        ctx.restore();
        // Golden tunnel arch rim glow
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = Math.max(2.5, box * 0.012);
        ctx.beginPath(); ctx.arc(vpx, vpy + box * 0.06, pr, 0, Math.PI * 2); ctx.stroke();

        // Gravel track bed + wooden sleepers + converging rails
        ctx.fillStyle = '#1f2937';
        ctx.beginPath();
        ctx.moveTo(vpx - box * 0.06, vpy + box * 0.20);
        ctx.lineTo(vpx + box * 0.06, vpy + box * 0.20);
        ctx.lineTo(x0 + box * 0.90, y0 + box);
        ctx.lineTo(x0 + box * 0.10, y0 + box);
        ctx.closePath(); ctx.fill();

        for (let s = 0; s < 8; s++) {
          const sp = (t * 0.55 + s / 8) % 1;
          const sy = vpy + box * 0.20 + sp * sp * (y0 + box - (vpy + box * 0.20));
          const hw = box * (0.05 + sp * sp * 0.33);
          ctx.fillStyle = '#78350f';
          ctx.fillRect(vpx - hw, sy, hw * 2, Math.max(3, sp * 8));
        }
        ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = Math.max(2.5, box * 0.012);
        ctx.beginPath(); ctx.moveTo(x0 + box * 0.20, y0 + box); ctx.lineTo(vpx - box * 0.04, vpy + box * 0.20); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x0 + box * 0.80, y0 + box); ctx.lineTo(vpx + box * 0.04, vpy + box * 0.20); ctx.stroke();

        // Foreground lush ferns framing tunnel entrance
        dvr3_fern(ctx, x0 + box * 0.09, y0 + box * 0.96, box * 0.24, Math.sin(t * 1.4) * 0.08, '#15803d', '#4ade80');
        dvr3_fern(ctx, x0 + box * 0.91, y0 + box * 0.96, box * 0.24, -Math.sin(t * 1.4) * 0.08, '#15803d', '#4ade80');

        // Detailed Steam Locomotive on track!
        dvr3_steamTrain(ctx, cx + eyeSign * 4, y0 + box * 0.72, box * 0.21, t);
      } else if (ch === 1) {
        // ACT 2: Sunlit Dinosaur Valley — Complete Brontosaurus, Elevated Viaduct Train & Dual-Depth Pterosaurs
        drawDinoSky3(ctx, x0, y0, box, '#0284c7', '#7dd3fc', '#fef9c3');
        // Fluffy drifting clouds
        ctx.fillStyle = 'rgba(255,255,255,0.82)';
        for (let cl = 0; cl < 3; cl++) {
          const clx = x0 + ((t * 0.03 + cl * 0.36) % 1) * box;
          const cly = y0 + box * (0.14 + cl * 0.07);
          ctx.beginPath(); ctx.arc(clx, cly, box * 0.05, 0, Math.PI * 2); ctx.arc(clx + box * 0.05, cly + 4, box * 0.04, 0, Math.PI * 2); ctx.arc(clx - box * 0.05, cly + 4, box * 0.038, 0, Math.PI * 2); ctx.fill();
        }
        // Distant misty mountain range
        ctx.fillStyle = '#0ea5e9';
        ctx.beginPath(); ctx.moveTo(x0, y0 + box * 0.62); ctx.lineTo(x0 + box * 0.22, y0 + box * 0.36); ctx.lineTo(x0 + box * 0.45, y0 + box * 0.56); ctx.lineTo(x0 + box * 0.72, y0 + box * 0.32); ctx.lineTo(x0 + box, y0 + box * 0.58); ctx.lineTo(x0 + box, y0 + box); ctx.lineTo(x0, y0 + box); ctx.closePath(); ctx.fill();

        // Stone Arched Train Viaduct + Side Train gliding across
        const byBridge = y0 + box * 0.56;
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(x0, byBridge, box, box * 0.05);
        for (let a = 0; a < 5; a++) {
          const ax = x0 + box * (a * 0.22);
          ctx.fillRect(ax, byBridge + box * 0.05, box * 0.045, box * 0.24);
        }
        const txTrain = x0 + ((t * 0.11) % 1.35 - 0.18) * box;
        dvr3_sideTrain(ctx, txTrain, byBridge - box * 0.005, box * 0.14, t);

        // Rolling Emerald Hills
        ctx.fillStyle = '#15803d';
        ctx.beginPath(); ctx.ellipse(x0 + box * 0.24, y0 + box * 0.88, box * 0.48, box * 0.26, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#22c55e';
        ctx.beginPath(); ctx.ellipse(x0 + box * 0.78, y0 + box * 0.90, box * 0.50, box * 0.28, 0, 0, Math.PI * 2); ctx.fill();

        // Lush ferns
        dvr3_fern(ctx, x0 + box * 0.12, y0 + box * 0.92, box * 0.22, Math.sin(t * 1.5) * 0.07, '#14532d', '#4ade80');
        dvr3_fern(ctx, x0 + box * 0.88, y0 + box * 0.92, box * 0.20, -Math.sin(t * 1.3) * 0.07, '#14532d', '#4ade80');

        // Complete Friendly Brontosaurus
        dvr3_bronto(ctx, cx + box * 0.04 - eyeSign * 4, y0 + box * 0.68, box * 0.22, t, false, false);

        // Dual-Depth Pterosaurs
        dvr3_ptero(ctx, cx - Math.sin(t * 0.46) * box * 0.30 - eyeSign * 6, y0 + box * 0.22, box * 0.068, '#2dd4bf', '#0f766e', t, 1.3);
        dvr3_ptero(ctx, cx + Math.sin(t * 0.65) * box * 0.28 + eyeSign * 8, y0 + box * 0.32 + Math.cos(t * 1.3) * box * 0.04, box * 0.105, '#f97316', '#9a3412', t, 0);
      } else if (ch === 2) {
        // ACT 3: Panoramic Train Observation Window — Volcano Bubble Valley (10x10 60% Mosaic 4s Alternation)
        drawDinoSky3(ctx, x0, y0, box, '#451a03', '#78350f'); // Warm wood carriage interior
        const alt4 = Math.floor(Math.max(0, t) / 4) % 2 === 1;
        const phase = isLeft ? (alt4 ? 1 : 0) : (alt4 ? 0 : 1);
        const gridN = 10, winW = box * 0.72, winH = box * 0.58;
        const wx0 = cx - winW / 2, wy0 = cy - winH / 2 - box * 0.02;
        const cw = winW / gridN, chh = winH / gridN;

        ctx.save();
        ctx.beginPath(); ctx.roundRect(wx0, wy0, winW, winH, 24); ctx.clip();
        drawDinoSky3(ctx, wx0, wy0, winW, '#312e81', '#7c2d12', '#fb923c');

        // Detailed Volcano Cone + Glowing Lava Rim & Smoke Plume
        const vx = cx, vyTop = wy0 + winH * 0.42;
        for (let sm = 0; sm < 3; sm++) {
          const sp = (t * 0.45 + sm * 0.33) % 1;
          ctx.fillStyle = 'rgba(226,232,240,' + ((1 - sp) * 0.45).toFixed(2) + ')';
          ctx.beginPath(); ctx.arc(vx + Math.sin(t + sm) * 14 * sp, vyTop - sp * winH * 0.36, box * (0.04 + sp * 0.07), 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#57534e';
        ctx.beginPath();
        ctx.moveTo(cx - winW * 0.34, wy0 + winH);
        ctx.lineTo(cx - winW * 0.08, vyTop);
        ctx.lineTo(cx + winW * 0.08, vyTop);
        ctx.lineTo(cx + winW * 0.34, wy0 + winH);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#f97316';
        ctx.beginPath(); ctx.ellipse(cx, vyTop, winW * 0.085, winH * 0.04, 0, 0, Math.PI * 2); ctx.fill();
        // Lava rivers
        ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = Math.max(2, box * 0.012);
        ctx.beginPath(); ctx.moveTo(cx - 4, vyTop); ctx.quadraticCurveTo(cx - 18, vyTop + winH * 0.18, cx - 10, vyTop + winH * 0.36); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx + 6, vyTop); ctx.quadraticCurveTo(cx + 20, vyTop + winH * 0.16, cx + 12, vyTop + winH * 0.32); ctx.stroke();

        // Cute green hills & tiny Brontosaurus watching bubbles
        ctx.fillStyle = '#15803d';
        ctx.beginPath(); ctx.ellipse(wx0 + winW * 0.18, wy0 + winH, winW * 0.40, winH * 0.25, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(wx0 + winW * 0.82, wy0 + winH, winW * 0.40, winH * 0.25, 0, 0, Math.PI * 2); ctx.fill();
        dvr3_bronto(ctx, wx0 + winW * 0.20, wy0 + winH * 0.84, box * 0.095, t, false, true);

        // Translucent glossy rising rainbow bubbles
        const bCols = ['#38bdf8', '#f472b6', '#facc15', '#4ade80', '#c084fc'];
        for (let b = 0; b < 9; b++) {
          const bp = (t * 0.28 + b * 0.11) % 1;
          const bbx = cx + Math.sin(t * 1.9 + b * 1.3) * winW * 0.28 + eyeSign * (b % 2 === 0 ? 5 : -4);
          const bby = vyTop - bp * winH * 0.40;
          const bbr = box * (0.020 + (b % 3) * 0.009);
          ctx.fillStyle = bCols[b % bCols.length]; ctx.globalAlpha = 0.72;
          ctx.beginPath(); ctx.arc(bbx, bby, bbr, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.6; ctx.stroke();
          ctx.fillStyle = 'rgba(255,255,255,0.8)';
          ctx.beginPath(); ctx.arc(bbx - bbr * 0.32, bby - bbr * 0.32, bbr * 0.24, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;

        // 10x10 60% brightness dichoptic checkerboard overlay (4s alternation)
        for (let r = 0; r < gridN; r++) {
          for (let c = 0; c < gridN; c++) {
            const on = (r + c) % 2 === phase;
            ctx.fillStyle = on ? 'rgba(251,146,60,0.42)' : 'rgba(15,23,42,0.48)';
            ctx.fillRect(wx0 + c * cw, wy0 + r * chh, cw + 0.5, chh + 0.5);
          }
        }
        ctx.restore();

        // Ornate brass-rimmed train window frame
        ctx.strokeStyle = '#facc15'; ctx.lineWidth = Math.max(4, box * 0.018);
        ctx.beginPath(); ctx.roundRect(wx0, wy0, winW, winH, 24); ctx.stroke();
      } else if (ch === 3) {
        // ACT 4: Starlit Clearing — Complete Friendly T-Rex, Sonic Hex-Shield & Rainbow Dino Egg in Nest
        drawDinoSky3(ctx, x0, y0, box, '#0f172a', '#1e1b4b', '#312e81');
        // Twinkling stars
        for (let st = 0; st < 16; st++) {
          const sx = x0 + ((st * 41) % 92 + 4) / 100 * box;
          const sy = y0 + ((st * 29) % 44 + 4) / 100 * box;
          ctx.fillStyle = 'rgba(254,240,138,' + (0.4 + 0.5 * Math.sin(t * 2.5 + st)).toFixed(2) + ')';
          ctx.beginPath(); ctx.arc(sx, sy, 2 + (st % 2), 0, Math.PI * 2); ctx.fill();
        }
        // Canyon cliffs & clearing ground
        ctx.fillStyle = '#0f291e';
        ctx.fillRect(x0, y0 + box * 0.68, box, box * 0.32);
        dvr3_fern(ctx, x0 + box * 0.08, y0 + box * 0.78, box * 0.18, Math.sin(t * 1.4) * 0.06, '#14532d', '#4ade80');
        dvr3_fern(ctx, x0 + box * 0.92, y0 + box * 0.78, box * 0.18, -Math.sin(t * 1.4) * 0.06, '#14532d', '#4ade80');

        // Complete standing T-Rex on left-center sending gentle sonic music rings
        dvr3_trex(ctx, cx - box * 0.24 - eyeSign * 4, y0 + box * 0.56, box * 0.18, t);
        for (let r = 0; r < 3; r++) {
          const rp = (t * 0.45 + r * 0.33) % 1;
          const sx = (cx - box * 0.10) + rp * box * 0.18;
          const sy = y0 + box * 0.48 + rp * box * 0.04;
          ctx.strokeStyle = r % 2 === 0 ? '#38bdf8' : '#f472b6';
          ctx.globalAlpha = 1 - rp * 0.7;
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(sx, sy, box * (0.02 + rp * 0.03), -0.8, 0.8); ctx.stroke();
        }
        ctx.globalAlpha = 1;

        // Breathing Golden Hexagonal Sonic Shield
        const breath = 0.82 + 0.18 * Math.sin(t * 1.15);
        const ex = cx + box * 0.10 + eyeSign * 5, ey = cy + box * 0.05;
        const shieldR = box * 0.19 * breath;
        ctx.save();
        ctx.translate(ex, ey);
        ctx.rotate(t * 0.14);
        ctx.strokeStyle = '#facc15'; ctx.fillStyle = 'rgba(250,204,21,0.12)'; ctx.lineWidth = Math.max(2.5, box * 0.01);
        ctx.beginPath();
        for (let s = 0; s < 6; s++) {
          const a = s * Math.PI / 3;
          if (s === 0) ctx.moveTo(Math.cos(a) * shieldR, Math.sin(a) * shieldR);
          else ctx.lineTo(Math.cos(a) * shieldR, Math.sin(a) * shieldR);
        }
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();

        // Twig-woven dinosaur nest
        ctx.fillStyle = '#78350f';
        ctx.beginPath(); ctx.ellipse(ex, ey + box * 0.08, box * 0.11, box * 0.04, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#a16207'; ctx.lineWidth = 2.5; ctx.stroke();

        // Glowing Rainbow Dino Egg with central focus star
        const eg = ctx.createLinearGradient(ex, ey - box * 0.09, ex, ey + box * 0.08);
        eg.addColorStop(0, '#f472b6'); eg.addColorStop(0.5, '#facc15'); eg.addColorStop(1, '#38bdf8');
        ctx.fillStyle = eg;
        ctx.beginPath(); ctx.ellipse(ex, ey + box * 0.01, box * 0.064, box * 0.088, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
        drawStarShape(ctx, ex, ey + box * 0.01, box * (0.036 * breath), '#ffffff');
      } else {
        // ACT 5: Sunset Dinosaur Lake Gentle Slow-Train Cruise (NO Fireworks!)
        drawDinoSky3(ctx, x0, y0, box, '#312e81', '#be185d', '#fb923c');
        // Setting warm sun
        ctx.fillStyle = 'rgba(253,224,71,0.82)';
        ctx.beginPath(); ctx.arc(cx - eyeSign * 3, y0 + box * 0.54, box * 0.11, 0, Math.PI * 2); ctx.fill();
        // Distant mountain ridge silhouette
        ctx.fillStyle = '#4c1d95';
        ctx.beginPath(); ctx.moveTo(x0, y0 + box * 0.58); ctx.lineTo(x0 + box * 0.25, y0 + box * 0.38); ctx.lineTo(x0 + box * 0.52, y0 + box * 0.54); ctx.lineTo(x0 + box * 0.78, y0 + box * 0.35); ctx.lineTo(x0 + box, y0 + box * 0.58); ctx.closePath(); ctx.fill();
        // Shimmering tranquil lake
        drawDinoSky3(ctx, x0, y0 + box * 0.56, box * 0.44, '#0369a1', '#082f49');
        ctx.fillStyle = 'rgba(253,224,71,0.40)';
        for (let wv = 0; wv < 5; wv++) {
          const wy = y0 + box * (0.61 + wv * 0.06);
          const ww = box * (0.19 - wv * 0.025) + Math.sin(t * 1.4 + wv) * box * 0.02;
          ctx.fillRect(cx - ww / 2, wy, ww, 3);
        }
        // Slow evening train gliding across the low lakeside bridge
        const stx = x0 + ((t * 0.06) % 1.35 - 0.18) * box;
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(x0, y0 + box * 0.56, box, box * 0.02);
        dvr3_sideTrain(ctx, stx, y0 + box * 0.555, box * 0.10, t);

        // Peaceful lakeside Brontosaurus silhouettes (parent & baby!)
        dvr3_bronto(ctx, x0 + box * 0.22, y0 + box * 0.72, box * 0.14, t, true, true);
        dvr3_bronto(ctx, x0 + box * 0.36, y0 + box * 0.76, box * 0.085, t + 1.2, true, true);
        // Foreground swaying ferns framing edges
        dvr3_fern(ctx, x0 + box * 0.08, y0 + box * 0.96, box * 0.22, Math.sin(t * 1.1) * 0.05, '#0f172a', '#1e293b');
        dvr3_fern(ctx, x0 + box * 0.92, y0 + box * 0.96, box * 0.22, -Math.sin(t * 1.1) * 0.05, '#0f172a', '#1e293b');
        // Soft clouds & gliding birds
        ctx.fillStyle = 'rgba(255,237,213,0.48)';
        for (let cl = 0; cl < 3; cl++) {
          const clx = x0 + ((t * 0.025 + cl * 0.35) % 1) * box;
          ctx.beginPath(); ctx.ellipse(clx, y0 + box * (0.20 + cl * 0.07), box * 0.10, box * 0.024, 0, 0, Math.PI * 2); ctx.fill();
        }
        for (let bd = 0; bd < 3; bd++) {
          const bdx = x0 + ((t * 0.045 + bd * 0.28) % 1) * box + eyeSign * 4;
          const bdy = y0 + box * (0.30 + bd * 0.05) + Math.sin(t * 2.0 + bd) * box * 0.015;
          ctx.strokeStyle = '#fef3c7'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(bdx - 8, bdy - 3); ctx.quadraticCurveTo(bdx - 4, bdy - 7, bdx, bdy); ctx.quadraticCurveTo(bdx + 4, bdy - 7, bdx + 8, bdy - 3); ctx.stroke();
        }
      }

      // Compact half-scale Armor Hero: EXACTLY 1 per eye on opposite flanks, 30s 1:1 swap
      const heroPairs = [['flame', 'wind'], ['wind', 'snow'], ['snow', 'earth'], ['earth', 'emperor'], ['emperor', 'flame']];
      const pair = heroPairs[ch];
      const hType = showLeftHero ? pair[0] : pair[1];
      const hx = showLeftHero ? (cx - box * 0.37 + eyeSign * box * 0.010) : (cx + box * 0.37 + eyeSign * box * 0.010);
      const hy = cy + box * 0.06 + Math.sin(t * 2.0 + (showLeftHero ? 0 : 1.4)) * box * 0.02;
      drawVRArmorHero(ctx, hx, hy, heroS, hType, t + (showLeftHero ? 0 : 0.4), showLeftHero ? 0.10 : -0.10, 0.34);

      // Clinical-metric bottom caption pill
      const captions = [
        '第1幕 · 铠甲列车入恐龙谷（纵深融像）',
        '第2幕 · 长颈龙与翼龙谷（立体追视）',
        '第3幕 · 车窗火山泡泡谷（4s脱抑制）',
        '第4幕 · 霸王龙音波护盾（呼吸凝视）',
        '第5幕 · 夕阳湖畔慢车（柔和放松）'
      ];
      const cap = captions[ch];
      ctx.save();
      ctx.font = `700 ${Math.max(10, Math.round(box * 0.036))}px sans-serif`;
      const tw = ctx.measureText(cap).width + box * 0.08;
      const th = Math.max(18, box * 0.068);
      ctx.fillStyle = 'rgba(2,6,23,0.74)';
      ctx.beginPath(); ctx.roundRect(cx - tw / 2, y0 + box - th - box * 0.028, tw, th, th / 2); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(cap, cx, y0 + box - th / 2 - box * 0.028);
      ctx.restore();

      ctx.restore();
    }

    
    // =========================================================================
    // TEMPLATE 04 (v7.5.0): Storybook-Grade 5-Act Crystal City VR
    // =========================================================================
    function dvr4_crystalCluster(ctx, x, y, s, col, colLight, tilt) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(tilt || 0);
      const specs = [[-0.28, 0.72, -0.22], [0, 1.0, 0], [0.28, 0.68, 0.24]];
      specs.forEach(([ox, h, ang]) => {
        ctx.save();
        ctx.translate(ox * s, 0);
        ctx.rotate(ang);
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(-s * 0.16, 0); ctx.lineTo(-s * 0.12, -s * h * 0.76);
        ctx.lineTo(0, -s * h); ctx.lineTo(s * 0.12, -s * h * 0.76);
        ctx.lineTo(s * 0.16, 0); ctx.closePath(); ctx.fill();
        ctx.fillStyle = colLight;
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(0, -s * h); ctx.lineTo(s * 0.12, -s * h * 0.76); ctx.lineTo(s * 0.16, 0); ctx.closePath(); ctx.fill();
        ctx.restore();
      });
      ctx.restore();
    }

    function dvr4_spire(ctx, x, y, w, h, col, glow) {
      ctx.save();
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(x - w / 2, y); ctx.lineTo(x - w * 0.34, y - h * 0.72);
      ctx.lineTo(x, y - h); ctx.lineTo(x + w * 0.34, y - h * 0.72);
      ctx.lineTo(x + w / 2, y); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = glow; ctx.lineWidth = 1.6; ctx.stroke();
      // Glowing spire windows
      ctx.fillStyle = '#fef08a';
      for (let i = 0; i < 3; i++) {
        ctx.fillRect(x - w * 0.12, y - h * (0.25 + i * 0.16), w * 0.24, h * 0.08);
      }
      ctx.restore();
    }

    function dvr4_airship(ctx, x, y, s, col, colLight, t, dir) {
      ctx.save();
      ctx.translate(x, y + Math.sin(t * 2.5) * s * 0.06);
      ctx.scale(dir || 1, 1);
      // Thruster flame
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.moveTo(-s * 0.68, 0); ctx.lineTo(-s * (1.05 + Math.sin(t * 20) * 0.14), -s * 0.08); ctx.lineTo(-s * (1.05 + Math.sin(t * 20) * 0.14), s * 0.08); ctx.closePath(); ctx.fill();
      // Crystal Balloon Hull
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.ellipse(0, -s * 0.14, s * 0.72, s * 0.32, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = colLight;
      ctx.beginPath(); ctx.ellipse(0, -s * 0.24, s * 0.56, s * 0.11, 0, 0, Math.PI * 2); ctx.fill();
      // Gondola cabin
      ctx.fillStyle = '#1e293b';
      ctx.beginPath(); ctx.roundRect(-s * 0.32, s * 0.16, s * 0.64, s * 0.22, 6); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-s * 0.22, s * 0.21, s * 0.14, s * 0.10);
      ctx.fillRect(s * 0.04, s * 0.21, s * 0.14, s * 0.10);
      // Spinning propeller
      const propH = Math.abs(Math.sin(t * 24)) * s * 0.24 + s * 0.04;
      ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(s * 0.74, -s * 0.14 - propH); ctx.lineTo(s * 0.74, -s * 0.14 + propH); ctx.stroke();
      ctx.restore();
    }

    function drawCrystalCityVR4(ctx, cx, cy, box, t, eyeSign) {
      t = Math.max(0, Number(t) || 0);
      const isLeft = eyeSign < 0;
      const x0 = cx - box / 2, y0 = cy - box / 2;
      const ch = Math.max(0, Math.min(4, Math.floor(t / 120)));
      const heroS = box * 0.048;
      const swap30 = Math.floor(t / 30) % 2 === 1;
      const showLeftHero = isLeft ? !swap30 : swap30;

      ctx.save();
      ctx.beginPath(); ctx.roundRect(x0, y0, box, box, 18); ctx.clip();

      if (ch === 0) {
        // ACT 1: Crystal Minecart Entering Floating Crystal City Portal (Depth Fusion)
        drawDinoSky3(ctx, x0, y0, box, '#0f0a2a', '#1e1b4b', '#312e81');
        const vpx = cx + Math.sin(t * 0.45) * box * 0.03;
        const vpy = cy - box * 0.08 + Math.cos(t * 0.35) * box * 0.02;

        // Glowing amethyst cavern depth arches
        for (let k = 0; k < 10; k++) {
          const z = (t * 0.28 + k / 10) % 1;
          const rad = box * (0.14 + z * z * 0.50);
          const disp = eyeSign * box * 0.020 * (z - 0.3);
          ctx.strokeStyle = k % 2 === 0 ? 'rgba(192,132,252,' + (0.24 + z * 0.58).toFixed(2) + ')' : 'rgba(56,189,248,' + (0.24 + z * 0.58).toFixed(2) + ')';
          ctx.lineWidth = Math.max(2, z * box * 0.022);
          ctx.beginPath(); ctx.arc(vpx + disp, vpy + box * 0.06, rad, Math.PI * 0.90, Math.PI * 2.10); ctx.stroke();
        }
        // Floating Crystal City Portal at tunnel exit
        const pr = box * 0.24;
        ctx.save();
        ctx.beginPath(); ctx.arc(vpx, vpy + box * 0.05, pr, 0, Math.PI * 2); ctx.clip();
        drawDinoSky3(ctx, vpx - pr, vpy + box * 0.05 - pr, pr * 2, '#0284c7', '#7dd3fc', '#e0f2fe');
        dvr4_spire(ctx, vpx - pr * 0.32, vpy + pr * 0.48, pr * 0.32, pr * 0.85, '#38bdf8', '#e0f2fe');
        dvr4_spire(ctx, vpx, vpy + pr * 0.45, pr * 0.40, pr * 1.10, '#818cf8', '#fef08a');
        dvr4_spire(ctx, vpx + pr * 0.34, vpy + pr * 0.48, pr * 0.30, pr * 0.80, '#22d3ee', '#e0f2fe');
        ctx.restore();
        ctx.strokeStyle = '#67e8f9'; ctx.lineWidth = Math.max(2.5, box * 0.012);
        ctx.beginPath(); ctx.arc(vpx, vpy + box * 0.05, pr, 0, Math.PI * 2); ctx.stroke();

        // Converging crystal minecart tracks
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = Math.max(2.5, box * 0.012);
        ctx.beginPath(); ctx.moveTo(x0 + box * 0.20, y0 + box); ctx.lineTo(vpx - box * 0.04, vpy + box * 0.20); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x0 + box * 0.80, y0 + box); ctx.lineTo(vpx + box * 0.04, vpy + box * 0.20); ctx.stroke();
        for (let s = 0; s < 7; s++) {
          const sp = (t * 0.55 + s / 7) % 1;
          const sy = vpy + box * 0.20 + sp * sp * (y0 + box - (vpy + box * 0.20));
          const hw = box * (0.04 + sp * sp * 0.30);
          ctx.fillStyle = '#475569'; ctx.fillRect(vpx - hw, sy, hw * 2, Math.max(2.5, sp * 6));
        }
        // Cavern crystal clusters on left & right walls
        dvr4_crystalCluster(ctx, x0 + box * 0.12, y0 + box * 0.94, box * 0.22, '#9333ea', '#e879f9', 0.15);
        dvr4_crystalCluster(ctx, x0 + box * 0.88, y0 + box * 0.94, box * 0.22, '#0284c7', '#67e8f9', -0.15);

        // Detailed Crystal Minecart filled with glowing gems + headlamp
        const mx = cx + eyeSign * 4, my = y0 + box * 0.74 + Math.sin(t * 8) * box * 0.008;
        const ms = box * 0.18;
        dvr4_crystalCluster(ctx, mx, my - ms * 0.18, ms * 0.85, '#38bdf8', '#fef08a', 0);
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.moveTo(mx - ms * 0.65, my - ms * 0.22); ctx.lineTo(mx + ms * 0.65, my - ms * 0.22);
        ctx.lineTo(mx + ms * 0.48, my + ms * 0.35); ctx.lineTo(mx - ms * 0.48, my + ms * 0.35);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(mx, my + ms * 0.06, ms * 0.14, 0, Math.PI * 2); ctx.fill();
      } else if (ch === 1) {
        // ACT 2: Floating Crystal Spires, Rainbow Light Bridges & Dual-Depth Airships (Stereopsis Pursuit)
        drawDinoSky3(ctx, x0, y0, box, '#0369a1', '#38bdf8', '#e0f2fe');
        // Rainbow light bridges connecting spires
        const bridgeY = y0 + box * 0.54;
        ctx.strokeStyle = 'rgba(253,224,71,0.72)'; ctx.lineWidth = Math.max(3, box * 0.015);
        ctx.beginPath(); ctx.moveTo(x0 + box * 0.18, bridgeY); ctx.quadraticCurveTo(cx, bridgeY - box * 0.08, x0 + box * 0.82, bridgeY); ctx.stroke();
        ctx.strokeStyle = 'rgba(244,114,182,0.58)'; ctx.lineWidth = Math.max(2, box * 0.010);
        ctx.beginPath(); ctx.moveTo(x0 + box * 0.18, bridgeY + 5); ctx.quadraticCurveTo(cx, bridgeY - box * 0.05, x0 + box * 0.82, bridgeY + 5); ctx.stroke();

        // Floating Crystal Islands & Spires
        dvr4_spire(ctx, x0 + box * 0.22 - eyeSign * 4, y0 + box * 0.78, box * 0.16, box * 0.44, '#0284c7', '#bae6fd');
        dvr4_spire(ctx, cx - eyeSign * 3, y0 + box * 0.74, box * 0.22, box * 0.54, '#6366f1', '#fef08a');
        dvr4_spire(ctx, x0 + box * 0.78 - eyeSign * 4, y0 + box * 0.78, box * 0.16, box * 0.42, '#0ea5e9', '#bae6fd');

        // Far silver airship (negative disparity)
        const farX = cx - Math.sin(t * 0.44) * box * 0.30 - eyeSign * 6;
        const farDir = Math.cos(t * 0.44) <= 0 ? 1 : -1;
        dvr4_airship(ctx, farX, y0 + box * 0.24, box * 0.095, '#94a3b8', '#f8fafc', t, farDir);

        // Near hero blue-gold Armor Airship (positive disparity for pursuit)
        const nearX = cx + Math.sin(t * 0.62) * box * 0.28 + eyeSign * 8;
        const nearDir = Math.cos(t * 0.62) >= 0 ? 1 : -1;
        dvr4_airship(ctx, nearX, y0 + box * 0.38 + Math.cos(t * 1.2) * box * 0.04, box * 0.145, '#2563eb', '#93c5fd', t, nearDir);
      } else if (ch === 2) {
        // ACT 3: Grand Crystal Cathedral Arched Window + Crystal Whale (10x10 60% 4s Alternation)
        drawDinoSky3(ctx, x0, y0, box, '#1e1b4b', '#312e81');
        const alt4 = Math.floor(t / 4) % 2 === 1;
        const phase = isLeft ? (alt4 ? 1 : 0) : (alt4 ? 0 : 1);
        const gridN = 10, winW = box * 0.68, winH = box * 0.64;
        const wx0 = cx - winW / 2, wy0 = cy - winH / 2 - box * 0.02;
        const cw = winW / gridN, chh = winH / gridN;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(wx0, wy0 + winH); ctx.lineTo(wx0, wy0 + winH * 0.40);
        ctx.quadraticCurveTo(wx0, wy0, cx, wy0);
        ctx.quadraticCurveTo(wx0 + winW, wy0, wx0 + winW, wy0 + winH * 0.40);
        ctx.lineTo(wx0 + winW, wy0 + winH); ctx.closePath(); ctx.clip();

        drawDinoSky3(ctx, wx0, wy0, winH, '#020617', '#0f172a', '#1e3a8a');
        // Luminous Crystal Whale gliding past window
        const wx = cx + Math.sin(t * 0.42) * winW * 0.28 + eyeSign * 6;
        const wy = cy - box * 0.04 + Math.cos(t * 0.8) * box * 0.04;
        const wDir = Math.cos(t * 0.42) >= 0 ? 1 : -1;
        ctx.save();
        ctx.translate(wx, wy); ctx.scale(wDir, 1);
        ctx.fillStyle = 'rgba(103,232,249,0.82)';
        ctx.beginPath(); ctx.ellipse(0, 0, box * 0.14, box * 0.065, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-box * 0.12, 0); ctx.lineTo(-box * 0.21, -box * 0.055 + Math.sin(t * 3.5) * 6); ctx.lineTo(-box * 0.18, 0); ctx.lineTo(-box * 0.21, box * 0.055 + Math.sin(t * 3.5) * 6); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(box * 0.08, -box * 0.01, box * 0.012, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // 10x10 60% brightness dichoptic overlay
        for (let r = 0; r < gridN; r++) {
          for (let c = 0; c < gridN; c++) {
            const on = (r + c) % 2 === phase;
            ctx.fillStyle = on ? 'rgba(56,189,248,0.42)' : 'rgba(15,23,42,0.50)';
            ctx.fillRect(wx0 + c * cw, wy0 + r * chh, cw + 0.5, chh + 0.5);
          }
        }
        ctx.restore();
        // Golden cathedral arch frame
        ctx.strokeStyle = '#facc15'; ctx.lineWidth = Math.max(3.5, box * 0.016);
        ctx.beginPath();
        ctx.moveTo(wx0, wy0 + winH); ctx.lineTo(wx0, wy0 + winH * 0.40);
        ctx.quadraticCurveTo(wx0, wy0, cx, wy0);
        ctx.quadraticCurveTo(wx0 + winW, wy0, wx0 + winW, wy0 + winH * 0.40);
        ctx.lineTo(wx0 + winW, wy0 + winH); ctx.closePath(); ctx.stroke();
      } else if (ch === 3) {
        // ACT 4: Emperor Crystal Core Resonance (Breathing Gyroscope Rings + Converging Shards)
        drawDinoSky3(ctx, x0, y0, box, '#090d26', '#1e1b4b', '#312e81');
        const breath = 0.82 + 0.20 * Math.sin(t * 1.15);
        const coreX = cx + eyeSign * 5, coreY = cy - box * 0.02;

        // Converging crystal energy motes
        for (let i = 0; i < 12; i++) {
          const p = 1 - ((t * 0.35 + i / 12) % 1);
          const ang = i * (Math.PI * 2 / 12) + t * 0.3;
          const dist = box * (0.08 + p * 0.36);
          ctx.fillStyle = i % 2 === 0 ? '#67e8f9' : '#fde047';
          ctx.beginPath(); ctx.arc(coreX + Math.cos(ang) * dist, coreY + Math.sin(ang) * dist, box * (0.012 + (1 - p) * 0.01), 0, Math.PI * 2); ctx.fill();
        }
        // Rotating dual gyroscopic golden rings
        ctx.save();
        ctx.translate(coreX, coreY);
        ctx.strokeStyle = '#facc15'; ctx.lineWidth = Math.max(2.5, box * 0.01);
        ctx.save(); ctx.rotate(t * 0.4); ctx.beginPath(); ctx.ellipse(0, 0, box * 0.24 * breath, box * 0.11 * breath, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
        ctx.save(); ctx.rotate(-t * 0.35 + 1.0); ctx.strokeStyle = '#38bdf8'; ctx.beginPath(); ctx.ellipse(0, 0, box * 0.24 * breath, box * 0.11 * breath, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();

        // Multi-faceted Emperor Crystal Core
        const cr = box * 0.14 * breath;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.moveTo(0, -cr); ctx.lineTo(cr * 0.72, 0); ctx.lineTo(0, cr); ctx.lineTo(-cr * 0.72, 0); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#bae6fd';
        ctx.beginPath(); ctx.moveTo(0, -cr); ctx.lineTo(cr * 0.72, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
        drawStarShape(ctx, 0, 0, cr * 0.45, '#fef08a');
        ctx.restore();
      } else {
        // ACT 5: Aurora Crystal Lake Gentle Skiff Return (NO Fireworks!)
        drawDinoSky3(ctx, x0, y0, box, '#020617', '#1e1b4b', '#0f766e');
        // Soft swaying emerald-violet aurora ribbon
        ctx.save();
        ctx.globalAlpha = 0.38;
        ctx.strokeStyle = '#34d399'; ctx.lineWidth = box * 0.07; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x0, y0 + box * 0.26);
        ctx.bezierCurveTo(x0 + box * 0.33, y0 + box * (0.14 + Math.sin(t * 0.5) * 0.05), x0 + box * 0.66, y0 + box * (0.34 - Math.sin(t * 0.5) * 0.05), x0 + box, y0 + box * 0.20);
        ctx.stroke();
        ctx.restore();

        // Distant silhouette Crystal City on horizon
        dvr4_spire(ctx, cx - box * 0.16, y0 + box * 0.56, box * 0.09, box * 0.22, '#312e81', '#67e8f9');
        dvr4_spire(ctx, cx, y0 + box * 0.56, box * 0.12, box * 0.30, '#3730a3', '#fef08a');
        dvr4_spire(ctx, cx + box * 0.16, y0 + box * 0.56, box * 0.09, box * 0.20, '#312e81', '#67e8f9');

        // Calm starlight lake + reflections
        drawDinoSky3(ctx, x0, y0 + box * 0.56, box * 0.44, '#0c4a6e', '#082f49');
        ctx.fillStyle = 'rgba(103,232,249,0.28)';
        for (let wv = 0; wv < 5; wv++) {
          const wy = y0 + box * (0.62 + wv * 0.06);
          const ww = box * (0.22 - wv * 0.025) + Math.sin(t * 1.2 + wv) * box * 0.02;
          ctx.fillRect(cx - ww / 2, wy, ww, 3);
        }
        // Peaceful glowing crystal skiff gliding across lake
        const bx = cx + Math.sin(t * 0.32) * box * 0.22 + eyeSign * 5;
        const by = y0 + box * 0.72 + Math.cos(t * 1.2) * box * 0.012;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.moveTo(bx - box * 0.09, by); ctx.lineTo(bx + box * 0.09, by); ctx.lineTo(bx + box * 0.06, by + box * 0.04); ctx.lineTo(bx - box * 0.06, by + box * 0.04); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(bx, by - box * 0.015, box * 0.018, 0, Math.PI * 2); ctx.fill();

        // Gentle drifting firefly motes
        for (let f = 0; f < 8; f++) {
          const fx = x0 + ((f * 13 + t * 4) % 90 + 5) / 100 * box;
          const fy = y0 + box * (0.30 + (f % 4) * 0.12) + Math.sin(t * 1.5 + f) * box * 0.02;
          ctx.fillStyle = 'rgba(254,240,138,' + (0.4 + 0.45 * Math.sin(t * 2 + f)).toFixed(2) + ')';
          ctx.beginPath(); ctx.arc(fx, fy, 3, 0, Math.PI * 2); ctx.fill();
        }
      }

      // Compact half-scale Armor Hero: EXACTLY 1 per eye on opposite flanks, 30s 1:1 swap
      const heroPairs = [['flame', 'wind'], ['wind', 'snow'], ['snow', 'earth'], ['earth', 'emperor'], ['emperor', 'flame']];
      const pair = heroPairs[ch];
      const hType = showLeftHero ? pair[0] : pair[1];
      const hx = showLeftHero ? (cx - box * 0.37 + eyeSign * box * 0.010) : (cx + box * 0.37 + eyeSign * box * 0.010);
      const hy = cy + box * 0.06 + Math.sin(t * 2.0 + (showLeftHero ? 0 : 1.4)) * box * 0.02;
      drawVRArmorHero(ctx, hx, hy, heroS, hType, t + (showLeftHero ? 0 : 0.4), showLeftHero ? 0.10 : -0.10, 0.34);

      // Clinical-metric bottom caption pill
      const captions = [
        '第1幕 · 水晶矿车入城（纵深融像）',
        '第2幕 · 双层飞艇巡航（立体追视）',
        '第3幕 · 水晶殿堂彩窗（4s脱抑制）',
        '第4幕 · 帝皇晶核共振（呼吸凝视）',
        '第5幕 · 星光水晶湖返航（柔和放松）'
      ];
      const cap = captions[ch];
      ctx.save();
      ctx.font = `700 ${Math.max(10, Math.round(box * 0.036))}px sans-serif`;
      const tw = ctx.measureText(cap).width + box * 0.08;
      const th = Math.max(18, box * 0.068);
      ctx.fillStyle = 'rgba(2,6,23,0.74)';
      ctx.beginPath(); ctx.roundRect(cx - tw / 2, y0 + box - th - box * 0.028, tw, th, th / 2); ctx.fill();
      ctx.fillStyle = '#bae6fd';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(cap, cx, y0 + box - th / 2 - box * 0.028);
      ctx.restore();

      ctx.restore();
    }


    /* ---- TEMPLATE 05: Storybook 5-Act Rainbow Sky Pilot VR (Flagship v7.6.0) ---- */
    function drawSkyPilotVR5(ctx, cx, cy, box, t, eyeSign) {
      t = Math.max(0, Number(t) || 0);
      const ch = Math.max(0, Math.min(4, Math.floor(t / 120)));
      const lt = t - ch * 120;
      const x0 = cx - box / 2, y0 = cy - box / 2;
      const isLeft = eyeSign < 0;
      const disp = eyeSign * box * 0.015;

      function drawFluffyCloud(px, py, sc, col = '#ffffff', shade = '#cbd5e1') {
        ctx.save();
        ctx.fillStyle = shade;
        ctx.beginPath();
        ctx.arc(px - sc * 0.72, py + sc * 0.14, sc * 0.44, 0, Math.PI * 2);
        ctx.arc(px + sc * 0.72, py + sc * 0.14, sc * 0.42, 0, Math.PI * 2);
        ctx.arc(px, py + sc * 0.18, sc * 0.56, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(px - sc * 0.65, py, sc * 0.42, 0, Math.PI * 2);
        ctx.arc(px - sc * 0.12, py - sc * 0.22, sc * 0.54, 0, Math.PI * 2);
        ctx.arc(px + sc * 0.46, py - sc * 0.06, sc * 0.46, 0, Math.PI * 2);
        ctx.arc(px + sc * 0.78, py + sc * 0.08, sc * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      function drawStoryBiplane(px, py, sc, bank) {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(bank);
        // Trailing wind scarf
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = Math.max(2, sc * 0.06); ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-sc * 0.06, -sc * 0.24);
        ctx.quadraticCurveTo(-sc * 0.22, -sc * 0.34 + Math.sin(t * 10) * sc * 0.07, -sc * 0.40, -sc * 0.26 + Math.cos(t * 9) * sc * 0.08);
        ctx.stroke();
        // Lower wing
        ctx.fillStyle = '#b91c1c'; ctx.strokeStyle = '#450a0a'; ctx.lineWidth = Math.max(1.5, sc * 0.03);
        ctx.beginPath(); ctx.roundRect(-sc * 0.88, sc * 0.05, sc * 1.76, sc * 0.18, sc * 0.08); ctx.fill(); ctx.stroke();
        // Wing struts
        ctx.strokeStyle = '#fef3c7'; ctx.lineWidth = Math.max(1.6, sc * 0.035);
        for (const sx of [-0.56, -0.28, 0.28, 0.56]) {
          ctx.beginPath(); ctx.moveTo(sc * sx, -sc * 0.28); ctx.lineTo(sc * sx, sc * 0.14); ctx.stroke();
        }
        // Upper wing (crimson + golden star emblem)
        ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = Math.max(1.5, sc * 0.03);
        ctx.beginPath(); ctx.roundRect(-sc * 0.96, -sc * 0.34, sc * 1.92, sc * 0.20, sc * 0.09); ctx.fill(); ctx.stroke();
        // Fuselage
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath(); ctx.ellipse(0, -sc * 0.02, sc * 0.24, sc * 0.30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Wooden nose & cowl
        ctx.fillStyle = '#92400e';
        ctx.beginPath(); ctx.arc(0, sc * 0.04, sc * 0.16, 0, Math.PI * 2); ctx.fill();
        // Landing wheels
        ctx.fillStyle = '#1e293b';
        ctx.beginPath(); ctx.arc(-sc * 0.26, sc * 0.32, sc * 0.09, 0, Math.PI * 2); ctx.arc(sc * 0.26, sc * 0.32, sc * 0.09, 0, Math.PI * 2); ctx.fill();
        // Spinning propeller blur + blades
        ctx.save();
        ctx.translate(0, sc * 0.04);
        ctx.rotate(t * 24);
        ctx.fillStyle = 'rgba(255,255,255,0.32)';
        ctx.beginPath(); ctx.arc(0, 0, sc * 0.30, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.ellipse(0, 0, sc * 0.32, sc * 0.045, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(0, 0, sc * 0.045, sc * 0.32, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#dc2626';
        ctx.beginPath(); ctx.arc(0, 0, sc * 0.06, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        ctx.restore();
      }

      ctx.save();
      ctx.beginPath(); ctx.roundRect(x0, y0, box, box, 12); ctx.clip();

      if (ch === 0) {
        // ACT 1: Wooden Biplane taking off along Cloud Runway into Rainbow Sky Portal (Depth Fusion)
        const sky = ctx.createLinearGradient(x0, y0, x0, y0 + box);
        sky.addColorStop(0, '#0284c7'); sky.addColorStop(0.55, '#38bdf8'); sky.addColorStop(1, '#e0f2fe');
        ctx.fillStyle = sky; ctx.fillRect(x0, y0, box, box);

        // Radiant sun glow behind portal
        const sunX = cx + disp * 0.3, sunY = y0 + box * 0.30;
        const sg = ctx.createRadialGradient(sunX, sunY, box * 0.02, sunX, sunY, box * 0.32);
        sg.addColorStop(0, 'rgba(254,240,138,0.95)'); sg.addColorStop(0.45, 'rgba(253,224,71,0.35)'); sg.addColorStop(1, 'rgba(253,224,71,0)');
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sunX, sunY, box * 0.32, 0, Math.PI * 2); ctx.fill();

        // Rainbow Sky Gate arch in distance
        const rbCols = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#38bdf8', '#a855f7'];
        rbCols.forEach((col, i) => {
          ctx.strokeStyle = col; ctx.lineWidth = box * 0.016;
          ctx.beginPath();
          ctx.arc(cx + disp * 0.4, y0 + box * 0.48, box * (0.28 - i * 0.018), Math.PI, 0);
          ctx.stroke();
        });

        // Golden cloud-sea runway perspective
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.moveTo(x0, y0 + box * 0.56); ctx.lineTo(x0 + box, y0 + box * 0.56);
        ctx.lineTo(x0 + box, y0 + box); ctx.lineTo(x0, y0 + box); ctx.closePath(); ctx.fill();

        const vpX = cx + disp * 0.35, vpY = y0 + box * 0.48;
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.moveTo(vpX - box * 0.04, vpY); ctx.lineTo(vpX + box * 0.04, vpY);
        ctx.lineTo(cx + box * 0.34, y0 + box); ctx.lineTo(cx - box * 0.34, y0 + box);
        ctx.closePath(); ctx.fill();

        // Moving runway dashes
        for (let i = 0; i < 6; i++) {
          const prog = ((i / 6) + (t * 0.55)) % 1;
          const p2 = prog * prog;
          const ry = vpY + p2 * (box * 0.52);
          const rw = box * (0.015 + p2 * 0.04);
          const rh = box * (0.012 + p2 * 0.045);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(vpX - rw / 2, ry, rw, rh);
        }

        // Flanking passing clouds with stereo parallax
        for (let i = 0; i < 4; i++) {
          const prog = ((i / 4) + t * 0.25) % 1;
          const side = i % 2 === 0 ? -1 : 1;
          const clx = vpX + side * box * (0.14 + prog * 0.38) + disp * (0.5 + prog);
          const cly = vpY + prog * box * 0.36;
          drawFluffyCloud(clx, cly, box * (0.04 + prog * 0.08));
        }

        // Hero Biplane soaring at center-lower
        const bx = cx + Math.sin(t * 1.1) * box * 0.06 + disp * 1.1;
        const by = y0 + box * 0.62 + Math.cos(t * 1.6) * box * 0.03;
        drawStoryBiplane(bx, by, box * 0.19, Math.sin(t * 1.1) * 0.14);

      } else if (ch === 1) {
        // ACT 2: Marshmallow Cloud-Ring Tunnel & Dual-Depth Rainbow Hang-Gliders (Dynamic Stereo Pursuit)
        const sky = ctx.createLinearGradient(x0, y0, x0, y0 + box);
        sky.addColorStop(0, '#1d4ed8'); sky.addColorStop(0.5, '#38bdf8'); sky.addColorStop(1, '#bae6fd');
        ctx.fillStyle = sky; ctx.fillRect(x0, y0, box, box);

        // Concentric fluffy marshmallow cloud rings receding in depth
        for (let r = 6; r >= 0; r--) {
          const prog = ((r / 7) + (t * 0.22)) % 1;
          const rad = box * (0.08 + prog * 0.44);
          const rx = cx + Math.sin(t * 0.7 + r) * box * 0.04 + disp * (1.2 - prog * 0.8);
          const ry = cy + Math.cos(t * 0.6 + r) * box * 0.03;
          ctx.save();
          ctx.globalAlpha = 0.25 + prog * 0.7;
          const puffs = 10;
          for (let k = 0; k < puffs; k++) {
            const ang = (k / puffs) * Math.PI * 2 + t * 0.2 * (r % 2 ? 1 : -1);
            const px = rx + Math.cos(ang) * rad;
            const py = ry + Math.sin(ang) * rad;
            ctx.fillStyle = k % 2 === 0 ? '#ffffff' : '#fef9c3';
            ctx.beginPath(); ctx.arc(px, py, box * (0.025 + prog * 0.035), 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        }

        // Dual-depth Rainbow Hang-Gliders (near & far stereo disparity)
        const gliders = [
          { ang: t * 0.85, radX: 0.24, radY: 0.14, sc: 0.11, dMul: 0.4, c1: '#f43f5e', c2: '#fbbf24' },
          { ang: -t * 1.05 + 2.1, radX: 0.29, radY: 0.18, sc: 0.15, dMul: 1.5, c1: '#10b981', c2: '#38bdf8' }
        ];
        gliders.forEach(g => {
          const gx = cx + Math.cos(g.ang) * box * g.radX + disp * g.dMul;
          const gy = cy + Math.sin(g.ang) * box * g.radY;
          const gs = box * g.sc;
          ctx.save();
          ctx.translate(gx, gy);
          ctx.rotate(Math.sin(g.ang) * 0.22);
          ctx.fillStyle = g.c1; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(0, -gs * 0.45); ctx.lineTo(gs * 0.95, gs * 0.25); ctx.lineTo(0, gs * 0.06); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = g.c2;
          ctx.beginPath(); ctx.moveTo(0, -gs * 0.45); ctx.lineTo(-gs * 0.95, gs * 0.25); ctx.lineTo(0, gs * 0.06); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#fef08a';
          ctx.beginPath(); ctx.arc(0, gs * 0.22, gs * 0.14, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        });

      } else if (ch === 2) {
        // ACT 3: Sunlit Cloud Arch Window & Luminous Sky Whale (10x10 60% 4s Binocular Alternation)
        const sky = ctx.createLinearGradient(x0, y0, x0, y0 + box);
        sky.addColorStop(0, '#0f172a'); sky.addColorStop(0.5, '#1e3a8a'); sky.addColorStop(1, '#38bdf8');
        ctx.fillStyle = sky; ctx.fillRect(x0, y0, box, box);

        // Ornate arched window clip
        const archX = x0 + box * 0.15, archY = y0 + box * 0.12, archW = box * 0.70, archH = box * 0.74;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(archX, archY + archH);
        ctx.lineTo(archX, archY + archW * 0.5);
        ctx.arc(cx, archY + archW * 0.5, archW * 0.5, Math.PI, 0);
        ctx.lineTo(archX + archW, archY + archH);
        ctx.closePath();
        ctx.clip();

        // 10x10 60% 4-second binocular alternation checkerboard inside the cloud window
        const phase4s = Math.floor(t / 4) % 2 === 0;
        const eyeBright = isLeft ? phase4s : !phase4s;
        const cells = 10;
        const cw = archW / cells, chh = archH / cells;
        for (let r = 0; r < cells; r++) {
          for (let c = 0; c < cells; c++) {
            const alt = (r + c) % 2 === 0;
            const hi = eyeBright ? alt : !alt;
            ctx.fillStyle = hi ? 'rgba(224,242,254,0.84)' : 'rgba(14,116,144,0.52)';
            ctx.fillRect(archX + c * cw, archY + r * chh, cw + 0.6, chh + 0.6);
          }
        }

        // Luminous Sky-Whale swimming gracefully across the window!
        const wx = cx + Math.sin(t * 0.55) * box * 0.18 + disp * 0.9;
        const wy = cy + Math.cos(t * 0.9) * box * 0.08;
        const ws = box * 0.16;
        const dir = Math.cos(t * 0.55) >= 0 ? 1 : -1;
        ctx.save();
        ctx.translate(wx, wy);
        ctx.scale(dir, 1);
        const tailWag = Math.sin(t * 4.5) * ws * 0.16;
        ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(0, 0, ws * 1.15, ws * 0.58, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Tail fluke
        ctx.beginPath();
        ctx.moveTo(-ws * 1.0, 0);
        ctx.lineTo(-ws * 1.55, -ws * 0.42 + tailWag);
        ctx.lineTo(-ws * 1.38, tailWag * 0.5);
        ctx.lineTo(-ws * 1.55, ws * 0.36 + tailWag);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Belly & friendly eye
        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath(); ctx.ellipse(ws * 0.2, ws * 0.24, ws * 0.72, ws * 0.24, 0, 0, Math.PI); ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(ws * 0.62, -ws * 0.08, ws * 0.10, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // Rising rainbow cloud bubbles
        for (let b = 0; b < 7; b++) {
          const bProg = ((b / 7) + t * 0.18) % 1;
          const bx = archX + archW * (0.18 + (b * 0.11) % 0.66) + Math.sin(t * 2 + b) * 6;
          const by = archY + archH * (1 - bProg);
          ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(bx, by, box * (0.014 + (b % 3) * 0.006), 0, Math.PI * 2); ctx.stroke();
        }
        ctx.restore();

        // Golden Arch Frame
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = Math.max(4, box * 0.018);
        ctx.beginPath();
        ctx.moveTo(archX, archY + archH);
        ctx.lineTo(archX, archY + archW * 0.5);
        ctx.arc(cx, archY + archW * 0.5, archW * 0.5, Math.PI, 0);
        ctx.lineTo(archX + archW, archY + archH);
        ctx.stroke();

      } else if (ch === 3) {
        // ACT 4: Hot-Air Balloon Fleet & Breathing Golden Crown Cloud (Near-Far Stereo Vergence)
        const sky = ctx.createLinearGradient(x0, y0, x0, y0 + box);
        sky.addColorStop(0, '#0369a1'); sky.addColorStop(0.55, '#38bdf8'); sky.addColorStop(1, '#fef3c7');
        ctx.fillStyle = sky; ctx.fillRect(x0, y0, box, box);

        // Background golden cloud sea
        for (let i = 0; i < 5; i++) {
          drawFluffyCloud(x0 + box * (0.1 + i * 0.22), y0 + box * 0.84 + Math.sin(t + i) * 4, box * 0.12, '#fef9c3', '#fde68a');
        }

        // Fleet of 4 storybook hot-air balloons
        const balloons = [
          { x: 0.22, y: 0.36, r: 0.075, c1: '#ef4444', c2: '#fde047', ph: 0, d: 0.5 },
          { x: 0.78, y: 0.34, r: 0.080, c1: '#8b5cf6', c2: '#67e8f9', ph: 1.5, d: 0.6 },
          { x: 0.26, y: 0.66, r: 0.062, c1: '#10b981', c2: '#fef08a', ph: 3.1, d: -0.4 },
          { x: 0.74, y: 0.64, r: 0.066, c1: '#f97316', c2: '#ffffff', ph: 4.4, d: -0.3 }
        ];
        balloons.forEach(bl => {
          const bx = x0 + box * bl.x + disp * bl.d;
          const by = y0 + box * bl.y + Math.sin(t * 1.1 + bl.ph) * box * 0.03;
          const br = box * bl.r;
          ctx.save();
          ctx.fillStyle = bl.c1; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = bl.c2;
          ctx.beginPath(); ctx.ellipse(bx, by, br * 0.45, br, 0, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#78350f'; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(bx - br * 0.3, by + br * 0.9); ctx.lineTo(bx - br * 0.2, by + br * 1.32);
          ctx.moveTo(bx + br * 0.3, by + br * 0.9); ctx.lineTo(bx + br * 0.2, by + br * 1.32); ctx.stroke();
          ctx.fillStyle = '#92400e';
          ctx.fillRect(bx - br * 0.26, by + br * 1.30, br * 0.52, br * 0.32);
          ctx.restore();
        });

        // Centerpiece: Breathing Golden Crown Cloud (14s near-far stereo vergence!)
        const breath = 0.78 + 0.34 * (0.5 + 0.5 * Math.sin(t * (Math.PI / 7)));
        const crownX = cx + eyeSign * box * 0.032 * breath;
        const crownY = cy - box * 0.02;
        const cSc = box * 0.13 * breath;
        drawFluffyCloud(crownX, crownY + cSc * 0.35, cSc, '#fef08a', '#f59e0b');
        // Golden Crown perched on top of cloud
        ctx.save();
        ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = Math.max(2, box * 0.008);
        ctx.beginPath();
        ctx.moveTo(crownX - cSc * 0.58, crownY - cSc * 0.06);
        ctx.lineTo(crownX - cSc * 0.70, crownY - cSc * 0.62);
        ctx.lineTo(crownX - cSc * 0.26, crownY - cSc * 0.32);
        ctx.lineTo(crownX, crownY - cSc * 0.78);
        ctx.lineTo(crownX + cSc * 0.26, crownY - cSc * 0.32);
        ctx.lineTo(crownX + cSc * 0.70, crownY - cSc * 0.62);
        ctx.lineTo(crownX + cSc * 0.58, crownY - cSc * 0.06);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Crown jewels
        ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(crownX, crownY - cSc * 0.26, cSc * 0.11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.arc(crownX - cSc * 0.34, crownY - cSc * 0.22, cSc * 0.08, 0, Math.PI * 2);
        ctx.arc(crownX + cSc * 0.34, crownY - cSc * 0.22, cSc * 0.08, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

      } else {
        // ACT 5: Sunset Cloud Sea Gentle Gliding & Starlight Fireflies (NO FIREWORKS — calm relaxation)
        const sky = ctx.createLinearGradient(x0, y0, x0, y0 + box);
        sky.addColorStop(0, '#1e1b4b'); sky.addColorStop(0.42, '#7c3aed'); sky.addColorStop(0.74, '#fb923c'); sky.addColorStop(1, '#fde68a');
        ctx.fillStyle = sky; ctx.fillRect(x0, y0, box, box);

        // Warm setting sun half-dipped into cloud horizon
        ctx.fillStyle = 'rgba(254,240,138,0.88)';
        ctx.beginPath(); ctx.arc(cx + disp * 0.2, y0 + box * 0.64, box * 0.14, 0, Math.PI * 2); ctx.fill();

        // Soft drifting sunset cloud sea
        for (let i = 0; i < 6; i++) {
          const sx = x0 + ((i * box * 0.24 + t * 8) % (box * 1.25)) - box * 0.12;
          drawFluffyCloud(sx, y0 + box * (0.72 + (i % 2) * 0.11), box * 0.12, '#fed7aa', '#c084fc');
        }

        // Peaceful gliding silhouette biplane (slow, soothing)
        const gx = cx + Math.sin(t * 0.35) * box * 0.08 + disp * 0.5;
        const gy = y0 + box * 0.44 + Math.cos(t * 0.45) * box * 0.03;
        drawStoryBiplane(gx, gy, box * 0.14, Math.sin(t * 0.35) * 0.06);

        // Gentle starlight firefly motes
        for (let i = 0; i < 16; i++) {
          const fx = x0 + box * ((i * 0.19 + 0.07) % 0.88) + Math.sin(t * 0.6 + i) * 10;
          const fy = y0 + box * ((i * 0.23 + 0.10) % 0.65) + Math.cos(t * 0.5 + i) * 8;
          const al = 0.28 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.6 + i * 1.3));
          ctx.fillStyle = `rgba(254,249,195,${al.toFixed(2)})`;
          ctx.beginPath(); ctx.arc(fx, fy, box * 0.011, 0, Math.PI * 2); ctx.fill();
        }
      }

      // Standardized Half-Scale Armor Hero (box * 0.048) on opposite flanks with 30-second 1:1 swap!
      const heroPairs = [
        ['wind', 'flame'], ['flame', 'snow'], ['snow', 'earth'], ['earth', 'emperor'], ['emperor', 'wind']
      ];
      const pair = heroPairs[ch] || ['wind', 'flame'];
      const swap30 = Math.floor(t / 30) % 2 === 1;
      const myHero = isLeft ? (swap30 ? pair[1] : pair[0]) : (swap30 ? pair[0] : pair[1]);
      const flankX = isLeft ? (x0 + box * 0.145) : (x0 + box * 0.855);
      const flankY = cy + Math.sin(t * 1.7 + (isLeft ? 0 : 1.5)) * box * 0.035;
      drawVRArmorHero(ctx, flankX, flankY, box * 0.048, myHero, t, (isLeft ? 0.08 : -0.08), lt * 0.5);

      // Bottom clinical training metric caption pill
      const captions = [
        '第1幕 · 双翼机冲出云海跑道（纵深融像）',
        '第2幕 · 棉花糖云环滑翔（动态视差追踪）',
        '第3幕 · 云端拱窗与飞翔鲸鱼（10×10 4秒交替）',
        '第4幕 · 热气球舰队与皇冠云（近远立体聚散）',
        '第5幕 · 晚霞云海星光滑翔（轻柔放松）'
      ];
      ctx.save();
      const capW = box * 0.82, capH = Math.max(22, box * 0.072);
      const capX = cx - capW / 2, capY = y0 + box - capH - box * 0.032;
      ctx.fillStyle = 'rgba(15,23,42,0.72)';
      ctx.beginPath(); ctx.roundRect(capX, capY, capW, capH, capH / 2); ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.font = `700 ${Math.max(10, Math.round(capH * 0.46))}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(captions[ch], cx, capY + capH * 0.52);
      ctx.restore();

      ctx.restore();
    }


    /* ---- TEMPLATE 06: Storybook 5-Act Fairy Forest Day & Night VR (Flagship v7.7.0) ---- */
    function drawFairyForestVR6(ctx, cx, cy, box, t, eyeSign) {
      t = Math.max(0, Number(t) || 0);
      const ch = Math.max(0, Math.min(4, Math.floor(t / 120)));
      const lt = t - ch * 120;
      const x0 = cx - box / 2, y0 = cy - box / 2;
      const isLeft = eyeSign < 0;
      const disp = eyeSign * box * 0.015;

      function drawPineTree(tx, ty, sc, colDark, colLight) {
        ctx.save();
        ctx.fillStyle = '#5c3a21';
        ctx.fillRect(tx - sc * 0.14, ty - sc * 0.25, sc * 0.28, sc * 0.45);
        for (let tier = 0; tier < 3; tier++) {
          const w = sc * (0.78 - tier * 0.16);
          const yBot = ty - sc * (0.18 + tier * 0.34);
          const yTop = yBot - sc * 0.52;
          ctx.fillStyle = tier % 2 === 0 ? colDark : colLight;
          ctx.beginPath();
          ctx.moveTo(tx, yTop);
          ctx.lineTo(tx - w, yBot);
          ctx.lineTo(tx + w, yBot);
          ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }

      function drawStoryCottage(px, py, sc, isNight) {
        ctx.save();
        // Chimney + gentle smoke puffs
        ctx.fillStyle = '#78350f';
        ctx.fillRect(px + sc * 0.24, py - sc * 0.72, sc * 0.16, sc * 0.36);
        for (let k = 0; k < 3; k++) {
          const prog = ((t * 0.35 + k * 0.33) % 1);
          ctx.fillStyle = `rgba(255,255,255,${(0.55 * (1 - prog)).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(px + sc * 0.32 + Math.sin(t * 2 + k) * sc * 0.08, py - sc * 0.76 - prog * sc * 0.42, sc * (0.06 + prog * 0.09), 0, Math.PI * 2);
          ctx.fill();
        }
        // Timber walls
        ctx.fillStyle = isNight ? '#92400e' : '#f59e0b';
        ctx.strokeStyle = '#451a03'; ctx.lineWidth = Math.max(1.5, sc * 0.03);
        ctx.beginPath(); ctx.roundRect(px - sc * 0.48, py - sc * 0.32, sc * 0.96, sc * 0.62, sc * 0.06); ctx.fill(); ctx.stroke();
        // Pitched storybook roof
        ctx.fillStyle = isNight ? '#991b1b' : '#dc2626';
        ctx.beginPath();
        ctx.moveTo(px - sc * 0.62, py - sc * 0.28);
        ctx.lineTo(px, py - sc * 0.84);
        ctx.lineTo(px + sc * 0.62, py - sc * 0.28);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Arched wooden door
        ctx.fillStyle = '#78350f';
        ctx.beginPath();
        ctx.moveTo(px - sc * 0.14, py + sc * 0.30);
        ctx.lineTo(px - sc * 0.14, py + sc * 0.02);
        ctx.arc(px, py + sc * 0.02, sc * 0.14, Math.PI, 0);
        ctx.lineTo(px + sc * 0.14, py + sc * 0.30);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Glowing round window
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(px + sc * 0.28, py - sc * 0.04, sc * 0.11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(px - sc * 0.28, py - sc * 0.04, sc * 0.11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
      }

      function drawFireflyJar(jx, jy, sc, glowCol) {
        ctx.save();
        // Soft radial lantern aura
        const g = ctx.createRadialGradient(jx, jy, sc * 0.12, jx, jy, sc * 1.45);
        g.addColorStop(0, glowCol); g.addColorStop(1, 'rgba(254,240,138,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(jx, jy, sc * 1.45, 0, Math.PI * 2); ctx.fill();
        // Glass jar body
        ctx.fillStyle = 'rgba(224,242,254,0.34)';
        ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = Math.max(2, sc * 0.07);
        ctx.beginPath(); ctx.roundRect(jx - sc * 0.52, jy - sc * 0.62, sc * 1.04, sc * 1.28, sc * 0.28); ctx.fill(); ctx.stroke();
        // Cork / brass lid
        ctx.fillStyle = '#d97706'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = Math.max(1.5, sc * 0.05);
        ctx.beginPath(); ctx.roundRect(jx - sc * 0.36, jy - sc * 0.80, sc * 0.72, sc * 0.22, sc * 0.06); ctx.fill(); ctx.stroke();
        // Glowing fireflies inside jar
        for (let k = 0; k < 5; k++) {
          const fx = jx + Math.sin(t * 2.4 + k * 1.7) * sc * 0.26;
          const fy = jy + Math.cos(t * 2.1 + k * 1.3) * sc * 0.32;
          ctx.fillStyle = k % 2 === 0 ? '#fef08a' : '#67e8f9';
          ctx.beginPath(); ctx.arc(fx, fy, sc * 0.10, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }

      function drawWoodlandFox(fx, fy, sc) {
        ctx.save();
        ctx.translate(fx, fy);
        // Fluffy tail
        ctx.fillStyle = '#ea580c';
        ctx.beginPath(); ctx.ellipse(-sc * 0.68, sc * 0.18, sc * 0.45, sc * 0.22, -0.35, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff7ed';
        ctx.beginPath(); ctx.arc(-sc * 0.98, sc * 0.08, sc * 0.16, 0, Math.PI * 2); ctx.fill();
        // Body & head
        ctx.fillStyle = '#f97316';
        ctx.beginPath(); ctx.ellipse(0, sc * 0.22, sc * 0.46, sc * 0.36, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(0, -sc * 0.18, sc * 0.38, 0, Math.PI * 2); ctx.fill();
        // Pointed ears
        ctx.beginPath(); ctx.moveTo(-sc * 0.32, -sc * 0.34); ctx.lineTo(-sc * 0.42, -sc * 0.74); ctx.lineTo(-sc * 0.08, -sc * 0.48); ctx.fill();
        ctx.beginPath(); ctx.moveTo(sc * 0.32, -sc * 0.34); ctx.lineTo(sc * 0.42, -sc * 0.74); ctx.lineTo(sc * 0.08, -sc * 0.48); ctx.fill();
        // White cheeks & eyes
        ctx.fillStyle = '#fff7ed';
        ctx.beginPath(); ctx.ellipse(0, -sc * 0.06, sc * 0.28, sc * 0.16, 0, 0, Math.PI); ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(-sc * 0.14, -sc * 0.22, sc * 0.06, 0, Math.PI * 2); ctx.arc(sc * 0.14, -sc * 0.22, sc * 0.06, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(0, -sc * 0.08, sc * 0.055, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      ctx.save();
      ctx.beginPath(); ctx.roundRect(x0, y0, box, box, 12); ctx.clip();

      if (ch === 0) {
        // ACT 1: Morning Fairy Cottage & Forest Trail (Depth Fusion)
        const sky = ctx.createLinearGradient(x0, y0, x0, y0 + box * 0.65);
        sky.addColorStop(0, '#38bdf8'); sky.addColorStop(0.65, '#bae6fd'); sky.addColorStop(1, '#fef9c3');
        ctx.fillStyle = sky; ctx.fillRect(x0, y0, box, box);

        // Warm morning sun + diagonal sunbeams
        const sunX = x0 + box * 0.76 + disp * 0.25, sunY = y0 + box * 0.20;
        ctx.fillStyle = '#fde047';
        ctx.beginPath(); ctx.arc(sunX, sunY, box * 0.085, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(254,240,138,0.16)';
        for (let b = 0; b < 3; b++) {
          ctx.beginPath();
          ctx.moveTo(sunX, sunY);
          ctx.lineTo(x0 + box * (0.1 + b * 0.25), y0 + box * 0.85);
          ctx.lineTo(x0 + box * (0.22 + b * 0.25), y0 + box * 0.85);
          ctx.closePath(); ctx.fill();
        }

        // Rolling sunlit forest hills
        ctx.fillStyle = '#16a34a';
        ctx.beginPath(); ctx.ellipse(cx, y0 + box * 0.72, box * 0.75, box * 0.26, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(x0, y0 + box * 0.62, box, box * 0.38);

        // Winding stone garden path converging toward cottage (depth fusion!)
        const vpX = cx + disp * 0.35, vpY = y0 + box * 0.56;
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.moveTo(vpX - box * 0.04, vpY); ctx.lineTo(vpX + box * 0.04, vpY);
        ctx.lineTo(cx + box * 0.24, y0 + box); ctx.lineTo(cx - box * 0.24, y0 + box);
        ctx.closePath(); ctx.fill();
        for (let i = 0; i < 6; i++) {
          const prog = ((i / 6) + t * 0.22) % 1;
          const p2 = prog * prog;
          ctx.fillStyle = '#d97706';
          ctx.beginPath();
          ctx.ellipse(vpX, vpY + p2 * box * 0.44, box * (0.025 + p2 * 0.065), box * (0.008 + p2 * 0.018), 0, 0, Math.PI * 2);
          ctx.fill();
        }

        // Background pine grove + storybook timber cottage
        drawPineTree(x0 + box * 0.20 + disp * 0.3, y0 + box * 0.64, box * 0.16, '#15803d', '#166534');
        drawPineTree(x0 + box * 0.80 + disp * 0.3, y0 + box * 0.64, box * 0.17, '#15803d', '#166534');
        drawStoryCottage(cx + disp * 0.5, y0 + box * 0.52, box * 0.24, false);

        // Fluttering morning butterflies
        for (let k = 0; k < 3; k++) {
          const bx = cx + Math.sin(t * 1.2 + k * 2.1) * box * 0.26 + disp * 1.1;
          const by = y0 + box * (0.36 + k * 0.12) + Math.cos(t * 1.8 + k) * box * 0.04;
          const wing = Math.abs(Math.sin(t * 9 + k)) * box * 0.028 + box * 0.008;
          ctx.fillStyle = k === 0 ? '#f472b6' : k === 1 ? '#fde047' : '#38bdf8';
          ctx.beginPath(); ctx.ellipse(bx - wing * 0.6, by, wing, box * 0.018, -0.3, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(bx + wing * 0.6, by, wing, box * 0.018, 0.3, 0, Math.PI * 2); ctx.fill();
        }

      } else if (ch === 1) {
        // ACT 2: Sunlit Meadow & Floating Firefly Jars with Fox Cub (Dynamic Stereo Pursuit)
        const sky = ctx.createLinearGradient(x0, y0, x0, y0 + box);
        sky.addColorStop(0, '#0284c7'); sky.addColorStop(0.45, '#7dd3fc'); sky.addColorStop(0.55, '#4ade80'); sky.addColorStop(1, '#15803d');
        ctx.fillStyle = sky; ctx.fillRect(x0, y0, box, box);

        // Distant meadow pines
        for (let i = 0; i < 5; i++) {
          drawPineTree(x0 + box * (0.12 + i * 0.19) + disp * 0.2, y0 + box * 0.56, box * 0.13, '#166534', '#15803d');
        }
        // Colorful wildflowers across meadow
        const fCols = ['#fde047', '#f472b6', '#fb923c', '#ffffff'];
        for (let i = 0; i < 14; i++) {
          const fx = x0 + box * ((i * 0.17 + 0.06) % 0.90);
          const fy = y0 + box * (0.60 + (i % 4) * 0.085);
          ctx.fillStyle = fCols[i % fCols.length];
          ctx.beginPath(); ctx.arc(fx, fy, box * 0.012, 0, Math.PI * 2); ctx.fill();
        }

        // Playful Woodland Fox Cub hopping along meadow
        const foxX = cx + Math.sin(t * 0.75) * box * 0.22 + disp * 0.7;
        const foxY = y0 + box * 0.74 - Math.abs(Math.sin(t * 3.0)) * box * 0.04;
        drawWoodlandFox(foxX, foxY, box * 0.11);

        // Dual-depth floating Firefly Jars (near & far stereo disparity pursuit)
        const j1x = cx + Math.cos(t * 0.85) * box * 0.24 + disp * 1.4;
        const j1y = y0 + box * 0.42 + Math.sin(t * 1.3) * box * 0.08;
        drawFireflyJar(j1x, j1y, box * 0.075, 'rgba(253,224,71,0.55)');

        const j2x = cx - Math.cos(t * 0.65 + 1.2) * box * 0.22 + disp * 0.4;
        const j2y = y0 + box * 0.34 + Math.cos(t * 1.1) * box * 0.06;
        drawFireflyJar(j2x, j2y, box * 0.056, 'rgba(103,232,249,0.50)');

      } else if (ch === 2) {
        // ACT 3: Ancient Owl Oak Arch Window (10x10 60% 4s Binocular Alternation)
        const bg = ctx.createLinearGradient(x0, y0, x0, y0 + box);
        bg.addColorStop(0, '#1e293b'); bg.addColorStop(0.5, '#3f2e18'); bg.addColorStop(1, '#14532d');
        ctx.fillStyle = bg; ctx.fillRect(x0, y0, box, box);

        // Ancient oak tree hollow arched window
        const archX = x0 + box * 0.16, archY = y0 + box * 0.13, archW = box * 0.68, archH = box * 0.72;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(archX, archY + archH);
        ctx.lineTo(archX, archY + archW * 0.5);
        ctx.arc(cx, archY + archW * 0.5, archW * 0.5, Math.PI, 0);
        ctx.lineTo(archX + archW, archY + archH);
        ctx.closePath();
        ctx.clip();

        // 10x10 60% 4-second binocular alternation grid
        const phase4s = Math.floor(t / 4) % 2 === 0;
        const eyeBright = isLeft ? phase4s : !phase4s;
        const cells = 10;
        const cw = archW / cells, chh = archH / cells;
        for (let r = 0; r < cells; r++) {
          for (let c = 0; c < cells; c++) {
            const alt = (r + c) % 2 === 0;
            const hi = eyeBright ? alt : !alt;
            ctx.fillStyle = hi ? 'rgba(254,243,199,0.84)' : 'rgba(21,128,61,0.52)';
            ctx.fillRect(archX + c * cw, archY + r * chh, cw + 0.6, chh + 0.6);
          }
        }

        // Branch perch + Friendly Blinking Forest Owl!
        const ox = cx + disp * 0.85, oy = cy + box * 0.04;
        const os = box * 0.15;
        ctx.strokeStyle = '#78350f'; ctx.lineWidth = box * 0.032; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(archX, oy + os * 0.92); ctx.lineTo(archX + archW, oy + os * 0.86); ctx.stroke();

        ctx.save();
        ctx.translate(ox, oy + Math.sin(t * 1.8) * box * 0.012);
        // Owl body & wings
        ctx.fillStyle = '#92400e'; ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.ellipse(0, 0, os * 0.72, os * 0.88, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Belly feathers
        ctx.fillStyle = '#fef3c7';
        ctx.beginPath(); ctx.ellipse(0, os * 0.24, os * 0.44, os * 0.50, 0, 0, Math.PI * 2); ctx.fill();
        // Ear tufts
        ctx.fillStyle = '#78350f';
        ctx.beginPath(); ctx.moveTo(-os * 0.46, -os * 0.65); ctx.lineTo(-os * 0.62, -os * 1.05); ctx.lineTo(-os * 0.18, -os * 0.78); ctx.fill();
        ctx.beginPath(); ctx.moveTo(os * 0.46, -os * 0.65); ctx.lineTo(os * 0.62, -os * 1.05); ctx.lineTo(os * 0.18, -os * 0.78); ctx.fill();
        // Big golden eyes with periodic blink
        const blink = (t % 4.2) > 4.02;
        for (const sx of [-0.26, 0.26]) {
          ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(os * sx, -os * 0.28, os * 0.24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          if (blink) {
            ctx.beginPath(); ctx.moveTo(os * (sx - 0.16), -os * 0.28); ctx.lineTo(os * (sx + 0.16), -os * 0.28); ctx.stroke();
          } else {
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.arc(os * sx, -os * 0.28, os * 0.11, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(os * sx - os * 0.04, -os * 0.32, os * 0.04, 0, Math.PI * 2); ctx.fill();
          }
        }
        // Cute beak
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath(); ctx.moveTo(-os * 0.10, -os * 0.12); ctx.lineTo(os * 0.10, -os * 0.12); ctx.lineTo(0, os * 0.06); ctx.closePath(); ctx.fill();
        ctx.restore();
        ctx.restore();

        // Warm bark arch frame + leafy vines
        ctx.strokeStyle = '#b45309'; ctx.lineWidth = Math.max(5, box * 0.022);
        ctx.beginPath();
        ctx.moveTo(archX, archY + archH);
        ctx.lineTo(archX, archY + archW * 0.5);
        ctx.arc(cx, archY + archW * 0.5, archW * 0.5, Math.PI, 0);
        ctx.lineTo(archX + archW, archY + archH);
        ctx.stroke();

      } else if (ch === 3) {
        // ACT 4: Aurora Starry Night & Breathing Twin-Light Firefly Jar (Near-Far Stereo Vergence)
        const sky = ctx.createLinearGradient(x0, y0, x0, y0 + box);
        sky.addColorStop(0, '#020617'); sky.addColorStop(0.55, '#0f172a'); sky.addColorStop(1, '#14532d');
        ctx.fillStyle = sky; ctx.fillRect(x0, y0, box, box);

        // Twinkling stars
        for (let i = 0; i < 24; i++) {
          const sx = x0 + box * ((i * 0.173 + 0.05) % 0.92);
          const sy = y0 + box * ((i * 0.127 + 0.04) % 0.52);
          const al = 0.35 + 0.65 * Math.abs(Math.sin(t * 2 + i));
          ctx.fillStyle = `rgba(254,249,195,${al.toFixed(2)})`;
          ctx.beginPath(); ctx.arc(sx, sy, box * 0.007, 0, Math.PI * 2); ctx.fill();
        }

        // Flowing Emerald & Violet Aurora Ribbons
        for (let a = 0; a < 2; a++) {
          ctx.strokeStyle = a === 0 ? 'rgba(52,211,153,0.42)' : 'rgba(167,139,250,0.34)';
          ctx.lineWidth = box * 0.075; ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(x0, y0 + box * (0.22 + a * 0.10));
          ctx.quadraticCurveTo(cx, y0 + box * (0.10 + a * 0.10 + Math.sin(t * 0.7 + a) * 0.07), x0 + box, y0 + box * (0.24 + a * 0.08));
          ctx.stroke();
        }

        // Silhouette pine ridge
        for (let i = 0; i < 6; i++) {
          drawPineTree(x0 + box * (0.08 + i * 0.17), y0 + box * 0.88, box * 0.15, '#052e16', '#14532d');
        }

        // Centerpiece: Breathing Twin-Light Firefly Jar (14s near-far stereo vergence!)
        const breath = 0.76 + 0.36 * (0.5 + 0.5 * Math.sin(t * (Math.PI / 7)));
        const jx = cx + eyeSign * box * 0.032 * breath;
        const jy = cy + Math.sin(t * 1.1) * box * 0.025;
        drawFireflyJar(jx, jy, box * 0.125 * breath, 'rgba(253,224,71,0.68)');

        // Orbiting firefly sparkles
        for (let k = 0; k < 8; k++) {
          const ang = t * 0.8 + k * (Math.PI / 4);
          const rad = box * (0.22 + 0.06 * Math.sin(t + k)) * breath;
          const fx = jx + Math.cos(ang) * rad;
          const fy = jy + Math.sin(ang) * rad * 0.65;
          ctx.fillStyle = k % 2 === 0 ? '#fef08a' : '#34d399';
          ctx.beginPath(); ctx.arc(fx, fy, box * 0.012, 0, Math.PI * 2); ctx.fill();
        }

      } else {
        // ACT 5: Warm Forest Lantern Stroll & Gentle Fireflies (NO FIREWORKS — calm relaxation)
        const sky = ctx.createLinearGradient(x0, y0, x0, y0 + box);
        sky.addColorStop(0, '#0f172a'); sky.addColorStop(0.48, '#312e81'); sky.addColorStop(0.78, '#4c1d95'); sky.addColorStop(1, '#14532d');
        ctx.fillStyle = sky; ctx.fillRect(x0, y0, box, box);

        // Crescent moon
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(x0 + box * 0.78 + disp * 0.2, y0 + box * 0.18, box * 0.065, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(x0 + box * 0.805 + disp * 0.2, y0 + box * 0.165, box * 0.056, 0, Math.PI * 2); ctx.fill();

        // Cozy night cottage silhouette in clearing
        drawStoryCottage(cx + disp * 0.35, y0 + box * 0.64, box * 0.20, true);

        // Gently swaying warm forest paper lanterns overhead
        ctx.strokeStyle = '#78350f'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x0, y0 + box * 0.28); ctx.quadraticCurveTo(cx, y0 + box * 0.36, x0 + box, y0 + box * 0.28); ctx.stroke();
        const lCols = ['#fb923c', '#facc15', '#f472b6', '#38bdf8'];
        for (let i = 0; i < 4; i++) {
          const lx = x0 + box * (0.22 + i * 0.19) + disp * 0.6;
          const sway = Math.sin(t * 0.9 + i * 1.4) * box * 0.015;
          const ly = y0 + box * (0.35 + (i === 1 || i === 2 ? 0.03 : 0));
          const lg = ctx.createRadialGradient(lx + sway, ly, 2, lx + sway, ly, box * 0.085);
          lg.addColorStop(0, 'rgba(254,240,138,0.65)'); lg.addColorStop(1, 'rgba(254,240,138,0)');
          ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lx + sway, ly, box * 0.085, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = lCols[i];
          ctx.beginPath(); ctx.ellipse(lx + sway, ly, box * 0.026, box * 0.034, 0, 0, Math.PI * 2); ctx.fill();
        }

        // Slow drifting soothing firefly motes
        for (let i = 0; i < 16; i++) {
          const fx = x0 + box * ((i * 0.19 + 0.06) % 0.88) + Math.sin(t * 0.55 + i) * 9;
          const fy = y0 + box * ((i * 0.21 + 0.38) % 0.52) + Math.cos(t * 0.45 + i) * 7;
          const al = 0.28 + 0.52 * (0.5 + 0.5 * Math.sin(t * 1.5 + i * 1.2));
          ctx.fillStyle = `rgba(254,240,138,${al.toFixed(2)})`;
          ctx.beginPath(); ctx.arc(fx, fy, box * 0.011, 0, Math.PI * 2); ctx.fill();
        }
      }

      // Standardized Half-Scale Armor Hero (box * 0.048) on opposite flanks with 30-second 1:1 swap!
      const heroPairs = [
        ['wind', 'flame'], ['flame', 'snow'], ['snow', 'earth'], ['earth', 'emperor'], ['emperor', 'wind']
      ];
      const pair = heroPairs[ch] || ['wind', 'flame'];
      const swap30 = Math.floor(t / 30) % 2 === 1;
      const myHero = isLeft ? (swap30 ? pair[1] : pair[0]) : (swap30 ? pair[0] : pair[1]);
      const flankX = isLeft ? (x0 + box * 0.145) : (x0 + box * 0.855);
      const flankY = cy + Math.sin(t * 1.7 + (isLeft ? 0 : 1.5)) * box * 0.035;
      drawVRArmorHero(ctx, flankX, flankY, box * 0.048, myHero, t, (isLeft ? 0.08 : -0.08), lt * 0.5);

      // Bottom clinical training metric caption pill
      const captions = [
        '第1幕 · 清晨木屋林道（纵深融像）',
        '第2幕 · 草地寻萤火罐（动态视差追踪）',
        '第3幕 · 猫头鹰古树拱窗（10×10 4秒交替）',
        '第4幕 · 极光双光萤火罐（近远立体聚散）',
        '第5幕 · 森林暖光灯笼漫步（轻柔放松）'
      ];
      ctx.save();
      const capW = box * 0.82, capH = Math.max(22, box * 0.072);
      const capX = cx - capW / 2, capY = y0 + box - capH - box * 0.032;
      ctx.fillStyle = 'rgba(15,23,42,0.72)';
      ctx.beginPath(); ctx.roundRect(capX, capY, capW, capH, capH / 2); ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.font = `700 ${Math.max(10, Math.round(capH * 0.46))}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(captions[ch], cx, capY + capH * 0.52);
      ctx.restore();

      ctx.restore();
    }

    function drawThemeEye(ctx, cx, cy, box, t, themeId, eyeSign) {
      if (themeId === 1) { drawSpaceWormholeVR1(ctx, cx, cy, box, t, eyeSign); return; }
      if (themeId === 2) { drawDeepSeaSubVR2(ctx, cx, cy, box, t, eyeSign); return; }
      if (themeId === 3) { drawDinoTrainVR3(ctx, cx, cy, box, t, eyeSign); return; }
      if (themeId === 4) { drawCrystalCityVR4(ctx, cx, cy, box, t, eyeSign); return; }
      if (themeId === 5) { drawSkyPilotVR5(ctx, cx, cy, box, t, eyeSign); return; }
      if (themeId === 6) { drawFairyForestVR6(ctx, cx, cy, box, t, eyeSign); return; }
      const x0 = cx - box / 2, y0 = cy - box / 2;
      const isLeft = eyeSign < 0;
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, box, box); ctx.clip();

      if (themeId === 1) {
        // DAY 1: Space Wormhole Adventure
        const swap = Math.floor(t / 16) % 2 === 1;
        const showTunnel = isLeft ? !swap : swap;
        if (showTunnel) {
          drawVRConcentric(ctx, cx, cy, box, t);
        } else {
          ctx.fillStyle = '#070b1a'; ctx.fillRect(x0, y0, box, box);
          drawVROpticalRing(ctx, cx, cy, box * 0.48, t, 0.78 + 0.22 * Math.sin(t * 0.9));
        }
        // Flying stars
        for (let i = 0; i < 24; i++) {
          const ang = i * 2.399, dist = ((t * 0.35 + i * 0.19) % 1) * box * 0.62;
          ctx.fillStyle = i % 3 === 0 ? '#fde047' : '#ffffff';
          ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * dist + eyeSign * dist * 0.04, cy + Math.sin(ang) * dist, 1.8 + (dist / box) * 3.5, 0, Math.PI * 2); ctx.fill();
        }
        // Saturn & UFO with gentle 3D parallax
        const sx = cx - box * 0.26 + Math.sin(t * 0.6) * box * 0.08 + eyeSign * box * 0.02;
        const sy = cy - box * 0.24 + Math.cos(t * 0.7) * box * 0.05;
        ctx.fillStyle = '#fb923c'; ctx.beginPath(); ctx.arc(sx, sy, box * 0.085, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = Math.max(2.5, box * 0.016);
        ctx.beginPath(); ctx.ellipse(sx, sy, box * 0.16, box * 0.042, -0.3, 0, Math.PI * 2); ctx.stroke();
        drawCuteUFO(ctx, cx + box * 0.26 + Math.cos(t * 0.8) * box * 0.06 - eyeSign * box * 0.018, cy - box * 0.18 + Math.sin(t * 1.1) * box * 0.06, box * 0.16, t);
        // Center hero rocket (anchors foveal fixation!)
        drawCuteRocket(ctx, cx + Math.sin(t * 1.1) * box * 0.05 + eyeSign * box * 0.012, cy + Math.cos(t * 1.3) * box * 0.04, box * 0.22, t, false);

      } else if (themeId === 2) {
        // DAY 2: Deep Sea Submarine
        const swap = Math.floor(t / 18) % 2 === 1;
        const showGabor = isLeft ? !swap : swap;
        if (showGabor) {
          drawVRNoiseGabor(ctx, cx, cy, box, t);
        } else {
          const gr = ctx.createLinearGradient(x0, y0, x0, y0 + box);
          gr.addColorStop(0, '#0284c7'); gr.addColorStop(1, '#082f49');
          ctx.fillStyle = gr; ctx.fillRect(x0, y0, box, box);
          // Colorful mosaic coral wheel
          drawVROpticalRing(ctx, cx, cy, box * 0.42, -t * 0.8, 0.65);
        }
        // Rising bubbles
        for (let i = 0; i < 16; i++) {
          const bx = x0 + ((i * 73) % 100) / 100 * box;
          const by = y0 + box - (((t * 45 + i * 37) % (box + 30)));
          ctx.strokeStyle = 'rgba(224,242,254,0.65)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(bx + Math.sin(t * 2 + i) * 6, by, 4 + (i % 4) * 2.5, 0, Math.PI * 2); ctx.stroke();
        }
        // Glowing jellyfish
        drawJellyfish(ctx, cx - box * 0.28 + eyeSign * box * 0.015, cy - box * 0.16, box * 0.14, t, '#f472b6');
        drawJellyfish(ctx, cx + box * 0.28 - eyeSign * box * 0.015, cy - box * 0.2, box * 0.12, t + 1.4, '#38bdf8');
        // Friendly blue whale swimming across center
        drawWhale(ctx, cx + Math.sin(t * 0.45) * box * 0.16 + eyeSign * box * 0.02, cy + Math.cos(t * 0.7) * box * 0.06, box * 0.24, t);
        // Treasure chest popping pearls every 24s
        const pop = (t % 24) > 19;
        const tx = cx, ty = y0 + box * 0.82;
        ctx.fillStyle = '#92400e'; ctx.fillRect(tx - box * 0.12, ty - box * 0.06, box * 0.24, box * 0.12);
        ctx.fillStyle = '#facc15'; ctx.fillRect(tx - box * 0.12, ty - box * 0.02, box * 0.24, box * 0.025);
        if (pop) {
          for (let p = 0; p < 6; p++) {
            drawStarShape(ctx, tx + Math.sin(t * 5 + p) * box * 0.14, ty - box * 0.1 - ((t * 60 + p * 18) % (box * 0.24)), box * 0.03, '#fef08a');
          }
        }

      } else if (themeId === 3) {
        // DAY 3: Dinosaur Valley Train
        const swap = Math.floor(t / 7) % 2 === 1;
        const showVortex = isLeft ? !swap : swap;
        if (showVortex) {
          drawVRVortex(ctx, cx, cy, box, t);
        } else {
          ctx.fillStyle = '#38bdf8'; ctx.fillRect(x0, y0, box, box * 0.65);
          ctx.fillStyle = '#4ade80'; ctx.fillRect(x0, y0 + box * 0.62, box, box * 0.38);
          // Playful volcano
          ctx.fillStyle = '#78716c';
          ctx.beginPath(); ctx.moveTo(x0 + box * 0.56, y0 + box * 0.64); ctx.lineTo(x0 + box * 0.72, y0 + box * 0.28); ctx.lineTo(x0 + box * 0.88, y0 + box * 0.64); ctx.closePath(); ctx.fill();
          // Colorful bubbles puffing from volcano
          for (let b = 0; b < 5; b++) {
            const p = ((t * 0.7 + b * 0.2) % 1);
            ctx.fillStyle = ['#f472b6', '#facc15', '#38bdf8', '#a855f7', '#fb923c'][b];
            ctx.beginPath(); ctx.arc(x0 + box * 0.72 + Math.sin(p * 6 + b) * box * 0.06, y0 + box * 0.26 - p * box * 0.22, box * (0.02 + p * 0.03), 0, Math.PI * 2); ctx.fill();
          }
        }
        // Hot air balloon
        const bx = cx - box * 0.25 + Math.sin(t * 0.7) * box * 0.06 + eyeSign * box * 0.016, by = cy - box * 0.24 + Math.cos(t * 0.9) * box * 0.04;
        ctx.fillStyle = '#fb7185'; ctx.beginPath(); ctx.arc(bx, by, box * 0.09, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.ellipse(bx, by, box * 0.04, box * 0.09, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#92400e'; ctx.fillRect(bx - box * 0.03, by + box * 0.11, box * 0.06, box * 0.045);
        // Cute dino centered
        drawCuteDino(ctx, cx + eyeSign * box * 0.015, cy + box * 0.08, box * 0.34, t);

      } else if (themeId === 4) {
        // DAY 4: 3D Stereo Crystal Castle
        ctx.fillStyle = '#0b1024'; ctx.fillRect(x0, y0, box, box);
        // Magic checkerboard floor
        const fy = y0 + box * 0.72;
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 8; c++) {
            ctx.fillStyle = (r + c) % 2 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(56,189,248,0.18)';
            ctx.fillRect(x0 + (c / 8) * box, fy + (r / 4) * box * 0.28, box / 8, (box * 0.28) / 4);
          }
        }
        // Floating color orbs with stereo depth
        const colors = ['#22c55e', '#f97316', '#38bdf8', '#a855f7', '#eab308', '#f43f5e'];
        [[0.2, 0.2], [0.5, 0.14], [0.8, 0.2], [0.2, 0.82], [0.5, 0.88], [0.8, 0.82]].forEach(([sx, sy], i) => {
          ctx.fillStyle = colors[i];
          ctx.beginPath(); ctx.arc(x0 + sx * box + eyeSign * box * 0.015, y0 + sy * box + Math.sin(t * 2 + i) * 5, box * 0.055, 0, Math.PI * 2); ctx.fill();
        });
        // True 3D binocular disparity rotating wireframe crystal
        const zoom = 0.22 + 0.24 * (0.5 + 0.5 * Math.sin(t * 0.85));
        const r = box * zoom, disp = eyeSign * zoom * box * 0.042;
        const ry = t * 0.75, rx = t * 0.45;
        const verts = [[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]].map(([vx, vy, vz]) => {
          const x1 = vx * Math.cos(ry) - vz * Math.sin(ry), z1 = vx * Math.sin(ry) + vz * Math.cos(ry);
          return [cx + disp + x1 * r, cy + (vy * Math.cos(rx) - z1 * Math.sin(rx)) * r];
        });
        ctx.strokeStyle = '#67e8f9'; ctx.lineWidth = Math.max(2.2, box * 0.012);
        [[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[4,3],[3,5],[5,2]].forEach(([a, b]) => {
          ctx.beginPath(); ctx.moveTo(verts[a][0], verts[a][1]); ctx.lineTo(verts[b][0], verts[b][1]); ctx.stroke();
        });
        // Orbiting glowing butterflies
        drawButterfly(ctx, cx + Math.cos(t * 1.3) * box * 0.28 + eyeSign * box * 0.02, cy + Math.sin(t * 1.9) * box * 0.2, box * 0.14, t, '#f472b6');
        drawButterfly(ctx, cx - Math.cos(t * 1.1) * box * 0.26 - eyeSign * box * 0.02, cy - Math.sin(t * 1.5) * box * 0.18, box * 0.13, t + 1, '#38bdf8');
        // Gentle periodic soft-focus breathing veil
        const defocus = Math.max(0, Math.sin(t * 0.45) - 0.45) * 0.4;
        if (defocus > 0) { ctx.fillStyle = `rgba(15,23,42,${defocus})`; ctx.fillRect(x0, y0, box, box); }

      } else if (themeId === 5) {
        // DAY 5: Rainbow Sky Pilot
        const swap = Math.floor(t / 15) % 2 === 1;
        const showRipples = isLeft ? !swap : swap;
        if (showRipples) {
          ctx.fillStyle = '#0f172a'; ctx.fillRect(x0, y0, box, box);
          drawVRRipples(ctx, cx, cy, box, t);
        } else {
          ctx.fillStyle = '#0284c7'; ctx.fillRect(x0, y0, box, box);
          drawVRKaleidoscope(ctx, cx, cy, box, t);
        }
        // Puffy drifting clouds
        for (let c = 0; c < 3; c++) {
          const clx = x0 + (((t * 32 + c * box * 0.4) % (box + 80)) - 40);
          const cly = y0 + box * (0.2 + c * 0.28);
          ctx.fillStyle = 'rgba(255,255,255,0.88)';
          ctx.beginPath(); ctx.arc(clx, cly, box * 0.06, 0, Math.PI * 2); ctx.arc(clx + box * 0.06, cly - box * 0.02, box * 0.075, 0, Math.PI * 2); ctx.arc(clx + box * 0.12, cly, box * 0.055, 0, Math.PI * 2); ctx.fill();
        }
        // Center hero biplane
        drawBiplane(ctx, cx + Math.sin(t * 0.9) * box * 0.08 + eyeSign * box * 0.016, cy + Math.cos(t * 1.2) * box * 0.06, box * 0.28, t);

      } else {
        // DAY 6: Fairy Forest Day & Night (Smooth 5s cross-fade binocular alternation)
        const wv = 0.5 + 0.5 * Math.sin((t / 5) * Math.PI);
        const morph = isLeft ? wv : (1 - wv);
        const isNight = morph > 0.5;
        ctx.fillStyle = isNight ? '#0f172a' : '#38bdf8'; ctx.fillRect(x0, y0, box, box);
        // Aurora ribbon at night / sunbeams at day
        if (isNight) {
          ctx.strokeStyle = 'rgba(52,211,153,0.45)'; ctx.lineWidth = box * 0.08;
          ctx.beginPath(); ctx.moveTo(x0, y0 + box * 0.25); ctx.quadraticCurveTo(cx, y0 + box * (0.12 + 0.08 * Math.sin(t)), x0 + box, y0 + box * 0.22); ctx.stroke();
        }
        // Sun or Moon
        ctx.fillStyle = isNight ? '#fef08a' : '#fde047';
        ctx.beginPath(); ctx.arc(x0 + box * 0.78, y0 + box * 0.2, box * 0.095, 0, Math.PI * 2); ctx.fill();
        // Meadow & Cottage
        ctx.fillStyle = isNight ? '#14532d' : '#22c55e'; ctx.fillRect(x0, y0 + box * 0.68, box, box * 0.32);
        ctx.fillStyle = '#fb923c'; ctx.fillRect(x0 + box * 0.26, y0 + box * 0.44, box * 0.48, box * 0.3);
        ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.moveTo(x0 + box * 0.2, y0 + box * 0.44); ctx.lineTo(cx, y0 + box * 0.2); ctx.lineTo(x0 + box * 0.8, y0 + box * 0.44); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fef08a'; ctx.fillRect(x0 + box * 0.43, y0 + box * 0.54, box * 0.14, box * 0.2);
        // Cute peeking woodland fox
        const fx = x0 + box * 0.22, fy = y0 + box * 0.76 + Math.sin(t * 2.2) * box * 0.02;
        ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.arc(fx, fy, box * 0.075, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(fx - box * 0.07, fy - box * 0.04); ctx.lineTo(fx - box * 0.09, fy - box * 0.13); ctx.lineTo(fx - box * 0.01, fy - box * 0.07); ctx.fill();
        ctx.beginPath(); ctx.moveTo(fx + box * 0.07, fy - box * 0.04); ctx.lineTo(fx + box * 0.09, fy - box * 0.13); ctx.lineTo(fx + box * 0.01, fy - box * 0.07); ctx.fill();
        ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(fx - box * 0.025, fy - box * 0.01, box * 0.015, 0, Math.PI * 2); ctx.arc(fx + box * 0.025, fy - box * 0.01, box * 0.015, 0, Math.PI * 2); ctx.fill();
        // Drifting fireflies
        for (let i = 0; i < 12; i++) {
          const gx = cx + Math.sin(t * 0.9 + i * 1.7) * box * 0.36;
          const gy = cy + Math.cos(t * 1.1 + i * 2.1) * box * 0.28;
          ctx.fillStyle = `rgba(254,240,138,${0.4 + 0.6 * Math.abs(Math.sin(t * 3 + i))})`;
          ctx.beginPath(); ctx.arc(gx, gy, box * 0.015, 0, Math.PI * 2); ctx.fill();
        }
        if (morph > 0.05) { ctx.fillStyle = `rgba(148,163,184,${morph * 0.28})`; ctx.fillRect(x0, y0, box, box); }
      }

      // Easter Egg & Grand 3D Fireworks Finale
      drawEasterEgg(ctx, cx, cy, box, t, themeId, eyeSign);
      if (t >= 575) draw3DFireworks(ctx, cx, cy, box, t, eyeSign);
      // Subtle center fixation star sparkle on chapter switch
      const chLocal = t % 120;
      if (t > 5 && chLocal < 3.5) {
        ctx.save(); ctx.globalAlpha = 1 - chLocal / 3.5;
        draw3DFireworks(ctx, cx, cy, box * 0.85, t * 1.4, eyeSign);
        ctx.restore();
      }
      ctx.restore();
    }

    /* ---- DAY 7 Week 1 Grand Parade: 5 Flagship Optical Mechanisms (1 per 2-min Chapter) ---- */
    function drawParade3DCrystal(ctx, cx, cy, box, t, eyeSign) {
      // Pure 16s dynamic stereopsis zoom breathing + true binocular-disparity rotating 3D octahedron
      const breath = 0.84 + 0.22 * (0.5 + 0.5 * Math.sin(t * (Math.PI / 8)));
      const r = box * 0.24 * breath;
      const disp = eyeSign * breath * box * 0.036;
      const ry = t * 0.85, rx = t * 0.5;
      const verts = [[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]].map(([vx, vy, vz]) => {
        const x1 = vx * Math.cos(ry) - vz * Math.sin(ry), z1 = vx * Math.sin(ry) + vz * Math.cos(ry);
        return [cx + disp + x1 * r, cy + (vy * Math.cos(rx) - z1 * Math.sin(rx)) * r];
      });
      ctx.save();
      ctx.strokeStyle = '#67e8f9'; ctx.lineWidth = Math.max(2.6, box * 0.013);
      [[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[4,3],[3,5],[5,2]].forEach(([a, b]) => {
        ctx.beginPath(); ctx.moveTo(verts[a][0], verts[a][1]); ctx.lineTo(verts[b][0], verts[b][1]); ctx.stroke();
      });
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.arc(cx + disp, cy, Math.max(3, box * 0.022 * breath), 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function drawParadeGabor(ctx, cx, cy, radius, t, angleRad) {
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.clip();
      ctx.translate(cx, cy); ctx.rotate(angleRad);
      const strips = 48, span = radius * 2.1, stripW = span / strips;
      const freq = 0.088 * (240 / Math.max(70, radius)), phase = t * 2.1;
      for (let i = 0; i < strips; i++) {
        const x = -span / 2 + i * stripW;
        const lum = Math.round(26 + (0.5 + 0.5 * Math.sin(x * freq + phase)) * 206);
        ctx.fillStyle = `rgb(${lum},${lum},${Math.min(255, lum + 10)})`;
        ctx.fillRect(x, -span / 2, stripW + 1.2, span);
      }
      ctx.restore();
      const mask = ctx.createRadialGradient(cx, cy, radius * 0.22, cx, cy, radius);
      mask.addColorStop(0, 'rgba(7,11,24,0)');
      mask.addColorStop(0.82, 'rgba(7,11,24,0.72)');
      mask.addColorStop(1, 'rgba(7,11,24,1)');
      ctx.fillStyle = mask;
      ctx.beginPath(); ctx.arc(cx, cy, radius + 2, 0, Math.PI * 2); ctx.fill();
    }

    function drawParadeGem(ctx, cx, cy, r, t) {
      ctx.save();
      ctx.translate(cx, cy + Math.sin(t * 2.2) * r * 0.04);
      const lw = Math.max(1.8, r * 0.075);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = lw; ctx.fillStyle = 'rgba(56,189,248,0.16)';
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.88); ctx.lineTo(r * 0.72, -r * 0.24); ctx.lineTo(0, r * 0.92); ctx.lineTo(-r * 0.72, -r * 0.24); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = lw * 0.82;
      ctx.beginPath();
      ctx.moveTo(-r * 0.72, -r * 0.24); ctx.lineTo(r * 0.72, -r * 0.24);
      ctx.moveTo(-r * 0.34, -r * 0.24); ctx.lineTo(0, -r * 0.88); ctx.lineTo(r * 0.34, -r * 0.24);
      ctx.moveTo(-r * 0.34, -r * 0.24); ctx.lineTo(0, r * 0.92); ctx.lineTo(r * 0.34, -r * 0.24);
      ctx.stroke();
      ctx.restore();
    }

    function drawVRArmorHero(ctx, cx, cy, s, kind, t, bank = 0, actionPhase = 0) {
      const PALETTES = {
        wind:    { main: '#0284c7', dark: '#075985', light: '#7dd3fc', visor: '#fef08a', wing: '#38bdf8', core: '#67e8f9', trim: '#e0f2fe', jet: '#38bdf8' },
        flame:   { main: '#ef4444', dark: '#991b1b', light: '#fca5a5', visor: '#fde047', wing: '#f97316', core: '#fde047', trim: '#facc15', jet: '#fb923c' },
        snow:    { main: '#cbd5e1', dark: '#475569', light: '#f8fafc', visor: '#38bdf8', wing: '#93c5fd', core: '#38bdf8', trim: '#ffffff', jet: '#67e8f9' },
        earth:   { main: '#f59e0b', dark: '#1e293b', light: '#fde68a', visor: '#fb923c', wing: '#eab308', core: '#facc15', trim: '#fef08a', jet: '#f97316' },
        emperor: { main: '#eab308', dark: '#a16207', light: '#fef08a', visor: '#38bdf8', wing: '#facc15', core: '#ef4444', trim: '#ffffff', jet: '#fde047' }
      };
      const pal = PALETTES[kind] || PALETTES.wind;

      ctx.save();
      const hover = Math.sin(t * 4.2) * s * 0.09;
      const wingFlap = Math.sin(t * 7.5) * 0.22;
      // Periodic heroic sword-slash wave every ~5.5s (actionPhase 0..1)
      const slashCycle = (t * 0.19 + actionPhase) % 1;
      const isSlashing = slashCycle < 0.22;
      const slashProg = isSlashing ? (slashCycle / 0.22) : 0;
      const slashSwing = isSlashing ? Math.sin(slashProg * Math.PI) * 1.15 : 0;

      ctx.translate(cx, cy + hover);
      ctx.rotate(bank);

      // 0. Twin Boot Jet-Thruster Energy Flames + Energy Aura Ring
      ctx.save();
      const jetLen = s * (0.55 + Math.sin(t * 28) * 0.16);
      for (const dir of [-1, 1]) {
        const jx = dir * s * 0.22, jy = s * 1.05;
        ctx.fillStyle = pal.jet;
        ctx.globalAlpha = 0.72;
        ctx.beginPath();
        ctx.moveTo(jx - s * 0.10, jy);
        ctx.lineTo(jx + s * 0.10, jy);
        ctx.lineTo(jx - bank * s * 0.5, jy + jetLen);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.moveTo(jx - s * 0.05, jy);
        ctx.lineTo(jx + s * 0.05, jy);
        ctx.lineTo(jx - bank * s * 0.25, jy + jetLen * 0.55);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      // 1. Dynamic Flapping Radiant Energy Wings / Flame Cape + Speed Ribbons
      ctx.save();
      ctx.shadowColor = pal.wing; ctx.shadowBlur = s * 0.42;
      for (const dir of [-1, 1]) {
        ctx.save();
        ctx.rotate(dir * (wingFlap - Math.abs(bank) * 0.3));
        ctx.fillStyle = pal.wing;
        ctx.globalAlpha = 0.82;
        ctx.beginPath();
        if (kind === 'flame') {
          ctx.moveTo(dir * s * 0.28, -s * 0.15);
          ctx.quadraticCurveTo(dir * s * 1.55, -s * 0.40, dir * s * 1.32, s * 0.88);
          ctx.lineTo(dir * s * 0.72, s * 0.52);
          ctx.lineTo(dir * s * 0.96, s * 1.04);
          ctx.lineTo(dir * s * 0.25, s * 0.55);
        } else if (kind === 'emperor') {
          ctx.moveTo(dir * s * 0.28, -s * 0.18);
          ctx.lineTo(dir * s * 1.85, -s * 1.02);
          ctx.lineTo(dir * s * 1.42, -s * 0.22);
          ctx.lineTo(dir * s * 1.72, s * 0.14);
          ctx.lineTo(dir * s * 1.18, s * 0.28);
          ctx.lineTo(dir * s * 1.38, s * 0.62);
          ctx.lineTo(dir * s * 0.32, s * 0.38);
        } else {
          ctx.moveTo(dir * s * 0.28, -s * 0.16);
          ctx.quadraticCurveTo(dir * s * 1.62, -s * 0.94, dir * s * 1.80, -s * 0.16);
          ctx.lineTo(dir * s * 1.28, s * 0.14);
          ctx.lineTo(dir * s * 1.50, s * 0.46);
          ctx.lineTo(dir * s * 0.34, s * 0.34);
        }
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = pal.trim; ctx.lineWidth = Math.max(1.5, s * 0.045); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();

      // 2. Dynamic Superhero Flying Legs (one knee bent forward, one leg trailing!)
      // Left leg (bent dynamic knee)
      ctx.save();
      ctx.translate(-s * 0.22, s * 0.48);
      ctx.rotate(-0.18 + Math.sin(t * 4.2) * 0.08);
      ctx.fillStyle = pal.dark;
      ctx.beginPath(); ctx.roundRect(-s * 0.14, 0, s * 0.28, s * 0.58, s * 0.08); ctx.fill();
      ctx.fillStyle = pal.main;
      ctx.beginPath(); ctx.roundRect(-s * 0.11, s * 0.18, s * 0.22, s * 0.36, s * 0.06); ctx.fill();
      ctx.strokeStyle = pal.trim; ctx.lineWidth = Math.max(1.2, s * 0.04); ctx.stroke();
      ctx.restore();
      // Right leg (extended flying stride)
      ctx.save();
      ctx.translate(s * 0.22, s * 0.48);
      ctx.rotate(0.14 - Math.sin(t * 4.2) * 0.08);
      ctx.fillStyle = pal.dark;
      ctx.beginPath(); ctx.roundRect(-s * 0.14, 0, s * 0.28, s * 0.68, s * 0.08); ctx.fill();
      ctx.fillStyle = pal.main;
      ctx.beginPath(); ctx.roundRect(-s * 0.11, s * 0.24, s * 0.22, s * 0.42, s * 0.06); ctx.fill();
      ctx.strokeStyle = pal.trim; ctx.lineWidth = Math.max(1.2, s * 0.04); ctx.stroke();
      ctx.restore();

      // 3. Heroic Torso & Sculpted Chest Armor
      ctx.fillStyle = pal.dark;
      ctx.beginPath();
      ctx.moveTo(-s * 0.50, -s * 0.20); ctx.lineTo(s * 0.50, -s * 0.20);
      ctx.lineTo(s * 0.34, s * 0.54); ctx.lineTo(-s * 0.34, s * 0.54);
      ctx.closePath(); ctx.fill();

      ctx.fillStyle = pal.main;
      ctx.beginPath();
      ctx.moveTo(-s * 0.48, -s * 0.18); ctx.lineTo(s * 0.48, -s * 0.18);
      ctx.lineTo(s * 0.36, s * 0.24); ctx.lineTo(0, s * 0.36); ctx.lineTo(-s * 0.36, s * 0.24);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.trim; ctx.lineWidth = Math.max(1.5, s * 0.045); ctx.stroke();

      // Armor Belt & Buckle
      ctx.fillStyle = pal.trim;
      ctx.fillRect(-s * 0.34, s * 0.38, s * 0.68, s * 0.12);
      ctx.fillStyle = pal.core;
      ctx.beginPath(); ctx.arc(0, s * 0.44, s * 0.09, 0, Math.PI * 2); ctx.fill();

      // Pulsing Chest Energy Core + Energy Pulse Ring
      ctx.save();
      ctx.shadowColor = pal.core; ctx.shadowBlur = s * 0.30;
      ctx.fillStyle = pal.core;
      const corePulse = 1 + Math.sin(t * 7.5) * 0.15;
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.08 * corePulse);
      ctx.lineTo(s * 0.16 * corePulse, s * 0.08);
      ctx.lineTo(0, s * 0.24 * corePulse);
      ctx.lineTo(-s * 0.16 * corePulse, s * 0.08);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(0, s * 0.08, s * 0.06, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // 4. Sculpted Shoulder Pauldrons
      for (const dir of [-1, 1]) {
        ctx.fillStyle = pal.main;
        ctx.beginPath();
        ctx.moveTo(dir * s * 0.38, -s * 0.24);
        ctx.lineTo(dir * s * 0.94, -s * 0.46);
        ctx.lineTo(dir * s * 0.82, -s * 0.02);
        ctx.lineTo(dir * s * 0.44, s * 0.04);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = pal.trim; ctx.lineWidth = Math.max(1.4, s * 0.045); ctx.stroke();
      }

      // 5. Left Guard Arm (holding glowing energy shield) + Right Sword Arm (actively slashing!)
      const armBob = Math.sin(t * 5.2) * s * 0.09;
      // Left arm
      ctx.strokeStyle = pal.dark; ctx.lineWidth = Math.max(4, s * 0.19); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-s * 0.50, -s * 0.08);
      ctx.lineTo(-s * 0.82, s * 0.12 - armBob);
      ctx.lineTo(-s * 1.04, -s * 0.16 - armBob);
      ctx.stroke();
      ctx.fillStyle = pal.main;
      ctx.beginPath(); ctx.arc(-s * 1.04, -s * 0.16 - armBob, s * 0.13, 0, Math.PI * 2); ctx.fill();
      // Left glowing energy gauntlet shield
      ctx.save();
      ctx.strokeStyle = pal.core; ctx.lineWidth = Math.max(2, s * 0.06);
      ctx.globalAlpha = 0.72;
      ctx.beginPath(); ctx.arc(-s * 1.12, -s * 0.18 - armBob, s * 0.24, Math.PI * 0.6, Math.PI * 1.5); ctx.stroke();
      ctx.restore();

      // Right Sword Arm (rotates dynamically when slashing!)
      ctx.save();
      ctx.translate(s * 0.50, -s * 0.08);
      ctx.rotate(-0.45 + slashSwing);
      ctx.strokeStyle = pal.dark; ctx.lineWidth = Math.max(4, s * 0.19); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s * 0.34, s * 0.14); ctx.lineTo(s * 0.56, -s * 0.06); ctx.stroke();
      ctx.fillStyle = pal.main;
      ctx.beginPath(); ctx.arc(s * 0.56, -s * 0.06, s * 0.13, 0, Math.PI * 2); ctx.fill();
      // Glowing Light Saber!
      ctx.save();
      ctx.shadowColor = pal.core; ctx.shadowBlur = s * 0.34;
      ctx.strokeStyle = pal.core; ctx.lineWidth = Math.max(3.5, s * 0.12); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(s * 0.56, -s * 0.06); ctx.lineTo(s * 0.96, -s * 0.98); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(1.5, s * 0.05);
      ctx.stroke();
      ctx.restore();
      ctx.restore();

      // Flying Crescent Energy Slash Wave launched outward during sword swing!
      if (isSlashing) {
        ctx.save();
        const dist = s * (0.9 + slashProg * 1.9);
        ctx.globalAlpha = Math.max(0, (1 - slashProg) * 0.92);
        ctx.shadowColor = pal.core; ctx.shadowBlur = s * 0.35;
        ctx.strokeStyle = pal.core; ctx.lineWidth = Math.max(4, s * 0.14 * (1 - slashProg * 0.4));
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(s * 0.45 + dist * 0.65, -s * 0.25 - dist * 0.45, s * (0.48 + slashProg * 0.35), -Math.PI * 0.65, Math.PI * 0.18);
        ctx.stroke();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(2, s * 0.05);
        ctx.stroke();
        ctx.restore();
      }

      // 6. Iconic Armor Hero Helmet, Crest & Luminous V-Visor Eyes
      ctx.fillStyle = pal.main;
      ctx.beginPath(); ctx.arc(0, -s * 0.56, s * 0.36, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = pal.trim; ctx.lineWidth = Math.max(1.4, s * 0.045); ctx.stroke();

      ctx.fillStyle = pal.light;
      ctx.beginPath();
      if (kind === 'emperor') {
        ctx.moveTo(-s * 0.36, -s * 0.76); ctx.lineTo(-s * 0.52, -s * 1.26);
        ctx.lineTo(-s * 0.18, -s * 0.92); ctx.lineTo(0, -s * 1.40);
        ctx.lineTo(s * 0.18, -s * 0.92); ctx.lineTo(s * 0.52, -s * 1.26);
        ctx.lineTo(s * 0.36, -s * 0.76);
      } else if (kind === 'flame') {
        ctx.moveTo(-s * 0.30, -s * 0.78); ctx.lineTo(-s * 0.40, -s * 1.22);
        ctx.lineTo(-s * 0.12, -s * 0.92); ctx.lineTo(0, -s * 1.30);
        ctx.lineTo(s * 0.12, -s * 0.92); ctx.lineTo(s * 0.40, -s * 1.22);
        ctx.lineTo(s * 0.30, -s * 0.78);
      } else {
        ctx.moveTo(0, -s * 0.84); ctx.lineTo(-s * 0.62, -s * 1.24);
        ctx.lineTo(-s * 0.28, -s * 0.74); ctx.lineTo(0, -s * 1.14);
        ctx.lineTo(s * 0.28, -s * 0.74); ctx.lineTo(s * 0.62, -s * 1.24);
      }
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.trim; ctx.lineWidth = Math.max(1.2, s * 0.035); ctx.stroke();

      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(-s * 0.27, -s * 0.64); ctx.lineTo(s * 0.27, -s * 0.64);
      ctx.lineTo(s * 0.22, -s * 0.38); ctx.lineTo(0, -s * 0.30); ctx.lineTo(-s * 0.22, -s * 0.38);
      ctx.closePath(); ctx.fill();

      ctx.save();
      ctx.shadowColor = pal.visor; ctx.shadowBlur = s * 0.25;
      ctx.fillStyle = pal.visor;
      ctx.beginPath();
      ctx.moveTo(-s * 0.25, -s * 0.60); ctx.lineTo(-s * 0.03, -s * 0.51); ctx.lineTo(-s * 0.20, -s * 0.45);
      ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(s * 0.25, -s * 0.60); ctx.lineTo(s * 0.03, -s * 0.51); ctx.lineTo(s * 0.20, -s * 0.45);
      ctx.closePath(); ctx.fill();
      ctx.restore();

      ctx.strokeStyle = pal.trim; ctx.lineWidth = Math.max(1.2, s * 0.035);
      ctx.beginPath(); ctx.moveTo(-s * 0.13, -s * 0.37); ctx.lineTo(0, -s * 0.33); ctx.lineTo(s * 0.13, -s * 0.37); ctx.stroke();

      ctx.restore();
    }

    // Living Story Co-Stars for DAY 005 Rainbow Cloud Pilot VR!
    function drawVRYellowPlane(ctx, x, y, s, t) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.sin(t * 2.4) * 0.14);
      // Wings
      ctx.fillStyle = '#f97316';
      ctx.beginPath(); ctx.roundRect(-s * 0.9, -s * 0.12, s * 1.8, s * 0.24, s * 0.1); ctx.fill();
      // Fuselage
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.ellipse(0, 0, s * 0.72, s * 0.32, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
      // Cockpit glass
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(s * 0.1, -s * 0.14, s * 0.22, Math.PI, 0); ctx.fill();
      // Spinning propeller blur
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(2, s * 0.08);
      const propH = s * (0.28 + Math.abs(Math.sin(t * 36)) * 0.28);
      ctx.beginPath(); ctx.moveTo(s * 0.74, -propH); ctx.lineTo(s * 0.74, propH); ctx.stroke();
      ctx.restore();
    }

    function drawVRGoldenWindmill(ctx, x, y, r, t, blades = 4) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(t * (blades === 4 ? 2.8 : 4.2));
      ctx.shadowColor = '#facc15'; ctx.shadowBlur = r * 0.4;
      for (let i = 0; i < blades; i++) {
        ctx.save();
        ctx.rotate((i / blades) * Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? '#facc15' : '#fde047';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(r * 0.35, -r * 0.25, r, 0);
        ctx.quadraticCurveTo(r * 0.35, r * 0.22, 0, 0);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function drawVRThunderCloud(ctx, x, y, s, t) {
      ctx.save();
      ctx.translate(x, y + Math.sin(t * 2) * s * 0.12);
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.arc(-s * 0.45, 0, s * 0.38, 0, Math.PI * 2);
      ctx.arc(0, -s * 0.18, s * 0.46, 0, Math.PI * 2);
      ctx.arc(s * 0.45, 0, s * 0.36, 0, Math.PI * 2);
      ctx.fill();
      // Sleepy cute eyes + snoring bubble
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(-s * 0.18, -s * 0.05, s * 0.08, 0, Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.arc(s * 0.18, -s * 0.05, s * 0.08, 0, Math.PI); ctx.stroke();
      const bR = s * (0.14 + Math.abs(Math.sin(t * 2.5)) * 0.14);
      ctx.fillStyle = 'rgba(125,211,252,0.65)';
      ctx.beginPath(); ctx.arc(s * 0.25, s * 0.16, bR, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function drawVRBalloon(ctx, x, y, r, t) {
      ctx.save();
      ctx.translate(x, y + Math.sin(t * 1.8) * r * 0.15);
      const cols = ['#ef4444', '#facc15', '#38bdf8', '#a855f7'];
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = cols[i + 1];
        ctx.beginPath(); ctx.ellipse(0, 0, r * (0.72 - i * 0.22), r, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-r * 0.3, r * 0.92); ctx.lineTo(-r * 0.2, r * 1.32);
      ctx.moveTo(r * 0.3, r * 0.92); ctx.lineTo(r * 0.2, r * 1.32); ctx.stroke();
      ctx.fillStyle = '#b45309';
      ctx.beginPath(); ctx.roundRect(-r * 0.28, r * 1.30, r * 0.56, r * 0.34, 4); ctx.fill();
      ctx.restore();
    }

    function drawVRSunSprite(ctx, x, y, r, t) {
      ctx.save();
      ctx.translate(x, y);
      ctx.shadowColor = '#facc15'; ctx.shadowBlur = r * 0.6;
      // Glowing sun rays
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = Math.max(1.5, r * 0.16);
      for (let i = 0; i < 8; i++) {
        const a = t * 3 + (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85);
        ctx.lineTo(Math.cos(a) * r * 1.45, Math.sin(a) * r * 1.45);
        ctx.stroke();
      }
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.arc(0, 0, r * 0.82, 0, Math.PI * 2); ctx.fill();
      // Cute happy face
      ctx.fillStyle = '#78350f';
      ctx.beginPath(); ctx.arc(-r * 0.26, -r * 0.1, r * 0.12, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(r * 0.26, -r * 0.1, r * 0.12, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#78350f'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, r * 0.08, r * 0.24, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
      ctx.restore();
    }

    function drawVREnergyBeam(ctx, x1, y1, x2, y2, prog, colA, colB, width) {
      const ex = x1 + (x2 - x1) * prog, ey = y1 + (y2 - y1) * prog;
      ctx.save();
      const grad = ctx.createLinearGradient(x1, y1, ex, ey);
      grad.addColorStop(0, colA); grad.addColorStop(0.5, colB); grad.addColorStop(1, '#ffffff');
      ctx.shadowColor = colA; ctx.shadowBlur = width * 1.4;
      ctx.strokeStyle = grad; ctx.lineWidth = width; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(ex, ey, width * 1.15, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }


    function drawParadeMosaic(ctx, x0, y0, box, t, strength) {
      // 10x10 60% clinical stained-glass mosaic occlusion (matching DAY 006 v5.5.4 sweet spot)
      if (strength <= 0.02) return;
      const cols = 10, rows = 10, cw = box / cols, ch = box / rows;
      const palette = ['#ef4444', '#f59e0b', '#eab308', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899'];
      ctx.save();
      const shift = Math.floor(t * 1.1);
      ctx.globalAlpha = Math.min(0.62, strength * 0.60);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const px = x0 + c * cw, py = y0 + r * ch;
          ctx.fillStyle = palette[(r * 2 + c * 3 + shift + 3) % palette.length];
          ctx.fillRect(px, py, cw + 0.8, ch + 0.8);
          ctx.fillStyle = palette[(r * 3 + c + shift) % palette.length];
          ctx.beginPath();
          ctx.moveTo(px + cw / 2, py); ctx.lineTo(px + cw, py + ch / 2); ctx.lineTo(px + cw / 2, py + ch); ctx.lineTo(px, py + ch / 2); ctx.closePath();
          ctx.fill();
        }
      }
      ctx.globalAlpha = Math.min(0.58, strength * 0.55);
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = Math.max(1.4, box * 0.0055);
      for (let r = 0; r <= rows; r++) { ctx.beginPath(); ctx.moveTo(x0, y0 + r * ch); ctx.lineTo(x0 + box, y0 + r * ch); ctx.stroke(); }
      for (let c = 0; c <= cols; c++) { ctx.beginPath(); ctx.moveTo(x0 + c * cw, y0); ctx.lineTo(x0 + c * cw, y0 + box); ctx.stroke(); }
      ctx.restore();
    }

    function drawParadeEye(ctx, cx, cy, box, t, eyeSign) {
      const isLeft = eyeSign < 0;
      const x0 = cx - box / 2, y0 = cy - box / 2;
      const ch = Math.max(0, Math.min(4, Math.floor(Math.max(0, t) / 120)));
      const heroDisp = eyeSign * box * 0.015;
      const beamCycle = t % 6.0;
      const firing = beamCycle > 1.8 && beamCycle < 4.4;
      const beamProg = firing ? Math.min(1, (beamCycle - 1.8) / 0.85) : 0;

      ctx.save();
      ctx.beginPath(); ctx.roundRect(x0, y0, box, box, 18); ctx.clip();

      if (ch === 0) {
        // Stop 1 (0-120s): Space Wormhole + Compact Wind Eagle Armor on left flank
        ctx.fillStyle = '#070b18'; ctx.fillRect(x0, y0, box, box);
        const swap = Math.floor(t / 16) % 2 === 1;
        if (isLeft ? !swap : swap) {
          drawVRConcentric(ctx, cx, cy, box, t);
        } else {
          ctx.fillStyle = '#070b1a'; ctx.fillRect(x0, y0, box, box);
          drawVROpticalRing(ctx, cx, cy, box * 0.48, t, 0.78 + 0.22 * Math.sin(t * 0.9));
        }
        drawCuteRocket(ctx, cx + eyeSign * box * 0.015, cy + Math.sin(t * 2.2) * box * 0.03, box * 0.23, t, false);
        drawCuteUFO(ctx, cx + Math.cos(t * 0.9) * box * 0.27, cy - box * 0.22 + Math.sin(t * 1.5) * box * 0.04, box * 0.14, t);
        const hx = cx - box * 0.29 + Math.sin(t * 1.2) * box * 0.03 + heroDisp;
        const hy = cy + box * 0.06 + Math.cos(t * 1.6) * box * 0.05;
        if (firing) {
          drawVREnergyBeam(ctx, hx + box * 0.05, hy - box * 0.02, cx + box * 0.22, cy - box * 0.20, beamProg, '#38bdf8', '#a5f3fc', Math.max(3, box * 0.013));
        }
        drawVRArmorHero(ctx, hx, hy, box * 0.084, 'wind', t, 0.14, firing ? 0.45 : 0.15);
      } else if (ch === 1) {
        // Stop 2 (120-240s): Deep Sea 3D Crystal + Compact Snow Silver Armor on right flank
        const grad = ctx.createLinearGradient(x0, y0, x0, y0 + box);
        grad.addColorStop(0, '#041c32'); grad.addColorStop(1, '#0b3954');
        ctx.fillStyle = grad; ctx.fillRect(x0, y0, box, box);
        for (let b = 0; b < 10; b++) {
          const depth = (b % 3) + 1;
          const bx = x0 + ((b * 97 + t * 12 * depth) % box) + eyeSign * depth * 3;
          const by = y0 + box - ((t * (18 + depth * 12) + b * 63) % (box + 30));
          ctx.strokeStyle = 'rgba(186,230,253,0.45)'; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(bx, by, box * 0.012 * depth, 0, Math.PI * 2); ctx.stroke();
        }
        drawJellyfish(ctx, cx - box * 0.28, cy - box * 0.16, box * 0.15, t, '#f472b6');
        drawJellyfish(ctx, cx + box * 0.25, cy + box * 0.22, box * 0.13, t + 1.4, '#38bdf8');
        drawParade3DCrystal(ctx, cx, cy, box, t, eyeSign);
        const hx = cx + box * 0.29 + Math.sin(t * 1.1) * box * 0.028 + heroDisp;
        const hy = cy - box * 0.04 + Math.cos(t * 1.5) * box * 0.05;
        for (let r = 0; r < 2; r++) {
          const rp = (t * 0.6 + r * 0.5) % 1;
          ctx.save(); ctx.strokeStyle = `rgba(226,232,240,${(1 - rp) * 0.6})`; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(hx, hy, box * (0.04 + rp * 0.13), 0, Math.PI * 2); ctx.stroke(); ctx.restore();
        }
        drawVRArmorHero(ctx, hx, hy, box * 0.084, 'snow', t, -0.12, 0.25);
      } else if (ch === 2) {
        // Stop 3 (240-360s): Magic Crystal Castle (Gabor x Step-Zooming Gem, 30s 1:1 swap) + Compact Black-Gold Earth Armor on left flank
        ctx.fillStyle = '#070b18'; ctx.fillRect(x0, y0, box, box);
        ctx.strokeStyle = 'rgba(148,163,184,0.22)'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(cx, cy, box * 0.44, 0, Math.PI * 2); ctx.stroke();
        const steps = [1.0, 0.72, 0.48, 0.28, 0.72, 1.0];
        const stepScale = steps[Math.floor(t / 10) % steps.length];
        const gaborLeft = (Math.floor(t / 30) % 2 === 0);
        if (isLeft ? gaborLeft : !gaborLeft) {
          drawParadeGabor(ctx, cx, cy, box * (0.14 + 0.24 * stepScale), t, (Math.floor(t / 15) % 4) * (Math.PI / 4));
          ctx.fillStyle = 'rgba(250,204,21,0.75)';
          ctx.beginPath(); ctx.arc(cx, cy, Math.max(2.2, box * 0.009), 0, Math.PI * 2); ctx.fill();
        } else {
          drawParadeGem(ctx, cx, cy, box * (0.10 + 0.22 * stepScale), t);
        }
        const hx = cx - box * 0.30 + Math.sin(t * 1.1) * box * 0.025 + heroDisp;
        const hy = cy + box * 0.08 + Math.cos(t * 1.4) * box * 0.045;
        if (firing) {
          drawVREnergyBeam(ctx, hx + box * 0.04, hy - box * 0.02, cx - box * 0.14, cy, beamProg, '#eab308', '#fef08a', Math.max(3, box * 0.012));
        }
        drawVRArmorHero(ctx, hx, hy, box * 0.080, 'earth', t, 0.10, firing ? 0.45 : 0.15);
      } else if (ch === 3) {
        // Stop 4 (360-480s): Rainbow Cloud Kingdom (Starburst x Periphery Rings, 30s 1:1 swap) + Compact Flame Armor on right flank
        ctx.fillStyle = '#070b18'; ctx.fillRect(x0, y0, box, box);
        const surrLeft = (Math.floor(t / 30) % 2 === 0);
        if (isLeft ? surrLeft : !surrLeft) {
          const maxR = box * 0.45, hole = box * 0.20, cnt = 8, rw = (maxR - hole) / cnt, ph = (t * 1.4) % 2;
          ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, maxR, 0, Math.PI * 2); ctx.clip();
          for (let i = cnt + 1; i >= 0; i--) {
            const r = hole + (i + (ph % 1)) * rw;
            if (r <= hole) continue;
            ctx.fillStyle = ((i + Math.floor(ph)) % 2 === 0) ? '#facc15' : '#1d4ed8';
            ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
          ctx.fillStyle = '#070b18'; ctx.beginPath(); ctx.arc(cx, cy, hole, 0, Math.PI * 2); ctx.fill();
          const cr = box * 0.055;
          ctx.strokeStyle = '#ef4444'; ctx.lineWidth = Math.max(2.6, box * 0.012); ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(cx - cr, cy); ctx.lineTo(cx + cr, cy); ctx.moveTo(cx, cy - cr); ctx.lineTo(cx, cy + cr); ctx.stroke();
        } else {
          const sr = box * 0.21;
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 1.15);
          for (let i = 0; i < 16; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#fef08a' : '#ffffff';
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, sr, (i / 16) * Math.PI * 2, ((i + 0.48) / 16) * Math.PI * 2); ctx.closePath(); ctx.fill();
          }
          ctx.restore();
          ctx.fillStyle = 'rgba(7,11,24,0.82)'; ctx.beginPath(); ctx.arc(cx, cy, box * 0.072, 0, Math.PI * 2); ctx.fill();
          drawBiplane(ctx, cx, cy, box * 0.11, t);
        }
        const hx = cx + box * 0.30 - Math.sin(t * 1.2) * box * 0.025 + heroDisp;
        const hy = cy + box * 0.06 + Math.cos(t * 1.5) * box * 0.05;
        drawVRArmorHero(ctx, hx, hy, box * 0.084, 'flame', t, -0.14, 0.3);
      } else {
        // Stop 5 (480-600s): Fairy Forest Grand Finale — 4s 10x10 60% Mosaic Plateau Alternation (clear fellow eye) + Emperor + 3D Fireworks
        const cycleT = t % 8;
        let leftMosaic = 0;
        if (cycleT < 3.2) leftMosaic = 1;
        else if (cycleT < 4.0) leftMosaic = 1 - (cycleT - 3.2) / 0.8;
        else if (cycleT < 7.2) leftMosaic = 0;
        else leftMosaic = (cycleT - 7.2) / 0.8;
        const activeStr = isLeft ? leftMosaic : (1 - leftMosaic);

        const sg = ctx.createLinearGradient(x0, y0, x0, y0 + box);
        sg.addColorStop(0, '#090d24'); sg.addColorStop(0.65, '#1e1b4b'); sg.addColorStop(1, '#14532d');
        ctx.fillStyle = sg; ctx.fillRect(x0, y0, box, box);
        ctx.strokeStyle = 'rgba(52,211,153,0.48)'; ctx.lineWidth = box * 0.07; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x0, y0 + box * 0.24); ctx.quadraticCurveTo(cx, y0 + box * (0.10 + 0.06 * Math.sin(t)), x0 + box, y0 + box * 0.20); ctx.stroke();
        ctx.fillStyle = '#14532d'; ctx.beginPath(); ctx.ellipse(cx, y0 + box * 0.95, box * 0.68, box * 0.32, 0, 0, Math.PI * 2); ctx.fill();
        const lCols = ['#ef4444', '#facc15', '#38bdf8', '#f472b6', '#4ade80'];
        for (let l = 0; l < 5; l++) {
          const lx = x0 + box * (0.16 + l * 0.17), ly = y0 + box * (0.30 + Math.sin(t * 2 + l) * 0.03);
          ctx.fillStyle = lCols[l]; ctx.beginPath(); ctx.ellipse(lx, ly, box * 0.04, box * 0.052, 0, 0, Math.PI * 2); ctx.fill();
        }
        drawStarShape(ctx, cx, cy + box * 0.06, box * 0.15, '#facc15');
        drawStarShape(ctx, cx, cy + box * 0.06, box * 0.075, '#ffffff');
        // Ultimate Golden Emperor at upper-left flank + Wind Eagle at lower-right flank
        const ex = cx - box * 0.28 + Math.sin(t * 1.1) * box * 0.028 + heroDisp;
        const ey = cy - box * 0.14 + Math.cos(t * 1.5) * box * 0.04;
        ctx.save(); ctx.strokeStyle = `rgba(250,204,21,${0.38 + 0.32 * Math.sin(t * 4)})`; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(ex, ey, box * 0.092, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
        drawVRArmorHero(ctx, ex, ey, box * 0.090, 'emperor', t, 0.08, 0.35);
        drawVRArmorHero(ctx, cx + box * 0.29 + heroDisp, cy + box * 0.12 + Math.sin(t * 1.7) * box * 0.04, box * 0.080, 'wind', t + 0.5, -0.10, 0.25);

        drawParadeMosaic(ctx, x0, y0, box, t, activeStr);
        draw3DFireworks(ctx, cx, cy, box, t, eyeSign);
      }

      // Clean bottom act caption pill inside each eye
      const actTitles = (VR_THEME_META[7] && VR_THEME_META[7].chapters) || [];
      const actLabel = `第 ${ch + 1} 幕 · ${actTitles[ch] || ''}`;
      ctx.save();
      ctx.font = `800 ${Math.max(10, Math.round(box * 0.038))}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const tw = ctx.measureText(actLabel).width + box * 0.06;
      const th = Math.max(18, box * 0.070);
      ctx.fillStyle = 'rgba(15,23,42,0.74)';
      ctx.beginPath(); ctx.roundRect(cx - tw / 2, y0 + box - th - box * 0.028, tw, th, th / 2); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.fillText(actLabel, cx, y0 + box - th / 2 - box * 0.028);
      ctx.restore();

      const chLocal = t % 120;
      if (t > 5 && chLocal < 3.5) {
        ctx.save(); ctx.globalAlpha = 1 - chLocal / 3.5;
        draw3DFireworks(ctx, cx, cy, box * 0.88, t * 1.5, eyeSign);
        ctx.restore();
      }
      drawEasterEgg(ctx, cx, cy, box, t, 7, eyeSign);
      ctx.restore();
    }




    // --- DAY 008 VR ---
    function drawCutePenguin(ctx, x, y, sc, t) {
      ctx.save();
      ctx.translate(x, y + Math.abs(Math.sin(t * 4.2 + x)) * (-sc * 0.10));
      ctx.rotate(Math.sin(t * 4.2 + x) * 0.10);
      // Body
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.ellipse(0, 0, sc * 0.34, sc * 0.44, 0, 0, Math.PI * 2); ctx.fill();
      // Belly
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath(); ctx.ellipse(0, sc * 0.06, sc * 0.23, sc * 0.32, 0, 0, Math.PI * 2); ctx.fill();
      // Waving flippers
      ctx.fillStyle = '#1e293b';
      ctx.beginPath(); ctx.ellipse(-sc * 0.36, -sc * 0.02 + Math.sin(t * 7) * sc * 0.06, sc * 0.10, sc * 0.22, 0.4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(sc * 0.36, -sc * 0.02 - Math.sin(t * 7) * sc * 0.06, sc * 0.10, sc * 0.22, -0.4, 0, Math.PI * 2); ctx.fill();
      // Eyes & beak
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(-sc * 0.11, -sc * 0.18, sc * 0.075, 0, Math.PI * 2); ctx.arc(sc * 0.11, -sc * 0.18, sc * 0.075, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#020617';
      ctx.beginPath(); ctx.arc(-sc * 0.10, -sc * 0.18, sc * 0.036, 0, Math.PI * 2); ctx.arc(sc * 0.10, -sc * 0.18, sc * 0.036, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f97316';
      ctx.beginPath(); ctx.moveTo(-sc * 0.08, -sc * 0.10); ctx.lineTo(sc * 0.08, -sc * 0.10); ctx.lineTo(0, -sc * 0.01); ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    function drawGlacierEye(ctx, cx, cy, box, t, eyeSign) {
      const isLeft = eyeSign < 0;
      const x0 = cx - box / 2, y0 = cy - box / 2;
      const ch = Math.max(0, Math.min(4, Math.floor(Math.max(0, t) / 120)));
      const heroDisp = eyeSign * box * 0.015;
      const beamCycle = t % 6.0;
      const firing = beamCycle > 1.8 && beamCycle < 4.4;
      const beamProg = firing ? Math.min(1, (beamCycle - 1.8) / 0.85) : 0;

      ctx.save();
      ctx.beginPath(); ctx.roundRect(x0, y0, box, box, 18); ctx.clip();

      if (ch === 0) {
        // Act 1 (0-120s): 极光营地启程 — Concentric Ice Tunnel x Polar Optical Rings (30s 1:1 swap) + Snow & Wind flank
        const bg = ctx.createLinearGradient(x0, y0, x0, y0 + box);
        bg.addColorStop(0, '#04122b'); bg.addColorStop(0.6, '#0c4a6e'); bg.addColorStop(1, '#082f49');
        ctx.fillStyle = bg; ctx.fillRect(x0, y0, box, box);
        const swap = Math.floor(t / 30) % 2 === 1;
        if (isLeft ? !swap : swap) {
          drawVRConcentric(ctx, cx, cy, box, t);
        } else {
          drawVROpticalRing(ctx, cx, cy, box * 0.46, t, 0.88);
        }
        // Aurora ribbon across upper sky
        ctx.strokeStyle = 'rgba(52,211,153,0.45)'; ctx.lineWidth = box * 0.055; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x0, y0 + box * 0.18); ctx.quadraticCurveTo(cx, y0 + box * (0.06 + 0.05 * Math.sin(t)), x0 + box, y0 + box * 0.16); ctx.stroke();
        drawVRArmorHero(ctx, cx - box * 0.29 + heroDisp, cy + box * 0.07 + Math.cos(t * 1.5) * box * 0.04, box * 0.084, 'snow', t, 0.12, 0.25);
        drawVRArmorHero(ctx, cx + box * 0.29 + heroDisp, cy + box * 0.04 + Math.sin(t * 1.6) * box * 0.04, box * 0.080, 'wind', t + 0.5, -0.12, 0.22);
      } else if (ch === 1) {
        // Act 2 (120-240s): 冰晶隧道冲刺 — 3D Crystal Star x Radial Optical Rings + drifting 3D snowflakes + Snow Frost Beam
        const bg = ctx.createLinearGradient(x0, y0, x0, y0 + box);
        bg.addColorStop(0, '#021526'); bg.addColorStop(1, '#0369a1');
        ctx.fillStyle = bg; ctx.fillRect(x0, y0, box, box);
        const swap = Math.floor(t / 30) % 2 === 1;
        if (isLeft ? !swap : swap) {
          drawVROpticalRing(ctx, cx, cy, box * 0.47, -t * 0.9, 0.9);
        } else {
          drawParade3DCrystal(ctx, cx, cy, box * 0.92, t, eyeSign);
        }
        // 3D parallax snowflakes
        for (let i = 0; i < 16; i++) {
          const depth = (i % 3) + 1;
          const sx = x0 + ((i * 89 + t * 14 * depth) % box) + eyeSign * depth * 3.5;
          const sy = y0 + ((i * 67 + t * (20 + depth * 12)) % box);
          ctx.fillStyle = 'rgba(224,242,254,0.78)';
          ctx.beginPath(); ctx.arc(sx, sy, box * 0.007 * depth, 0, Math.PI * 2); ctx.fill();
        }
        const hx = cx - box * 0.29 + heroDisp, hy = cy + box * 0.06 + Math.cos(t * 1.4) * box * 0.04;
        if (firing) drawVREnergyBeam(ctx, hx + box * 0.04, hy - box * 0.02, cx + box * 0.22, cy - box * 0.20, beamProg, '#e2e8f0', '#38bdf8', Math.max(3, box * 0.012));
        drawVRArmorHero(ctx, hx, hy, box * 0.084, 'snow', t, 0.14, firing ? 0.45 : 0.2);
      } else if (ch === 2) {
        // Act 3 (240-360s): 企鹅冰河飞跃 — Wave Ripples x Ice Gem + Cute 3D Penguins + Wind Eagle escort
        const bg = ctx.createLinearGradient(x0, y0, x0, y0 + box);
        bg.addColorStop(0, '#082f49'); bg.addColorStop(0.65, '#0284c7'); bg.addColorStop(1, '#bae6fd');
        ctx.fillStyle = bg; ctx.fillRect(x0, y0, box, box);
        const swap = Math.floor(t / 30) % 2 === 1;
        if (isLeft ? !swap : swap) {
          drawVRRipples(ctx, cx, cy, box, t);
        } else {
          drawParadeGem(ctx, cx, cy, box * 0.22, t);
        }
        // Ice floes & cute penguins on lower flanks (never blocking center)
        ctx.fillStyle = 'rgba(240,249,255,0.92)';
        ctx.beginPath(); ctx.ellipse(cx - box * 0.26, y0 + box * 0.80, box * 0.16, box * 0.055, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx + box * 0.26, y0 + box * 0.82, box * 0.15, box * 0.052, 0, 0, Math.PI * 2); ctx.fill();
        drawCutePenguin(ctx, cx - box * 0.26 + eyeSign * box * 0.012, y0 + box * 0.72, box * 0.13, t);
        drawCutePenguin(ctx, cx + box * 0.26 + eyeSign * box * 0.012, y0 + box * 0.74, box * 0.11, t + 1.2);
        drawVRArmorHero(ctx, cx + box * 0.29 + heroDisp, cy - box * 0.08 + Math.sin(t * 1.5) * box * 0.04, box * 0.084, 'wind', t, -0.14, 0.28);
      } else if (ch === 3) {
        // Act 4 (360-480s): 蓝冰宫殿解封 — Step-zooming Gabor x Snowflake Gem (30s 1:1 swap) + Twin Snow & Wind Beams
        ctx.fillStyle = '#071426'; ctx.fillRect(x0, y0, box, box);
        // Palace ice pillars on far edges
        ctx.fillStyle = 'rgba(56,189,248,0.16)';
        ctx.fillRect(x0 + box * 0.03, y0 + box * 0.12, box * 0.07, box * 0.76);
        ctx.fillRect(x0 + box * 0.90, y0 + box * 0.12, box * 0.07, box * 0.76);
        const steps = [1.0, 0.72, 0.48, 0.28, 0.72, 1.0];
        const stepScale = steps[Math.floor(t / 10) % steps.length];
        const gaborLeft = (Math.floor(t / 30) % 2 === 0);
        if (isLeft ? gaborLeft : !gaborLeft) {
          drawParadeGabor(ctx, cx, cy, box * (0.14 + 0.24 * stepScale), t, (Math.floor(t / 15) % 4) * (Math.PI / 4));
        } else {
          drawParadeGem(ctx, cx, cy, box * (0.11 + 0.21 * stepScale), t);
        }
        const lx = cx - box * 0.30 + heroDisp, rx = cx + box * 0.30 + heroDisp, hy = cy + box * 0.06;
        if (firing) {
          drawVREnergyBeam(ctx, lx + box * 0.04, hy - box * 0.02, cx - box * 0.10, cy, beamProg, '#38bdf8', '#a5f3fc', Math.max(3, box * 0.011));
          drawVREnergyBeam(ctx, rx - box * 0.04, hy - box * 0.02, cx + box * 0.10, cy, beamProg, '#e2e8f0', '#fef08a', Math.max(3, box * 0.011));
        }
        drawVRArmorHero(ctx, lx, hy, box * 0.080, 'wind', t, 0.12, firing ? 0.45 : 0.18);
        drawVRArmorHero(ctx, rx, hy, box * 0.082, 'snow', t + 0.4, -0.12, firing ? 0.45 : 0.18);
      } else {
        // Act 5 (480-600s): 极光雪原大烟花 — 4s 10x10 60% Mosaic Plateau Alternation (clear fellow eye) + Emperor + Snow + 3D Fireworks
        const cycleT = t % 8;
        let leftMosaic = 0;
        if (cycleT < 3.2) leftMosaic = 1;
        else if (cycleT < 4.0) leftMosaic = 1 - (cycleT - 3.2) / 0.8;
        else if (cycleT < 7.2) leftMosaic = 0;
        else leftMosaic = (cycleT - 7.2) / 0.8;
        const activeStr = isLeft ? leftMosaic : (1 - leftMosaic);

        const sg = ctx.createLinearGradient(x0, y0, x0, y0 + box);
        sg.addColorStop(0, '#040d21'); sg.addColorStop(0.55, '#0f172a'); sg.addColorStop(1, '#0c4a6e');
        ctx.fillStyle = sg; ctx.fillRect(x0, y0, box, box);
        ctx.strokeStyle = 'rgba(52,211,153,0.52)'; ctx.lineWidth = box * 0.065; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x0, y0 + box * 0.22); ctx.quadraticCurveTo(cx, y0 + box * (0.09 + 0.05 * Math.sin(t)), x0 + box, y0 + box * 0.18); ctx.stroke();
        drawStarShape(ctx, cx, cy + box * 0.04, box * 0.15, '#facc15');
        drawStarShape(ctx, cx, cy + box * 0.04, box * 0.075, '#ffffff');
        const ex = cx - box * 0.28 + heroDisp, ey = cy - box * 0.10 + Math.cos(t * 1.4) * box * 0.04;
        ctx.save(); ctx.strokeStyle = `rgba(250,204,21,${0.38 + 0.32 * Math.sin(t * 4)})`; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(ex, ey, box * 0.092, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
        drawVRArmorHero(ctx, ex, ey, box * 0.090, 'emperor', t, 0.08, 0.35);
        drawVRArmorHero(ctx, cx + box * 0.29 + heroDisp, cy + box * 0.10 + Math.sin(t * 1.6) * box * 0.04, box * 0.082, 'snow', t + 0.5, -0.10, 0.28);

        drawParadeMosaic(ctx, x0, y0, box, t, activeStr);
        draw3DFireworks(ctx, cx, cy, box, t, eyeSign);
      }

      // Bottom Act Caption Pill
      const meta = VR_THEME_META[8] || { chapters: [] };
      const actLabel = `第 ${ch + 1} 幕 · ${(meta.chapters && meta.chapters[ch]) || ''}`;
      ctx.save();
      ctx.font = `800 ${Math.max(10, Math.round(box * 0.038))}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const tw = ctx.measureText(actLabel).width + box * 0.06;
      const th = Math.max(18, box * 0.070);
      ctx.fillStyle = 'rgba(15,23,42,0.74)';
      ctx.beginPath(); ctx.roundRect(cx - tw / 2, y0 + box - th - box * 0.028, tw, th, th / 2); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.fillText(actLabel, cx, y0 + box - th / 2 - box * 0.028);
      ctx.restore();

      const chLocal = t % 120;
      if (t > 5 && chLocal < 3.5) {
        ctx.save(); ctx.globalAlpha = 1 - chLocal / 3.5;
        draw3DFireworks(ctx, cx, cy, box * 0.88, t * 1.5, eyeSign);
        ctx.restore();
      }
      drawEasterEgg(ctx, cx, cy, box, t, 8, eyeSign);
      ctx.restore();
    }

    // === DAY 008 BESPOKE 5-ACT AURORA GLACIER VR (v6.8.0, ZERO Week-1 prop reuse + Dichoptic 1-Hero-Per-Eye @ 0.048) ===
    function drawAuroraRibbons(ctx, x0, y0, box, t, eyeSign, intensity) {
      // Shimmering emerald-cyan-violet Northern Lights curtains
      const cols = ['rgba(52,211,153,', 'rgba(56,189,248,', 'rgba(167,139,250,'];
      for (let r = 0; r < 3; r++) {
        ctx.save();
        ctx.strokeStyle = cols[r] + (intensity * (0.45 - r * 0.08)).toFixed(2) + ')';
        ctx.lineWidth = box * (0.065 - r * 0.012);
        ctx.lineCap = 'round';
        ctx.beginPath();
        const baseY = y0 + box * (0.14 + r * 0.08);
        for (let step = 0; step <= 8; step++) {
          const u = step / 8;
          const px = x0 + u * box + eyeSign * (r + 1) * box * 0.004;
          const py = baseY + Math.sin(u * Math.PI * 2.2 + t * (0.7 + r * 0.25) + r) * box * 0.055;
          if (step === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
      }
    }

    function drawPolarSnowfall(ctx, x0, y0, box, t, eyeSign, count) {
      for (let i = 0; i < count; i++) {
        const depth = (i % 3) + 1;
        const ph = (t * (0.16 + depth * 0.06) + i * 0.13) % 1;
        const sx = x0 + box * (((i * 43 + 11) % 94 + 3) * 0.01) + Math.sin(t * 1.5 + i) * box * 0.015 + eyeSign * depth * box * 0.004;
        const sy = y0 + ph * box;
        ctx.fillStyle = `rgba(240,249,255,${(0.45 + depth * 0.16).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(sx, sy, box * (0.0045 + depth * 0.0022), 0, Math.PI * 2); ctx.fill();
      }
    }

    function drawIceSnowflake3D(ctx, cx, cy, R, t, eyeSign) {
      // Bespoke 6-branch faceted 3D polar snowflake crystal with stereo shift
      ctx.save();
      ctx.translate(cx + eyeSign * R * 0.08, cy + Math.sin(t * 1.5) * R * 0.04);
      ctx.rotate(t * 0.45);
      for (let b = 0; b < 6; b++) {
        ctx.save();
        ctx.rotate((b / 6) * Math.PI * 2);
        ctx.strokeStyle = b % 2 === 0 ? '#e0f2fe' : '#7dd3fc';
        ctx.lineWidth = Math.max(2.5, R * 0.065); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -R); ctx.stroke();
        // Side crystal twigs
        [0.42, 0.72].forEach(u => {
          const ty = -R * u, tl = R * (0.32 - u * 0.15);
          ctx.lineWidth = Math.max(1.8, R * 0.042);
          ctx.beginPath();
          ctx.moveTo(0, ty); ctx.lineTo(-tl, ty - tl * 0.7);
          ctx.moveTo(0, ty); ctx.lineTo(tl, ty - tl * 0.7);
          ctx.stroke();
        });
        ctx.restore();
      }
      // Inner icy diamond core
      const cg = ctx.createRadialGradient(0, 0, R * 0.04, 0, 0, R * 0.28);
      cg.addColorStop(0, '#ffffff'); cg.addColorStop(0.55, '#38bdf8'); cg.addColorStop(1, '#0369a1');
      ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, 0, R * 0.28, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    function drawPolarPenguin(ctx, x, y, s, t) {
      // Cute waving polar penguin on glacier floe
      ctx.save();
      ctx.translate(x, y + Math.sin(t * 2.6) * s * 0.06);
      // Ice floe base
      ctx.fillStyle = '#bae6fd'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(0, s * 0.66, s * 0.92, s * 0.24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Body & white belly
      ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.ellipse(0, 0, s * 0.52, s * 0.65, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.ellipse(0, s * 0.08, s * 0.34, s * 0.48, 0, 0, Math.PI * 2); ctx.fill();
      // Waving flipper
      ctx.save(); ctx.translate(s * 0.44, -s * 0.08); ctx.rotate(-0.45 + Math.sin(t * 6) * 0.45);
      ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.ellipse(s * 0.14, 0, s * 0.22, s * 0.10, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      // Eyes & orange beak
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(-s * 0.14, -s * 0.26, s * 0.08, 0, Math.PI * 2); ctx.arc(s * 0.14, -s * 0.26, s * 0.08, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.arc(-s * 0.14, -s * 0.26, s * 0.04, 0, Math.PI * 2); ctx.arc(s * 0.14, -s * 0.26, s * 0.04, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f97316';
      ctx.beginPath(); ctx.moveTo(-s * 0.10, -s * 0.16); ctx.lineTo(s * 0.10, -s * 0.16); ctx.lineTo(0, -s * 0.02); ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    function drawGlacierCompass(ctx, cx, cy, R, t, mode, eyeSign) {
      // Act 3 step-zoom accommodative rock: High-contrast navy/ice stripe wheel vs 3D glacier compass
      ctx.save();
      ctx.translate(cx + eyeSign * R * 0.06, cy);
      if (mode === 'stripe') {
        ctx.rotate(t * 0.70);
        const segs = 16;
        for (let i = 0; i < segs; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#0f172a' : '#e0f2fe';
          ctx.beginPath(); ctx.moveTo(0, 0);
          ctx.arc(0, 0, R, (i / segs) * Math.PI * 2, ((i + 1) / segs) * Math.PI * 2); ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(0, 0, R * 0.24, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, R * 0.10, 0, Math.PI * 2); ctx.fill();
      } else {
        // 3D stereoscopic glacier compass star & nested frost rings
        ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = Math.max(2.5, R * 0.07);
        ctx.beginPath(); ctx.arc(0, 0, R * 0.92, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = Math.max(2, R * 0.045);
        ctx.beginPath(); ctx.arc(0, 0, R * 0.62, 0, Math.PI * 2); ctx.stroke();
        ctx.rotate(-t * 0.85);
        for (let i = 0; i < 4; i++) {
          ctx.rotate(Math.PI / 2);
          ctx.fillStyle = i % 2 === 0 ? '#38bdf8' : '#fef08a';
          ctx.beginPath(); ctx.moveTo(0, -R * 0.88); ctx.lineTo(R * 0.16, 0); ctx.lineTo(0, R * 0.18); ctx.lineTo(-R * 0.16, 0); ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, R * 0.15, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    function drawAuroraGlacierVR8(ctx, x0, y0, cx, cy, box, t, ch, isLeft, eyeSign) {
      const swap30 = Math.floor(t / 30) % 2 === 1;
      const heroS = box * 0.048; // Compact half-scale flank anchor
      const showLeftHero = isLeft ? !swap30 : swap30; // 1 unique Armor Hero per eye on opposite flanks, 30s swap

      // 10x10 60% Mosaic Plateau Alternation (3.2s hold + 0.8s crossfade, fellow eye 100% clear)
      const cycleT = t % 8;
      let leftMosaic = 0;
      if (cycleT < 3.2) leftMosaic = 1;
      else if (cycleT < 4.0) leftMosaic = 1 - (cycleT - 3.2) / 0.8;
      else if (cycleT < 7.2) leftMosaic = 0;
      else leftMosaic = (cycleT - 7.2) / 0.8;
      const activeStr = isLeft ? leftMosaic : (1 - leftMosaic);

      const bg = ctx.createLinearGradient(x0, y0, x0, y0 + box);
      if (ch === 0) { bg.addColorStop(0, '#020617'); bg.addColorStop(0.55, '#0c4a6e'); bg.addColorStop(1, '#1e3a8a'); }
      else if (ch === 1) { bg.addColorStop(0, '#04122b'); bg.addColorStop(1, '#0e7490'); }
      else if (ch === 2) { bg.addColorStop(0, '#082f49'); bg.addColorStop(1, '#0284c7'); }
      else if (ch === 3) { bg.addColorStop(0, '#090d24'); bg.addColorStop(0.6, '#1e3a8a'); bg.addColorStop(1, '#0f172a'); }
      else { bg.addColorStop(0, '#020617'); bg.addColorStop(0.5, '#0f2942'); bg.addColorStop(1, '#1e3a8a'); }
      ctx.fillStyle = bg; ctx.fillRect(x0, y0, box, box);

      drawAuroraRibbons(ctx, x0, y0, box, t, eyeSign, ch === 4 ? 1.0 : 0.72);
      drawPolarSnowfall(ctx, x0, y0, box, t, eyeSign, 20);

      if (ch === 0) {
        // ACT 1: Polar Aurora Camp + Receding Glacial Ski Tracks + Radial Ice Grating (Binocular Fusion)
        ctx.save(); ctx.translate(cx + eyeSign * box * 0.012, cy); ctx.rotate(t * (isLeft ? 0.34 : -0.34));
        for (let g = 0; g < 16; g++) {
          ctx.fillStyle = g % 2 === 0 ? 'rgba(224,242,254,0.18)' : 'rgba(15,23,42,0)';
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, box * 0.46, (g / 16) * Math.PI * 2, ((g + 1) / 16) * Math.PI * 2); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
        // Snow hills & receding ski-track perspective lines
        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath(); ctx.moveTo(x0, y0 + box); ctx.quadraticCurveTo(cx, y0 + box * 0.72, x0 + box, y0 + box); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#0284c7'; ctx.lineWidth = Math.max(2, box * 0.008);
        [-1, 1].forEach(side => {
          ctx.beginPath(); ctx.moveTo(cx + side * box * 0.05, y0 + box * 0.76); ctx.lineTo(cx + side * box * 0.28, y0 + box); ctx.stroke();
        });
        // Central glowing polar beacon ring
        ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = box * 0.024;
        ctx.beginPath(); ctx.arc(cx + eyeSign * box * 0.012, cy, box * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(cx + eyeSign * box * 0.012, cy, box * 0.06, 0, Math.PI * 2); ctx.fill();
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.36 + eyeSign * box * 0.010, cy + box * 0.06, heroS, 'snow', t, 0.10, 0.28);
        else drawVRArmorHero(ctx, cx + box * 0.36 + eyeSign * box * 0.010, cy + box * 0.06, heroS, 'wind', t + 0.4, -0.10, 0.28);
      } else if (ch === 1) {
        // ACT 2: Hexagonal Ice-Crystal Tunnel + 3D 6-Point Snowflake Crystal (Stereopsis)
        for (let k = 0; k < 5; k++) {
          const ph = (t * 0.45 + k * 0.20) % 1;
          const r = box * (0.12 + ph * 0.44);
          ctx.save(); ctx.translate(cx + eyeSign * (1 - ph) * box * 0.014, cy); ctx.rotate(ph * 0.35);
          ctx.strokeStyle = `rgba(186,230,253,${(0.18 + ph * 0.52).toFixed(2)})`;
          ctx.lineWidth = Math.max(2, box * (0.008 + ph * 0.010));
          ctx.beginPath();
          for (let v = 0; v < 6; v++) {
            const a = (v / 6) * Math.PI * 2;
            if (v === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          }
          ctx.closePath(); ctx.stroke(); ctx.restore();
        }
        drawIceSnowflake3D(ctx, cx, cy, box * 0.29, t, eyeSign);
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.36 + eyeSign * box * 0.010, cy + box * 0.06, heroS, 'snow', t, 0.10, 0.32);
        else drawVRArmorHero(ctx, cx + box * 0.36 + eyeSign * box * 0.010, cy + box * 0.06, heroS, 'wind', t + 0.4, -0.10, 0.32);
      } else if (ch === 2) {
        // ACT 3: Penguin Glacier River + Step-Zooming Ice Compass / Stripe Wheel (Accommodative Rock)
        // Icy water horizon
        ctx.fillStyle = 'rgba(14,165,233,0.32)'; ctx.fillRect(x0, y0 + box * 0.72, box, box * 0.28);
        drawPolarPenguin(ctx, cx - box * 0.28 + eyeSign * box * 0.008, y0 + box * 0.74, box * 0.068, t);
        const steps = [1.0, 0.74, 0.50, 0.34, 0.74, 1.0];
        const sc = steps[Math.floor(t / 10) % steps.length];
        drawGlacierCompass(ctx, cx, cy - box * 0.03, box * (0.14 + 0.21 * sc), t, (isLeft ? !swap30 : swap30) ? 'stripe' : 'compass', eyeSign);
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.36 + eyeSign * box * 0.010, cy + box * 0.02, heroS, 'snow', t, 0.10, 0.28);
        else drawVRArmorHero(ctx, cx + box * 0.36 + eyeSign * box * 0.010, cy + box * 0.02, heroS, 'wind', t + 0.4, -0.10, 0.28);
      } else if (ch === 3) {
        // ACT 4: Blue Ice Palace Pillars + High-Contrast Starburst + Twin Dichoptic Beams + 10x10 60% Mosaic
        // Translucent ice palace columns on far edges
        ctx.fillStyle = 'rgba(186,230,253,0.18)';
        ctx.fillRect(x0 + box * 0.04, y0 + box * 0.12, box * 0.07, box * 0.76);
        ctx.fillRect(x0 + box * 0.89, y0 + box * 0.12, box * 0.07, box * 0.76);
        ctx.save(); ctx.translate(cx, cy);
        ctx.rotate(-t * 0.30);
        for (let k = 0; k < 10; k++) {
          ctx.strokeStyle = k % 2 === 0 ? '#38bdf8' : '#e0f2fe'; ctx.lineWidth = box * 0.028;
          const a0 = (k / 10) * Math.PI * 2;
          ctx.beginPath(); ctx.arc(0, 0, box * 0.40, a0, a0 + 0.38); ctx.stroke();
        }
        ctx.rotate(t * 0.96);
        for (let j = 0; j < 12; j++) {
          ctx.fillStyle = j % 2 === 0 ? '#0f172a' : '#7dd3fc';
          ctx.beginPath(); ctx.moveTo(0, 0);
          ctx.arc(0, 0, box * 0.23, (j / 12) * Math.PI * 2, ((j + 0.46) / 12) * Math.PI * 2); ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, box * 0.075, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        const lx = cx - box * 0.36 + eyeSign * box * 0.010, rx = cx + box * 0.36 + eyeSign * box * 0.010, ry = cy + box * 0.06;
        if (showLeftHero) {
          ctx.strokeStyle = 'rgba(224,242,254,0.78)'; ctx.lineWidth = Math.max(2, box * 0.009);
          ctx.beginPath(); ctx.moveTo(lx, ry); ctx.lineTo(cx - box * 0.08, cy); ctx.stroke();
          drawVRArmorHero(ctx, lx, ry, heroS, 'snow', t, 0.10, 0.36);
        } else {
          ctx.strokeStyle = 'rgba(56,189,248,0.78)'; ctx.lineWidth = Math.max(2, box * 0.009);
          ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(cx + box * 0.08, cy); ctx.stroke();
          drawVRArmorHero(ctx, rx, ry, heroS, 'wind', t + 0.4, -0.10, 0.36);
        }
        drawParadeMosaic(ctx, x0, y0, box, t, activeStr);
      } else {
        // ACT 5: Aurora Snowfield Igloo + Shimmering Snow-Stars + Gentle 10x10 60% Mosaic (NO reused fireworks!)
        // Curved polar snowfield
        ctx.fillStyle = '#dbeafe';
        ctx.beginPath(); ctx.moveTo(x0, y0 + box); ctx.quadraticCurveTo(cx, y0 + box * 0.66, x0 + box, y0 + box); ctx.closePath(); ctx.fill();
        // Cozy glowing polar igloo in center-lower distance
        const igX = cx + eyeSign * box * 0.012, igY = y0 + box * 0.72, igR = box * 0.12;
        ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(igX, igY, igR, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fde047';
        ctx.beginPath(); ctx.arc(igX, igY, igR * 0.38, Math.PI, 0); ctx.closePath(); ctx.fill();
        drawIceSnowflake3D(ctx, cx, cy - box * 0.12, box * 0.22, t, eyeSign);
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.36 + eyeSign * box * 0.010, cy + box * 0.04, heroS, 'emperor', t, 0.10, 0.34);
        else drawVRArmorHero(ctx, cx + box * 0.36 + eyeSign * box * 0.010, cy + box * 0.04, heroS, 'snow', t + 0.4, -0.10, 0.32);
        drawParadeMosaic(ctx, x0, y0, box, t, activeStr * 0.75);
      }
    }

    
    // --- DAY 009 VR ---
    function drawVolcEmbers(ctx, x0, y0, box, t, eyeSign, count) {
      for (let i = 0; i < count; i++) {
        const ph = (t * (0.28 + (i % 4) * 0.08) + i * 0.17) % 1;
        const ex = x0 + box * (0.08 + ((i * 37 + 13) % 84) * 0.01) + Math.sin(t * 2 + i) * box * 0.015 + eyeSign * ((i % 3) * box * 0.004);
        const ey = y0 + box * (0.96 - ph * 0.90);
        const a = Math.sin(ph * Math.PI);
        ctx.fillStyle = i % 3 === 0 ? `rgba(254,240,138,${(a * 0.9).toFixed(2)})` : `rgba(251,146,60,${(a * 0.85).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(ex, ey, box * (0.006 + (i % 3) * 0.003), 0, Math.PI * 2); ctx.fill();
      }
    }

    function drawVolcCavernArches(ctx, x0, y0, cx, cy, box, t, eyeSign) {
      // Basalt mine tunnel ribs receding in depth
      for (let k = 0; k < 5; k++) {
        const ph = ((t * 0.42 + k * 0.20) % 1);
        const r = box * (0.14 + ph * 0.44);
        const ox = eyeSign * (1 - ph) * box * 0.014;
        ctx.strokeStyle = `rgba(249,115,22,${(0.18 + ph * 0.42).toFixed(2)})`;
        ctx.lineWidth = Math.max(2, box * (0.008 + ph * 0.014));
        ctx.beginPath(); ctx.arc(cx + ox, cy, r, Math.PI * 0.92, Math.PI * 2.08); ctx.stroke();
      }
      // Glowing magma river floor
      const lg = ctx.createLinearGradient(x0, y0 + box * 0.76, x0, y0 + box);
      lg.addColorStop(0, 'rgba(234,88,12,0)');
      lg.addColorStop(0.45, 'rgba(234,88,12,0.55)');
      lg.addColorStop(1, '#facc15');
      ctx.fillStyle = lg;
      ctx.fillRect(x0, y0 + box * 0.76, box, box * 0.24);
    }

    function drawVolcRubyCluster(ctx, cx, cy, R, t, eyeSign) {
      // Bespoke 3D faceted volcanic ruby crystal cluster with stereo shift
      const spikes = [
        { ang: -0.52, len: 0.72, w: 0.22, col1: '#fb7185', col2: '#9f1239' },
        { ang: 0.48, len: 0.76, w: 0.22, col1: '#fb923c', col2: '#9a3412' },
        { ang: 0.0, len: 1.00, w: 0.30, col1: '#fde047', col2: '#dc2626' }
      ];
      ctx.save();
      ctx.translate(cx + eyeSign * R * 0.08, cy + Math.sin(t * 1.8) * R * 0.06);
      ctx.rotate(Math.sin(t * 0.8) * 0.12);
      spikes.forEach(sp => {
        ctx.save();
        ctx.rotate(sp.ang);
        const L = R * sp.len, W = R * sp.w;
        const g = ctx.createLinearGradient(-W, -L, W, L * 0.5);
        g.addColorStop(0, '#ffffff'); g.addColorStop(0.28, sp.col1); g.addColorStop(1, sp.col2);
        ctx.fillStyle = g; ctx.strokeStyle = 'rgba(254,240,138,0.85)'; ctx.lineWidth = Math.max(1.5, R * 0.025);
        ctx.beginPath();
        ctx.moveTo(0, -L); ctx.lineTo(W, -L * 0.22); ctx.lineTo(W * 0.68, L * 0.48);
        ctx.lineTo(-W * 0.68, L * 0.48); ctx.lineTo(-W, -L * 0.22); ctx.closePath();
        ctx.fill(); ctx.stroke();
        // Facet highlight ridge
        ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = Math.max(1.2, R * 0.018);
        ctx.beginPath(); ctx.moveTo(0, -L); ctx.lineTo(0, L * 0.45); ctx.stroke();
        ctx.restore();
      });
      ctx.restore();
    }

    function drawVolcMagmaPrism(ctx, cx, cy, R, t, mode, eyeSign) {
      // Act 3 step-zoom stimulus: Obsidian/Gold high-contrast stripe disc vs 3D rotating magma prism
      ctx.save();
      ctx.translate(cx + eyeSign * R * 0.06, cy);
      if (mode === 'stripe') {
        ctx.rotate(t * 0.72);
        const segs = 16;
        for (let i = 0; i < segs; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#0f172a' : '#facc15';
          ctx.beginPath(); ctx.moveTo(0, 0);
          ctx.arc(0, 0, R, (i / segs) * Math.PI * 2, ((i + 1) / segs) * Math.PI * 2);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#ea580c'; ctx.beginPath(); ctx.arc(0, 0, R * 0.26, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, R * 0.11, 0, Math.PI * 2); ctx.fill();
      } else {
        // Faceted 3D rotating volcanic octahedron
        const rot = t * 0.9;
        const pts = [];
        for (let i = 0; i < 6; i++) {
          const a = rot + (i / 6) * Math.PI * 2;
          pts.push({ x: Math.cos(a) * R * 0.86, y: Math.sin(a) * R * 0.34 });
        }
        for (let i = 0; i < 6; i++) {
          const p1 = pts[i], p2 = pts[(i + 1) % 6];
          ctx.fillStyle = i % 2 === 0 ? 'rgba(251,146,60,0.88)' : 'rgba(234,88,12,0.78)';
          ctx.strokeStyle = '#fef08a'; ctx.lineWidth = Math.max(1.5, R * 0.03);
          ctx.beginPath(); ctx.moveTo(0, -R * 0.95); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = i % 2 === 0 ? 'rgba(154,52,18,0.88)' : 'rgba(124,45,18,0.82)';
          ctx.beginPath(); ctx.moveTo(0, R * 0.95); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.closePath(); ctx.fill(); ctx.stroke();
        }
      }
      ctx.restore();
    }

    function drawVolcCrystalValley(ctx, x0, y0, cx, cy, box, t, eyeSign) {
      // Act 5 twilight volcanic peaks + glowing crystal valley + rising golden sky lanterns (NO fireworks!)
      const pShift = eyeSign * box * 0.014;
      // Distant twin volcanic silhouettes
      ctx.fillStyle = '#1c1917';
      ctx.beginPath();
      ctx.moveTo(x0, y0 + box); ctx.lineTo(x0 + box * 0.22 + pShift * 0.5, y0 + box * 0.44);
      ctx.lineTo(x0 + box * 0.46 + pShift * 0.5, y0 + box * 0.72);
      ctx.lineTo(x0 + box * 0.76 + pShift * 0.5, y0 + box * 0.40);
      ctx.lineTo(x0 + box, y0 + box * 0.78); ctx.lineTo(x0 + box, y0 + box); ctx.closePath(); ctx.fill();
      // Glowing warm crater halos on peaks
      [0.22, 0.76].forEach((px, idx) => {
        const vx = x0 + box * px + pShift * 0.5, vy = y0 + box * (idx === 0 ? 0.44 : 0.40);
        const cg = ctx.createRadialGradient(vx, vy, 2, vx, vy, box * 0.14);
        cg.addColorStop(0, 'rgba(254,240,138,0.85)'); cg.addColorStop(0.5, 'rgba(249,115,22,0.35)'); cg.addColorStop(1, 'rgba(249,115,22,0)');
        ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(vx, vy, box * 0.14, 0, Math.PI * 2); ctx.fill();
      });
      // Rising golden crystal sky-lanterns with stereo depth
      for (let i = 0; i < 8; i++) {
        const ph = (t * 0.14 + i * 0.13) % 1;
        const lx = x0 + box * (0.14 + ((i * 23 + 9) % 72) * 0.01) + Math.sin(t + i) * box * 0.02 + eyeSign * ((i % 3) * box * 0.006);
        const ly = y0 + box * (0.88 - ph * 0.76);
        const lr = box * (0.016 + (i % 3) * 0.006);
        ctx.fillStyle = i % 2 === 0 ? '#fde047' : '#fb923c';
        ctx.beginPath(); ctx.roundRect(lx - lr * 0.75, ly - lr, lr * 1.5, lr * 2.0, lr * 0.4); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(lx, ly + lr * 0.2, lr * 0.35, 0, Math.PI * 2); ctx.fill();
      }
      // Central glowing valley gem spire
      drawVolcRubyCluster(ctx, cx, cy + box * 0.05, box * 0.24, t, eyeSign);
    }

    function drawVolcanoEye(ctx, cx, cy, box, t, eyeSign) {
      const isLeft = eyeSign < 0;
      const x0 = cx - box / 2, y0 = cy - box / 2;
      const ch = Math.max(0, Math.min(4, Math.floor(Math.max(0, t) / 120)));
      const swap30 = Math.floor(t / 30) % 2 === 1;
      const heroS = box * 0.048; // Compact half-scale flank anchor — central stimulus stays dominant
      const showLeftHero = isLeft ? !swap30 : swap30; // 1 unique Armor Hero per eye on opposite flanks, 30s swap

      // 10x10 60% Mosaic Plateau Alternation (3.2s hold + 0.8s crossfade, fellow eye 100% clear)
      const cycleT = t % 8;
      let leftMosaic = 0;
      if (cycleT < 3.2) leftMosaic = 1;
      else if (cycleT < 4.0) leftMosaic = 1 - (cycleT - 3.2) / 0.8;
      else if (cycleT < 7.2) leftMosaic = 0;
      else leftMosaic = (cycleT - 7.2) / 0.8;
      const activeStr = isLeft ? leftMosaic : (1 - leftMosaic);

      ctx.save();
      ctx.beginPath(); ctx.roundRect(x0, y0, box, box, 18); ctx.clip();

      const bg = ctx.createLinearGradient(x0, y0, x0, y0 + box);
      if (ch === 0) { bg.addColorStop(0, '#140704'); bg.addColorStop(1, '#431407'); }
      else if (ch === 1) { bg.addColorStop(0, '#1c0a0a'); bg.addColorStop(1, '#581c0c'); }
      else if (ch === 2) { bg.addColorStop(0, '#170d06'); bg.addColorStop(1, '#3f1d0b'); }
      else if (ch === 3) { bg.addColorStop(0, '#1c0904'); bg.addColorStop(1, '#611906'); }
      else { bg.addColorStop(0, '#1e1038'); bg.addColorStop(0.55, '#4c1d1d'); bg.addColorStop(1, '#7c2d12'); }
      ctx.fillStyle = bg; ctx.fillRect(x0, y0, box, box);

      drawVolcEmbers(ctx, x0, y0, box, t, eyeSign, 18);

      if (ch === 0) {
        // ACT 1: Lava Tunnel Radial Grating + Basalt Arches (Binocular Fusion)
        drawVolcCavernArches(ctx, x0, y0, cx, cy, box, t, eyeSign);
        ctx.save(); ctx.translate(cx + eyeSign * box * 0.012, cy); ctx.rotate(t * (isLeft ? 0.36 : -0.36));
        for (let g = 0; g < 16; g++) {
          ctx.fillStyle = g % 2 === 0 ? 'rgba(254,240,138,0.18)' : 'rgba(15,23,42,0)';
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, box * 0.46, (g / 16) * Math.PI * 2, ((g + 1) / 16) * Math.PI * 2); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
        // Central glowing mine-cart headlight target
        ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = box * 0.024;
        ctx.beginPath(); ctx.arc(cx + eyeSign * box * 0.012, cy, box * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(cx + eyeSign * box * 0.012, cy, box * 0.06, 0, Math.PI * 2); ctx.fill();
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.36 + eyeSign * box * 0.010, cy + box * 0.06, heroS, 'flame', t, 0.10, 0.30);
        else drawVRArmorHero(ctx, cx + box * 0.36 + eyeSign * box * 0.010, cy + box * 0.06, heroS, 'earth', t + 0.4, -0.10, 0.28);
      } else if (ch === 1) {
        // ACT 2: Volcanic Cavern Stalactites + 3D Ruby Crystal Cluster (Stereopsis)
        ctx.fillStyle = '#0c0a09';
        for (let s = 0; s < 6; s++) {
          const sx = x0 + box * (0.06 + s * 0.17);
          const sh = box * (0.12 + (s % 3) * 0.05);
          ctx.beginPath(); ctx.moveTo(sx - box * 0.05, y0); ctx.lineTo(sx + box * 0.05, y0); ctx.lineTo(sx, y0 + sh); ctx.closePath(); ctx.fill();
        }
        // Pulsing geothermal rings
        for (let r = 0; r < 3; r++) {
          const rr = box * (0.18 + ((t * 0.22 + r * 0.33) % 1) * 0.28);
          ctx.strokeStyle = 'rgba(251,146,60,0.45)'; ctx.lineWidth = Math.max(2, box * 0.010);
          ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.stroke();
        }
        drawVolcRubyCluster(ctx, cx, cy, box * 0.30, t, eyeSign);
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.36 + eyeSign * box * 0.010, cy + box * 0.06, heroS, 'flame', t, 0.10, 0.34);
        else drawVRArmorHero(ctx, cx + box * 0.36 + eyeSign * box * 0.010, cy + box * 0.06, heroS, 'earth', t + 0.4, -0.10, 0.30);
      } else if (ch === 2) {
        // ACT 3: Crystal Mine Vault — Step-Zooming Obsidian-Gold Stripe Disc vs 3D Magma Prism (Accommodative Rock)
        const steps = [1.0, 0.74, 0.50, 0.34, 0.74, 1.0];
        const sc = steps[Math.floor(t / 10) % steps.length];
        drawVolcMagmaPrism(ctx, cx, cy, box * (0.14 + 0.22 * sc), t, (isLeft ? !swap30 : swap30) ? 'stripe' : 'prism', eyeSign);
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.36 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'earth', t, 0.10, 0.30);
        else drawVRArmorHero(ctx, cx + box * 0.36 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'flame', t + 0.4, -0.10, 0.30);
      } else if (ch === 3) {
        // ACT 4: Volcanic Forge Core — High-Contrast Obsidian/Gold Starburst + Twin Dichoptic Beams + 10x10 60% Mosaic
        ctx.save(); ctx.translate(cx, cy);
        ctx.rotate(-t * 0.34);
        for (let k = 0; k < 10; k++) {
          ctx.strokeStyle = k % 2 === 0 ? '#facc15' : '#f97316'; ctx.lineWidth = box * 0.028;
          const a0 = (k / 10) * Math.PI * 2;
          ctx.beginPath(); ctx.arc(0, 0, box * 0.40, a0, a0 + 0.38); ctx.stroke();
        }
        ctx.rotate(t * 1.02);
        for (let j = 0; j < 12; j++) {
          ctx.fillStyle = j % 2 === 0 ? '#0f172a' : '#fef08a';
          ctx.beginPath(); ctx.moveTo(0, 0);
          ctx.arc(0, 0, box * 0.23, (j / 12) * Math.PI * 2, ((j + 0.46) / 12) * Math.PI * 2); ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, box * 0.075, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        const lx = cx - box * 0.36 + eyeSign * box * 0.010, rx = cx + box * 0.36 + eyeSign * box * 0.010, ry = cy + box * 0.06;
        if (showLeftHero) {
          ctx.strokeStyle = 'rgba(250,204,21,0.75)'; ctx.lineWidth = Math.max(2, box * 0.009);
          ctx.beginPath(); ctx.moveTo(lx, ry); ctx.lineTo(cx - box * 0.08, cy); ctx.stroke();
          drawVRArmorHero(ctx, lx, ry, heroS, 'emperor', t, 0.10, 0.36);
        } else {
          ctx.strokeStyle = 'rgba(249,115,22,0.75)'; ctx.lineWidth = Math.max(2, box * 0.009);
          ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(cx + box * 0.08, cy); ctx.stroke();
          drawVRArmorHero(ctx, rx, ry, heroS, 'flame', t + 0.4, -0.10, 0.34);
        }
        drawParadeMosaic(ctx, x0, y0, box, t, activeStr);
      } else {
        // ACT 5: Twilight Gem Valley + Golden Sky-Lanterns + 10x10 60% Mosaic (NO reused Week-1 fireworks!)
        drawVolcCrystalValley(ctx, x0, y0, cx, cy, box, t, eyeSign);
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.36 + eyeSign * box * 0.010, cy + box * 0.05, heroS, 'emperor', t, 0.10, 0.34);
        else drawVRArmorHero(ctx, cx + box * 0.36 + eyeSign * box * 0.010, cy + box * 0.05, heroS, 'flame', t + 0.4, -0.10, 0.32);
        drawParadeMosaic(ctx, x0, y0, box, t, activeStr * 0.78);
      }

      // Bottom Act Caption Pill with explicit visual-training metric
      const meta = VR_THEME_META[9] || { chapters: [] };
      const actLabel = `第 ${ch + 1} 幕 · ${(meta.chapters && meta.chapters[ch]) || ''}`;
      ctx.save();
      ctx.font = `800 ${Math.max(10, Math.round(box * 0.035))}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const tw = ctx.measureText(actLabel).width + box * 0.06;
      const th = Math.max(18, box * 0.068);
      ctx.fillStyle = 'rgba(15,23,42,0.78)';
      ctx.beginPath(); ctx.roundRect(cx - tw / 2, y0 + box - th - box * 0.028, tw, th, th / 2); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.fillText(actLabel, cx, y0 + box - th / 2 - box * 0.028);
      ctx.restore();

      ctx.restore();
    }

    
    // --- DAY 010 VR ---
    function drawSSStarfield(ctx, x0, y0, box, t, eyeSign) {
      for (let i = 0; i < 32; i++) {
        const depth = (i % 3) + 1;
        const px = x0 + (((i * 73 + 29) % 98) * 0.01) * box + eyeSign * depth * box * 0.004;
        const py = y0 + (((i * 41 + 17) % 92) * 0.01) * box;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (1.2 + depth * 0.5) + i * 1.7));
        ctx.fillStyle = i % 5 === 0
          ? `rgba(186,230,253,${tw.toFixed(2)})`
          : (i % 7 === 0 ? `rgba(254,240,138,${tw.toFixed(2)})` : `rgba(241,245,249,${tw.toFixed(2)})`);
        ctx.beginPath();
        ctx.arc(px, py, (depth === 3 ? 2.1 : (depth === 2 ? 1.5 : 1.0)), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawSSAstroBot(ctx, x, y, s, t, glowCol, hasWrench) {
      // Bespoke round helper robot "豆豆" (compact flank scale, never blocks center)
      ctx.save();
      ctx.translate(x, y + Math.sin(t * 2.4) * s * 0.14);
      ctx.rotate(Math.sin(t * 1.3) * 0.08);
      // Soft thruster flame underneath
      const flameH = s * (0.45 + 0.22 * Math.abs(Math.sin(t * 14)));
      ctx.fillStyle = glowCol || '#38bdf8';
      ctx.globalAlpha = 0.72;
      ctx.beginPath(); ctx.moveTo(-s * 0.22, s * 0.58); ctx.lineTo(0, s * 0.58 + flameH); ctx.lineTo(s * 0.22, s * 0.58); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;
      // Round white spacesuit pod
      ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = Math.max(1.5, s * 0.06);
      ctx.beginPath(); ctx.arc(0, 0, s * 0.62, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Antenna
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = Math.max(1.5, s * 0.05);
      ctx.beginPath(); ctx.moveTo(0, -s * 0.60); ctx.lineTo(0, -s * 0.94); ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.arc(0, -s * 0.98, s * 0.11, 0, Math.PI * 2); ctx.fill();
      // Dark rounded helmet visor
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.roundRect(-s * 0.42, -s * 0.26, s * 0.84, s * 0.46, s * 0.22); ctx.fill();
      // Cute blinking LED eyes
      const blink = (t % 4.5) > 4.32;
      ctx.fillStyle = '#38bdf8';
      if (blink) {
        ctx.fillRect(-s * 0.26, -s * 0.04, s * 0.18, s * 0.05);
        ctx.fillRect(s * 0.08, -s * 0.04, s * 0.18, s * 0.05);
      } else {
        ctx.beginPath(); ctx.arc(-s * 0.17, -s * 0.04, s * 0.09, 0, Math.PI * 2); ctx.arc(s * 0.17, -s * 0.04, s * 0.09, 0, Math.PI * 2); ctx.fill();
      }
      // Small smile line
      ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = Math.max(1.2, s * 0.045); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, s * 0.05, s * 0.10, 0.2, Math.PI - 0.2); ctx.stroke();
      // Side solar-pod ear cups
      ctx.fillStyle = '#475569';
      ctx.fillRect(-s * 0.72, -s * 0.14, s * 0.12, s * 0.28);
      ctx.fillRect(s * 0.60, -s * 0.14, s * 0.12, s * 0.28);
      // Optional glowing energy wrench
      if (hasWrench) {
        ctx.strokeStyle = '#fef08a'; ctx.lineWidth = Math.max(2, s * 0.08);
        ctx.beginPath(); ctx.moveTo(s * 0.56, s * 0.22); ctx.lineTo(s * 1.05, -s * 0.18); ctx.stroke();
        ctx.fillStyle = '#facc15';
        ctx.beginPath(); ctx.arc(s * 1.08, -s * 0.20, s * 0.13, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    function drawSSAirlockRings(ctx, cx, cy, R, t, showDetails) {
      // High-contrast ISS pressurized docking airlock + rotating collar segments
      const segs = 12;
      ctx.save();
      ctx.translate(cx, cy);
      // Outer rotating pressure ring
      ctx.rotate(t * 0.22);
      for (let i = 0; i < segs; i++) {
        const a0 = (i / segs) * Math.PI * 2;
        const a1 = ((i + 0.76) / segs) * Math.PI * 2;
        ctx.strokeStyle = i % 2 === 0 ? '#e2e8f0' : '#334155';
        ctx.lineWidth = R * 0.13;
        ctx.beginPath(); ctx.arc(0, 0, R * 0.90, a0, a1); ctx.stroke();
        if (i % 3 === 0) {
          const alertOn = Math.sin(t * 5 + i) > 0;
          ctx.fillStyle = alertOn ? '#ef4444' : '#38bdf8';
          ctx.beginPath();
          ctx.arc(Math.cos(a0 + 0.15) * R * 0.90, Math.sin(a0 + 0.15) * R * 0.90, R * 0.045, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.rotate(-t * 0.50);
      // Inner radial alignment reticle
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        ctx.strokeStyle = k % 2 === 0 ? '#38bdf8' : '#f8fafc';
        ctx.lineWidth = R * 0.045;
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * R * 0.44, Math.sin(a) * R * 0.44); ctx.lineTo(Math.cos(a) * R * 0.72, Math.sin(a) * R * 0.72); ctx.stroke();
      }
      if (showDetails) {
        // Central airlock iris hatch
        ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = R * 0.03;
        ctx.beginPath(); ctx.arc(0, 0, R * 0.40, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#facc15'; ctx.lineWidth = R * 0.025;
        ctx.beginPath(); ctx.moveTo(-R * 0.18, 0); ctx.lineTo(R * 0.18, 0); ctx.moveTo(0, -R * 0.18); ctx.lineTo(0, R * 0.18); ctx.stroke();
      }
      ctx.restore();
    }

    function drawSSEarthHorizon(ctx, x0, y0, box, t, eyeSign, sunrise) {
      // Curved blue planet Earth limb at bottom of frame
      const er = box * 1.18;
      const ecx = x0 + box * 0.50 + eyeSign * box * 0.010;
      const ecy = y0 + box * (sunrise ? 1.66 : 1.76);
      // Atmospheric glow halo
      const halo = ctx.createRadialGradient(ecx, ecy, er * 0.96, ecx, ecy, er * 1.10);
      if (sunrise) {
        halo.addColorStop(0, 'rgba(253,224,71,0.75)');
        halo.addColorStop(0.45, 'rgba(56,189,248,0.45)');
        halo.addColorStop(1, 'rgba(56,189,248,0)');
      } else {
        halo.addColorStop(0, 'rgba(56,189,248,0.58)');
        halo.addColorStop(1, 'rgba(56,189,248,0)');
      }
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(ecx, ecy, er * 1.10, Math.PI * 1.15, Math.PI * 1.85); ctx.fill();
      // Planet surface
      const pg = ctx.createRadialGradient(ecx, ecy - er * 0.85, er * 0.05, ecx, ecy, er);
      pg.addColorStop(0, sunrise ? '#38bdf8' : '#1d4ed8');
      pg.addColorStop(0.55, '#0369a1');
      pg.addColorStop(1, '#082f49');
      ctx.fillStyle = pg;
      ctx.beginPath(); ctx.arc(ecx, ecy, er, 0, Math.PI * 2); ctx.fill();
      // Drifting cloud swirls
      ctx.save();
      ctx.beginPath(); ctx.arc(ecx, ecy, er, 0, Math.PI * 2); ctx.clip();
      ctx.strokeStyle = 'rgba(248,250,252,0.52)'; ctx.lineCap = 'round';
      for (let c = 0; c < 4; c++) {
        const cxOff = ((t * 14 + c * 90) % (box * 1.2)) - box * 0.6;
        ctx.lineWidth = box * (0.018 + (c % 2) * 0.010);
        ctx.beginPath();
        ctx.moveTo(ecx + cxOff - box * 0.10, y0 + box * (0.80 + c * 0.04));
        ctx.quadraticCurveTo(ecx + cxOff, y0 + box * (0.78 + c * 0.04), ecx + cxOff + box * 0.12, y0 + box * (0.81 + c * 0.04));
        ctx.stroke();
      }
      ctx.restore();
      if (sunrise) {
        // Golden orbital sun peeking over horizon
        const sunX = x0 + box * 0.50 + eyeSign * box * 0.014;
        const sunY = y0 + box * (0.58 - Math.min(0.08, ((t % 120) / 120) * 0.08));
        const sg = ctx.createRadialGradient(sunX, sunY, box * 0.01, sunX, sunY, box * 0.24);
        sg.addColorStop(0, '#ffffff');
        sg.addColorStop(0.22, '#fef08a');
        sg.addColorStop(0.55, 'rgba(251,146,60,0.42)');
        sg.addColorStop(1, 'rgba(251,146,60,0)');
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.arc(sunX, sunY, box * 0.24, 0, Math.PI * 2); ctx.fill();
      }
    }

    function drawSSGyroscope(ctx, cx, cy, R, t, mode, eyeSign) {
      // Bespoke zero-G 3D gyroscope core OR high-contrast radial stripe wheel
      ctx.save();
      ctx.translate(cx + eyeSign * R * 0.06, cy);
      if (mode === 'stripe') {
        // High-contrast alternating cyan/white spatial-frequency disc
        ctx.rotate(t * 0.65);
        const slices = 16;
        for (let i = 0; i < slices; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#0ea5e9' : '#f8fafc';
          ctx.beginPath(); ctx.moveTo(0, 0);
          ctx.arc(0, 0, R, (i / slices) * Math.PI * 2, ((i + 1) / slices) * Math.PI * 2);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(0, 0, R * 0.28, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(0, 0, R * 0.14, 0, Math.PI * 2); ctx.fill();
      } else {
        // 3 orthogonal stereoscopic gimbal rings
        const ringCols = ['#38bdf8', '#facc15', '#a5b4fc'];
        for (let i = 0; i < 3; i++) {
          ctx.save();
          ctx.rotate(t * (0.7 + i * 0.35) + i * 1.05);
          ctx.strokeStyle = ringCols[i];
          ctx.lineWidth = Math.max(3, R * 0.085);
          ctx.beginPath();
          ctx.ellipse(0, 0, R * (0.98 - i * 0.16), R * (0.36 + 0.28 * Math.abs(Math.sin(t * 1.2 + i))), 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        const coreG = ctx.createRadialGradient(-R * 0.06, -R * 0.06, R * 0.02, 0, 0, R * 0.26);
        coreG.addColorStop(0, '#ffffff'); coreG.addColorStop(0.5, '#38bdf8'); coreG.addColorStop(1, '#1d4ed8');
        ctx.fillStyle = coreG;
        ctx.beginPath(); ctx.arc(0, 0, R * 0.26, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    function drawSSSolarStation(ctx, cx, cy, s, t, litRatio) {
      // ISS-style truss + twin photovoltaic solar wings
      ctx.save();
      ctx.translate(cx, cy + Math.sin(t * 1.4) * s * 0.06);
      ctx.rotate(Math.sin(t * 0.5) * 0.06);
      // Central pressurized truss beam
      ctx.fillStyle = '#cbd5e1'; ctx.fillRect(-s * 1.25, -s * 0.08, s * 2.50, s * 0.16);
      // Twin solar panel wings (left & right)
      [-1, 1].forEach(side => {
        const wx = side < 0 ? -s * 1.20 : s * 0.44;
        const ww = s * 0.76, wh = s * 0.34;
        ctx.fillStyle = litRatio > 0.5 ? '#1d4ed8' : '#1e293b';
        ctx.strokeStyle = litRatio > 0.5 ? '#60a5fa' : '#475569';
        ctx.lineWidth = Math.max(1.5, s * 0.03);
        ctx.fillRect(wx, -wh * 1.22, ww, wh); ctx.strokeRect(wx, -wh * 1.22, ww, wh);
        ctx.fillRect(wx, wh * 0.22, ww, wh); ctx.strokeRect(wx, wh * 0.22, ww, wh);
        // Panel grid lines
        ctx.strokeStyle = 'rgba(186,230,253,0.45)'; ctx.lineWidth = 1;
        for (let g = 1; g < 4; g++) {
          const gx = wx + (ww / 4) * g;
          ctx.beginPath(); ctx.moveTo(gx, -wh * 1.22); ctx.lineTo(gx, -wh * 0.22); ctx.moveTo(gx, wh * 0.22); ctx.lineTo(gx, wh * 1.22); ctx.stroke();
        }
      });
      // Center habitat cylinder
      ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-s * 0.34, -s * 0.22, s * 0.68, s * 0.44, s * 0.10); ctx.fill(); ctx.stroke();
      // Illuminated porthole windows
      [-0.16, 0, 0.16].forEach((ox, idx) => {
        ctx.fillStyle = (litRatio > 0.3 || idx === 1) ? '#fef08a' : '#334155';
        ctx.beginPath(); ctx.arc(s * ox, 0, s * 0.06, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
    }

    function drawSSMeteorShower(ctx, x0, y0, box, t, eyeSign) {
      // Gentle diagonal shooting stars across orbital night sky
      for (let m = 0; m < 5; m++) {
        const ph = (t * 0.45 + m * 0.23) % 1;
        const sx = x0 + box * (0.12 + m * 0.18 + ph * 0.34) + eyeSign * box * 0.008;
        const sy = y0 + box * (0.04 + (m % 3) * 0.11 + ph * 0.26);
        const tail = box * 0.12;
        const grad = ctx.createLinearGradient(sx, sy, sx - tail, sy - tail * 0.72);
        grad.addColorStop(0, 'rgba(254,240,138,0.95)');
        grad.addColorStop(1, 'rgba(56,189,248,0)');
        ctx.strokeStyle = grad; ctx.lineWidth = Math.max(2, box * 0.008); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - tail, sy - tail * 0.72); ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(sx, sy, Math.max(2, box * 0.009), 0, Math.PI * 2); ctx.fill();
      }
    }

    function drawSpaceStationVR10(ctx, x0, y0, cx, cy, box, t, ch, isLeft, eyeSign) {
      // Strict 10x10 60% Mosaic Plateau Alternation (3.2s hold + 0.8s crossfade, fellow eye 100% clear)
      const cycleT = t % 8;
      let leftMosaic = 0;
      if (cycleT < 3.2) leftMosaic = 1;
      else if (cycleT < 4.0) leftMosaic = 1 - (cycleT - 3.2) / 0.8;
      else if (cycleT < 7.2) leftMosaic = 0;
      else leftMosaic = (cycleT - 7.2) / 0.8;
      const activeStr = isLeft ? leftMosaic : (1 - leftMosaic);

      const bg = ctx.createLinearGradient(x0, y0, x0, y0 + box);
      const swap30 = Math.floor(t / 30) % 2 === 1;
      const heroS = box * 0.048; // Compact half-scale flank anchor — keeps central optical stimulus dominant
      const showLeftHero = isLeft ? !swap30 : swap30; // 1 hero per eye on opposite non-overlapping flanks, 1:1 30s swap

      if (ch === 0) {
        // ACT 1: Pressurized ISS Docking Airlock (30s 1:1 eye swap) + Dichoptic flank Armor Heroes
        ctx.save(); ctx.translate(cx + eyeSign * box * 0.012, cy); ctx.rotate(t * (isLeft ? 0.35 : -0.35));
        for (let g = 0; g < 16; g++) {
          ctx.fillStyle = g % 2 === 0 ? 'rgba(248,250,252,0.16)' : 'rgba(15,23,42,0.0)';
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, box * 0.47, (g / 16) * Math.PI * 2, ((g + 1) / 16) * Math.PI * 2); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
        drawSSAirlockRings(ctx, cx + eyeSign * box * 0.012, cy, box * 0.42, t, isLeft ? !swap30 : swap30);
        for (let i = 0; i < 4; i++) {
          const a = t * 0.35 + i * 1.57;
          ctx.fillStyle = '#94a3b8';
          ctx.beginPath(); ctx.arc(cx + Math.cos(a) * box * 0.39, cy + Math.sin(a) * box * 0.34, box * 0.018, 0, Math.PI * 2); ctx.fill();
        }
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.36 + eyeSign * box * 0.010, cy + box * 0.05 + Math.sin(t * 1.5) * box * 0.03, heroS, 'wind', t, 0.10, 0.28);
        else drawVRArmorHero(ctx, cx + box * 0.36 + eyeSign * box * 0.010, cy + box * 0.05 + Math.cos(t * 1.5) * box * 0.03, heroS, 'emperor', t + 0.5, -0.10, 0.28);
      } else if (ch === 1) {
        // ACT 2: Curved Earth Horizon + Hex Solar Station + 10x10 60% Mosaic + Dichoptic flank Armor Heroes
        drawSSEarthHorizon(ctx, x0, y0, box, t, eyeSign, false);
        drawSSSolarStation(ctx, cx + eyeSign * box * 0.016, cy - box * 0.04, box * 0.25, t, 0.72);
        const scanY = cy - box * 0.16 + ((t * 0.38) % 1) * box * 0.24;
        ctx.strokeStyle = 'rgba(56,189,248,0.65)'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(x0 + box * 0.16, scanY); ctx.lineTo(x0 + box * 0.84, scanY); ctx.stroke();
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.36 + eyeSign * box * 0.010, cy + box * 0.08 + Math.cos(t * 1.4) * box * 0.03, heroS, 'wind', t, 0.10, 0.34);
        else drawVRArmorHero(ctx, cx + box * 0.36 + eyeSign * box * 0.010, cy + box * 0.08 + Math.sin(t * 1.4) * box * 0.03, heroS, 'emperor', t + 0.4, -0.10, 0.34);
        drawParadeMosaic(ctx, x0, y0, box, t, activeStr);
      } else if (ch === 2) {
        // ACT 3: Zero-G Lab Interior — step-zoom 3D Gyroscope + Dichoptic flank Armor Heroes
        ctx.strokeStyle = 'rgba(148,163,184,0.22)'; ctx.lineWidth = Math.max(2, box * 0.010);
        for (let r = 0; r < 5; r++) {
          const rx = x0 + box * (0.10 + r * 0.20);
          ctx.beginPath(); ctx.moveTo(rx, y0); ctx.quadraticCurveTo(rx + (rx < cx ? 28 : -28), cy, rx, y0 + box); ctx.stroke();
        }
        for (let b = 0; b < 7; b++) {
          const bx = x0 + box * (0.14 + ((b * 19 + 7) % 72) * 0.01);
          const by = y0 + box * (0.18 + Math.sin(t * 0.9 + b * 1.4) * 0.22 + (b % 3) * 0.16);
          const br = box * (0.018 + (b % 3) * 0.008);
          ctx.fillStyle = 'rgba(125,211,252,0.28)'; ctx.strokeStyle = 'rgba(224,242,254,0.75)'; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        const steps = [1.0, 0.74, 0.50, 0.34, 0.74, 1.0];
        const sc = steps[Math.floor(t / 10) % steps.length];
        drawSSGyroscope(ctx, cx, cy, box * (0.14 + 0.21 * sc), t, (isLeft ? !swap30 : swap30) ? 'stripe' : '3d', eyeSign);
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.36 + eyeSign * box * 0.010, cy + box * 0.08 + Math.sin(t * 1.4) * box * 0.03, heroS, 'snow', t, 0.10, 0.26);
        else drawVRArmorHero(ctx, cx + box * 0.36 + eyeSign * box * 0.010, cy + box * 0.08 + Math.cos(t * 1.4) * box * 0.03, heroS, 'wind', t + 0.4, -0.10, 0.26);
      } else if (ch === 3) {
        // ACT 4: Plasma Fusion Reactor Chamber — high-contrast starburst + 10x10 60% Mosaic + Dichoptic beam heroes
        ctx.save(); ctx.translate(cx, cy);
        ctx.rotate(-t * 0.32);
        for (let k = 0; k < 10; k++) {
          ctx.strokeStyle = k % 2 === 0 ? '#facc15' : '#38bdf8';
          ctx.lineWidth = box * 0.028;
          const a0 = (k / 10) * Math.PI * 2;
          ctx.beginPath(); ctx.arc(0, 0, box * 0.40, a0, a0 + 0.38); ctx.stroke();
        }
        ctx.rotate(t * 0.95);
        for (let j = 0; j < 12; j++) {
          ctx.fillStyle = j % 2 === 0 ? '#0f172a' : '#fef08a';
          ctx.beginPath(); ctx.moveTo(0, 0);
          ctx.arc(0, 0, box * 0.22, (j / 12) * Math.PI * 2, ((j + 0.45) / 12) * Math.PI * 2);
          ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, box * 0.075, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        const lx = cx - box * 0.36 + eyeSign * box * 0.010, rx = cx + box * 0.36 + eyeSign * box * 0.010, ry = cy + box * 0.06;
        if (showLeftHero) {
          ctx.strokeStyle = 'rgba(250,204,21,0.72)'; ctx.lineWidth = Math.max(2, box * 0.008);
          ctx.beginPath(); ctx.moveTo(lx, ry); ctx.lineTo(cx - box * 0.08, cy); ctx.stroke();
          drawVRArmorHero(ctx, lx, ry, heroS, 'emperor', t, 0.10, 0.36);
        } else {
          ctx.strokeStyle = 'rgba(56,189,248,0.72)'; ctx.lineWidth = Math.max(2, box * 0.008);
          ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(cx + box * 0.08, cy); ctx.stroke();
          drawVRArmorHero(ctx, rx, ry, heroS, 'wind', t + 0.4, -0.10, 0.34);
        }
        drawParadeMosaic(ctx, x0, y0, box, t, activeStr);
      } else {
        // ACT 5: Orbital Sunrise Over Earth + Fully-Lit Station + Meteor Shower + Dichoptic salute heroes
        drawSSEarthHorizon(ctx, x0, y0, box, t, eyeSign, true);
        drawSSMeteorShower(ctx, x0, y0, box, t, eyeSign);
        drawSSSolarStation(ctx, cx + Math.sin(t * 0.45) * box * 0.14 + eyeSign * box * 0.018, cy - box * 0.14, box * 0.24, t, 1.0);
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.36 + eyeSign * box * 0.010, cy + box * 0.04, heroS, 'emperor', t, 0.10, 0.32);
        else drawVRArmorHero(ctx, cx + box * 0.36 + eyeSign * box * 0.010, cy + box * 0.04, heroS, 'wind', t + 0.4, -0.10, 0.30);
        drawParadeMosaic(ctx, x0, y0, box, t, activeStr * 0.72);
      }
    }

    
    // --- DAY 011 VR ---
    function drawPyramidSkyAndSand(ctx, x0, y0, box, t, isNight) {
      const g = ctx.createLinearGradient(x0, y0, x0, y0 + box);
      if (isNight) {
        g.addColorStop(0, '#020617'); g.addColorStop(0.55, '#0f172a'); g.addColorStop(1, '#1e1b4b');
      } else {
        g.addColorStop(0, '#1e1b4b'); g.addColorStop(0.42, '#431407'); g.addColorStop(0.74, '#b45309'); g.addColorStop(1, '#291708');
      }
      ctx.fillStyle = g; ctx.fillRect(x0, y0, box, box);
      // Twinkling desert stars
      for (let i = 0; i < 26; i++) {
        const sx = x0 + ((i * 73 + 19) % 97) / 97 * box;
        const sy = y0 + ((i * 41 + 11) % 52) / 100 * box;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (1.2 + (i % 4) * 0.4) + i));
        ctx.fillStyle = `rgba(254,249,195,${tw.toFixed(2)})`;
        ctx.beginPath(); ctx.arc(sx, sy, (i % 3 === 0 ? 2.2 : 1.3), 0, Math.PI * 2); ctx.fill();
      }
    }

    function drawPyramidSilhouette(ctx, bx, by, w, h, litCol, shadeCol) {
      // Sunlit left face + shaded right face
      ctx.fillStyle = litCol;
      ctx.beginPath(); ctx.moveTo(bx, by - h); ctx.lineTo(bx - w * 0.52, by); ctx.lineTo(bx + w * 0.08, by); ctx.closePath(); ctx.fill();
      ctx.fillStyle = shadeCol;
      ctx.beginPath(); ctx.moveTo(bx, by - h); ctx.lineTo(bx + w * 0.08, by); ctx.lineTo(bx + w * 0.52, by); ctx.closePath(); ctx.fill();
      // Subtle golden ridge highlight
      ctx.strokeStyle = 'rgba(253,224,71,0.55)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(bx, by - h); ctx.lineTo(bx + w * 0.08, by); ctx.stroke();
    }

    function drawSunRayGrating11(ctx, cx, cy, r, t) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.55);
      const blades = 16;
      for (let i = 0; i < blades; i++) {
        const a0 = (i / blades) * Math.PI * 2;
        const a1 = ((i + 0.5) / blades) * Math.PI * 2;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(250,204,21,0.88)' : 'rgba(15,23,42,0.86)';
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, a0, a1); ctx.closePath(); ctx.fill();
      }
      // Crisp inner solar core
      ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(0, 0, r * 0.19, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#b45309'; ctx.lineWidth = Math.max(2, r * 0.04); ctx.stroke();
      ctx.restore();
    }

    function drawWingedScarab11(ctx, cx, cy, r, t) {
      ctx.save();
      ctx.translate(cx, cy);
      const flap = Math.sin(t * 4.2) * 0.22;
      // Left & Right translucent iridescent golden wings
      [-1, 1].forEach(dir => {
        ctx.save();
        ctx.scale(dir, 1);
        ctx.rotate(-0.18 + flap);
        const wg = ctx.createLinearGradient(0, 0, r * 1.45, -r * 0.35);
        wg.addColorStop(0, '#facc15'); wg.addColorStop(0.55, '#34d399'); wg.addColorStop(1, '#0ea5e9');
        ctx.fillStyle = wg;
        ctx.strokeStyle = '#fef08a'; ctx.lineWidth = Math.max(1.5, r * 0.045);
        ctx.beginPath();
        ctx.moveTo(r * 0.18, -r * 0.08);
        ctx.quadraticCurveTo(r * 0.95, -r * 0.62, r * 1.48, -r * 0.16);
        ctx.quadraticCurveTo(r * 1.12, r * 0.36, r * 0.22, r * 0.18);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Feather ribs
        ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.2;
        for (let k = 1; k <= 3; k++) {
          ctx.beginPath(); ctx.moveTo(r * 0.25, 0); ctx.lineTo(r * (0.45 + k * 0.26), -r * 0.26 + k * r * 0.12); ctx.stroke();
        }
        ctx.restore();
      });
      // Sun disc held above head
      const sg = ctx.createRadialGradient(0, -r * 0.68, r * 0.04, 0, -r * 0.68, r * 0.26);
      sg.addColorStop(0, '#ffffff'); sg.addColorStop(0.5, '#fde047'); sg.addColorStop(1, '#ea580c');
      ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(0, -r * 0.68, r * 0.26, 0, Math.PI * 2); ctx.fill();
      // Emerald-Gold beetle shell
      const bg = ctx.createRadialGradient(-r * 0.12, -r * 0.12, r * 0.05, 0, 0, r * 0.56);
      bg.addColorStop(0, '#a7f3d0'); bg.addColorStop(0.45, '#10b981'); bg.addColorStop(1, '#064e3b');
      ctx.fillStyle = bg; ctx.strokeStyle = '#facc15'; ctx.lineWidth = Math.max(2, r * 0.06);
      ctx.beginPath(); ctx.ellipse(0, r * 0.06, r * 0.36, r * 0.48, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Shell seam & golden crown collar
      ctx.strokeStyle = '#fef08a'; ctx.lineWidth = Math.max(1.5, r * 0.04);
      ctx.beginPath(); ctx.moveTo(0, -r * 0.15); ctx.lineTo(0, r * 0.52); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-r * 0.33, -r * 0.14); ctx.quadraticCurveTo(0, -r * 0.02, r * 0.33, -r * 0.14); ctx.stroke();
      ctx.restore();
    }

    function drawPharaohStripeDisc11(ctx, cx, cy, r, t, orientRad) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.clip();
      ctx.rotate(orientRad);
      const stripes = 11;
      const sw = (r * 2) / stripes;
      const shift = ((t * 1.4) % 2) * sw;
      for (let i = -2; i <= stripes + 2; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#facc15' : '#0f172a';
        ctx.fillRect(-r + i * sw - shift, -r - 2, sw + 0.5, r * 2 + 4);
      }
      ctx.restore();
      ctx.save();
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = Math.max(2.5, r * 0.07);
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    function drawHorusMedallion11(ctx, cx, cy, r, t) {
      ctx.save();
      ctx.translate(cx, cy);
      const mg = ctx.createRadialGradient(-r * 0.2, -r * 0.2, r * 0.08, 0, 0, r);
      mg.addColorStop(0, '#fef08a'); mg.addColorStop(0.65, '#d97706'); mg.addColorStop(1, '#78350f');
      ctx.fillStyle = mg; ctx.strokeStyle = '#fef9c3'; ctx.lineWidth = Math.max(2.5, r * 0.07);
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Stylized Eye of Horus inside medallion
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = Math.max(2.4, r * 0.085); ctx.lineCap = 'round';
      // Brow
      ctx.beginPath(); ctx.moveTo(-r * 0.58, -r * 0.24); ctx.quadraticCurveTo(0, -r * 0.52, r * 0.58, -r * 0.20); ctx.stroke();
      // Almond eye
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-r * 0.52, 0); ctx.quadraticCurveTo(0, -r * 0.34, r * 0.52, 0);
      ctx.quadraticCurveTo(0, r * 0.28, -r * 0.52, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Lapis iris + bright pupil
      ctx.fillStyle = '#1d4ed8'; ctx.beginPath(); ctx.arc(0, 0, r * 0.19, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(0, 0, r * 0.09, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(-r * 0.05, -r * 0.05, r * 0.04, 0, Math.PI * 2); ctx.fill();
      // Signature spiral cheek mark
      ctx.beginPath(); ctx.moveTo(0, r * 0.22); ctx.lineTo(0, r * 0.54);
      ctx.moveTo(r * 0.18, r * 0.18); ctx.quadraticCurveTo(r * 0.42, r * 0.44, r * 0.18, r * 0.58); ctx.stroke();
      // Subtle pulsing aura ring
      ctx.strokeStyle = `rgba(254,240,138,${(0.45 + 0.35 * Math.sin(t * 3)).toFixed(2)})`;
      ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, r * 0.86, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    function drawPyramidChamberVR11(ctx, x0, y0, cx, cy, box, t, ch, isLeft, eyeSign) {
      const heroS = box * 0.048; // Compact half-scale dichoptic hero
      const swap30 = Math.floor(t / 30) % 2 === 1;
      const showLeftHero = isLeft ? !swap30 : swap30; // Exact 1 unique hero per eye on opposite flanks

      if (ch === 0) {
        // ACT 1: Desert Pyramids + Rotating Sun-Ray Grating (Binocular Fusion)
        drawPyramidSkyAndSand(ctx, x0, y0, box, t, false);
        // Rolling desert dunes
        ctx.fillStyle = '#92400e';
        ctx.beginPath(); ctx.moveTo(x0, y0 + box); ctx.lineTo(x0, y0 + box * 0.72);
        ctx.quadraticCurveTo(cx, y0 + box * 0.62, x0 + box, y0 + box * 0.75);
        ctx.lineTo(x0 + box, y0 + box); ctx.closePath(); ctx.fill();
        // Rotating Sun-Ray Grating behind the Great Pyramid apex
        drawSunRayGrating11(ctx, cx, cy - box * 0.08, box * 0.36, t);
        // Three layered Great Pyramids
        drawPyramidSilhouette(ctx, cx - box * 0.26, y0 + box * 0.78, box * 0.34, box * 0.24, '#f59e0b', '#78350f');
        drawPyramidSilhouette(ctx, cx + box * 0.27, y0 + box * 0.80, box * 0.32, box * 0.22, '#f59e0b', '#78350f');
        drawPyramidSilhouette(ctx, cx + eyeSign * box * 0.008, y0 + box * 0.84, box * 0.50, box * 0.38, '#fbbf24', '#92400e');
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.36 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'earth', t, 0.10, 0.28);
        else drawVRArmorHero(ctx, cx + box * 0.36 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'flame', t + 0.4, -0.10, 0.28);
      } else if (ch === 1) {
        // ACT 2: Pharaoh Colonnade + 3D Floating Winged Scarab (Stereopsis / Disparity)
        const bg = ctx.createLinearGradient(x0, y0, x0, y0 + box);
        bg.addColorStop(0, '#1c1208'); bg.addColorStop(0.55, '#451a03'); bg.addColorStop(1, '#1c1208');
        ctx.fillStyle = bg; ctx.fillRect(x0, y0, box, box);
        // Perspective sandstone colonnade (3 depth pairs)
        for (let d = 0; d < 3; d++) {
          const inset = box * (0.09 + d * 0.11);
          const colW = box * (0.085 - d * 0.018);
          const topY = y0 + box * (0.10 + d * 0.09);
          const botY = y0 + box * (0.90 - d * 0.08);
          const alpha = 0.92 - d * 0.22;
          [-1, 1].forEach(side => {
            const px = side < 0 ? (x0 + inset) : (x0 + box - inset - colW);
            ctx.fillStyle = `rgba(217,119,6,${alpha.toFixed(2)})`;
            ctx.fillRect(px, topY, colW, botY - topY);
            ctx.fillStyle = `rgba(253,224,71,${(alpha * 0.65).toFixed(2)})`;
            ctx.fillRect(px - 3, topY, colW + 6, box * 0.03);
            ctx.fillRect(px - 3, botY - box * 0.03, colW + 6, box * 0.03);
          });
          // Flickering wall torch on outer pillars
          if (d === 0) {
            [-1, 1].forEach(side => {
              const tx = side < 0 ? (x0 + inset + colW + box * 0.025) : (x0 + box - inset - colW - box * 0.025);
              const ty = cy - box * 0.08;
              const fl = 1 + 0.15 * Math.sin(t * 9 + side);
              ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.arc(tx, ty, box * 0.024 * fl, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(tx, ty - 2, box * 0.012 * fl, 0, Math.PI * 2); ctx.fill();
            });
          }
        }
        // Central 3D Winged Scarab with pronounced foreground binocular disparity
        const dispX = eyeSign * box * 0.024;
        const bobY = Math.sin(t * 2.2) * box * 0.035;
        drawWingedScarab11(ctx, cx + dispX, cy + bobY, box * 0.175, t);
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.36 + eyeSign * box * 0.010, cy + box * 0.10, heroS, 'earth', t, 0.10, 0.32);
        else drawVRArmorHero(ctx, cx + box * 0.36 + eyeSign * box * 0.010, cy + box * 0.10, heroS, 'flame', t + 0.4, -0.10, 0.32);
      } else if (ch === 2) {
        // ACT 3: Scarab Secret Chamber — Step-Zooming Pharaoh Stripe Disc x 3D Horus Medallion (Accommodation)
        const bg = ctx.createLinearGradient(x0, y0, x0, y0 + box);
        bg.addColorStop(0, '#0f172a'); bg.addColorStop(0.5, '#1e1b4b'); bg.addColorStop(1, '#291708');
        ctx.fillStyle = bg; ctx.fillRect(x0, y0, box, box);
        // Subtle carved gold chamber border arch
        ctx.strokeStyle = 'rgba(250,204,21,0.32)'; ctx.lineWidth = Math.max(2, box * 0.012);
        ctx.strokeRect(x0 + box * 0.06, y0 + box * 0.08, box * 0.88, box * 0.80);
        // 6-step discrete accommodation zoom
        const steps = [1.0, 0.72, 0.48, 0.28, 0.72, 1.0];
        const stepScale = steps[Math.floor(t / 10) % steps.length];
        const stripeLeft = !swap30;
        const orient = (Math.floor(t / 15) % 4) * (Math.PI / 4);
        if (isLeft ? stripeLeft : !stripeLeft) {
          drawPharaohStripeDisc11(ctx, cx, cy, box * (0.11 + 0.21 * stepScale), t, orient);
        } else {
          drawHorusMedallion11(ctx, cx, cy, box * (0.10 + 0.19 * stepScale), t);
        }
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.36 + eyeSign * box * 0.010, cy + box * 0.04, heroS, 'earth', t, 0.10, 0.28);
        else drawVRArmorHero(ctx, cx + box * 0.36 + eyeSign * box * 0.010, cy + box * 0.04, heroS, 'flame', t + 0.4, -0.10, 0.28);
      } else if (ch === 3) {
        // ACT 4: Sun-God Stone Disc Altar + 10x10 60% Alternating Mosaic (Macular Stimulation)
        const bg = ctx.createLinearGradient(x0, y0, x0, y0 + box);
        bg.addColorStop(0, '#1c0f05'); bg.addColorStop(0.55, '#451a03'); bg.addColorStop(1, '#0f172a');
        ctx.fillStyle = bg; ctx.fillRect(x0, y0, box, box);
        // Twin flanking golden obelisks
        [-1, 1].forEach(side => {
          const ox = cx + side * box * 0.34;
          ctx.fillStyle = 'rgba(180,83,9,0.55)';
          ctx.beginPath(); ctx.moveTo(ox, y0 + box * 0.16); ctx.lineTo(ox - box * 0.032, y0 + box * 0.24);
          ctx.lineTo(ox - box * 0.042, y0 + box * 0.86); ctx.lineTo(ox + box * 0.042, y0 + box * 0.86);
          ctx.lineTo(ox + box * 0.032, y0 + box * 0.24); ctx.closePath(); ctx.fill();
        });
        // High-contrast 16-blade Obsidian & Gold Sun-God Stone Disc
        drawSunRayGrating11(ctx, cx, cy, box * 0.32, t * 1.65);
        // Carved concentric stone rim
        ctx.strokeStyle = '#fef08a'; ctx.lineWidth = Math.max(3, box * 0.014);
        ctx.beginPath(); ctx.arc(cx, cy, box * 0.32, 0, Math.PI * 2); ctx.stroke();
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.36 + eyeSign * box * 0.010, cy + box * 0.05, heroS, 'earth', t, 0.10, 0.36);
        else drawVRArmorHero(ctx, cx + box * 0.36 + eyeSign * box * 0.010, cy + box * 0.05, heroS, 'flame', t + 0.4, -0.10, 0.36);
        // 10x10 60% Plateau Alternation (3.2s hold + 0.8s crossfade, fellow eye 100% clear)
        const cycleT = t % 8;
        const leftM = cycleT < 3.2 ? 1 : (cycleT < 4.0 ? 1 - (cycleT - 3.2) / 0.8 : (cycleT < 7.2 ? 0 : (cycleT - 7.2) / 0.8));
        drawParadeMosaic(ctx, x0, y0, box, t, isLeft ? leftM : (1 - leftM));
      } else {
        // ACT 5: Desert Star-River Night + Rising Golden Lotus Lanterns (Anti-Suppression — NO fireworks!)
        drawPyramidSkyAndSand(ctx, x0, y0, box, t, true);
        // Sweeping Milky Way ribbon
        ctx.save();
        ctx.strokeStyle = 'rgba(129,140,248,0.22)'; ctx.lineWidth = box * 0.14; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x0, y0 + box * 0.36); ctx.quadraticCurveTo(cx, y0 + box * 0.12, x0 + box, y0 + box * 0.28); ctx.stroke();
        ctx.restore();
        // Moonlit pyramid silhouettes on horizon
        drawPyramidSilhouette(ctx, cx - box * 0.24, y0 + box * 0.84, box * 0.30, box * 0.20, '#334155', '#0f172a');
        drawPyramidSilhouette(ctx, cx + box * 0.22, y0 + box * 0.84, box * 0.34, box * 0.24, '#475569', '#0f172a');
        // Rising golden desert lotus lanterns & fireflies (smooth, calming anti-suppression targets)
        for (let k = 0; k < 7; k++) {
          const prog = ((t * 0.11 + k * 0.145) % 1);
          const lx = cx + Math.sin(t * 0.7 + k * 1.9) * box * 0.24 + eyeSign * box * (0.008 + (k % 3) * 0.006);
          const ly = y0 + box * (0.80 - prog * 0.62);
          const lr = box * (0.022 + (k % 2) * 0.010);
          ctx.fillStyle = 'rgba(253,224,71,0.28)'; ctx.beginPath(); ctx.arc(lx, ly, lr * 1.8, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(lx, ly, lr, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(lx, ly - lr * 0.2, lr * 0.42, 0, Math.PI * 2); ctx.fill();
        }
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.36 + eyeSign * box * 0.010, cy + box * 0.05, heroS, 'emperor', t, 0.10, 0.34);
        else drawVRArmorHero(ctx, cx + box * 0.36 + eyeSign * box * 0.010, cy + box * 0.05, heroS, 'earth', t + 0.4, -0.10, 0.32);
        const cycleT = t % 8;
        const leftM = cycleT < 3.2 ? 1 : (cycleT < 4.0 ? 1 - (cycleT - 3.2) / 0.8 : (cycleT < 7.2 ? 0 : (cycleT - 7.2) / 0.8));
        drawParadeMosaic(ctx, x0, y0, box, t, (isLeft ? leftM : (1 - leftM)) * 0.75);
      }
    }

    
    // --- DAY 012 VR ---
    function drawCandySky12(ctx, x0, y0, box, t, mode) {
      const g = ctx.createLinearGradient(x0, y0, x0, y0 + box);
      if (mode === 'sunset') {
        g.addColorStop(0, '#1e1b4b'); g.addColorStop(0.45, '#6d28d9'); g.addColorStop(0.80, '#db2777'); g.addColorStop(1, '#4c1d95');
      } else if (mode === 'cocoa') {
        g.addColorStop(0, '#1c0f08'); g.addColorStop(0.55, '#451a03'); g.addColorStop(1, '#27130a');
      } else if (mode === 'dome') {
        g.addColorStop(0, '#0f172a'); g.addColorStop(0.5, '#1e3a5f'); g.addColorStop(1, '#3b0764');
      } else {
        g.addColorStop(0, '#020617'); g.addColorStop(0.55, '#0f172a'); g.addColorStop(1, '#1e1b4b');
      }
      ctx.fillStyle = g; ctx.fillRect(x0, y0, box, box);
      for (let i = 0; i < 22; i++) {
        const sx = x0 + ((i * 71 + 17) % 96) / 96 * box;
        const sy = y0 + ((i * 39 + 9) % 58) / 100 * box;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (1.2 + (i % 3) * 0.4) + i));
        ctx.fillStyle = `rgba(255,251,235,${tw.toFixed(2)})`;
        ctx.beginPath(); ctx.arc(sx, sy, i % 3 === 0 ? 2.1 : 1.2, 0, Math.PI * 2); ctx.fill();
      }
    }

    function drawMarshmallowCloud12(ctx, cx, cy, w, h, col) {
      ctx.fillStyle = col || 'rgba(255,241,242,0.88)';
      ctx.beginPath();
      ctx.arc(cx - w * 0.28, cy + h * 0.1, h * 0.55, 0, Math.PI * 2);
      ctx.arc(cx, cy - h * 0.12, h * 0.72, 0, Math.PI * 2);
      ctx.arc(cx + w * 0.28, cy + h * 0.1, h * 0.55, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawFerrisWheel12(ctx, cx, cy, r, t, eyeSign) {
      // Background A-frame steel candy tower (receded depth)
      const bgShift = -eyeSign * r * 0.05;
      ctx.strokeStyle = 'rgba(255,241,242,0.55)'; ctx.lineWidth = Math.max(3, r * 0.045);
      ctx.beginPath();
      ctx.moveTo(cx + bgShift, cy); ctx.lineTo(cx + bgShift - r * 0.62, cy + r * 1.15);
      ctx.moveTo(cx + bgShift, cy); ctx.lineTo(cx + bgShift + r * 0.62, cy + r * 1.15);
      ctx.stroke();

      // Foreground Ferris Wheel Rim + 8 Spokes + 8 Gravity-Upright Candy Gondolas (circular smooth pursuit!)
      const fgShift = eyeSign * r * 0.065;
      const wx = cx + fgShift, wy = cy;
      const rot = t * 0.42;
      ctx.strokeStyle = '#fef08a'; ctx.lineWidth = Math.max(3, r * 0.045);
      ctx.beginPath(); ctx.arc(wx, wy, r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#f472b6'; ctx.lineWidth = Math.max(2, r * 0.025);
      ctx.beginPath(); ctx.arc(wx, wy, r * 0.86, 0, Math.PI * 2); ctx.stroke();

      const podCols = ['#facc15', '#38bdf8', '#f472b6', '#34d399', '#fb923c', '#c084fc', '#fb7185', '#22d3ee'];
      for (let i = 0; i < 8; i++) {
        const a = rot + (i / 8) * Math.PI * 2;
        const px = wx + Math.cos(a) * r, py = wy + Math.sin(a) * r;
        ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = Math.max(1.8, r * 0.02);
        ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(px, py); ctx.stroke();
        // Upright hanging gondola cabin
        const gw = r * (i === 0 ? 0.25 : 0.19), gh = r * (i === 0 ? 0.22 : 0.17);
        ctx.fillStyle = podCols[i]; ctx.strokeStyle = i === 0 ? '#ffffff' : '#0f172a'; ctx.lineWidth = i === 0 ? 3 : 2;
        ctx.beginPath(); ctx.roundRect(px - gw / 2, py, gw, gh, 6); ctx.fill(); ctx.stroke();
        // Glowing golden fixation halo on Gondola #0!
        if (i === 0) {
          ctx.strokeStyle = `rgba(254,240,138,${(0.55 + 0.4 * Math.sin(t * 6)).toFixed(2)})`;
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(px, py + gh / 2, gw * 0.88, 0, Math.PI * 2); ctx.stroke();
        }
      }
      // Hub core
      ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#db2777'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(wx, wy, r * 0.13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    function drawSwirlLollipop12(ctx, cx, cy, r, t) {
      ctx.save();
      ctx.translate(cx, cy);
      // White stick
      ctx.fillStyle = '#fffbeb'; ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-r * 0.10, r * 0.72, r * 0.20, r * 1.15, 4); ctx.fill(); ctx.stroke();
      // Glossy round candy head with Archimedean swirl spiral
      ctx.rotate(t * 1.1);
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#db2777'; ctx.lineWidth = Math.max(3, r * 0.08);
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#ec4899'; ctx.lineWidth = Math.max(4, r * 0.14); ctx.lineCap = 'round';
      ctx.beginPath();
      for (let a = 0; a <= Math.PI * 5.2; a += 0.18) {
        const sr = (a / (Math.PI * 5.2)) * r * 0.86;
        if (a === 0) ctx.moveTo(0, 0); else ctx.lineTo(Math.cos(a) * sr, Math.sin(a) * sr);
      }
      ctx.stroke();
      ctx.restore();
    }

    function drawCandyExpressTrain12(ctx, x0, y0, cx, cy, box, t, eyeSign) {
      // Curved golden starlight viaduct bridge across full frame
      const bridgeY = cy + box * 0.14;
      ctx.fillStyle = '#78350f';
      ctx.fillRect(x0, bridgeY, box, box * 0.045);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(x0, bridgeY, box, box * 0.012);
      // Bridge stone arches
      ctx.strokeStyle = 'rgba(250,204,21,0.45)'; ctx.lineWidth = 3;
      for (let a = 0; a < 5; a++) {
        const ax = x0 + (a + 0.5) * (box / 5);
        ctx.beginPath(); ctx.arc(ax, bridgeY + box * 0.12, box * 0.085, Math.PI, 0); ctx.stroke();
      }

      // Panoramic horizontal train gliding smoothly left -> right across the bridge!
      const trainCycle = ((t * 0.14) % 1);
      const headX = x0 - box * 0.12 + trainCycle * (box * 1.75) + eyeSign * box * 0.018;
      const carW = box * 0.14, carH = box * 0.095, gap = box * 0.018;
      const carCols = ['#ec4899', '#38bdf8', '#b45309', '#facc15'];
      for (let c = 0; c < 4; c++) {
        const tx = headX - c * (carW + gap);
        const ty = bridgeY - carH - box * 0.016;
        // Coupling bar
        if (c > 0) {
          ctx.strokeStyle = '#fde047'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(tx + carW, ty + carH * 0.65); ctx.lineTo(tx + carW + gap, ty + carH * 0.65); ctx.stroke();
        }
        // Car body
        ctx.fillStyle = carCols[c]; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(tx, ty, carW, carH, 8); ctx.fill(); ctx.stroke();
        // Warm glowing windows
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(tx + carW * 0.18, ty + carH * 0.22, carW * 0.24, carH * 0.34);
        ctx.fillRect(tx + carW * 0.56, ty + carH * 0.22, carW * 0.24, carH * 0.34);
        // Smokestack + marshmallow puffs on Locomotive (c === 0)
        if (c === 0) {
          ctx.fillStyle = '#fef08a';
          ctx.fillRect(tx + carW * 0.68, ty - carH * 0.38, carW * 0.18, carH * 0.38);
          for (let p = 0; p < 3; p++) {
            const puffT = ((t * 1.4 + p * 0.33) % 1);
            ctx.fillStyle = `rgba(255,241,242,${(0.75 * (1 - puffT)).toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(tx + carW * 0.77 - puffT * box * 0.08, ty - carH * 0.45 - puffT * box * 0.12, box * (0.014 + puffT * 0.02), 0, Math.PI * 2);
            ctx.fill();
          }
        }
        // Spinning wheels
        ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2;
        [0.24, 0.76].forEach(wx => {
          ctx.beginPath(); ctx.arc(tx + carW * wx, bridgeY - box * 0.014, box * 0.018, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });
      }
      // Foreground parallax marshmallow clouds drifting slowly
      const cOff = ((t * 0.04) % 1) * box;
      drawMarshmallowCloud12(ctx, x0 + ((cOff + box * 0.2) % box) + eyeSign * box * 0.022, y0 + box * 0.84, box * 0.32, box * 0.075, 'rgba(255,241,242,0.55)');
      drawMarshmallowCloud12(ctx, x0 + ((cOff + box * 0.72) % box) + eyeSign * box * 0.022, y0 + box * 0.88, box * 0.28, box * 0.065, 'rgba(224,242,254,0.50)');
    }

    function drawCandyFactoryVR12(ctx, x0, y0, cx, cy, box, t, ch, isLeft, eyeSign) {
      const heroS = box * 0.048; // Compact half-scale dichoptic hero
      const swap30 = Math.floor(t / 30) % 2 === 1;
      const showLeftHero = isLeft ? !swap30 : swap30;

      if (ch === 0) {
        // ACT 1: Marshmallow Ferris Wheel (Circular Smooth Pursuit + Binocular Fusion)
        drawCandySky12(ctx, x0, y0, box, t, 'sunset');
        drawMarshmallowCloud12(ctx, cx - box * 0.26, y0 + box * 0.84, box * 0.46, box * 0.10, 'rgba(255,241,242,0.82)');
        drawMarshmallowCloud12(ctx, cx + box * 0.26, y0 + box * 0.86, box * 0.44, box * 0.10, 'rgba(224,242,254,0.80)');
        drawFerrisWheel12(ctx, cx, cy - box * 0.03, box * 0.28, t, eyeSign);
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'snow', t, 0.10, 0.28);
        else drawVRArmorHero(ctx, cx + box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'wind', t + 0.4, -0.10, 0.28);
      } else if (ch === 1) {
        // ACT 2: Lollipop Conveyor Ring — Center Swirl Lollipop x Periphery Rotating Gumdrop Conveyor (30s 1:1 Swap!)
        drawCandySky12(ctx, x0, y0, box, t, 'dome');
        const surrLeft = !swap30;
        if (isLeft ? surrLeft : !surrLeft) {
          // Outer rotating circular candy conveyor belt with 10 colorful gumdrops & hollow center aperture
          const ringR = box * 0.30, innerR = box * 0.19;
          ctx.strokeStyle = '#334155'; ctx.lineWidth = box * 0.13;
          ctx.beginPath(); ctx.arc(cx, cy, ringR, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(cx, cy, ringR + box * 0.065, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.arc(cx, cy, innerR, 0, Math.PI * 2); ctx.stroke();
          const gCols = ['#f472b6', '#38bdf8', '#fde047', '#34d399', '#fb923c'];
          for (let k = 0; k < 10; k++) {
            const a = t * 0.75 + (k / 10) * Math.PI * 2;
            const gx = cx + Math.cos(a) * ringR, gy = cy + Math.sin(a) * ringR;
            ctx.fillStyle = gCols[k % gCols.length]; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(gx, gy, box * 0.040, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
          // Crisp dark hollow center
          ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(cx, cy, innerR - 2, 0, Math.PI * 2); ctx.fill();
        } else {
          // Central 3D Swirl Lollipop sitting right inside fellow eye's hollow center!
          drawSwirlLollipop12(ctx, cx, cy - box * 0.02, box * 0.155, t);
        }
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.37 + eyeSign * box * 0.010, cy + box * 0.06, heroS, 'snow', t, 0.10, 0.32);
        else drawVRArmorHero(ctx, cx + box * 0.37 + eyeSign * box * 0.010, cy + box * 0.06, heroS, 'wind', t + 0.4, -0.10, 0.32);
      } else if (ch === 2) {
        // ACT 3: Winding Chocolate Biscuit Tunnel — First-Person Forward Flight + Depth-Scaled Disparity!
        drawCandySky12(ctx, x0, y0, box, t, 'cocoa');
        // Glowing golden tunnel exit swaying smoothly left-right
        const exitX = cx + Math.sin(t * 0.75) * box * 0.14;
        const exitY = cy + Math.cos(t * 0.55) * box * 0.06;
        const eg = ctx.createRadialGradient(exitX, exitY, box * 0.02, exitX, exitY, box * 0.16);
        eg.addColorStop(0, '#ffffff'); eg.addColorStop(0.5, '#fde047'); eg.addColorStop(1, 'rgba(217,119,6,0)');
        ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(exitX, exitY, box * 0.16, 0, Math.PI * 2); ctx.fill();
        // 9 rushing horseshoe biscuit & cocoa arches (drawn far -> near for true depth occlusion!)
        for (let i = 0; i < 9; i++) {
          const z = ((t * 0.65 + i / 9) % 1); // 0 = far vanishing point, 1 = right in front of face
          const scale = 0.10 + Math.pow(z, 1.9) * 0.88;
          const ax = exitX + (cx - exitX) * Math.pow(z, 1.3) + eyeSign * box * 0.042 * Math.pow(z, 1.8);
          const ay = exitY + (cy - exitY) * Math.pow(z, 1.3);
          const ar = box * 0.48 * scale;
          ctx.strokeStyle = i % 2 === 0 ? `rgba(251,191,36,${(0.25 + 0.75 * z).toFixed(2)})` : `rgba(244,114,182,${(0.25 + 0.75 * z).toFixed(2)})`;
          ctx.lineWidth = Math.max(2, box * 0.032 * scale);
          ctx.beginPath();
          ctx.arc(ax, ay, ar, Math.PI * 0.85, Math.PI * 2.15);
          ctx.stroke();
        }
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.37 + eyeSign * box * 0.010, cy + box * 0.06, heroS, 'snow', t, 0.10, 0.30);
        else drawVRArmorHero(ctx, cx + box * 0.37 + eyeSign * box * 0.010, cy + box * 0.06, heroS, 'wind', t + 0.4, -0.10, 0.30);
      } else if (ch === 3) {
        // ACT 4: Bouncing Gumball Workshop — 3-Layer Multi-Depth 3D Bubbles + Smooth Contrast Veil Alternation!
        drawCandySky12(ctx, x0, y0, box, t, 'dome');
        // Copper gumball dispenser spout at top center
        ctx.fillStyle = '#d97706'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(cx - box * 0.08, y0 + box * 0.04, box * 0.16, box * 0.09, 8); ctx.fill(); ctx.stroke();
        // 9 glossy translucent candy bubbles bouncing in 3 depth planes (far=0, mid=1, near=2)
        const bCols = ['#f472b6', '#38bdf8', '#fde047', '#34d399', '#c084fc', '#fb923c'];
        for (let k = 0; k < 9; k++) {
          const depth = k % 3; // 0=far, 1=mid, 2=near
          const disp = eyeSign * box * (depth === 0 ? -0.010 : (depth === 1 ? 0.008 : 0.028));
          const rad = box * (depth === 0 ? 0.034 : (depth === 1 ? 0.052 : 0.072));
          // Deterministic smooth bouncing trajectory inside glass dome
          const bx = cx + Math.sin(t * (0.75 + (k % 4) * 0.18) + k * 1.4) * box * 0.25 + disp;
          const by = cy + Math.cos(t * (0.85 + (k % 3) * 0.22) + k * 2.1) * box * 0.24;
          ctx.fillStyle = bCols[k % bCols.length];
          ctx.globalAlpha = depth === 0 ? 0.55 : (depth === 1 ? 0.78 : 0.92);
          ctx.beginPath(); ctx.arc(bx, by, rad, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = depth === 2 ? 2.8 : 1.8; ctx.stroke();
          // Specular glossy reflection dot
          ctx.fillStyle = 'rgba(255,255,255,0.75)';
          ctx.beginPath(); ctx.arc(bx - rad * 0.30, by - rad * 0.30, rad * 0.24, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.37 + eyeSign * box * 0.010, cy + box * 0.06, heroS, 'snow', t, 0.10, 0.34);
        else drawVRArmorHero(ctx, cx + box * 0.37 + eyeSign * box * 0.010, cy + box * 0.06, heroS, 'wind', t + 0.4, -0.10, 0.34);
        // Smooth breathing contrast-veil alternation between eyes (every 5s, NO 10x10 mosaic grid!)
        const breath = 0.5 + 0.5 * Math.sin(t * (Math.PI / 5));
        const veilAlpha = (isLeft ? breath : (1 - breath)) * 0.32;
        if (veilAlpha > 0.02) {
          ctx.fillStyle = `rgba(248,250,252,${veilAlpha.toFixed(2)})`;
          ctx.fillRect(x0, y0, box, box);
        }
      } else {
        // ACT 5: Cloud Candy Express Train — Panoramic Horizontal Smooth Pursuit across Starlight Viaduct!
        drawCandySky12(ctx, x0, y0, box, t, 'night');
        // Sweeping milky-way ribbon
        ctx.strokeStyle = 'rgba(192,132,252,0.20)'; ctx.lineWidth = box * 0.12; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x0, y0 + box * 0.28); ctx.quadraticCurveTo(cx, y0 + box * 0.10, x0 + box, y0 + box * 0.24); ctx.stroke();
        drawCandyExpressTrain12(ctx, x0, y0, cx, cy, box, t, eyeSign);
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.37 + eyeSign * box * 0.010, cy - box * 0.12, heroS, 'emperor', t, 0.10, 0.34);
        else drawVRArmorHero(ctx, cx + box * 0.37 + eyeSign * box * 0.010, cy - box * 0.12, heroS, 'snow', t + 0.4, -0.10, 0.32);
      }
    }

    
    // --- DAY 013 VR ---
    function drawWinterSky13(ctx, x0, y0, box, t, bottomCol) {
      const g = ctx.createLinearGradient(x0, y0, x0, y0 + box);
      g.addColorStop(0, '#020617'); g.addColorStop(0.55, '#0f172a'); g.addColorStop(1, bottomCol || '#1e3a8a');
      ctx.fillStyle = g; ctx.fillRect(x0, y0, box, box);
      for (let i = 0; i < 24; i++) {
        const sx = x0 + ((i * 69 + 13) % 96) / 96 * box;
        const sy = y0 + ((i * 43 + 7) % 52) / 100 * box;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (1.2 + (i % 3) * 0.4) + i));
        ctx.fillStyle = `rgba(254,249,195,${tw.toFixed(2)})`;
        ctx.beginPath(); ctx.arc(sx, sy, i % 3 === 0 ? 2.0 : 1.2, 0, Math.PI * 2); ctx.fill();
      }
    }

    function drawPineTree13(ctx, cx, by, w, h, col) {
      ctx.fillStyle = '#78350f';
      ctx.fillRect(cx - w * 0.12, by - h * 0.16, w * 0.24, h * 0.16);
      ctx.fillStyle = col || '#15803d';
      for (let k = 0; k < 3; k++) {
        const yBot = by - h * (0.14 + k * 0.24);
        const yTop = yBot - h * (0.38 - k * 0.04);
        const halfW = w * (0.50 - k * 0.11);
        ctx.beginPath(); ctx.moveTo(cx, yTop); ctx.lineTo(cx - halfW, yBot); ctx.lineTo(cx + halfW, yBot); ctx.closePath(); ctx.fill();
      }
    }

    function drawSnowGlobe13(ctx, cx, cy, r, t, eyeSign) {
      // Golden carved pedestal base
      ctx.fillStyle = '#b45309'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(cx - r * 0.66, cy + r * 0.72, r * 1.32, r * 0.26, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.roundRect(cx - r * 0.44, cy + r * 0.80, r * 0.88, r * 0.09, 4); ctx.fill();

      // Clip inside crystal glass sphere
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
      const sg = ctx.createRadialGradient(cx - r * 0.25, cy - r * 0.25, r * 0.1, cx, cy, r);
      sg.addColorStop(0, '#1e3a8a'); sg.addColorStop(0.7, '#0f172a'); sg.addColorStop(1, '#020617');
      ctx.fillStyle = sg; ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      // Snow ground mound inside globe
      ctx.fillStyle = '#f1f5f9';
      ctx.beginPath(); ctx.ellipse(cx, cy + r * 0.68, r * 0.95, r * 0.42, 0, 0, Math.PI * 2); ctx.fill();

      // 360-degree rotating miniature snow village (cabin + twin pines orbiting in 3D!)
      const items = [
        { type: 'cabin', ang: t * 0.55, rad: r * 0.24 },
        { type: 'pine', ang: t * 0.55 + 2.1, rad: r * 0.36 },
        { type: 'pine', ang: t * 0.55 + 4.2, rad: r * 0.36 }
      ].map(it => ({ ...it, z: Math.sin(it.ang), x: Math.cos(it.ang) * it.rad }))
       .sort((a, b) => a.z - b.z); // far to near painter's order

      items.forEach(it => {
        const sc = 0.82 + 0.24 * ((it.z + 1) / 2);
        const ix = cx + it.x + eyeSign * r * 0.09 * it.z;
        const iy = cy + r * 0.42 + it.z * r * 0.08;
        if (it.type === 'cabin') {
          const cw = r * 0.42 * sc, ch = r * 0.32 * sc;
          ctx.fillStyle = '#92400e'; ctx.fillRect(ix - cw / 2, iy - ch, cw, ch);
          ctx.fillStyle = '#fef08a'; ctx.fillRect(ix - cw * 0.22, iy - ch * 0.62, cw * 0.44, ch * 0.38);
          ctx.fillStyle = '#dc2626';
          ctx.beginPath(); ctx.moveTo(ix, iy - ch * 1.55); ctx.lineTo(ix - cw * 0.66, iy - ch); ctx.lineTo(ix + cw * 0.66, iy - ch); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(ix - cw * 0.62, iy - ch); ctx.lineTo(ix, iy - ch * 1.52); ctx.lineTo(ix + cw * 0.62, iy - ch); ctx.stroke();
        } else {
          drawPineTree13(ctx, ix, iy, r * 0.30 * sc, r * 0.56 * sc, '#16a34a');
        }
      });

      // Swirling 3D snow particles inside globe
      for (let s = 0; s < 18; s++) {
        const ang = t * (0.9 + (s % 3) * 0.25) + s * 0.7;
        const z = Math.sin(ang);
        const sx = cx + Math.cos(ang) * r * (0.25 + (s % 5) * 0.14) + eyeSign * r * 0.08 * z;
        const sy = cy - r * 0.75 + ((t * 0.22 + s * 0.13) % 1) * r * 1.45;
        ctx.fillStyle = 'rgba(255,255,255,0.88)';
        ctx.beginPath(); ctx.arc(sx, sy, (z > 0 ? 3.0 : 1.7), 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      // Glossy glass sphere rim & specular arc
      ctx.strokeStyle = 'rgba(186,230,253,0.82)'; ctx.lineWidth = Math.max(3, r * 0.045);
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = Math.max(2.5, r * 0.04); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.88, Math.PI * 1.12, Math.PI * 1.42); ctx.stroke();
    }

    function drawReindeerSleigh13(ctx, x, y, sc, t) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(sc, sc);
      // Golden sparkling stardust trail behind sleigh
      for (let k = 1; k <= 5; k++) {
        ctx.fillStyle = `rgba(254,240,138,${(0.75 - k * 0.13).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(-52 - k * 14, -k * 5 + Math.sin(t * 7 + k) * 4, 4.5 - k * 0.6, 0, Math.PI * 2); ctx.fill();
      }
      // Red & Gold Santa Sleigh
      ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(-48, -14, 44, 24, 6); ctx.fill(); ctx.stroke();
      // Gift sack
      ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(-32, -16, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#facc15'; ctx.fillRect(-35, -26, 6, 20);
      // Runners
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-52, 14); ctx.lineTo(2, 14); ctx.quadraticCurveTo(10, 14, 12, 6); ctx.stroke();
      // Reins
      ctx.strokeStyle = 'rgba(254,240,138,0.85)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-4, -4); ctx.lineTo(48, -6); ctx.stroke();
      // Twin prancing golden reindeer
      [26, 52].forEach((rx, idx) => {
        const hop = Math.sin(t * 7 + idx * 1.5) * 4;
        ctx.fillStyle = '#d97706';
        ctx.beginPath(); ctx.ellipse(rx, hop, 11, 6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(rx + 10, hop - 7, 5, 0, Math.PI * 2); ctx.fill();
        // Bright red Rudolf nose on lead reindeer!
        if (idx === 1) { ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(rx + 15, hop - 7, 2.5, 0, Math.PI * 2); ctx.fill(); }
        // Antlers
        ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(rx + 9, hop - 11); ctx.lineTo(rx + 7, hop - 19); ctx.moveTo(rx + 11, hop - 11); ctx.lineTo(rx + 15, hop - 18); ctx.stroke();
      });
      ctx.restore();
    }

    function drawChristmasVR13(ctx, x0, y0, cx, cy, box, t, ch, isLeft, eyeSign) {
      const heroS = box * 0.048; // Compact half-scale dichoptic hero
      const swap30 = Math.floor(t / 30) % 2 === 1;
      const showLeftHero = isLeft ? !swap30 : swap30;

      if (ch === 0) {
        // ACT 1: Rotating 3D Magic Snow Globe (Binocular 3D Fusion)
        drawWinterSky13(ctx, x0, y0, box, t, '#1e3a8a');
        drawSnowGlobe13(ctx, cx, cy - box * 0.03, box * 0.28, t, eyeSign);
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'emperor', t, 0.10, 0.30);
        else drawVRArmorHero(ctx, cx + box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'snow', t + 0.4, -0.10, 0.30);
      } else if (ch === 1) {
        // ACT 2: Stained-Glass Christmas Snow Cabin + 10x10 60% 4-Second Plateau Alternation (Anti-Suppression!)
        drawWinterSky13(ctx, x0, y0, box, t, '#14532d');
        // Snow hill
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath(); ctx.ellipse(cx, y0 + box * 0.92, box * 0.65, box * 0.26, 0, 0, Math.PI * 2); ctx.fill();
        // Flanking pine trees
        drawPineTree13(ctx, cx - box * 0.24, y0 + box * 0.74, box * 0.15, box * 0.28, '#15803d');
        drawPineTree13(ctx, cx + box * 0.24, y0 + box * 0.74, box * 0.15, box * 0.28, '#15803d');
        // Warm gingerbread snow cabin in center
        const cabX = cx + eyeSign * box * 0.012, cabY = y0 + box * 0.76, cw = box * 0.32, chH = box * 0.24;
        ctx.fillStyle = '#92400e'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2;
        ctx.fillRect(cabX - cw / 2, cabY - chH, cw, chH); ctx.strokeRect(cabX - cw / 2, cabY - chH, cw, chH);
        // Glowing warm windows + door
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(cabX - cw * 0.36, cabY - chH * 0.72, cw * 0.22, chH * 0.34);
        ctx.fillRect(cabX + cw * 0.14, cabY - chH * 0.72, cw * 0.22, chH * 0.34);
        ctx.fillStyle = '#dc2626';
        ctx.beginPath(); ctx.roundRect(cabX - cw * 0.10, cabY - chH * 0.48, cw * 0.20, chH * 0.48, [8, 8, 0, 0]); ctx.fill();
        // Snow-blanketed roof
        ctx.fillStyle = '#dc2626';
        ctx.beginPath(); ctx.moveTo(cabX, cabY - chH * 1.62); ctx.lineTo(cabX - cw * 0.64, cabY - chH); ctx.lineTo(cabX + cw * 0.64, cabY - chH); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(4, box * 0.02); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cabX - cw * 0.62, cabY - chH); ctx.lineTo(cabX, cabY - chH * 1.60); ctx.lineTo(cabX + cw * 0.62, cabY - chH); ctx.stroke();

        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.37 + eyeSign * box * 0.010, cy + box * 0.06, heroS, 'emperor', t, 0.10, 0.32);
        else drawVRArmorHero(ctx, cx + box * 0.37 + eyeSign * box * 0.010, cy + box * 0.06, heroS, 'snow', t + 0.4, -0.10, 0.32);
        // 10x10 60% Stained-Glass Mosaic 4s Plateau Alternation
        const cycleT = t % 8;
        const leftM = cycleT < 3.2 ? 1 : (cycleT < 4.0 ? 1 - (cycleT - 3.2) / 0.8 : (cycleT < 7.2 ? 0 : (cycleT - 7.2) / 0.8));
        drawParadeMosaic(ctx, x0, y0, box, t, isLeft ? leftM : (1 - leftM));
      } else if (ch === 2) {
        // ACT 3: Reindeer Sleigh Swooping Diagonally Across Full Winter Moon (Diagonal Depth Disparity!)
        drawWinterSky13(ctx, x0, y0, box, t, '#1e3a8a');
        // Luminous full winter moon
        const mg = ctx.createRadialGradient(cx, cy - box * 0.08, box * 0.04, cx, cy - box * 0.08, box * 0.24);
        mg.addColorStop(0, '#ffffff'); mg.addColorStop(0.65, '#fef08a'); mg.addColorStop(1, 'rgba(254,240,138,0)');
        ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(cx, cy - box * 0.08, box * 0.24, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fef9c3'; ctx.beginPath(); ctx.arc(cx, cy - box * 0.08, box * 0.16, 0, Math.PI * 2); ctx.fill();
        // Snowy mountain ridge silhouette
        ctx.fillStyle = '#1e293b';
        ctx.beginPath(); ctx.moveTo(x0, y0 + box); ctx.lineTo(x0, y0 + box * 0.78);
        ctx.lineTo(cx - box * 0.18, y0 + box * 0.62); ctx.lineTo(cx + box * 0.05, y0 + box * 0.74);
        ctx.lineTo(cx + box * 0.26, y0 + box * 0.58); ctx.lineTo(x0 + box, y0 + box * 0.78);
        ctx.lineTo(x0 + box, y0 + box); ctx.closePath(); ctx.fill();

        // Diagonal swoop from far top-left (z=0.2) -> near bottom-right (z=1.0) with dynamic scale & binocular disparity!
        const fly = ((t * 0.16) % 1);
        const depth = 0.25 + fly * 0.85;
        const sx = x0 + box * (0.12 + fly * 0.76) + eyeSign * box * 0.036 * depth;
        const sy = y0 + box * (0.20 + fly * 0.44 - Math.sin(fly * Math.PI) * 0.12);
        drawReindeerSleigh13(ctx, sx, sy, (box / 400) * (0.45 + 0.95 * depth), t);

        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.37 + eyeSign * box * 0.010, cy + box * 0.10, heroS, 'emperor', t, 0.10, 0.30);
        else drawVRArmorHero(ctx, cx + box * 0.37 + eyeSign * box * 0.010, cy + box * 0.10, heroS, 'snow', t + 0.4, -0.10, 0.30);
      } else if (ch === 3) {
        // ACT 4: Spiraling Christmas Tree Lights -> Crown Star Fixation (Vertical Spiral Saccadic Pursuit!)
        drawWinterSky13(ctx, x0, y0, box, t, '#064e3b');
        // Grand 4-tier evergreen Christmas Tree in center
        const treeBaseY = y0 + box * 0.84, treeTopY = y0 + box * 0.18, treeH = treeBaseY - treeTopY;
        ctx.fillStyle = '#78350f'; ctx.fillRect(cx - box * 0.04, treeBaseY - box * 0.08, box * 0.08, box * 0.09);
        for (let tier = 0; tier < 4; tier++) {
          const yBot = treeBaseY - box * 0.06 - tier * (treeH * 0.19);
          const yTop = yBot - treeH * 0.34;
          const halfW = box * (0.28 - tier * 0.055);
          ctx.fillStyle = tier % 2 === 0 ? '#15803d' : '#16a34a';
          ctx.beginPath(); ctx.moveTo(cx, yTop); ctx.lineTo(cx - halfW, yBot); ctx.lineTo(cx + halfW, yBot); ctx.closePath(); ctx.fill();
        }
        // Climbing 3D helical light ribbon spiraling base -> apex every 10s!
        const climbProg = ((t % 10) / 8.0); // 0..1 climbs, 1..1.25 holds at crown star!
        const maxU = Math.min(1, climbProg);
        const lCols = ['#fde047', '#f43f5e', '#38bdf8', '#4ade80'];
        for (let k = 0; k < 28; k++) {
          const u = k / 27;
          if (u > maxU) break;
          const ang = u * Math.PI * 6 + t * 0.8;
          const z = Math.sin(ang);
          const halfW = box * 0.25 * (1 - u * 0.85);
          const lx = cx + Math.cos(ang) * halfW + eyeSign * box * 0.014 * z;
          const ly = treeBaseY - box * 0.09 - u * (treeH * 0.82);
          ctx.fillStyle = lCols[k % lCols.length];
          ctx.beginPath(); ctx.arc(lx, ly, (z > 0 ? box * 0.015 : box * 0.009), 0, Math.PI * 2); ctx.fill();
        }
        // Pulsing Golden Crown Star at Tree Apex (extra radiant when spiral reaches top!)
        const starBoost = climbProg >= 0.95 ? (1.28 + 0.18 * Math.sin(t * 10)) : 0.88;
        drawStarShape(ctx, cx + eyeSign * box * 0.014, treeTopY, box * 0.068 * starBoost, '#facc15');
        drawStarShape(ctx, cx + eyeSign * box * 0.014, treeTopY, box * 0.032 * starBoost, '#ffffff');

        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'emperor', t, 0.10, 0.34);
        else drawVRArmorHero(ctx, cx + box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'snow', t + 0.4, -0.10, 0.34);
      } else {
        // ACT 5: Frozen Alpine Lake with Symmetrical Aurora Curtain Reflection + Layered Snowfall (NO fireworks!)
        drawWinterSky13(ctx, x0, y0, box, t, '#0f172a');
        const horizonY = y0 + box * 0.56;
        // Mirror ice lake surface
        const lg = ctx.createLinearGradient(x0, horizonY, x0, y0 + box);
        lg.addColorStop(0, '#0f172a'); lg.addColorStop(1, '#1e3a8a');
        ctx.fillStyle = lg; ctx.fillRect(x0, horizonY, box, y0 + box - horizonY);
        // Shimmering vertical Aurora Curtains in sky + mirrored reflection in ice lake!
        for (let i = 0; i < 14; i++) {
          const u = i / 13;
          const ax = x0 + box * (0.08 + u * 0.84) + Math.sin(t * 0.7 + i * 0.5) * box * 0.03;
          const curH = box * (0.20 + 0.10 * Math.sin(t * 1.1 + i * 0.6));
          const col = i % 3 === 0 ? 'rgba(52,211,153,0.42)' : (i % 3 === 1 ? 'rgba(56,189,248,0.38)' : 'rgba(168,85,247,0.34)');
          ctx.fillStyle = col;
          ctx.fillRect(ax - box * 0.025, horizonY - curH - box * 0.08, box * 0.05, curH);
          // Mirrored reflection on frozen lake
          ctx.globalAlpha = 0.52;
          ctx.fillRect(ax - box * 0.025, horizonY + box * 0.03, box * 0.05, curH * 0.72);
          ctx.globalAlpha = 1;
        }
        // Subtle shoreline line
        ctx.strokeStyle = 'rgba(186,230,253,0.45)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x0, horizonY); ctx.lineTo(x0 + box, horizonY); ctx.stroke();
        // Soft 2-depth falling snowflakes (near & far disparity)
        for (let s = 0; s < 20; s++) {
          const near = s % 2 === 0;
          const sx = x0 + ((s * 53 + Math.sin(t * 0.9 + s) * 28 + 1000) % 100) / 100 * box + eyeSign * box * (near ? 0.018 : -0.008);
          const sy = y0 + ((t * (near ? 0.14 : 0.08) + s * 0.11) % 1) * box;
          ctx.fillStyle = near ? 'rgba(255,255,255,0.90)' : 'rgba(224,242,254,0.55)';
          ctx.beginPath(); ctx.arc(sx, sy, near ? 3.2 : 1.8, 0, Math.PI * 2); ctx.fill();
        }
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.37 + eyeSign * box * 0.010, cy + box * 0.02, heroS, 'emperor', t, 0.10, 0.34);
        else drawVRArmorHero(ctx, cx + box * 0.37 + eyeSign * box * 0.010, cy + box * 0.02, heroS, 'flame', t + 0.4, -0.10, 0.32);
      }
    }

    
    // --- DAY 014 VR ---
    function drawStarfield14(ctx, x0, y0, box, t, topCol, botCol) {
      const bg = ctx.createLinearGradient(x0, y0, x0, y0 + box);
      bg.addColorStop(0, topCol); bg.addColorStop(1, botCol);
      ctx.fillStyle = bg; ctx.fillRect(x0, y0, box, box);
      for (let i = 0; i < 24; i++) {
        const sx = x0 + ((i * 73 + 17) % 94 + 3) / 100 * box;
        const sy = y0 + ((i * 41 + 11) % 62 + 4) / 100 * box;
        const tw = 0.45 + 0.55 * Math.sin(t * 2.1 + i * 1.4);
        ctx.fillStyle = `rgba(254,249,195,${tw.toFixed(2)})`;
        ctx.beginPath(); ctx.arc(sx, sy, (i % 3 === 0 ? 2.4 : 1.3), 0, Math.PI * 2); ctx.fill();
      }
    }

    function drawGrandFinaleVR14(ctx, x0, y0, cx, cy, box, t, ch, isLeft, eyeSign) {
      const heroS = box * 0.048; // Half-scale dichoptic anchor
      const swap30 = Math.floor(t / 30) % 2 === 1;
      const showLeftHero = isLeft ? !swap30 : swap30;

      if (ch === 0) {
        // ACT 1: Polar Glacier Cable Car (Far-to-Near Depth Binocular Fusion)
        drawStarfield14(ctx, x0, y0, box, t, '#061a3a', '#0ea5e9');
        // Distant & mid glacier peaks (layered parallax!)
        ctx.fillStyle = '#1e3a8a';
        ctx.beginPath(); ctx.moveTo(x0, y0 + box); ctx.lineTo(x0, y0 + box * 0.62);
        ctx.lineTo(cx - box * 0.22 + eyeSign * box * 0.008, y0 + box * 0.34);
        ctx.lineTo(cx + box * 0.04 + eyeSign * box * 0.008, y0 + box * 0.58);
        ctx.lineTo(cx + box * 0.28 + eyeSign * box * 0.008, y0 + box * 0.30);
        ctx.lineTo(x0 + box, y0 + box * 0.64); ctx.lineTo(x0 + box, y0 + box); ctx.closePath(); ctx.fill();
        // Near snowy valley walls
        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath(); ctx.moveTo(x0, y0 + box); ctx.lineTo(x0, y0 + box * 0.72);
        ctx.lineTo(cx - box * 0.14 + eyeSign * box * 0.018, y0 + box * 0.80);
        ctx.lineTo(cx + box * 0.16 + eyeSign * box * 0.018, y0 + box * 0.82);
        ctx.lineTo(x0 + box, y0 + box * 0.70); ctx.lineTo(x0 + box, y0 + box); ctx.closePath(); ctx.fill();
        // Diagonal high-altitude cable line
        ctx.strokeStyle = 'rgba(224,242,254,0.88)'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(x0 + box * 0.06, y0 + box * 0.24); ctx.lineTo(x0 + box * 0.94, y0 + box * 0.50); ctx.stroke();
        // Smooth oscillating crystal cable car (far top-left -> near bottom-right depth!)
        const u = 0.5 + 0.42 * Math.sin(t * 0.55);
        const depth = 0.35 + u * 0.75;
        const carX = x0 + box * (0.14 + u * 0.72) + eyeSign * box * 0.032 * depth;
        const carY = y0 + box * (0.26 + u * 0.22);
        const cw = box * 0.15 * depth, chH = box * 0.11 * depth;
        // Hanger arm
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(carX, carY); ctx.lineTo(carX, carY + chH * 0.45); ctx.stroke();
        // Illuminated cabin
        ctx.fillStyle = '#0284c7'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(carX - cw / 2, carY + chH * 0.45, cw, chH, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(carX - cw * 0.34, carY + chH * 0.62, cw * 0.26, chH * 0.42);
        ctx.fillRect(carX + cw * 0.08, carY + chH * 0.62, cw * 0.26, chH * 0.42);

        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'snow', t, 0.10, 0.30);
        else drawVRArmorHero(ctx, cx + box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'wind', t + 0.4, -0.10, 0.30);

      } else if (ch === 1) {
        // ACT 2: Molten Starlight Forward Tunnel (Forward Depth Disparity Rings)
        drawStarfield14(ctx, x0, y0, box, t, '#1c0a05', '#451a03');
        // Tunnel vanishing-point star core
        const vpx = cx + Math.sin(t * 0.65) * box * 0.06;
        const vpy = cy - box * 0.02 + Math.cos(t * 0.5) * box * 0.04;
        const cg = ctx.createRadialGradient(vpx, vpy, box * 0.01, vpx, vpy, box * 0.18);
        cg.addColorStop(0, '#ffffff'); cg.addColorStop(0.45, '#fde047'); cg.addColorStop(1, 'rgba(249,115,22,0)');
        ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(vpx, vpy, box * 0.18, 0, Math.PI * 2); ctx.fill();
        // 10 receding-to-approaching glowing octagonal energy rings with binocular depth disparity
        const ringCols = ['#f97316', '#facc15', '#fb923c', '#38bdf8', '#fde047'];
        for (let k = 0; k < 10; k++) {
          const z = ((t * 0.38 + k / 10) % 1); // 0=far -> 1=near
          const rad = box * (0.04 + z * z * 0.48);
          const rx = vpx + (cx - vpx) * z + eyeSign * box * 0.036 * z;
          const ry = vpy + (cy - vpy) * z;
          ctx.strokeStyle = ringCols[k % ringCols.length];
          ctx.globalAlpha = Math.min(1, z * 1.4) * (1 - Math.max(0, (z - 0.88) / 0.12));
          ctx.lineWidth = Math.max(1.5, box * 0.016 * z);
          ctx.beginPath();
          for (let v = 0; v < 8; v++) {
            const ang = (v / 8) * Math.PI * 2 + t * 0.25 + k * 0.2;
            const px = rx + Math.cos(ang) * rad, py = ry + Math.sin(ang) * rad;
            v === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
          }
          ctx.closePath(); ctx.stroke();
        }
        ctx.globalAlpha = 1;
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'flame', t, 0.10, 0.32);
        else drawVRArmorHero(ctx, cx + box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'earth', t + 0.4, -0.10, 0.32);

      } else if (ch === 2) {
        // ACT 3: Stained-Glass Orbital Observatory + 10x10 60% 4-Second Plateau Alternation
        drawStarfield14(ctx, x0, y0, box, t, '#020617', '#1e1b4b');
        // Curved blue Earth horizon at bottom
        const eg = ctx.createRadialGradient(cx, y0 + box * 1.32, box * 0.45, cx, y0 + box * 1.32, box * 0.78);
        eg.addColorStop(0, '#38bdf8'); eg.addColorStop(0.7, '#1d4ed8'); eg.addColorStop(1, 'rgba(30,58,138,0)');
        ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(cx, y0 + box * 1.32, box * 0.78, 0, Math.PI * 2); ctx.fill();
        // Orbiting sleek shuttle + ringed space satellite in center
        const sx = cx + Math.sin(t * 0.8) * box * 0.14 + eyeSign * box * 0.018;
        const sy = cy - box * 0.04 + Math.cos(t * 1.1) * box * 0.06;
        // Solar wings
        ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 1.5;
        ctx.fillRect(sx - box * 0.17, sy - box * 0.025, box * 0.34, box * 0.05);
        ctx.strokeRect(sx - box * 0.17, sy - box * 0.025, box * 0.34, box * 0.05);
        // Core module
        ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(sx - box * 0.055, sy - box * 0.065, box * 0.11, box * 0.13, 10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0ea5e9'; ctx.beginPath(); ctx.arc(sx, sy - box * 0.01, box * 0.028, 0, Math.PI * 2); ctx.fill();

        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'wind', t, 0.10, 0.30);
        else drawVRArmorHero(ctx, cx + box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'snow', t + 0.4, -0.10, 0.30);

        const cycleT = t % 8;
        const leftM = cycleT < 3.2 ? 1 : (cycleT < 4.0 ? 1 - (cycleT - 3.2) / 0.8 : (cycleT < 7.2 ? 0 : (cycleT - 7.2) / 0.8));
        drawParadeMosaic(ctx, x0, y0, box, t, isLeft ? leftM : (1 - leftM));

      } else if (ch === 3) {
        // ACT 4: Golden Pyramid Astrolabe Focus (Concentric High-Contrast Saccadic Pursuit)
        drawStarfield14(ctx, x0, y0, box, t, '#1c1917', '#422006');
        // Golden pyramid silhouette at bottom
        ctx.fillStyle = '#b45309';
        ctx.beginPath(); ctx.moveTo(cx, y0 + box * 0.68); ctx.lineTo(cx - box * 0.36, y0 + box); ctx.lineTo(cx + box * 0.36, y0 + box); ctx.closePath(); ctx.fill();
        // Upward golden spotlight beam from pyramid apex
        const beam = ctx.createLinearGradient(cx, y0 + box * 0.68, cx, cy - box * 0.30);
        beam.addColorStop(0, 'rgba(250,204,21,0.38)'); beam.addColorStop(1, 'rgba(250,204,21,0)');
        ctx.fillStyle = beam;
        ctx.beginPath(); ctx.moveTo(cx - box * 0.03, y0 + box * 0.68); ctx.lineTo(cx - box * 0.28, cy - box * 0.30); ctx.lineTo(cx + box * 0.28, cy - box * 0.30); ctx.lineTo(cx + box * 0.03, y0 + box * 0.68); ctx.closePath(); ctx.fill();
        // Rotating 3-ring golden astrolabe with high-contrast tick marks & pulsing focus ring
        const acy = cy - box * 0.06;
        const focusPhase = (t % 9) / 9; // 0..1 sweeps outer -> inner -> hold!
        const activeRing = focusPhase < 0.33 ? 2 : (focusPhase < 0.66 ? 1 : 0);
        [0.10, 0.19, 0.28].forEach((rf, idx) => {
          const rad = box * rf;
          const isAct = idx === activeRing;
          ctx.strokeStyle = isAct ? '#fef08a' : 'rgba(245,158,11,0.55)';
          ctx.lineWidth = isAct ? 4 : 2;
          ctx.beginPath(); ctx.arc(cx + eyeSign * box * 0.012 * (idx - 1), acy, rad, 0, Math.PI * 2); ctx.stroke();
          // High-contrast degree ticks
          const ticks = 12 + idx * 6;
          for (let k = 0; k < ticks; k++) {
            const a = (k / ticks) * Math.PI * 2 + t * (idx % 2 === 0 ? 0.35 : -0.25);
            const r1 = rad - box * 0.014, r2 = rad + box * 0.014;
            ctx.strokeStyle = k % 2 === 0 ? '#ffffff' : '#0f172a'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r1, acy + Math.sin(a) * r1);
            ctx.lineTo(cx + Math.cos(a) * r2, acy + Math.sin(a) * r2); ctx.stroke();
          }
        });
        // Orbiting golden pursuit bead on active ring + center cyan-gold core gem
        const orbR = box * [0.10, 0.19, 0.28][activeRing];
        const orbA = t * 1.4;
        drawStarShape(ctx, cx + Math.cos(orbA) * orbR + eyeSign * box * 0.014, acy + Math.sin(orbA) * orbR, box * 0.030, '#fef08a');
        ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(cx + eyeSign * box * 0.014, acy - box * 0.048); ctx.lineTo(cx + box * 0.040 + eyeSign * box * 0.014, acy); ctx.lineTo(cx + eyeSign * box * 0.014, acy + box * 0.048); ctx.lineTo(cx - box * 0.040 + eyeSign * box * 0.014, acy); ctx.closePath(); ctx.fill(); ctx.stroke();

        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'earth', t, 0.10, 0.32);
        else drawVRArmorHero(ctx, cx + box * 0.37 + eyeSign * box * 0.010, cy + box * 0.08, heroS, 'flame', t + 0.4, -0.10, 0.32);

      } else {
        // ACT 5: Starlight Galaxy Harbor Cruise (Gentle Horizontal Drift Binocular Relaxation — NO Fireworks!)
        drawStarfield14(ctx, x0, y0, box, t, '#020617', '#1e3a8a');
        const horY = y0 + box * 0.58;
        // Soft Milky Way diagonal ribbon in sky
        ctx.save();
        ctx.strokeStyle = 'rgba(165,243,252,0.16)'; ctx.lineWidth = box * 0.16; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x0, y0 + box * 0.32); ctx.quadraticCurveTo(cx, y0 + box * 0.14, x0 + box, y0 + box * 0.28); ctx.stroke();
        ctx.restore();
        // Calm mirror galaxy harbor water
        const wg = ctx.createLinearGradient(x0, horY, x0, y0 + box);
        wg.addColorStop(0, '#0f172a'); wg.addColorStop(1, '#1e1b4b');
        ctx.fillStyle = wg; ctx.fillRect(x0, horY, box, y0 + box - horY);
        // Gentle horizontal shimmer ripples
        for (let r = 0; r < 10; r++) {
          const ry = horY + box * (0.04 + r * 0.036);
          const rx = x0 + ((r * 37 + t * 18) % 80 + 10) / 100 * box;
          ctx.fillStyle = 'rgba(254,240,138,0.28)';
          ctx.fillRect(rx - box * 0.06, ry, box * 0.12, 2);
        }
        // Starlight Sailboat gliding smoothly left <-> right along horizon
        const bx = x0 + box * (0.5 + 0.30 * Math.sin(t * 0.32)) + eyeSign * box * 0.016;
        const by = horY - box * 0.01 + Math.sin(t * 1.6) * box * 0.008;
        // Warm glowing sail
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.moveTo(bx, by - box * 0.17); ctx.lineTo(bx + box * 0.11, by - box * 0.03); ctx.lineTo(bx, by - box * 0.03); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fde68a';
        ctx.beginPath(); ctx.moveTo(bx - box * 0.015, by - box * 0.14); ctx.lineTo(bx - box * 0.085, by - box * 0.03); ctx.lineTo(bx - box * 0.015, by - box * 0.03); ctx.closePath(); ctx.fill();
        // Hull
        ctx.fillStyle = '#d97706'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(bx - box * 0.11, by - box * 0.02); ctx.lineTo(bx + box * 0.12, by - box * 0.02); ctx.lineTo(bx + box * 0.08, by + box * 0.035); ctx.lineTo(bx - box * 0.08, by + box * 0.035); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Soft mirrored boat reflection
        ctx.save(); ctx.globalAlpha = 0.30;
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.moveTo(bx, by + box * 0.16); ctx.lineTo(bx + box * 0.10, by + box * 0.04); ctx.lineTo(bx - box * 0.08, by + box * 0.04); ctx.closePath(); ctx.fill();
        ctx.restore();
        // Soft floating stardust
        for (let s = 0; s < 16; s++) {
          const near = s % 2 === 0;
          const sx = x0 + ((s * 61 + Math.sin(t * 0.7 + s) * 24 + 1000) % 100) / 100 * box + eyeSign * box * (near ? 0.016 : -0.008);
          const sy = y0 + ((t * (near ? 0.09 : 0.05) + s * 0.14) % 0.62) * box;
          ctx.fillStyle = near ? 'rgba(254,249,195,0.85)' : 'rgba(186,230,253,0.50)';
          ctx.beginPath(); ctx.arc(sx, sy, near ? 2.6 : 1.5, 0, Math.PI * 2); ctx.fill();
        }
        // Emperor Hero + rotating companion Hero every 30s
        const companions = ['snow', 'flame', 'wind', 'earth'];
        const comp = companions[Math.floor(t / 30) % companions.length];
        if (showLeftHero) drawVRArmorHero(ctx, cx - box * 0.37 + eyeSign * box * 0.010, cy + box * 0.04, heroS, 'emperor', t, 0.10, 0.34);
        else drawVRArmorHero(ctx, cx + box * 0.37 + eyeSign * box * 0.010, cy + box * 0.04, heroS, comp, t + 0.4, -0.10, 0.32);
      }
    }

    

    function drawWeek2Eye(ctx, cx, cy, box, t, eyeSign, themeId) {
      const isLeft = eyeSign < 0;
      const x0 = cx - box / 2, y0 = cy - box / 2;
      const ch = Math.max(0, Math.min(4, Math.floor(Math.max(0, t) / 120)));
      ctx.save();
      ctx.beginPath(); ctx.roundRect(x0, y0, box, box, 18); ctx.clip();

      if (themeId === 8) {
        drawAuroraGlacierVR8(ctx, x0, y0, cx, cy, box, t, ch, isLeft, eyeSign);
      } else if (themeId === 9) {
        drawVolcanoEye(ctx, cx, cy, box, t, eyeSign);
      } else if (themeId === 10) {
        drawSpaceStationVR10(ctx, x0, y0, cx, cy, box, t, ch, isLeft, eyeSign);
      } else if (themeId === 11) {
        drawPyramidChamberVR11(ctx, x0, y0, cx, cy, box, t, ch, isLeft, eyeSign);
      } else if (themeId === 12) {
        drawCandyFactoryVR12(ctx, x0, y0, cx, cy, box, t, ch, isLeft, eyeSign);
      } else if (themeId === 13) {
        drawChristmasVR13(ctx, x0, y0, cx, cy, box, t, ch, isLeft, eyeSign);
      } else {
        drawGrandFinaleVR14(ctx, x0, y0, cx, cy, box, t, ch, isLeft, eyeSign);
      }

      // Unified Bottom Act Caption Pill
      const meta = VR_THEME_META[themeId] || { chapters: [] };
      const actLabel = `第 ${ch + 1} 幕 · ${(meta.chapters && meta.chapters[ch]) || ''}`;
      ctx.save();
      ctx.font = `800 ${Math.max(10, Math.round(box * 0.038))}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const tw = ctx.measureText(actLabel).width + box * 0.06;
      const th = Math.max(18, box * 0.070);
      ctx.fillStyle = 'rgba(15,23,42,0.74)';
      ctx.beginPath(); ctx.roundRect(cx - tw / 2, y0 + box - th - box * 0.028, tw, th, th / 2); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.fillText(actLabel, cx, y0 + box - th / 2 - box * 0.028);
      ctx.restore();

      ctx.restore();
    }

    function renderVRFrame(ctx, w, h, t, totalSec, themeId) {
      t = Math.max(0, Number(t) || 0);
      const halfW = w / 2, lcx = halfW / 2, rcx = halfW + halfW / 2, cy = h * 0.54;
      const box = Math.min(halfW * 0.82, h * 0.78);
      const prog = Math.min(1, t / totalSec);
      const starsEarned = Math.max(0, Math.min(5, Math.floor(t / 120) + (t >= 595 ? 1 : 0)));
      const effTheme = themeId === 7 ? [1, 2, 3, 4, 5][Math.max(0, Math.min(4, Math.floor(Math.max(0, t) / 120)))] : themeId;

      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, w, h);

      if (themeId >= 8) {
        drawWeek2Eye(ctx, lcx, cy, box, t, -1, themeId);
        drawWeek2Eye(ctx, rcx, cy, box, t, 1, themeId);
      } else if (themeId === 7) {
        drawParadeEye(ctx, lcx, cy, box, t, -1);
        drawParadeEye(ctx, rcx, cy, box, t, 1);
      } else {
        drawThemeEye(ctx, lcx, cy, box, t, effTheme, -1);
        drawThemeEye(ctx, rcx, cy, box, t, effTheme, 1);
      }

      // Center divider line (thickened for clear VR septum alignment)
      const divW = Math.max(8, Math.round(w * 0.008));
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(halfW - divW / 2, 0, divW, h);

      // Top sleek progress bar + 5 Golden Star Badges in both eyes
      const bw = Math.min(halfW * 0.56, 250), bh = 6, by = Math.max(14, h * 0.035);
      const starY = by + bh + Math.max(14, h * 0.032);
      const starR = Math.max(6, Math.min(10, box * 0.024));
      [0, halfW].forEach(ex => {
        const bx = ex + (halfW - bw) / 2;
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(bx, by, bw, bh);
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(bx, by, bw * prog, bh);
        for (let s = 0; s < 5; s++) {
          const sx = bx + (bw / 6) * (s + 1);
          drawStarShape(ctx, sx, starY, starR, s < starsEarned ? '#facc15' : 'rgba(255,255,255,0.24)');
        }
      });
    }


