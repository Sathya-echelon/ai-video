const { seg, eo, ei, eio, eob, lerp } = kit;
// the recorded side: the whole waveform lights up and arrows run both ways
const KEYS = [
  { t: 0, cx: 1700, cy: 960, z: 1.06, r: 5 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.42, cx: 540, cy: 966, z: 1.04, r: 0 },
  { t: 5.0, from: 4.6, cx: 540, cy: 2300, z: 1.05, r: 3, ease: kit.ei },
];
const X0 = 90, WW = 900, YC = 1010;
kit.scene('whole', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:80px;top:300px;gap:10px">' +
        '<span class="tape bl wh-t" style="font-size:46px;transform-origin:50% 50%">Batch model</span>' +
        '<span class="sub wh-k" style="font-size:38px;margin-top:22px">Reads the entire recording</span>' +
        '<span class="line s bluet wh-h">Both ways</span>' +
      '</div>' +
      UI.wave('wh-b', X0, WW, YC, 46, 17, 230) +
      '<div class="tr-win wh-w" style="left:' + (X0 - 30) + 'px;top:' + (YC - 150) + 'px;width:' + (WW + 60) + 'px;height:300px;transform-origin:50% 50%"></div>' +
      '<svg class="tr-arw" viewBox="0 0 1080 2400"><path class="bl-line wh-a1" d="M540 1215 L120 1215"/><path class="bl-line wh-a2" d="M540 1215 L960 1215"/>' +
        UI.arrowHead(120, 1215, 180, 'bl-line wh-h1') + UI.arrowHead(960, 1215, 0, 'bl-line wh-h2') + '</svg>' +
      '<div class="tag wh-g1" style="position:absolute;left:90px;top:1260px;font-size:30px">Before</div>' +
      '<div class="tag wh-g2" style="position:absolute;left:700px;top:1260px;font-size:30px">After</div>' +
      '<div class="wh-lp" style="position:absolute;left:330px;top:1360px;width:360px">' + UI.img(kit, 'loupe.webp', '', 'position:relative;width:360px') + '</div>',
      2400, '', 'window', UI.ghost('Whole', -40, 1600, 460));
    const q = this.v.q, all = s => [...kit.stage.querySelectorAll(s)];
    this.t = q('.wh-t').style; this.k = q('.wh-k').style; this.h = UI.letters(q('.wh-h'), 51, 0.6, 0.35);
    this.b = all('.wh-b').map(e => [e.style, parseFloat(e.style.left)]);
    this.w = q('.wh-w').style;
    this.a1 = UI.draw(q('.wh-a1')); this.a2 = UI.draw(q('.wh-a2')); this.h1 = q('.wh-h1').style; this.h2 = q('.wh-h2').style;
    this.g1 = q('.wh-g1').style; this.g2 = q('.wh-g2').style; this.lp = q('.wh-lp').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.slam(this.t, t, 0.3, 0.2, 3, 1.5); this.k.opacity = eo(seg(t, 0.4, 0.65)); UI.reveal(this.h, t);
    const p = eio(seg(t, 1.2, 1.9));
    for (const [st, bx] of this.b) { const lit = Math.abs(bx - 540) < 480 * p; st.opacity = lit ? 1 : 0.3; st.background = lit ? 'var(--accent)' : ''; }
    this.w.opacity = p > 0 ? 1 : 0; this.w.transform = 'scaleX(' + Math.max(0.02, p).toFixed(3) + ')';
    const a = eo(seg(t, 2.0, 2.5)); this.a1(a); this.a2(a);
    this.h1.opacity = this.h2.opacity = a > 0.98 ? 1 : 0;
    UI.slam(this.g1, t, 2.5, 0.2, -3, 1.4); UI.slam(this.g2, t, 2.65, 0.2, 3, 1.4);
    UI.pop(this.lp, t, 3.0, -6, 240);
    UI.punch(this.v.roll, t, [0.3, 1.9, 2.5], 0.03);
  },
});
