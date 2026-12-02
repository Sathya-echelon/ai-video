const { seg, eo, ei, eio, eob, lerp } = kit;
// whips in from above onto the date, then pushes slowly into the obligation
const KEYS = [
  { t: 0, cx: 540, cy: -360, z: 1.08, r: 4 },
  { t: 0.42, from: 0, cx: 540, cy: 940, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.5, cx: 540, cy: 958, z: 1.04, r: -1 },
  { t: 5.0, from: 4.6, cx: -660, cy: 958, z: 1.07, r: -5, ease: kit.ei },
];
kit.scene('today', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:318px;width:880px;align-items:flex-start;gap:14px">' +
        '<span class="sub td-k">End of the grace period</span>' +
        '<span class="line s td-h">2 Dec 2026</span>' +
      '</div>' +
      '<div class="words" style="left:120px;top:538px;width:880px;align-items:flex-start"><span class="tape pk td-tp">Article 50 (2)</span></div>' +
      UI.img(kit, 'calendar.webp', 'td-cal', 'left:808px;top:338px;width:232px') +
      UI.anim(kit, 'rulebook', 'td-rb', 'left:108px;top:742px', 370) +
      '<div class="words" style="left:500px;top:838px;width:520px;align-items:flex-start;gap:16px">' +
        '<span class="node td-n1">Mark the output</span>' +
        '<span class="node td-n2">Machine-readable</span>' +
      '</div>' +
      '<div class="words" style="left:500px;top:1030px;width:520px;align-items:flex-start"><span class="tag td-tg">On the EU market</span></div>' +
      '<div class="words" style="left:160px;top:1238px;width:700px;align-items:flex-start"><span class="stamp td-s" style="position:relative;font-size:76px;transform-origin:0 50%">Due now</span></div>',
      2600, '', 'spot', UI.ghost('Article 50', -80, 1230, 420));
    const q = this.v.q;
    this.k = q('.td-k').style; this.h = q('.td-h'); this.tp = q('.td-tp').style;
    this.cal = q('.td-cal').style; this.rb = q('.td-rb').style;
    this.n1 = q('.td-n1').style; this.n2 = q('.td-n2').style;
    this.tg = q('.td-tg').style; this.s = q('.td-s').style;
    this.hl = UI.letters(this.h, 41, 0.5, 0.4);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.frame(this.rb, t, 0.1);
    this.k.opacity = eo(seg(t, 0.2, 0.5));
    UI.reveal(this.hl, t);
    UI.slam(this.tp, t, 1.1, 0.22, -2, 1.5);
    UI.pop(this.cal, t, 0.78, 6, 230);
    UI.pop(this.rb, t, 1.5, -5, 250);
    UI.slam(this.n1, t, 2.1, 0.2, 0, 1.3);
    UI.slam(this.n2, t, 2.35, 0.2, 0, 1.3);
    UI.pop(this.tg, t, 2.85, -1, -60);
    UI.slam(this.s, t, 3.5, 0.24, -4, 1.7);
    UI.punch(this.v.roll, t, [1.1, 2.1, 2.35, 3.5], 0.045);
  },
});
