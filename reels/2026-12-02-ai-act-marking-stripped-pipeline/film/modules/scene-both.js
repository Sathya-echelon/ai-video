const { seg, eo, ei, eio, eob, lerp } = kit;
// both layers land on one asset; enters from the right, leaves down
const KEYS = [
  { t: 0, cx: 1700, cy: 940, z: 1.07, r: 4 },
  { t: 0.42, from: 0, cx: 540, cy: 940, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.5, cx: 540, cy: 952, z: 1.03, r: -1 },
  { t: 5.0, from: 4.6, cx: 540, cy: 2240, z: 1.06, r: -4, ease: kit.ei },
];
kit.scene('both', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:318px;width:900px;align-items:flex-start;gap:4px">' +
        '<span class="sub bt-k">Neither is enough alone</span>' +
        '<span class="line m bt-h1">Both</span>' +
        '<span class="line m pink bt-h2">layers</span>' +
      '</div>' +
      UI.img(kit, 'docstack.webp', 'bt-ds', 'left:150px;top:688px;width:380px') +
      '<div class="ac-lay ac-nb bt-y1" style="left:560px;top:700px;width:400px;height:112px">Tag</div>' +
      '<div class="ac-lay ac-np bt-y2" style="left:560px;top:838px;width:400px;height:112px">Pattern</div>' +
      '<svg class="art bt-sv" viewBox="0 0 1080 2600">' +
        '<path class="pk-line bt-br" style="stroke-width:12" d="M540 958 L540 992 M300 992 L780 992 M300 992 L300 1026 M780 992 L780 1026"/>' +
      '</svg>' +
      '<div class="words" style="left:120px;top:1042px;width:900px;align-items:flex-start"><span class="tag bt-tg">The Code of Practice points at both</span></div>',
      2600, '', 'window', UI.ghost('Both', 90, 1200, 520));
    const q = this.v.q;
    this.k = q('.bt-k').style; this.h1 = q('.bt-h1'); this.h2 = q('.bt-h2');
    this.ds = q('.bt-ds').style; this.y1 = q('.bt-y1').style; this.y2 = q('.bt-y2').style;
    this.br = UI.draw(q('.bt-br')); this.tg = q('.bt-tg').style;
    this.l1 = UI.letters(this.h1, 67, 0.45, 0.26);
    this.l2 = UI.letters(this.h2, 68, 0.72, 0.3);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.18, 0.46));
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    UI.pop(this.ds, t, 1.1, -5, 230);
    const a = seg(t, 1.75, 2.1), b = seg(t, 2.15, 2.5);
    this.y1.opacity = a.toFixed(3);
    this.y1.transform = 'translateX(' + ((1 - eob(a, 1.4)) * -220).toFixed(1) + 'px)';
    this.y2.opacity = b.toFixed(3);
    this.y2.transform = 'translateX(' + ((1 - eob(b, 1.4)) * -220).toFixed(1) + 'px)';
    this.br(eo(seg(t, 2.7, 3.05)));
    UI.pop(this.tg, t, 3.25, -1, -60);
    UI.punch(this.v.roll, t, [1.75, 2.15], 0.045);
  },
});
