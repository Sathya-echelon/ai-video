const { seg, eo, ei, eio, eob, lerp } = kit;
const KEYS = [
  { t: 0, cx: -620, cy: 960, z: 1.05, r: -4 },
  { t: 0.4, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.4, cx: 540, cy: 972, z: 1.035, r: 0 },
  { t: 5.0, from: 4.6, cx: 540, cy: 2150, z: 1.0, r: 2, ease: kit.ei },
];
kit.scene('records', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:300px"><span class="sub rc-k">But a problem for a</span></div>' +
      UI.img(kit, 'blueprint.webp', 'rc-bp', 'left:70px;top:420px;width:480px') +
      UI.img(kit, 'clipboard.webp', 'rc-cb', 'left:650px;top:420px;width:300px') +
      '<span class="node rc-n1" style="position:absolute;left:90px;top:870px;font-size:34px">Property listing</span>' +
      '<span class="node pk rc-n2" style="position:absolute;left:580px;top:870px;font-size:34px">Insurance claim</span>' +
      '<div class="qm rc-q1" style="left:420px;top:450px;width:120px;height:120px;font-size:90px">!</div>' +
      '<div class="qm rc-q2" style="left:880px;top:440px;width:120px;height:120px;font-size:90px">!</div>' +
      '<div class="stamp rc-st" style="left:300px;top:1030px;transform-origin:50% 50%">A record</div>' +
      '<div class="words" style="left:120px;top:1320px;gap:4px"><span class="sub rc-k2">Where what was</span><span class="line rc-h1" style="font-size:120px">Behind</span><span class="line pink rc-h2" style="font-size:120px">matters</span></div>',
      2400, '', 'dark', UI.ghost('Record', -60, 1300, 420));
    const q = this.v.q;
    this.k = q('.rc-k').style; this.bp = q('.rc-bp').style; this.cb = q('.rc-cb').style; this.n1 = q('.rc-n1').style; this.n2 = q('.rc-n2').style;
    this.q1 = q('.rc-q1').style; this.q2 = q('.rc-q2').style; this.st = q('.rc-st').style; this.k2 = q('.rc-k2').style;
    this.h1 = UI.letters(q('.rc-h1'), 81, 3.05, 0.3); this.h2 = UI.letters(q('.rc-h2'), 82, 3.35, 0.34);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.2, 0.45));
    UI.pop(this.bp, t, 0.5, -4, 260); UI.pop(this.cb, t, 1.2, 4, 260);
    UI.slam(this.n1, t, 0.8, 0.2, -2, 1.5); UI.slam(this.n2, t, 1.5, 0.2, 2, 1.5);
    UI.slam(this.q1, t, 1.9, 0.2, -8, 1.8); UI.slam(this.q2, t, 2.2, 0.2, 8, 1.8);
    UI.slam(this.st, t, 2.6, 0.22, -7, 1.7);
    this.k2.opacity = eo(seg(t, 2.8, 3.05));
    UI.reveal(this.h1, t); UI.reveal(this.h2, t);
    UI.punch(this.v.roll, t, [0.8, 1.5, 1.9, 2.2, 2.6], 0.04);
  },
});
