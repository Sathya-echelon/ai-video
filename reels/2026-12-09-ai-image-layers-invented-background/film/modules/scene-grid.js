const { seg, eo, ei, eio, eob, lerp } = kit;
const KEYS = [
  { t: 0, cx: 1720, cy: 960, z: 1.05, r: 4 },
  { t: 0.4, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.4, cx: 540, cy: 965, z: 1.04, r: 0 },
  { t: 5.0, from: 4.6, cx: 540, cy: 860, z: 1.9, r: 2, ease: kit.ei },
];
const S = 62, I0 = 5, I1 = 7, J0 = 2, J1 = 10;
kit.scene('grid', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:300px;gap:16px"><span class="sub gr-k">A flat image is</span><span class="tape pk gr-tp" style="font-size:84px">One grid</span></div>' +
      UI.grid('gr-gd', 168, 540, 12, 12, S, 7) +
      UI.img(kit, 'magnifier.webp', 'gr-mg', 'left:760px;top:700px;width:220px') +
      '<div class="stamp solid gr-st" style="left:390px;top:800px;font-size:60px;transform-origin:50% 50%">No data</div>' +
      '<div class="words" style="left:120px;top:1360px;gap:4px"><span class="line gr-h1" style="font-size:120px">Never</span><span class="line pink gr-h2" style="font-size:120px">recorded</span></div>',
      2400, '', 'dark', UI.ghost('Pixels', -60, 1380, 420));
    const q = this.v.q, gd = q('.gr-gd');
    this.lift = [];
    for (const c of gd.querySelectorAll('i')) {
      const i = +c.dataset.i, j = +c.dataset.j;
      if (i >= I0 && i < I1 && j >= J0 && j < J1) {
        const hole = document.createElement('i');
        hole.style.cssText = c.style.cssText; hole.style.background = '#111';
        gd.insertBefore(hole, gd.firstChild);
        c.style.background = j === J0 ? 'var(--main)' : j === J0 + 1 ? '#3a3a3a' : (j === 5 || j === 6) ? '#fffaf4' : 'var(--accent)';
        this.lift.push({ s: c.style, d: (j - J0) * 0.03 + (i - I0) * 0.05 });
      }
    }
    this.gd = gd.style; this.k = q('.gr-k').style; this.tp = q('.gr-tp').style; this.mg = q('.gr-mg').style; this.st = q('.gr-st').style;
    this.h1 = UI.letters(q('.gr-h1'), 41, 2.2, 0.3); this.h2 = UI.letters(q('.gr-h2'), 42, 2.5, 0.36);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.2, 0.45));
    UI.slam(this.tp, t, 0.5, 0.22, -2, 1.5);
    UI.card(this.gd, t, 0.15, 99, 1, 180);
    UI.pop(this.mg, t, 0.9, 8, 240);
    for (const L of this.lift) { const p = ei(seg(t, 1.3 + L.d, 1.8 + L.d)); L.s.transform = 'translateY(' + (-700 * p).toFixed(1) + 'px)'; L.s.opacity = (1 - seg(t, 1.6 + L.d, 1.8 + L.d)).toFixed(3); }
    UI.reveal(this.h1, t); UI.reveal(this.h2, t);
    UI.slam(this.st, t, 3.1, 0.22, -10, 1.7);
    UI.punch(this.v.roll, t, [0.5, 3.1], 0.045);
  },
});
