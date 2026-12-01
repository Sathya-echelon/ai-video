const { seg, eo, ei, eio, eob, lerp } = kit;
// drops in from above on the sampled log, tilts down to the ceiling chart, whips out right
const KEYS = [
  { t: 0, cx: 540, cy: -360, z: 1.07, r: -3 },
  { t: 0.46, from: 0, cx: 540, cy: 910, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.35, from: 0.54, cx: 540, cy: 924, z: 1.03, r: 0 },
  { t: 3.98, from: 3.35, cx: 540, cy: 2410, z: 1.0, r: 1 },
  { t: 7.1, from: 4.08, cx: 540, cy: 2424, z: 1.03, r: 0 },
  { t: 7.5, from: 7.1, cx: 1720, cy: 2424, z: 1.08, r: 6, ease: kit.ei },
];
const LOG = [
  { id: 'Request 0001', v: 'Easy', hard: 0 },
  { id: 'Request 0002', v: 'Hard', hard: 1 },
  { id: 'Request 0003', v: 'Easy', hard: 0 },
  { id: 'Request 0004', v: 'Easy', hard: 0 },
];
kit.scene('audit', {
  init(kit) {
    const rows = LOG.map((L, i) =>
      '<div class="rtrow au-row" style="left:120px;top:' + (800 + i * 94) + 'px;width:660px;height:80px">' +
        '<span class="rtmono">' + L.id + '</span>' +
        '<span class="node au-tg' + (L.hard ? ' pk' : ' bl') + '" style="font-size:24px">' + L.v + '</span>' +
      '</div>').join('');
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:300px;width:840px;gap:8px">' +
        '<span class="sub au-k">Before you buy one</span>' +
        '<span class="line m au-h1">Measure</span>' +
        '<span class="line m pink au-h2">your mix</span>' +
      '</div>' + rows +
      UI.anim(kit, 'clipboard', 'au-cb', 'left:810px;top:790px', 200) +
      '<div class="words" style="left:120px;top:1230px;width:700px"><span class="tag au-tg0">Sample 300 real requests</span></div>' +
      '<div class="words" style="left:120px;top:1800px;width:840px;gap:8px">' +
        '<span class="sub au-k2">That share is your</span>' +
        '<span class="line m au-h3">Savings</span>' +
        '<span class="line m pink au-h4">ceiling</span>' +
      '</div>' +
      '<div class="words" style="left:600px;top:2190px;width:320px"><span class="lbl au-cl" style="font-size:26px">Your easy share</span></div>' +
      '<div class="rtceil au-ce" style="left:596px;top:2250px;width:330px"></div>' +
      '<div class="rtbar au-ba" style="left:690px;top:2520px;width:160px;height:0px"></div>' +
      '<div class="au-bl" style="position:absolute;left:600px;top:2520px;width:330px;height:7px;background:var(--second)"></div>' +
      '<span class="stamp au-s" style="left:130px;top:2370px;font-size:64px;transform-origin:50% 50%">Measure first</span>' +
      '<div class="words" style="left:120px;top:2560px;width:700px"><span class="tag au-tg2">The model cannot find it</span></div>',
      3840, '', 'window', UI.ghost('Ceiling', -80, 1290, 380));
    const q = this.v.q;
    this.k = q('.au-k').style; this.h1 = q('.au-h1'); this.h2 = q('.au-h2');
    this.rows = [...kit.stage.querySelectorAll('.au-row')].map(e => e.style);
    this.tgs = [...kit.stage.querySelectorAll('.au-tg')].map(e => e.style);
    this.cb = q('.au-cb').style; this.tg0 = q('.au-tg0').style;
    this.k2 = q('.au-k2').style; this.h3 = q('.au-h3'); this.h4 = q('.au-h4');
    this.cl = q('.au-cl').style; this.ce = q('.au-ce').style; this.ba = q('.au-ba').style;
    this.s = q('.au-s').style; this.tg2 = q('.au-tg2').style; this.bl = q('.au-bl').style;
    this.l1 = UI.letters(this.h1, 91, 0.3, 0.30);
    this.l2 = UI.letters(this.h2, 92, 0.54, 0.30);
    this.l3 = UI.letters(this.h3, 93, 4.3, 0.30);
    this.l4 = UI.letters(this.h4, 94, 4.55, 0.30);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.frame(this.cb, t);
    this.k.opacity = eo(seg(t, 0.1, 0.4));
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    UI.pop(this.cb, t, 1.0, 4, 190);
    // every sampled request gets tagged easy or hard
    this.rows.forEach((st, i) => {
      const a = 1.15 + i * 0.34;
      UI.slam(st, t, a, 0.2, 0, 1.35);
      UI.slam(this.tgs[i], t, a + 0.16, 0.18, i % 2 ? 2 : -2, 1.7);
    });
    UI.pop(this.tg0, t, 2.75, -1, 70);
    this.k2.opacity = eo(seg(t, 4.15, 4.45));
    UI.reveal(this.l3, t); UI.reveal(this.l4, t);
    // the bar climbs and stops dead under the ceiling
    this.cl.opacity = eo(seg(t, 5.0, 5.25));
    this.bl.opacity = eo(seg(t, 4.7, 5.0));
    this.bl.transform = 'scaleX(' + eo(seg(t, 4.7, 5.0)).toFixed(3) + ')';
    this.bl.transformOrigin = '0 50%';
    const cp = eo(seg(t, 4.9, 5.25));
    this.ce.opacity = cp > 0 ? 1 : 0;
    this.ce.transform = 'scaleX(' + cp.toFixed(3) + ')';
    this.ce.transformOrigin = '0 50%';
    const h = lerp(0, 258, eo(seg(t, 5.35, 6.15)));
    this.ba.height = h.toFixed(1) + 'px';
    this.ba.top = (2520 - h).toFixed(1) + 'px';
    UI.slam(this.s, t, 6.35, 0.24, -4, 1.7);
    UI.pop(this.tg2, t, 6.85, -1, 70);
    UI.punch(this.v.roll, t, [1.31, 1.65, 1.99, 2.33, 6.15, 6.35], 0.045);
  },
});
