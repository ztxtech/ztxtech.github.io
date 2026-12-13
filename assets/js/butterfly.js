(function () {
  "use strict";

  const art = document.querySelector(".masthead__brand");
  const canvas = document.getElementById("butterflies");
  if (!art || !canvas || !window.ResizeObserver) return;
  const context = canvas.getContext("2d");
  const emblem = art.querySelector("canvas").getContext("2d");
  const logo = art.querySelector("img");
  const motion = document.getElementById("motion-toggle");
  const dialogs = document.querySelectorAll("dialog");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!context || !emblem) return;

  const signature = "ztxtech";
  const glyphs = signature + "01+*=:./";
  const colors = ["#52459b", "#4856a2", "#37549b", "#27659d", "#1674a8", "#1b89ac", "#4f56c4"];
  const nightColors = ["#b296ff", "#a092ff", "#909fff", "#7dafff", "#75cbff", "#80d9ff", "#d1e8ff"];
  const atlas = document.createElement("canvas");
  const pointer = { inside: false, left: 0, top: 0, pulse: 0 };
  let wings = [];
  let dots = [];
  let width, height, span, tile, ratio, gutter;
  let hovering = false;
  let beat = 0;
  let paused = false;
  let frame = 0;
  let lastTime = 0;
  let elapsed = 0;

  function prepareType(size) {
    tile = Math.ceil(size * ratio * 1.5);
    atlas.width = glyphs.length * tile;
    atlas.height = colors.length * tile;
    const ink = atlas.getContext("2d");
    ink.font = `600 ${size * ratio}px Menlo, Consolas, monospace`;
    ink.textAlign = "center";
    ink.textBaseline = "middle";
    const palette = document.documentElement.dataset.theme === "dark" ? nightColors : colors;
    palette.forEach((color, row) => {
      ink.fillStyle = color;
      for (let column = 0; column < glyphs.length; column++) {
        ink.fillText(glyphs[column], (column + 0.5) * tile, (row + 0.5) * tile);
      }
    });
  }

  function sampleMark(columns, rows) {
    const mask = document.createElement("canvas");
    mask.width = columns;
    mask.height = rows;
    const sample = mask.getContext("2d");
    const markWidth = logo.naturalHeight * 352 / 254;
    sample.drawImage(logo, 0, 0, markWidth, logo.naturalHeight, 0, 0, columns, rows);
    const pixels = sample.getImageData(0, 0, columns, rows).data;
    const points = [];
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const index = (row * columns + column) * 4 + 3;
        if (pixels[index] < 95) continue;
        const across = (column + 0.5) / columns - 0.5;
        const down = (row + 0.5) / rows - 0.5;
        const rim = pixels[index] < 245 || pixels[index - 4] < 95 || pixels[index + 4] < 95 ||
          pixels[index - 4 * columns] < 95 || pixels[index + 4 * columns] < 95;
        const radius = Math.hypot(across, down * 0.72);
        const phase = Math.random() * Math.PI * 2;
        const tone = Math.round((across + 0.5) * 4.6 + Math.random() * 0.6);
        const signed = row % 5 === 2 && !rim;
        points.push({
          left: across, top: down * 0.72,
          offsetX: 0, offsetY: 0, speedX: 0, speedY: 0,
          phase, radius, tone, rim, dust: false,
          light: 0.5 + 0.5 * Math.random(),
          glyph: signed ? (column + row) % signature.length : Math.floor(Math.random() * glyphs.length)
        });
        if (radius > 0.23 && Math.random() < (rim ? 0.35 : 0.045)) {
          const scatter = Math.random() ** 2 * 0.18;
          const point = points[points.length - 1];
          points.push({
            ...point, dust: true, rim: false,
            left: point.left + Math.sign(across) * scatter,
            top: point.top + Math.sin(phase) * scatter
          });
        }
      }
    }
    return points;
  }

  function drawEmblem() {
    emblem.clearRect(0, 0, 96, 96);
    const dark = document.documentElement.dataset.theme === "dark";
    const flutter = 0.3 + Math.sin(beat) * 0.3;
    for (const point of dots) {
      const angle = flutter * Math.abs(point.left) * 2;
      const left = 48 + 90 * point.left * Math.cos(angle);
      const top = 49 + 90 * point.top - 15 * Math.sin(angle);
      const glow = Math.cos(beat - point.radius * 13);
      emblem.globalAlpha = 0.83 + 0.17 * glow;
      emblem.fillStyle = (dark ? nightColors : colors)[point.tone];
      emblem.beginPath();
      emblem.arc(left, top, 1.36 + glow * 0.27, 0, 2 * Math.PI);
      emblem.fill();
    }
  }

  function displace(point, left, top, seconds) {
    const deltaX = left - pointer.left;
    const deltaY = top - pointer.top;
    const distance = Math.max(1, Math.hypot(deltaX, deltaY));
    const reach = span * (0.14 + pointer.pulse * 0.09);
    const force = Math.max(0, 1 - distance / reach) ** 2 * point.light *
      (Number(pointer.inside) * 6 + pointer.pulse * 13) * span / distance;
    const damping = Math.exp(-10 * seconds);
    const twist = Math.sin(point.phase) * 0.65;
    point.speedX = (point.speedX + ((deltaX - twist * deltaY) * force - point.offsetX * 85) * seconds) * damping;
    point.speedY = (point.speedY + ((deltaY + twist * deltaX) * force - point.offsetY * 85) * seconds) * damping;
    point.offsetX += point.speedX * seconds;
    point.offsetY += point.speedY * seconds;
  }

  function drawWing(particles, index, seconds) {
    const small = width < 920;
    const arc = elapsed * (index ? 0.21 : 0.17) + (index ? 2.44 : -1.3);
    const inset = gutter * (0.5 + 0.088 * Math.cos(arc));
    const centerX = small ? width * (0.5 + 0.38 * Math.cos(arc)) : index ? width - inset : inset;
    const centerY = height * (0.53 + 0.265 * Math.sin(arc));
    const size = span * (index ? 0.84 : 1);
    const tilt = 0.31 * Math.sin(arc + 0.6);
    const cos = Math.cos(tilt);
    const sin = Math.sin(tilt);
    const sweep = (elapsed * 0.21 + 0.37 + index * 0.48) % 1;
    const flutter = 0.38 + 0.32 * Math.sin(elapsed * 2.45 + index * 2.6);
    const interacting = pointer.inside || pointer.pulse > 0;
    for (const point of particles) {
      const { radius, phase, dust } = point;
      const angle = flutter * radius * 2;
      const depth = Math.abs(point.left) * Math.sin(angle);
      const scale = size * (1 + depth * 0.3);
      const drift = dust ? span * 0.025 : 0;
      const localX = point.left * Math.cos(angle) * scale;
      const localY = point.top * scale - depth * size * 0.22;
      const left = centerX + localX * cos - localY * sin + drift * Math.cos(phase + elapsed);
      const top = centerY + localX * sin + localY * cos + drift * Math.sin(phase + elapsed);
      if (interacting || Math.abs(point.offsetX) + Math.abs(point.offsetY) > 0.02 ||
          Math.abs(point.speedX) + Math.abs(point.speedY) > 0.2) {
        displace(point, left, top, seconds);
      }
      const glint = Math.max(0, 1 - Math.abs(radius - sweep) * 18);
      const shimmer = Math.sin(phase + elapsed * 2.4);
      const band = Math.sin(72 * radius - elapsed * 1.5 + point.top * 8);
      const lit = point.light + 0.17 * shimmer + 0.14 * band;
      const color = glint > 0.74 || (point.rim && lit > 0.9) ? 6 : point.tone;
      const glyph = (point.glyph + Math.floor(glint * 4)) % glyphs.length;
      const distance = Math.min(left, width - left);
      const edge = Math.max(0, Math.min(1, (gutter + 22 - distance) / 74));
      const opacity = small ? 0.06 + edge * 0.08 : 0.03 + edge * 0.4;
      context.globalAlpha = Math.min(1, (point.rim ? 0.96 : lit) + glint * 0.48) * opacity * (dust ? 0.5 : 1);
      context.drawImage(atlas, glyph * tile, color * tile, tile, tile,
        Math.round((left + point.offsetX) * ratio - tile / 2),
        Math.round((top + point.offsetY) * ratio - tile / 2), tile, tile);
    }
  }

  function draw(seconds) {
    context.clearRect(0, 0, canvas.width, canvas.height);
    wings.forEach((points, index) => drawWing(points, index, seconds));
    beat += seconds * (hovering ? 7 : 2);
    drawEmblem();
    pointer.pulse = Math.max(0, pointer.pulse - seconds * 3.8);
  }

  function animate(now) {
    if (!lastTime || now - lastTime >= (pointer.inside || hovering || pointer.pulse ? 15 : 31)) {
      const seconds = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0;
      lastTime = now;
      elapsed += seconds;
      draw(seconds);
    }
    frame = requestAnimationFrame(animate);
  }

  function syncMotion() {
    cancelAnimationFrame(frame);
    lastTime = 0;
    motion.hidden = reduced.matches || !wings.length;
    motion.classList.toggle("is-paused", paused);
    motion.setAttribute("aria-label", paused ? "Play animation" : "Pause animation");
    if (!paused && !motion.hidden && !document.hidden && !document.querySelector("dialog[open]")) {
      frame = requestAnimationFrame(animate);
    }
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    gutter = (width - document.getElementById("main").clientWidth) / 2;
    span = Math.min(height * 0.45, width < 920 ? Math.min(200, width * 0.52) : Math.max(155, Math.min(305, gutter * 0.79)));
    const columns = Math.max(30, Math.round(span / 5));
    const rows = Math.round(columns * 0.48);
    prepareType(span / columns * 1.57);
    wings = [sampleMark(columns, rows)];
    if (width >= 920) wings.push(sampleMark(columns, rows));
    if (!wings[0].length) return;
    draw(0);
    art.classList.add("is-ready");
    syncMotion();
  }

  function track(event) {
    pointer.left = event.clientX;
    pointer.top = event.clientY;
    pointer.inside = width < 920 || Math.min(pointer.left, width - pointer.left) < gutter + 60;
  }

  function release() {
    pointer.inside = false;
  }

  function start() {
    dots = sampleMark(25, 18).filter(point => !point.dust);
    new ResizeObserver(resize).observe(canvas);
    const modalObserver = new MutationObserver(syncMotion);
    dialogs.forEach(dialog => modalObserver.observe(dialog, { attributes: true, attributeFilter: ["open"] }));
    new MutationObserver(() => {
      if (!wings.length) return;
      prepareType(span / Math.max(30, Math.round(span / 5)) * 1.57);
      draw(0);
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    art.addEventListener("pointerenter", () => { hovering = true; });
    art.addEventListener("pointerleave", () => { hovering = false; });
    document.addEventListener("pointermove", track);
    document.addEventListener("pointerdown", (event) => {
      track(event);
      pointer.pulse = 1;
    });
    document.addEventListener("pointerleave", release);
    document.addEventListener("pointercancel", release);
    document.addEventListener("pointerup", (event) => {
      if (event.pointerType !== "mouse") release();
    });
    motion.addEventListener("click", () => {
      paused = !paused;
      syncMotion();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) release();
      syncMotion();
    });
    reduced.addEventListener("change", () => {
      release();
      pointer.pulse = 0;
      resize();
    });
  }

  if (logo.complete && logo.naturalWidth) start();
  else logo.addEventListener("load", start, { once: true });
})();
