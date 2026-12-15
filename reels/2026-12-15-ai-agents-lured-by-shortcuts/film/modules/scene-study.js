const { seg, eo, ei, eio, eob, lerp } = kit;
// whips in from the left onto the research paper; the loupe lands on the title; drops away downward
const KEYS = [
  { t: 0, cx: -560, cy: 960, z: 1.06, r: -5 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.6, from: 0.5, cx: 540, cy: 975, z: 1.04, r: 0 },
  { t: 4.0, from: 3.6, cx: 540, cy: 2200, z: 1.04, r: -3, ease: kit.ei },
];
kit.scene('study', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:104px;top:330px;width:880px"><span class="sub st-k">Published 9 Dec 2026</span></div>' +
      '<div class="gmdoc st-doc" style="left:110px;top:430px;width:860px;height:500px">' +
        '<small>Research · deception security</small>' +
        '<span class="line st-h" style="font-size:118px">Agents play</span><span class="line pink st-h2" style="font-size:118px">games</span>' +
        '<small style="margin-top:auto">7 AI models · 2 hours each</small>' +
      '</div>' +
      UI.img(kit, 'loupe.webp', 'st-lp', 'left:690px;top:850px;width:300px') +
      '<div class="lt st-lt" style="left:90px;top:1000px"><b>Tracebit</b><span>Deception-security firm</span></div>',
      2400, '', 'window', UI.ghost('Study', -60, 1240, 480));
    const q = this.v.q;
    this.k = q('.st-k').style; this.doc = q('.st-doc').style; this.lp = q('.st-lp').style; this.lt = q('.st-lt').style;
    this.hl = UI.letters(q('.st-h'), 31, 0.45, 0.35).concat(UI.letters(q('.st-h2'), 32, 0.75, 0.25));
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.15, 0.45));
    UI.pop(this.doc, t, 0.0, -1.5, 160, 0.4);
    UI.reveal(this.hl, t);
    UI.pop(this.lp, t, 1.3, 8, 260);
    UI.card(this.lt, t, 1.9, 9, -2, -160);
    UI.punch(this.v.roll, t, [1.3, 1.9], 0.04);
  },
});
