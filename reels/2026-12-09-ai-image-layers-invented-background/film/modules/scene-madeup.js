const { seg, eo, ei, eio, eob, lerp } = kit;
// picks up inside the grid where the last scene zoomed in, and pulls out while the hole is painted shut
const KEYS = [
  { t: 0, cx: 540, cy: 860, z: 1.9, r: -2 },
  { t: 0.6, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 5.6, from: 0.6, cx: 540, cy: 970, z: 1.04, r: 0 },
  { t: 6.0, from: 5.6, cx: 1700, cy: 970, z: 1.06, r: 5, ease: kit.ei },
];
const S = 62, X0 = 168, Y0 = 540, I0 = 5, I1 = 7, J0 = 2, J1 = 10, A = 1.1, B = 4.1;
kit.scene('madeup', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:300px;gap:16px"><span class="sub mu-k">So the model has to</span></div>' +
      UI.grid('mu-gd', X0, Y0, 12, 12, S, 7) +
      UI.anim(kit, 'pen', 'mu-pen', 'left:0;top:0', 250) +
      '<div class="words" style="left:120px;top:1320px;gap:4px"><span class="line mu-h1" style="font-size:110px">Make</span><span class="line pink mu-h2" style="font-size:110px">it up</span></div>' +
      '<div class="words" style="left:120px;top:1530px"><span class="tag mu-tg">Guessed, not recovered</span></div>',
      2400, '', 'spot', UI.ghost('Guess', -60, 1380, 420));
    const q = this.v.q, gd = q('.mu-gd'), r = kit.rng(77);
    this.cells = [];
    for (const c of gd.querySelectorAll('i')) {
      const i = +c.dataset.i, j = +c.dataset.j;
      if (i >= I0 && i < I1 && j >= J0 && j < J1) { this.cells.push({ s: c.style, bg: c.style.background, x: X0 + i * S, y: Y0 + j * S, k: r() }); }
    }
    this.cells.sort((a, b) => a.k - b.k);
    this.cells.forEach((c, n) => { c.at = A + (B - A) * n / this.cells.length; });
    this.k = q('.mu-k').style; this.pen = q('.mu-pen').style; this.tg = q('.mu-tg').style;
    this.h1 = UI.letters(q('.mu-h1'), 51, 0.7, 0.3); this.h2 = UI.letters(q('.mu-h2'), 52, 0.95, 0.3);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.4, 0.7));
    UI.reveal(this.h1, t); UI.reveal(this.h2, t);
    let cur = this.cells[0];
    for (const c of this.cells) {
      const on = t >= c.at;
      if (on) cur = c;
      c.s.background = on ? c.bg : '#111';
      const f = seg(t, c.at, c.at + 0.5);
      c.s.boxShadow = on && f < 1 ? 'inset 0 0 0 ' + (5 * (1 - f)).toFixed(1) + 'px var(--main)' : 'none';
      c.s.transform = on ? 'scale(' + lerp(1.25, 1, eob(seg(t, c.at, c.at + 0.18), 1.6)) + ')' : 'none';
    }
    // the pen follows the cell being painted, its nib at the cell
    UI.frame(this.pen, t);
    const pin = eob(seg(t, 0.7, 1.05), 1.3), gone = ei(seg(t, 4.3, 4.7));
    this.pen.opacity = t >= 0.7 && gone < 1 ? 1 : 0;
    const px = (t < A ? this.cells[0].x : cur.x) - 44, py = (t < A ? this.cells[0].y : cur.y) - 169;
    this.pen.transform = 'translate(' + (px + 400 * (1 - pin) + 500 * gone).toFixed(1) + 'px,' + (py - 300 * gone + Math.sin(t * 9) * 5).toFixed(1) + 'px) rotate(' + (Math.sin(t * 6) * 3).toFixed(2) + 'deg)';
    UI.slam(this.tg, t, 4.5, 0.22, -2, 1.4);
    UI.punch(this.v.roll, t, [0.7, 4.5], 0.04);
  },
});
