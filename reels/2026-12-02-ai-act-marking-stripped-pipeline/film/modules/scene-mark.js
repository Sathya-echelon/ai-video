const { seg, eo, ei, eio, eob, lerp } = kit;
// part A (cy 940) the pattern pressed into the pixels; part B (cy 1980) three copies, pattern intact
const KEYS = [
  { t: 0, cx: 540, cy: 2300, z: 1.08, r: -3 },
  { t: 0.45, from: 0, cx: 540, cy: 940, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.3, from: 0.52, cx: 540, cy: 950, z: 1.04, r: 0 },
  { t: 4.95, from: 4.3, cx: 540, cy: 1980, z: 1.0, r: 1 },
  { t: 8.5, from: 5.05, cx: 540, cy: 1992, z: 1.03, r: 0 },
  { t: 9.0, from: 8.5, cx: 1700, cy: 1992, z: 1.06, r: 5, ease: kit.ei },
];
const GRID = (cls, cols, rows, s) => {
  let h = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) h += '<div class="ac-px ' + cls + '" data-i="' + (c + r * 3) + '" style="left:' + (c * s) + 'px;top:' + (r * s) + 'px;width:' + (s - 4) + 'px;height:' + (s - 4) + 'px"></div>';
  return h;
};
kit.scene('mark', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="mk-A" style="position:absolute;left:0;top:0;width:1080px;height:3300px">' +
      '<div class="words" style="left:120px;top:318px;width:900px;align-items:flex-start;gap:4px">' +
        '<span class="sub mk-k">A watermark is different</span>' +
        '<span class="line m mk-h1">Inside</span>' +
        '<span class="line s pink mk-h2">the pixels</span>' +
      '</div>' +
      '<div class="mk-g" style="position:absolute;left:180px;top:706px;width:664px;height:532px">' + GRID('mk-c', 10, 8, 66) + '</div>' +
      UI.anim(kit, 'crackloupe', 'mk-lp', 'left:664px;top:1052px', 340) +
      '<div class="words" style="left:180px;top:1282px;width:640px;align-items:flex-start"><span class="tag mk-tg">A statistical pattern</span></div>' +
      '</div>' +
      '<div class="words" style="left:120px;top:1358px;width:920px;align-items:flex-start;gap:4px">' +
        '<span class="sub mk-k2">Screenshot it. Compress it.</span>' +
        '<span class="line s mk-h3">Still there</span>' +
      '</div>' +
      '<div class="ac-mini mk-m0" style="left:140px;top:1620px;width:250px;height:200px">' + GRID('mk-d0', 5, 4, 50) + '</div>' +
      '<div class="ac-mini mk-m1" style="left:416px;top:1620px;width:250px;height:200px">' + GRID('mk-d1', 5, 4, 50) + '</div>' +
      '<div class="ac-mini mk-m2" style="left:692px;top:1620px;width:250px;height:200px">' + GRID('mk-d2', 5, 4, 50) + '</div>' +
      '<div class="words" style="left:140px;top:1856px;width:260px;align-items:flex-start"><span class="node mk-l0" style="font-size:28px">Screenshot</span></div>' +
      '<div class="words" style="left:416px;top:1856px;width:260px;align-items:flex-start"><span class="node ac-nb mk-l1" style="font-size:28px">Crop</span></div>' +
      '<div class="words" style="left:692px;top:1856px;width:260px;align-items:flex-start"><span class="node ac-np mk-l2" style="font-size:28px">Compress</span></div>' +
      '<div class="words" style="left:140px;top:2062px;width:860px;align-items:flex-start"><span class="stamp mk-s" style="position:relative;font-size:60px;transform-origin:0 50%">The mark is the image</span></div>',
      3300, '', 'spot', UI.ghost('Inside', -70, 1200, 470));
    const q = this.v.q;
    this.A = q('.mk-A').style;
    this.k = q('.mk-k').style; this.h1 = q('.mk-h1'); this.h2 = q('.mk-h2');
    this.g = q('.mk-g').style; this.lp = q('.mk-lp').style; this.tg = q('.mk-tg').style;
    this.k2 = q('.mk-k2').style; this.h3 = q('.mk-h3');
    this.cells = [...kit.stage.querySelectorAll('.mk-c')].map((e, i) => ({ s: e.style, c: i % 10, r: Math.floor(i / 10) }));
    this.minis = [0, 1, 2].map(i => q('.mk-m' + i).style);
    this.mcells = [0, 1, 2].map(i => [...kit.stage.querySelectorAll('.mk-d' + i)].map((e, j) => ({ s: e.style, c: j % 5, r: Math.floor(j / 5) })));
    this.labels = [0, 1, 2].map(i => q('.mk-l' + i).style);
    this.s = q('.mk-s').style;
    this.l1 = UI.letters(this.h1, 61, 0.48, 0.3);
    this.l2 = UI.letters(this.h2, 62, 0.76, 0.32);
    this.l3 = UI.letters(this.h3, 63, 5.1, 0.32);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.A.opacity = (1 - seg(t, 4.2, 4.55)).toFixed(3);
    UI.frame(this.lp, t);
    this.k.opacity = eo(seg(t, 0.2, 0.5));
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    const g = seg(t, 1.15, 1.5);
    this.g.opacity = g.toFixed(3);
    this.g.transform = 'scale(' + lerp(0.86, 1, eob(g, 1.3)).toFixed(3) + ')';
    // the pattern travels through the pixel values
    const live = seg(t, 1.7, 2.3);
    for (const c of this.cells) {
      const w = Math.sin((c.c * 0.9 + c.r * 1.35) - t * 2.6);
      c.s.background = live > 0.3 && w > 0.62 ? 'var(--main)' : 'color-mix(in srgb, var(--ground) 42%, #fff)';
      c.s.opacity = (0.35 + 0.65 * live).toFixed(3);
    }
    UI.pop(this.lp, t, 2.35, -6, 220);
    UI.pop(this.tg, t, 3.2, -1, -60);
    // part B: three copies, the pattern still running in each
    this.k2.opacity = eo(seg(t, 4.95, 5.25));
    UI.reveal(this.l3, t);
    for (let i = 0; i < 3; i++) {
      const a = seg(t, 5.6 + i * 0.3, 5.9 + i * 0.3);
      this.minis[i].opacity = a.toFixed(3);
      this.minis[i].transform = 'translateY(' + ((1 - eob(a, 1.4)) * 90).toFixed(1) + 'px) rotate(' + lerp(i % 2 ? 3 : -3, 0, eo(a)) + 'deg)';
      UI.slam(this.labels[i], t, 6.5 + i * 0.26, 0.2, 0, 1.3);
      for (const c of this.mcells[i]) {
        const w = Math.sin((c.c * 0.9 + c.r * 1.35) - t * 2.6 + i * 0.4);
        c.s.background = w > 0.62 ? 'var(--main)' : 'color-mix(in srgb, var(--ground) 42%, #fff)';
      }
    }
    UI.slam(this.s, t, 7.55, 0.24, -3, 1.2);
    UI.punch(this.v.roll, t, [2.35, 6.5, 6.76, 7.02, 7.55], 0.04);
  },
});
