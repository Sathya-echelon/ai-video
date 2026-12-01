const { seg, eo, ei, eio, eob, lerp } = kit;
// whips in from the left, holds on the fan-out, drops away downwards
const KEYS = [
  { t: 0, cx: -560, cy: 910, z: 1.06, r: 4 },
  { t: 0.46, from: 0, cx: 540, cy: 910, z: 1.0, r: 0, ease: kit.eox },
  { t: 6.5, from: 0.54, cx: 540, cy: 924, z: 1.03, r: 0 },
  { t: 7.0, from: 6.5, cx: 540, cy: 2240, z: 1.06, r: -3, ease: kit.ei },
];
// the row is pulled left and narrowed: the bottom-right corner of a Reel is covered by the app buttons
const LANES = [
  { x: 100, name: 'Small', note: 'Cheap model', spr: 'drill', sw: 225, sx: 118, sy: 980 },
  { x: 370, name: 'Frontier', note: 'Premium model', spr: 'crane', sw: 258, sx: 371, sy: 900 },
  { x: 640, name: 'A person', note: 'The queue', spr: 'typist', sw: 210, sx: 665, sy: 930 },
];
kit.scene('lanes', {
  init(kit) {
    const stick = LANES.map((L, i) => UI.anim(kit, L.spr, 'ln-s' + i, 'left:' + L.sx + 'px;top:' + L.sy + 'px', L.sw)).join('');
    const lanes = LANES.map((L, i) =>
      '<div class="rtlane ln-ln" style="left:' + L.x + 'px;top:1280px;width:290px;height:160px">' +
        '<span class="node ln-nd" style="font-size:32px">' + L.name + '</span>' +
        '<span class="lbl" style="font-size:24px">' + L.note + '</span>' +
      '</div>').join('');
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:300px;width:840px;gap:16px">' +
        '<span class="sub ln-k">It reads, then it picks</span>' +
        '<span class="tape bl ln-tp" style="font-size:60px;transform-origin:0 50%">Three lanes</span>' +
      '</div>' +
      '<div class="rtbox ln-ib" style="left:350px;top:560px;width:300px;height:120px">' +
        '<span class="blk" style="font-size:42px">Incoming</span>' +
      '</div>' +
      '<svg class="art ln-sv">' +
        '<path class="rtwire ln-w0" d="M500 684 V760 H230 V860"/>' +
        '<path class="rtwire ln-w1" d="M500 684 V860"/>' +
        '<path class="rtwire ln-w2" d="M500 684 V760 H770 V860"/>' +
      '</svg>' + stick + lanes,
      2500, '', 'window', UI.ghost('Lanes', -70, 1300, 440));
    const q = this.v.q;
    this.k = q('.ln-k').style; this.tp = q('.ln-tp').style; this.ib = q('.ln-ib').style;
    this.w = [0, 1, 2].map(i => UI.draw(q('.ln-w' + i)));
    this.s = [0, 1, 2].map(i => q('.ln-s' + i).style);
    this.ln = [...kit.stage.querySelectorAll('.ln-ln')].map(e => e.style);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.s.forEach((st, i) => UI.frame(st, t + i * 0.4));
    this.k.opacity = eo(seg(t, 0.1, 0.4));
    UI.slam(this.tp, t, 0.6, 0.24, -1.5, 1.6);
    UI.slam(this.ib, t, 1.35, 0.22, 0, 1.5);
    // the three lanes draw and fill one at a time
    [0, 1, 2].forEach(i => {
      const a = 2.0 + i * 0.78;
      this.w[i](eo(seg(t, a, a + 0.34)));
      const p = UI.pop(this.s[i], t, a + 0.3, (i - 1) * 5, 180);
      if (p > 0) this.s[i].transform = 'translateY(' + ((1 - eob(p, 1.3)) * 180).toFixed(1) + 'px) rotate(' + ((i - 1) * 5) + 'deg)';
      UI.slam(this.ln[i], t, a + 0.52, 0.22, (i - 1) * 1.4, 1.45);
    });
    UI.punch(this.v.roll, t, [0.6, 1.35, 2.52, 3.3, 4.08], 0.045);
  },
});
