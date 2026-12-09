const { seg, eo, ei, eio, eob, lerp } = kit;
const KEYS = [
  { t: 0, cx: 540, cy: -520, z: 1.05, r: 3 },
  { t: 0.4, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.4, cx: 540, cy: 972, z: 1.035, r: 0 },
  { t: 5.0, from: 4.6, cx: 1700, cy: 972, z: 1.06, r: 5, ease: kit.ei },
];
kit.scene('poster', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:300px"><span class="sub po-k">Made up is fine</span></div>' +
      '<div class="ly-pos po-p" style="left:250px;top:420px;width:580px;height:760px;transform-origin:50% 0">' +
        '<div class="pb"></div>' + UI.bottle('', 'left:220px;top:70px', 140) +
        '<div class="pt">Sale</div>' +
        '<img class="ly-pp" src="' + kit.assets.url('paper2.webp') + '"></div>' +
      '<div class="ly-pin" style="left:270px;top:436px"></div><div class="ly-pin po-pin2" style="left:782px;top:436px"></div>' +
      '<svg class="art" viewBox="0 0 1080 2400" style="height:2400px"><path class="pk-line po-tk" d="M690 1040 L760 1110 L900 930"/></svg>' +
      '<div class="stamp solid po-st" style="left:560px;top:1150px;transform-origin:50% 50%">Fine</div>' +
      '<div class="words" style="left:120px;top:1380px;gap:4px"><span class="line po-h1" style="font-size:120px">For a</span><span class="line bluet po-h2" style="font-size:120px">poster</span></div>',
      2400, '', 'window', UI.ghost('Poster', -60, 1360, 420));
    const q = this.v.q;
    this.k = q('.po-k').style; this.p = q('.po-p').style; this.st = q('.po-st').style;
    this.tk = UI.draw(q('.po-tk'));
    this.h1 = UI.letters(q('.po-h1'), 71, 1.0, 0.26); this.h2 = UI.letters(q('.po-h2'), 72, 1.3, 0.34);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.2, 0.45));
    // the poster swings on its pins and settles
    const sw = seg(t, 0.25, 2.2);
    this.p.opacity = t >= 0.25 ? 1 : 0;
    this.p.transform = 'translateY(' + (-260 * (1 - eob(seg(t, 0.25, 0.55), 1.3))).toFixed(1) + 'px) rotate(' + (4 * Math.exp(-sw * 4) * Math.cos(sw * 14)).toFixed(3) + 'deg)';
    UI.reveal(this.h1, t); UI.reveal(this.h2, t);
    this.tk(eo(seg(t, 2.0, 2.45)));
    UI.slam(this.st, t, 2.7, 0.22, -6, 1.7);
    UI.punch(this.v.roll, t, [2.45, 2.7], 0.045);
  },
});
