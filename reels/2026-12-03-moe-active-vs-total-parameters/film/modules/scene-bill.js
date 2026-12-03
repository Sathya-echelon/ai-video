const { seg, eo, ei, eio, eob, lerp } = kit;
// drops in from above, holds on the invoice, whips out to the left
const KEYS = [
  { t: 0, cx: 540, cy: -160, z: 1.05, r: 3 },
  { t: 0.4, from: 0, cx: 540, cy: 880, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.55, from: 0.48, cx: 540, cy: 896, z: 1.035, r: 0 },
  { t: 4.0, from: 3.55, cx: -560, cy: 896, z: 1.06, r: -5, ease: kit.ei },
];
kit.scene('bill', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:112px;top:404px;width:820px;gap:8px">' +
        '<span class="sub bl-k">So, on the invoice</span>' +
        '<span class="tape pk bl-t" style="font-size:70px;transform-origin:0 50%">What you buy</span>' +
      '</div>' +
      '<div class="moinv bl-r1" style="left:112px;top:618px;width:856px;height:124px;border-left:16px solid var(--main)">' +
        '<span>Active parameters</span><u style="color:var(--main)">Speed</u></div>' +
      '<div class="moinv bl-r2" style="left:112px;top:770px;width:856px;height:124px;border-left:16px solid var(--accent)">' +
        '<span>Total parameters</span><u style="color:var(--accent)">GPUs</u></div>' +
      UI.img(kit, 'statement.webp', 'bl-st', 'left:636px;top:952px;width:320px') +
      '<div class="words" style="left:112px;top:986px;width:500px"><span class="tag bl-g">Two numbers, two budgets</span></div>',
      2500, '', 'spot', UI.ghost('Bill', -60, 1230, 500));
    const q = this.v.q;
    this.k = q('.bl-k').style; this.t = q('.bl-t').style;
    this.r1 = q('.bl-r1').style; this.r2 = q('.bl-r2').style;
    this.st = q('.bl-st').style; this.g = q('.bl-g').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.12, 0.4));
    UI.slam(this.t, t, 0.45, 0.22, -1.4, 1.5);
    UI.slam(this.r1, t, 1.05, 0.22, -0.5, 1.35);
    UI.slam(this.r2, t, 1.75, 0.22, 0.5, 1.35);
    UI.pop(this.st, t, 2.2, 4, 220);
    UI.pop(this.g, t, 2.7, -1, 60);
    UI.punch(this.v.roll, t, [1.05, 1.75], 0.05);
  },
});
