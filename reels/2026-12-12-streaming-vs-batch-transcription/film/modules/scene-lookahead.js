const { seg, eo, ei, eio, eob, lerp } = kit;
// the live side: the cursor creeps, only a sliver of future audio is visible before each word is committed
const KEYS = [
  { t: 0, cx: 1640, cy: 960, z: 1.06, r: 5 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.42, cx: 540, cy: 966, z: 1.05, r: 0 },
  { t: 5.0, from: 4.6, cx: -620, cy: 970, z: 1.06, r: -5, ease: kit.ei },
];
const X0 = 90, WW = 900, YC = 1010, LA = 90;
const cx = t => lerp(280, 640, seg(t, 0.4, 4.8));
kit.scene('lookahead', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:80px;top:300px;gap:10px">' +
        '<span class="tape pk la-t" style="font-size:46px;transform-origin:50% 50%">Live model</span>' +
        '<span class="sub la-k" style="font-size:40px;margin-top:22px">Has to commit within</span>' +
        '<span class="line s la-h1">a fraction</span>' +
        '<span class="line s pink la-h2">of a second</span>' +
      '</div>' +
      UI.wave('la-b', X0, WW, YC, 46, 17, 230) +
      '<div class="tr-win la-w" style="left:0;top:' + (YC - 150) + 'px;width:' + LA + 'px;height:300px"></div>' +
      '<div class="tr-cur la-c" style="left:0;top:' + (YC - 170) + 'px;height:340px"></div>' +
      '<div class="tag la-g" style="position:absolute;left:0;top:780px;font-size:30px;border-color:var(--accent);color:var(--accent)">Lookahead</div>' +
      '<div class="cl-w la-sw" style="position:absolute;left:700px;top:1170px;width:270px">' + UI.anim(kit, 'stopwatch', '', 'position:relative', 270) + '</div>' +
      '<div class="words" style="left:80px;top:1260px"><span class="node la-n" style="font-size:38px;transform-origin:50% 50%">Almost no future audio</span></div>',
      2400, '', 'dark', UI.ghost('Now', -40, 1560, 520));
    const q = this.v.q, all = s => [...kit.stage.querySelectorAll(s)];
    this.t = q('.la-t').style; this.k = q('.la-k').style;
    this.h1 = UI.letters(q('.la-h1'), 41, 0.5, 0.35); this.h2 = UI.letters(q('.la-h2'), 42, 0.9, 0.4);
    this.b = all('.la-b').map(e => [e.style, parseFloat(e.style.left)]);
    this.w = q('.la-w').style; this.c = q('.la-c').style; this.g = q('.la-g').style;
    this.sw = q('.la-sw').style; this.ss = q('.la-sw .spr').style; this.n = q('.la-n').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.slam(this.t, t, 0.3, 0.2, -3, 1.5); this.k.opacity = eo(seg(t, 0.4, 0.65));
    UI.reveal(this.h1, t); UI.reveal(this.h2, t);
    const x = cx(t), on = eo(seg(t, 1.6, 1.9));
    for (const [st, bx] of this.b) { const heard = bx < x, ahead = bx >= x && bx < x + LA; st.opacity = heard ? 1 : ahead ? 0.75 : 0.12; st.background = ahead && on > 0.5 ? 'var(--accent)' : ''; }
    this.c.opacity = 1; this.c.transform = 'translateX(' + x.toFixed(1) + 'px)';
    this.w.opacity = on; this.w.transform = 'translateX(' + (x + 4).toFixed(1) + 'px) scaleX(' + (0.3 + 0.7 * on).toFixed(3) + ')';
    this.g.opacity = eo(seg(t, 1.9, 2.2)); this.g.transform = 'translateX(' + (x - 50).toFixed(1) + 'px)';
    UI.pop(this.sw, t, 2.4, 5, 220); UI.frame(this.ss, t);
    UI.slam(this.n, t, 3.0, 0.22, -2, 1.5);
    UI.punch(this.v.roll, t, [0.3, 1.6, 3.0], 0.03);
  },
});
