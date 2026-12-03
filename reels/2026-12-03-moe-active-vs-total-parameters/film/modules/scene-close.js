const { seg, eo, ei, eio, eob, lerp } = kit;
// carries the whip on from the right, back onto the two numbers, then pushes into the end card
const KEYS = [
  { t: 0, cx: 1640, cy: 880, z: 1.06, r: 4 },
  { t: 0.38, from: 0, cx: 540, cy: 880, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.1, from: 0.46, cx: 540, cy: 898, z: 1.04, r: 0 },
  { t: 3.5, from: 3.1, cx: 540, cy: 906, z: 1.22, r: -2, ease: kit.ei },
];
kit.scene('close', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:112px;top:398px;width:860px;gap:4px">' +
        '<span class="num cl-n1" style="font-size:62px">1,100,000,000,000</span>' +
        '<span class="num pink cl-n2" style="font-size:62px">55,000,000,000</span>' +
      '</div>' +
      '<div class="words" style="left:112px;top:596px;width:880px;gap:2px">' +
        '<span class="line cl-h1" style="font-size:112px">Free weights</span>' +
        '<span class="line pink cl-h2" style="font-size:112px">Billed by the</span>' +
        '<span class="line pink cl-h3" style="font-size:112px">Gigabyte</span>' +
      '</div>' +
      '<div class="words" style="left:112px;top:1070px;width:800px"><span class="tag cl-g">Read both numbers first</span></div>',
      2400, '', 'dark', UI.ghost('Both', -60, 1180, 520));
    const q = this.v.q;
    this.n1 = q('.cl-n1').style; this.n2 = q('.cl-n2').style; this.g = q('.cl-g').style;
    this.l1 = UI.letters(q('.cl-h1'), 61, 0.5, 0.3);
    this.l2 = UI.letters(q('.cl-h2'), 63, 1.05, 0.32);
    this.l3 = UI.letters(q('.cl-h3'), 67, 1.45, 0.3);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.n1.opacity = eo(seg(t, 0.08, 0.3));
    this.n2.opacity = eo(seg(t, 0.2, 0.42));
    UI.reveal(this.l1, t); UI.reveal(this.l2, t); UI.reveal(this.l3, t);
    UI.pop(this.g, t, 2.3, -1, 60);
    UI.punch(this.v.roll, t, [0.5, 1.45], 0.04);
  },
});
