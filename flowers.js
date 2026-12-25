/* =====================================================================
   Interactive Animated Hologram Flower Garden Engine
   Renders a huge lush bouquet/field of 68+ iridescent holographic flowers
   with swaying stems, bloom waves, chromatic shimmer, glowing stardust,
   3D tilt parallax, and tap-to-bloom interaction.
   ===================================================================== */

window.HologramGarden = (() => {
  const canvas = document.getElementById("hologram-canvas");
  const stage = document.getElementById("holo-stage");
  if (!canvas || !stage) return null;

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let dpr = 1;
  let running = false;
  let rafId = null;
  let time = 0;
  let paletteKey = "aurora";
  let pointerX = 0;
  let pointerY = 0;
  let targetPX = 0;
  let targetPY = 0;

  let flowers = [];
  let sparkles = [];
  let ripples = [];

  const PALETTES = {
    aurora: [
      { core: "#fff7ff", inner: "#ff99d6", outer: "#7afcff", rim: "#c792ff", stem: "#52e5c9" },
      { core: "#fffbe8", inner: "#c792ff", outer: "#6ee7ff", rim: "#ff8fb1", stem: "#58e8d8" },
      { core: "#ffffff", inner: "#7afcff", outer: "#b58cff", rim: "#ff9cc9", stem: "#68f0b8" },
    ],
    rose: [
      { core: "#fff8f9", inner: "#ff7aa2", outer: "#ffd1dc", rim: "#e0aaff", stem: "#6dd5b4" },
      { core: "#fff3e6", inner: "#ff9ebb", outer: "#ffb3c6", rim: "#ffe09e", stem: "#7fe0c3" },
      { core: "#ffffff", inner: "#ff5c8a", outer: "#f5c2ff", rim: "#ffd6e0", stem: "#59c9a5" },
    ],
    cyber: [
      { core: "#f0ffff", inner: "#7afcff", outer: "#5390d9", rim: "#c792ff", stem: "#48bfe3" },
      { core: "#e8f8ff", inner: "#80ffdb", outer: "#64dfdf", rim: "#9bf6ff", stem: "#56cfe1" },
      { core: "#ffffff", inner: "#b8c0ff", outer: "#72efdd", rim: "#ff99e5", stem: "#64dfdf" },
    ],
    gold: [
      { core: "#fffdf0", inner: "#ffe082", outer: "#ff9ebb", rim: "#7afcff", stem: "#8ce99a" },
      { core: "#ffffff", inner: "#ffd166", outer: "#ffcad4", rim: "#ffe8a3", stem: "#6ee7b7" },
      { core: "#fff9db", inner: "#ffad69", outer: "#ffd98e", rim: "#f3c4fb", stem: "#74c69d" },
    ],
  };

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createFlower(opts = {}) {
    const depth = opts.depth ?? Math.random(); // 0 = back, 1 = front
    const types = ["rose", "lotus", "cosmos", "tulip"];
    const type = opts.type || types[Math.floor(Math.random() * types.length)];
    const xNorm = opts.xNorm ?? rand(0.04, 0.96);
    const baseYNorm = opts.baseYNorm ?? 0.98 + rand(-0.02, 0.08);
    const stemHeightNorm = opts.stemHeightNorm ?? (0.24 + depth * 0.42 + rand(-0.06, 0.09));
    const size = opts.size ?? (18 + depth * 32 + rand(-4, 12));
    return {
      xNorm,
      baseYNorm,
      stemHeightNorm,
      size,
      depth,
      type,
      colorIdx: Math.floor(Math.random() * 3),
      petalCount: type === "rose" ? 10 : type === "lotus" ? 8 : type === "cosmos" ? 8 : 5,
      swayAmp: rand(5, 16) * (0.5 + depth * 0.7),
      swaySpeed: rand(0.75, 1.4),
      swayPhase: rand(0, Math.PI * 2),
      spinSpeed: rand(-0.18, 0.18),
      rotation: rand(0, Math.PI * 2),
      curve: rand(-48, 48),
      bloom: opts.instant ? 1 : 0,
      bloomDelay: opts.delay ?? rand(0, 1.2),
      pulsePhase: rand(0, Math.PI * 2),
    };
  }

  function generateGarden() {
    flowers = [];
    // Huge bouquet/field: 70 holographic flowers across 3 depth layers
    // Back lush mist layer
    for (let i = 0; i < 26; i++) {
      flowers.push(
        createFlower({
          depth: rand(0.05, 0.35),
          xNorm: 0.04 + (i / 25) * 0.92 + rand(-0.025, 0.025),
          stemHeightNorm: rand(0.28, 0.62),
          size: rand(16, 28),
          delay: rand(0, 1.0),
        })
      );
    }
    // Mid dense layer
    for (let i = 0; i < 24; i++) {
      flowers.push(
        createFlower({
          depth: rand(0.38, 0.72),
          xNorm: 0.06 + (i / 23) * 0.88 + rand(-0.03, 0.03),
          stemHeightNorm: rand(0.22, 0.52),
          size: rand(24, 42),
          delay: rand(0.15, 1.3),
        })
      );
    }
    // Hero foreground bouquet cluster (centered-wide)
    for (let i = 0; i < 20; i++) {
      const spread = (i / 19) * 2 - 1; // -1..1
      flowers.push(
        createFlower({
          depth: rand(0.74, 1.0),
          xNorm: 0.5 + spread * 0.4 + rand(-0.03, 0.03),
          stemHeightNorm: 0.48 - Math.abs(spread) * 0.16 + rand(-0.05, 0.07),
          size: rand(36, 56),
          type: i % 3 === 0 ? "rose" : i % 3 === 1 ? "lotus" : "cosmos",
          delay: rand(0.1, 1.1),
        })
      );
    }

    flowers.sort((a, b) => a.depth - b.depth);

    sparkles = Array.from({ length: 110 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: rand(0.8, 2.8),
      vy: rand(0.00025, 0.00095),
      phase: rand(0, Math.PI * 2),
      hueOffset: rand(0, 1),
    }));
  }

  function triggerBloomWave() {
    for (const f of flowers) {
      f.bloom = 0.05;
      f.bloomDelay = Math.abs(f.xNorm - 0.5) * 1.1 + rand(0, 0.25);
    }
    ripples.push({ x: width / 2, y: height * 0.62, r: 10, maxR: Math.max(width, height) * 0.65, alpha: 0.7 });
  }

  function spawnAt(x, y) {
    const xNorm = Math.max(0.04, Math.min(0.96, x / width));
    const stemHeightNorm = Math.max(0.14, Math.min(0.82, 1 - y / height));
    const f = createFlower({
      depth: rand(0.7, 1.0),
      xNorm,
      baseYNorm: 1.01,
      stemHeightNorm,
      size: rand(36, 62),
      delay: 0,
      instant: false,
    });
    flowers.push(f);
    if (flowers.length > 105) flowers.shift();
    flowers.sort((a, b) => a.depth - b.depth);

    ripples.push({ x, y, r: 6, maxR: 130, alpha: 0.9 });
    for (let i = 0; i < 12; i++) {
      sparkles.push({
        x: x / width + rand(-0.02, 0.02),
        y: y / height + rand(-0.02, 0.02),
        r: rand(1.4, 3.6),
        vy: rand(0.0008, 0.0022),
        phase: rand(0, Math.PI * 2),
        hueOffset: rand(0, 1),
      });
    }
    if (sparkles.length > 200) sparkles.splice(0, sparkles.length - 200);
  }

  function drawPetal(rx, ry, colorA, colorB, alpha) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-rx, -ry * 0.35, -rx * 0.85, -ry * 0.95, 0, -ry);
    ctx.bezierCurveTo(rx * 0.85, -ry * 0.95, rx, -ry * 0.35, 0, 0);
    ctx.closePath();

    const grad = ctx.createLinearGradient(0, 0, 0, -ry);
    grad.addColorStop(0, colorA);
    grad.addColorStop(1, colorB);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = grad;
    ctx.fill();

    // Glowing holographic vein & edge
    ctx.globalAlpha = Math.min(1, alpha + 0.25);
    ctx.strokeStyle = colorB;
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, -ry * 0.08);
    ctx.lineTo(0, -ry * 0.78);
    ctx.globalAlpha = alpha * 0.6;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 0.75;
    ctx.stroke();
  }

  function drawFlowerHead(f, x, y, p, bloom) {
    const pulse = 1 + Math.sin(time * 2.1 + f.pulsePhase) * 0.045;
    const s = f.size * bloom * pulse;
    if (s < 1) return;

    ctx.save();
    ctx.translate(x, y);
    ctx.globalCompositeOperation = "screen";

    // Holographic outer aura ring
    const halo = ctx.createRadialGradient(0, 0, s * 0.05, 0, 0, s * 1.45);
    halo.addColorStop(0, p.inner + "99");
    halo.addColorStop(0.5, p.outer + "33");
    halo.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, s * 1.45, 0, Math.PI * 2);
    ctx.fill();

    // Subtle holographic chromatic ghosting offset
    ctx.save();
    ctx.translate(Math.sin(time * 1.7 + f.pulsePhase) * 2.2, Math.cos(time * 1.5 + f.pulsePhase) * 1.5);
    ctx.rotate(f.rotation + time * f.spinSpeed * 0.5);
    for (let i = 0; i < f.petalCount; i++) {
      ctx.save();
      ctx.rotate((Math.PI * 2 * i) / f.petalCount);
      drawPetal(s * 0.34, s * 0.98, p.rim, p.outer, 0.16);
      ctx.restore();
    }
    ctx.restore();

    // Main petals
    ctx.rotate(f.rotation + time * f.spinSpeed);
    if (f.type === "rose") {
      // Layered swirling rose petals
      for (let layer = 0; layer < 2; layer++) {
        const count = layer === 0 ? 7 : 6;
        const scale = layer === 0 ? 1 : 0.66;
        ctx.save();
        ctx.rotate(layer * 0.45);
        for (let i = 0; i < count; i++) {
          ctx.save();
          ctx.rotate((Math.PI * 2 * i) / count);
          drawPetal(s * 0.46 * scale, s * 0.92 * scale, p.inner, p.outer, layer === 0 ? 0.42 : 0.58);
          ctx.restore();
        }
        ctx.restore();
      }
    } else if (f.type === "tulip") {
      for (let i = -2; i <= 2; i++) {
        ctx.save();
        ctx.rotate(i * 0.28);
        drawPetal(s * 0.34, s * 0.95, p.inner, p.rim, 0.48);
        ctx.restore();
      }
    } else if (f.type === "lotus") {
      for (let i = 0; i < 8; i++) {
        ctx.save();
        ctx.rotate((Math.PI * 2 * i) / 8);
        drawPetal(s * 0.32, s * 1.05, p.outer, p.inner, 0.42);
        ctx.restore();
      }
      ctx.save();
      ctx.rotate(Math.PI / 8);
      for (let i = 0; i < 8; i++) {
        ctx.save();
        ctx.rotate((Math.PI * 2 * i) / 8);
        drawPetal(s * 0.22, s * 0.68, p.core, p.rim, 0.55);
        ctx.restore();
      }
      ctx.restore();
    } else {
      // Cosmos / starlight blossom
      for (let i = 0; i < 8; i++) {
        ctx.save();
        ctx.rotate((Math.PI * 2 * i) / 8);
        drawPetal(s * 0.28, s * 1.0, p.inner, p.outer, 0.45);
        ctx.restore();
      }
    }

    // Glowing luminous center
    const coreGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 0.28);
    coreGrad.addColorStop(0, "#ffffff");
    coreGrad.addColorStop(0.55, p.core);
    coreGrad.addColorStop(1, p.rim + "00");
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.28, 0, Math.PI * 2);
    ctx.fill();

    // Orbiting energy ring around hero blossoms
    if (f.depth > 0.72) {
      ctx.globalAlpha = 0.28 + Math.sin(time * 2.5 + f.pulsePhase) * 0.14;
      ctx.strokeStyle = p.outer;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 0.9, s * 0.34, time * 0.35 + f.pulsePhase, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawHologramGrid() {
    ctx.save();
    const horizon = height * 0.72;
    const g = ctx.createLinearGradient(0, horizon, 0, height);
    g.addColorStop(0, "rgba(122, 252, 255, 0)");
    g.addColorStop(0.45, "rgba(122, 252, 255, 0.08)");
    g.addColorStop(1, "rgba(199, 146, 255, 0.18)");
    ctx.fillStyle = g;
    ctx.fillRect(0, horizon, width, height - horizon);

    // Perspective lines
    ctx.strokeStyle = "rgba(122, 252, 255, 0.14)";
    ctx.lineWidth = 1;
    const cx = width * 0.5 + pointerX * 26;
    for (let i = -9; i <= 9; i++) {
      ctx.beginPath();
      ctx.moveTo(cx + i * 28, horizon);
      ctx.lineTo(cx + i * 165, height + 20);
      ctx.stroke();
    }
    for (let j = 0; j < 6; j++) {
      const t = ((j / 6) + (time * 0.12) % (1 / 6));
      const y = horizon + Math.pow(t, 1.8) * (height - horizon);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function frame() {
    if (!running) return;
    time += 0.016;
    pointerX += (targetPX - pointerX) * 0.06;
    pointerY += (targetPY - pointerY) * 0.06;

    // Clear with soft trailing cosmic gradient
    const bg = ctx.createRadialGradient(
      width * 0.5, height * 0.65, 20,
      width * 0.5, height * 0.5, Math.max(width, height) * 0.78
    );
    bg.addColorStop(0, "#241447");
    bg.addColorStop(0.48, "#0f0922");
    bg.addColorStop(1, "#05030e");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    drawHologramGrid();

    const pal = PALETTES[paletteKey];

    // Flowers
    for (const f of flowers) {
      if (f.bloomDelay > 0) {
        f.bloomDelay = Math.max(0, f.bloomDelay - 0.016);
      } else {
        f.bloom = Math.min(1, f.bloom + 0.022);
      }
      const easeBloom = 1 - Math.pow(1 - f.bloom, 3);
      const p = pal[f.colorIdx % pal.length];

      const parX = pointerX * (f.depth * 32 - 10);
      const parY = pointerY * (f.depth * 14 - 4);
      const bx = f.xNorm * width + parX * 0.35;
      const by = f.baseYNorm * height;

      const sway = Math.sin(time * f.swaySpeed + f.swayPhase) * f.swayAmp;
      const tx = bx + sway + f.curve * 0.3 + parX;
      const ty = by - f.stemHeightNorm * height * (0.35 + 0.65 * easeBloom) + parY;

      const cpx = (bx + tx) / 2 + f.curve * 0.5;
      const cpy = (by + ty) / 2 + 12;

      // Glowing stem
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const stemGrad = ctx.createLinearGradient(bx, by, tx, ty);
      stemGrad.addColorStop(0, "rgba(60, 200, 170, 0.08)");
      stemGrad.addColorStop(0.5, p.stem + "88");
      stemGrad.addColorStop(1, p.outer + "cc");
      ctx.strokeStyle = stemGrad;
      ctx.lineWidth = 1.2 + f.depth * 2.1;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.quadraticCurveTo(cpx, cpy, tx, ty);
      ctx.stroke();

      // Tiny glowing leaves
      const lx = (bx + cpx + tx) / 3;
      const ly = (by + cpy + ty) / 3;
      ctx.fillStyle = p.stem + "55";
      ctx.beginPath();
      ctx.ellipse(lx - 10, ly + 8, 11 * (0.5 + f.depth * 0.5), 4.5, -0.55, 0, Math.PI * 2);
      ctx.ellipse(lx + 10, ly - 4, 10 * (0.5 + f.depth * 0.5), 4, 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      drawFlowerHead(f, tx, ty, p, easeBloom);
    }

    // Floating holographic pollen / stardust
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    for (const sp of sparkles) {
      sp.y -= sp.vy;
      sp.phase += 0.04;
      if (sp.y < -0.02) {
        sp.y = 1.02;
        sp.x = Math.random();
      }
      const sx = sp.x * width + Math.sin(sp.phase) * 8;
      const sy = sp.y * height;
      const a = 0.25 + 0.65 * Math.abs(Math.sin(sp.phase));
      const p = pal[Math.floor(sp.hueOffset * pal.length) % pal.length];
      ctx.fillStyle = p.outer;
      ctx.globalAlpha = a;
      ctx.beginPath();
      ctx.arc(sx, sy, sp.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Tap ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += 3.2;
      rp.alpha *= 0.96;
      if (rp.alpha < 0.02 || rp.r > rp.maxR) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.strokeStyle = pal[0].outer;
      ctx.globalAlpha = rp.alpha;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    rafId = requestAnimationFrame(frame);
  }

  function bindControls() {
    window.addEventListener("resize", () => {
      if (running) resize();
    });

    stage.addEventListener("pointermove", (e) => {
      const rect = stage.getBoundingClientRect();
      targetPX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetPY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    });

    canvas.addEventListener("click", (e) => {
      const rect = canvas.getBoundingClientRect();
      spawnAt(e.clientX - rect.left, e.clientY - rect.top);
    });

    document.querySelectorAll(".holo-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll(".holo-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        paletteKey = chip.dataset.palette;
      });
    });

    document.getElementById("bloom-wave-btn").addEventListener("click", triggerBloomWave);
    document.getElementById("reset-flowers-btn").addEventListener("click", () => {
      generateGarden();
      triggerBloomWave();
    });
  }

  bindControls();

  function activate() {
    resize();
    if (flowers.length === 0) {
      generateGarden();
    }
    if (!running) {
      running = true;
      frame();
    }
  }

  return { activate, triggerBloomWave };
})();
