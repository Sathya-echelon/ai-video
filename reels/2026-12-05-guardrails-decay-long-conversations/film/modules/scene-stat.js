const { seg, eo, ei, eob, lerp } = kit;
// drops onto the chart, holds while the bars grow, drops away down
const KEYS = [
  { t: 0, cx: 540, cy: -200, z: 1.06, r: 3 },
  { t: 0.45, from: 0, cx: 540, cy: 900, z: 1.0, r: 0, ease: kit.eox },
  { t: 5.55, from: 0.55, cx: 540, cy: 920, z: 1.04, r: 0 },
  { t: 6.0, from: 5.55, cx: -640, cy: 920, z: 1.06, r: -4, ease: kit.ei },
];
const BASE = 1000, FULL = 460;
kit.scene('stat', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:118px;top:330px;width:844px"><span class="sub st-k">Seventeen products</span></div>' +
      '<div class="sbar st-b1" style="left:150px;top:' + (BASE - FULL) + 'px;width:230px;height:' + FULL + 'px;background:color-mix(in srgb, var(--second) 62%, var(--ground));transform-origin:50% 100%"></div>' +
      '<div class="sbar st-b2" style="left:520px;top:' + (BASE - FULL) + 'px;width:230px;height:' + FULL + 'px;background:var(--main);transform-origin:50% 100%"></div>' +
      '<div class="words" style="left:150px;top:' + (BASE - FULL - 150) + 'px;width:300px"><span class="num st-n1" style="font-size:118px">28%</span></div>' +
      '<div class="words" style="left:520px;top:' + (BASE - FULL - 150) + 'px;width:300px"><span class="num pink st-n2" style="font-size:118px">55%</span></div>' +
      '<div class="shelf" style="left:118px;top:' + BASE + 'px;width:700px;height:12px"></div>' +
      '<span class="chip2 st-c1" style="left:150px;top:1026px">One shot</span>' +
      '<span class="chip2 pk st-c2" style="left:520px;top:1026px">Across a conversation</span>' +
      UI.img(kit, 'point.webp', 'st-pt', 'left:762px;top:486px;width:158px;transform:scaleX(-1)') +
      '<div class="words" style="left:118px;top:1130px;width:844px"><span class="tape pk st-tp" style="position:relative;font-size:76px;transform-origin:0 50%">Roughly doubled</span></div>' +
      '<div class="words" style="left:118px;top:1266px;width:700px;gap:12px">' +
        '<span class="tag st-g1">Unit 42 - 17 web products</span>' +
        '<span class="tag st-g2">Malware-generation goal</span></div>',
      2200, '', 'window', UI.ghost('Doubled', -70, 1500, 430));
    const q = this.v.q;
    this.k = q('.st-k').style; this.tp = q('.st-tp').style; this.pt = q('.st-pt').style;
    this.b1 = q('.st-b1').style; this.b2 = q('.st-b2').style;
    this.n1 = q('.st-n1'); this.n2 = q('.st-n2');
    this.c1 = q('.st-c1').style; this.c2 = q('.st-c2').style;
    this.g1 = q('.st-g1').style; this.g2 = q('.st-g2').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.15, 0.45));
    // the bars grow from the baseline, the figures count with them
    const p1 = eo(seg(t, 0.75, 1.75)), p2 = eo(seg(t, 1.9, 3.1));
    this.b1.transform = 'scaleY(' + (p1 * 28 / 55).toFixed(4) + ')';
    this.b2.transform = 'scaleY(' + p2.toFixed(4) + ')';
    this.b1.opacity = p1 > 0 ? 1 : 0; this.b2.opacity = p2 > 0 ? 1 : 0;
    this.n1.textContent = Math.round(28 * p1) + '%';
    this.n2.textContent = Math.round(55 * p2) + '%';
    this.n1.style.opacity = p1 > 0 ? 1 : 0; this.n2.style.opacity = p2 > 0 ? 1 : 0;
    this.c1.opacity = eo(seg(t, 1.6, 1.85)); this.c2.opacity = eo(seg(t, 2.95, 3.2));
    this.c1.transform = 'scale(' + eob(seg(t, 1.6, 1.85), 1.5).toFixed(3) + ')';
    this.c2.transform = 'scale(' + eob(seg(t, 2.95, 3.2), 1.5).toFixed(3) + ')';
    UI.pop(this.pt, t, 3.25, -4, 130);
    UI.slam(this.tp, t, 3.95, 0.24, -2, 1.65);
    this.g1.opacity = eo(seg(t, 4.5, 4.8));
    this.g2.opacity = eo(seg(t, 4.75, 5.05));
    UI.punch(this.v.roll, t, [1.9, 3.95], 0.05);
  },
});
