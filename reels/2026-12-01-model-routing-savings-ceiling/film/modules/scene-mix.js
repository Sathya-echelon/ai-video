const { seg, eo, ei, eio, eob, lerp } = kit;
// drops in from above on the disc, holds, whips out right
const KEYS = [
  { t: 0, cx: 540, cy: -360, z: 1.07, r: -3 },
  { t: 0.42, from: 0, cx: 540, cy: 910, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.6, from: 0.5, cx: 540, cy: 924, z: 1.03, r: 0 },
  { t: 4.0, from: 3.6, cx: 1680, cy: 924, z: 1.06, r: 5, ease: kit.ei },
];
kit.scene('mix', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:300px;width:840px;gap:8px">' +
        '<span class="sub mx-k">Not a clever router</span>' +
        '<span class="line m mx-h1">Traffic</span>' +
        '<span class="line m pink mx-h2">was easy</span>' +
      '</div>' +
      '<div class="rtpie mx-pie" style="left:290px;top:790px;width:500px;height:500px"></div>' +
      '<svg class="art mx-sv"><path class="pk-line mx-ld" d="M742 862 L846 814"/></svg>' +
      '<div class="words" style="left:400px;top:1060px;width:280px"><span class="node mx-e" style="font-size:34px;align-self:flex-start">Easy</span></div>' +
      '<div class="words" style="left:858px;top:772px;width:200px"><span class="node pk mx-hd" style="font-size:34px;align-self:flex-start">Hard</span></div>' +
      '<div class="words" style="left:120px;top:1420px;width:700px"><span class="tag mx-tg">The mix did the work</span></div>',
      2400, '', 'soft', UI.ghost('Easy', -70, 1280, 500));
    const q = this.v.q;
    this.k = q('.mx-k').style; this.h1 = q('.mx-h1'); this.h2 = q('.mx-h2');
    this.pie = q('.mx-pie').style; this.ld = UI.draw(q('.mx-ld'));
    this.e = q('.mx-e').style; this.hd = q('.mx-hd').style; this.tg = q('.mx-tg').style;
    this.l1 = UI.letters(this.h1, 71, 0.24, 0.3);
    this.l2 = UI.letters(this.h2, 72, 0.5, 0.3);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.05, 0.3));
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    // the disc lands whole, then the small hard wedge carves out of it
    const p = UI.pop(this.pie, t, 0.75, 0, 220);
    if (p > 0) this.pie.transform = 'translateY(' + ((1 - eob(p, 1.3)) * 220).toFixed(1) + 'px) rotate(' + (-4 + Math.sin(t * 0.9) * 1.2).toFixed(2) + 'deg)';
    // the hard wedge opens clockwise from 12 o'clock, under the HARD leader line
    const a = lerp(0, 88, eo(seg(t, 1.15, 1.95)));
    this.pie.background = 'conic-gradient(var(--main) 0 ' + a.toFixed(1) + 'deg, var(--accent) ' + a.toFixed(1) + 'deg 360deg)';
    UI.pop(this.e, t, 1.5, -1.5, 60);
    this.ld(eo(seg(t, 2.05, 2.3)));
    UI.pop(this.hd, t, 2.25, 2, -60);
    UI.pop(this.tg, t, 2.7, -1, 70);
    UI.punch(this.v.roll, t, [0.95, 1.95], 0.045);
  },
});
