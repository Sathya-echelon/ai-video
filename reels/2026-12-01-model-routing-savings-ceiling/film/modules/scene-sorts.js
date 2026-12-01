const { seg, eo, ei, eio, eob, lerp } = kit;
// drops in from above, holds on the sorting box, whips out to the right
const KEYS = [
  { t: 0, cx: 540, cy: -400, z: 1.07, r: -3 },
  { t: 0.46, from: 0, cx: 540, cy: 910, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.55, from: 0.54, cx: 540, cy: 924, z: 1.03, r: 1 },
  { t: 5.0, from: 4.55, cx: 1680, cy: 924, z: 1.06, r: 5, ease: kit.ei },
];
kit.scene('sorts', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:300px;width:840px;gap:8px">' +
        '<span class="sub so-k">It does the opposite</span>' +
        '<span class="line m so-h1">It only</span>' +
        '<span class="line m pink so-h2">sorts</span>' +
      '</div>' +
      '<div class="rtcard so-rq" style="left:120px;top:800px;width:300px;height:160px">' +
        '<span class="lbl">Incoming</span><span class="blk" style="font-size:40px">A request</span>' +
      '</div>' +
      '<div class="rtbox so-bx" style="left:460px;top:788px;width:250px;height:184px">' +
        '<span class="blk" style="font-size:44px">Decision</span>' +
        '<span class="b7" style="font-size:24px;letter-spacing:.16em;text-transform:uppercase;opacity:.8">8 B, open</span>' +
      '</div>' +
      '<svg class="art so-sv">' +
        '<path class="rtwire so-ar" d="M730 880 H906"/>' +
        UI.arrowHead(930, 880, 0, 'rtwire so-ah') +
      '</svg>' +
      '<div class="words" style="left:700px;top:960px;width:300px"><span class="node bl so-nd" style="font-size:26px;align-self:flex-start">A destination</span></div>' +
      '<div class="bub so-bb" style="left:140px;top:1140px;width:300px;height:190px"></div>' +
      '<svg class="art so-sv2">' +
        '<path class="pk-line so-x1" d="M172 1172 L412 1312"/>' +
        '<path class="pk-line so-x2" d="M412 1172 L172 1312"/>' +
      '</svg>' +
      '<div class="words" style="left:140px;top:1392px;width:400px"><span class="node pk so-nn" style="font-size:32px;align-self:flex-start">No answer</span></div>' +
      UI.anim(kit, 'jukebox', 'so-jb', 'left:600px;top:1130px', 320),
      2600, '', 'soft', UI.ghost('Sort', -70, 1280, 480));
    const q = this.v.q;
    this.k = q('.so-k').style; this.h1 = q('.so-h1'); this.h2 = q('.so-h2');
    this.rq = q('.so-rq').style; this.bx = q('.so-bx').style;
    this.ar = UI.draw(q('.so-ar')); this.ah = q('.so-ah').style;
    this.x1 = UI.draw(q('.so-x1')); this.x2 = UI.draw(q('.so-x2'));
    this.bb = q('.so-bb').style; this.nd = q('.so-nd').style; this.nn = q('.so-nn').style;
    this.jb = q('.so-jb').style;
    this.l1 = UI.letters(this.h1, 51, 0.32, 0.34);
    this.l2 = UI.letters(this.h2, 52, 0.58, 0.30);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.frame(this.jb, t);
    this.k.opacity = eo(seg(t, 0.1, 0.4));
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    // the request slides in, and what comes out is an arrow, not an answer
    const inp = seg(t, 1.25, 1.6);
    this.rq.opacity = inp > 0 ? 1 : 0;
    this.rq.transform = 'translateX(' + ((1 - eob(inp, 1.3)) * -330).toFixed(1) + 'px)';
    UI.slam(this.bx, t, 1.05, 0.22, -1.5, 1.5);
    this.ar(eo(seg(t, 2.0, 2.45)));
    this.ah.opacity = t > 2.4 ? 1 : 0;
    UI.pop(this.nd, t, 2.5, 1.5, -60);
    UI.pop(this.jb, t, 2.75, 4, 240);
    UI.pop(this.bb, t, 3.0, -4, 180);
    this.x1(eo(seg(t, 3.5, 3.7))); this.x2(eo(seg(t, 3.65, 3.85)));
    UI.pop(this.nn, t, 3.95, -1.5, 70);
    UI.punch(this.v.roll, t, [1.05, 2.45, 3.65], 0.045);
  },
});
