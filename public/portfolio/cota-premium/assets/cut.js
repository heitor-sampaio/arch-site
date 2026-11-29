// Live cut of the isometric house. A vertical blade at (axis) = c removes everything in front
// of it; solids the blade passes through show their cut face filled, the way a
// section reads on a drawing sheet. The 3D data comes from house.model_data() in Python,
// so this file only clips and projects. Pure functions are exported for Node tests.
(function (root) {
  const COS = Math.cos(Math.PI / 6);
  const SIN = 0.5;
  const r1 = (v) => Math.round(v * 10) / 10;

  function projector(scale) {
    return ([x, y, z]) => [r1((x - y) * COS * scale), r1(((x + y) * SIN - z) * scale)];
  }

  // axis 0 cuts across x, axis 1 across y; "behind the blade" means coordinate <= c.
  const at = (a, b, c, axis) => {
    const t = (c - a[axis]) / (b[axis] - a[axis]);
    return a.map((v, i) => (i === axis ? c : v + (b[i] - v) * t));
  };

  function clipSegment(a, b, c, axis = 0) {
    if (a[axis] <= c && b[axis] <= c) return [a, b];
    if (a[axis] > c && b[axis] > c) return null;
    return a[axis] <= c ? [a, at(a, b, c, axis)] : [at(a, b, c, axis), b];
  }

  // Sutherland–Hodgman against a single plane.
  function clipPolygon(points, c, axis = 0) {
    const out = [];
    points.forEach((cur, i) => {
      const prev = points[(i + points.length - 1) % points.length];
      const curIn = cur[axis] <= c;
      const prevIn = prev[axis] <= c;
      if (curIn !== prevIn) out.push(at(prev, cur, c, axis));
      if (curIn) out.push(cur);
    });
    return out;
  }

  const pts = (points, proj) => points.map((p) => proj(p).join(',')).join(' ');

  function renderLine(item, c, proj, axis) {
    let html = '';
    for (let i = 1; i < item.pts.length; i += 1) {
      const seg = clipSegment(item.pts[i - 1], item.pts[i], c, axis);
      if (seg) html += `<path class="${item.cls}" d="M${proj(seg[0]).join(',')} L${proj(seg[1]).join(',')}"/>`;
    }
    return html;
  }

  // A box keeps its three visible faces; the face lying on the blade is the cut one.
  function renderBox(item, c, proj, axis) {
    const b = item.box.slice();
    if (b[axis] >= c) return '';
    const cut = b[axis + 3] > c ? ' cut-face' : '';
    b[axis + 3] = Math.min(b[axis + 3], c);
    const [x0, y0, z0, x1, y1, z1] = b;
    const face = (cls, points) => `<polygon class="${item.cls} ${cls}" points="${pts(points, proj)}"/>`;
    return face(`side-a${axis === 1 ? cut : ''}`, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]])
      + face(`side-b${axis === 0 ? cut : ''}`, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]])
      + face('side-top', [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]);
  }

  function renderItem(item, c, proj, axis = 0) {
    if (item.kind === 'line') return renderLine(item, c, proj, axis);
    if (item.kind === 'box') return renderBox(item, c, proj, axis);
    if (item.kind === 'poly') {
      const clipped = clipPolygon(item.pts, c, axis);
      return clipped.length >= 3 ? `<polygon class="${item.cls}" points="${pts(clipped, proj)}"/>` : '';
    }
    if (item.kind === 'ring' && item.c[axis] <= c) {
      const [cx, cy] = proj(item.c);
      const unit = proj([1, 0, 0])[0] / COS; // the projector's scale
      return `<ellipse class="${item.cls}" cx="${cx}" cy="${cy}" rx="${r1(item.r * Math.SQRT2 * COS * unit)}" ry="${r1(item.r * Math.SQRT2 * SIN * unit)}"/>`;
    }
    return '';
  }

  function renderBlade(c, plane, proj, axis) {
    const [sA, sB, zA, zB] = plane; // span along the other horizontal axis, and height
    const point = (s, z) => (axis === 0 ? [c, s, z] : [s, c, z]);
    const corners = [point(sA, zA), point(sB, zA), point(sB, zB), point(sA, zB)];
    const [lx, ly] = proj(point(sA, zB));
    return `<polygon class="blade" points="${pts(corners, proj)}"/>`
      + `<circle class="blade-tag" cx="${lx}" cy="${ly}" r="11"/><text class="blade-tag-text" x="${lx}" y="${r1(ly + 4)}">A</text>`;
  }

  function render(data, c) {
    const proj = projector(data.scale);
    return data.items.map((item) => renderItem(item, c, proj, data.axis)).join('') + renderBlade(c, data.plane, proj, data.axis);
  }

  // Browser: wire a range input (0–100) to the blade position and redraw once per frame.
  function mount({ scene, range, data }) {
    const [from, to] = data.range;
    const toX = (value) => to - (to - from) * (value / 100);
    let frame = 0;
    let touched = false;
    const draw = () => {
      frame = 0;
      scene.innerHTML = render(data, toX(Number(range.value)));
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(draw); };
    range.addEventListener('input', () => { touched = true; request(); });
    draw();
    return {
      // One entrance: the blade slides in from outside the house to the middle.
      slideIn(target, duration) {
        const start = performance.now();
        const ease = (t) => 1 - Math.pow(1 - t, 4); // fast start, soft landing
        const step = (now) => {
          if (touched) return; // the reader took over
          const t = Math.min((now - start) / duration, 1);
          range.value = String(target * ease(t));
          draw();
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
    };
  }

  const api = { projector, clipSegment, clipPolygon, renderItem, render, mount };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.CotaCut = api;
})(this);
