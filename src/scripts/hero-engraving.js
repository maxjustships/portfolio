// Hero portrait: a WASM-driven glyph field revealed by a pointer lens.
//
// The static line drawing stays the visible base layer. The canvas above it
// only shows inside a radial mask (the "lens"): the wasm module holds the cell
// field (glyph id + tier per cell) and, per frame, brightens cells near the
// cursor, turns the closest ones orange and swaps a few marks for a ×.
//
// Progressive enhancement: no DOM, no wasm, no JS -> the plain drawing remains.

const CHARS = [null, '\u00b7', ':', '+', '\u00d7', '-', '/', '|', '\\'];
const TIER_ALPHA = [0, 0.4, 0.72, 1, 1]; // 1..3 white tiers, 4 = hot (orange)

export async function initHeroEngraving() {
  const figure = document.querySelector('[data-engraving]');
  if (!figure) return;
  const canvas = figure.querySelector('canvas');
  if (!canvas) return;
  if (figure.getClientRects().length === 0) return; // hidden below lg
  if (!window.matchMedia('(pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  try {
    const [wasmRes, fieldRes] = await Promise.all([
      fetch('/wasm/engraving.wasm'),
      fetch('/assets/portrait-field.bin'),
    ]);
    if (!wasmRes.ok || !fieldRes.ok) throw new Error(`assets ${wasmRes.status}/${fieldRes.status}`);
    const raw = new Uint8Array(await fieldRes.arrayBuffer());
    const cols = raw[0];
    const rows = raw[1];
    const field = raw.subarray(2);
    if (cols < 8 || rows < 8 || field.length !== cols * rows) throw new Error('field size mismatch');
    const { instance } = await WebAssembly.instantiate(await wasmRes.arrayBuffer(), {});
    mount(instance.exports, field, cols, rows, canvas, figure);
  } catch (err) {
    console.warn('[engraving] off:', err);
  }
}

function mount(ex, field, cols, rows, canvas, fig) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  const LENS = 120; // lens radius in CSS px
  const ZOOM = 2; // marks inside the lens are drawn at 2x: an actual loupe

  let W = 0;
  let H = 0;
  let cw = 0; // cell size in CSS px
  let ch = 0;
  let acw = 0; // atlas cell size in px
  let ach = 0;
  let atlas = null;
  let view = null; // live view on wasm OUT bytes
  let base = null; // stable copy of the static field
  let lastBox = null;
  let raf = 0;
  let lastFrame = 0;
  let active = false;
  const pointer = { x: 0, y: 0 };

  const stage = canvas.parentElement || canvas;
  const baseCanvas = document.createElement('canvas');
  const bctx = baseCanvas.getContext('2d');

  function makeAtlas() {
    const k = 2;
    acw = Math.ceil(Math.max(6, cw * k));
    ach = Math.ceil(Math.max(8, ch * k));
    atlas = document.createElement('canvas');
    atlas.width = CHARS.length * acw;
    atlas.height = 4 * ach;
    const a = atlas.getContext('2d');
    a.textAlign = 'center';
    a.textBaseline = 'middle';
    a.font = `600 ${Math.round(ach * 0.82)}px ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace`;
    for (let g = 1; g < CHARS.length; g++) {
      for (let t = 1; t <= 4; t++) {
        a.fillStyle = t === 4 ? '#f97316' : `rgba(255,255,255,${TIER_ALPHA[t]})`;
        a.fillText(CHARS[g], (g + 0.5) * acw, (t - 0.5) * ach);
      }
    }
  }

  function drawCells(context, bytes, x0, y0, x1, y1) {
    for (let j = y0; j < y1; j++) {
      for (let i = x0; i < x1; i++) {
        const b = bytes[j * cols + i];
        if (!b) continue;
        const g = b & 15;
        const t = b >> 4;
        if (g < 1 || g >= CHARS.length || t < 1) continue;
        context.drawImage(atlas, g * acw, (t - 1) * ach, acw, ach, i * cw, j * ch, cw, ch);
      }
    }
  }

  // Inside the lens the field is magnified around the pointer: each cell is
  // drawn ZOOM times larger, so the marks read as crisp characters up close.
  function drawLens(px, py, b) {
    const sw = cw * ZOOM;
    const sh = ch * ZOOM;
    for (let j = b.y0; j < b.y1; j++) {
      for (let i = b.x0; i < b.x1; i++) {
        const byte = view[j * cols + i];
        if (!byte) continue;
        const g = byte & 15;
        const t = byte >> 4;
        if (g < 1 || g >= CHARS.length || t < 1) continue;
        ctx.drawImage(atlas, g * acw, (t - 1) * ach, acw, ach, px + (i * cw - px) * ZOOM, py + (j * ch - py) * ZOOM, sw, sh);
      }
    }
  }

  function layout() {
    const r = canvas.getBoundingClientRect();
    if (r.width < 40 || r.height < 40) return false;
    W = r.width;
    H = r.height;
    cw = W / cols;
    ch = H / rows;
    const pw = Math.max(1, Math.round(W * DPR));
    const ph = Math.max(1, Math.round(H * DPR));
    canvas.width = pw;
    canvas.height = ph;
    baseCanvas.width = pw;
    baseCanvas.height = ph;
    makeAtlas();

    ex.set_geom(cols, rows, ch / cw);
    const mem = new Uint8Array(ex.memory.buffer);
    mem.set(field, ex.base_ptr());
    ex.render(-1e6, -1e6, 0, 0);
    view = mem.subarray(ex.out_ptr(), ex.out_ptr() + cols * rows);
    base = view.slice();

    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    bctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    bctx.clearRect(0, 0, W, H);
    drawCells(bctx, base, 0, 0, cols, rows);
    drawCells(ctx, base, 0, 0, cols, rows);
    lastBox = null;
    return true;
  }

  function restoreBox(b) {
    ctx.drawImage(
      baseCanvas,
      Math.floor(b.x0 * cw * DPR),
      Math.floor(b.y0 * ch * DPR),
      Math.ceil((b.x1 - b.x0) * cw * DPR),
      Math.ceil((b.y1 - b.y0) * ch * DPR),
      b.x0 * cw,
      b.y0 * ch,
      (b.x1 - b.x0) * cw,
      (b.y1 - b.y0) * ch,
    );
  }

  function frame(now) {
    raf = 0;
    if (!active) return;
    if (now - lastFrame < 30) {
      raf = requestAnimationFrame(frame);
      return;
    }
    lastFrame = now;
    ex.render(pointer.x / cw, pointer.y / ch, LENS / cw / ZOOM, now | 0);
    if (lastBox) restoreBox(lastBox);
    // field-space box whose zoomed image covers the lens (plus a margin)
    const rx = LENS / cw / ZOOM + 2;
    const ry = LENS / ch / ZOOM + 2;
    const cx = pointer.x / cw;
    const cy = pointer.y / ch;
    const b = {
      x0: Math.max(0, Math.floor(cx - rx)),
      x1: Math.min(cols, Math.ceil(cx + rx)),
      y0: Math.max(0, Math.floor(cy - ry)),
      y1: Math.min(rows, Math.ceil(cy + ry)),
    };
    restoreBox(b);
    // opaque disc under the glyphs: inside the lens the line drawing gives way
    // to the glyph field (the CSS mask fades the canvas at the rim)
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(pointer.x, pointer.y, LENS, 0, Math.PI * 2);
    ctx.fill();
    drawLens(pointer.x, pointer.y, b);
    lastBox = b;
    raf = requestAnimationFrame(frame);
  }

  function deactivate() {
    active = false;
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
    if (lastBox) {
      restoreBox(lastBox);
      lastBox = null;
    }
    stage.style.setProperty('--lens-r', '0px');
    stage.classList.remove('is-lensing');
  }

  function sweep() {
    if (active) return;
    let t0 = -1;
    const dur = 1500;
    stage.style.setProperty('--lens-x', W * 0.5 + 'px');
    stage.style.setProperty('--lens-r', LENS + 'px');
    stage.classList.add('is-lensing');
    const step = (now) => {
      if (active) return;
      if (t0 < 0) t0 = now;
      const t = Math.min(1, (now - t0) / dur);
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      stage.style.setProperty('--lens-y', e * (H + 2 * LENS) - LENS + 'px');
      if (t < 1) requestAnimationFrame(step);
      else {
        stage.style.setProperty('--lens-r', '0px');
        stage.classList.remove('is-lensing');
      }
    };
    requestAnimationFrame(step);
  }

  fig.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    if (x < -10 || y < -10 || x > r.width + 10 || y > r.height + 10) {
      if (active) deactivate();
      return;
    }
    pointer.x = Math.max(0, Math.min(W, x));
    pointer.y = Math.max(0, Math.min(H, y));
    stage.style.setProperty('--lens-x', pointer.x + 'px');
    stage.style.setProperty('--lens-y', pointer.y + 'px');
    if (!active) {
      active = true;
      stage.classList.add('is-lensing');
      stage.style.setProperty('--lens-r', LENS + 'px');
      if (!raf) raf = requestAnimationFrame(frame);
    }
  });
  fig.addEventListener('pointerleave', () => {
    if (active) deactivate();
  });
  fig.addEventListener('pointercancel', () => {
    if (active) deactivate();
  });

  if (!layout()) return;
  canvas.classList.add('is-live');

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (active) deactivate();
      layout();
    }, 150);
  });

  requestAnimationFrame(() => sweep());
}
