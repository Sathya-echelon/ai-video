const { seg, eo, ei, eio, eob, lerp } = kit;
const KEYS = [
  { t: 0, cx: 540, cy: -520, z: 1.05, r: 3 },
  { t: 0.4, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 7.6, from: 0.4, cx: 540, cy: 975, z: 1.035, r: 0 },
  { t: 8.0, from: 7.6, cx: -700, cy: 975, z: 1.06, r: -5, ease: kit.ei },
];
kit.scene('stored', {
  init(kit) {
    const blob = '<svg viewBox="0 0 100 100" style="position:absolute;inset:0;width:100%;height:100%"><path d="M18 30 C30 8 64 10 78 26 C94 44 86 76 62 84 C40 92 12 80 10 58 C8 46 12 38 18 30Z" fill="var(--main)" opacity=".85"/></svg>';
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:300px;gap:16px"><span class="sub st-k">"Layers" sounds like</span><span class="tape bl st-tp" style="font-size:84px">Photoshop</span></div>' +
      '<div class="ly-pn st-pn" style="left:120px;top:560px;width:840px">' +
        '<div class="ph">Layers</div>' +
        '<div class="ly-row st-r1"><div class="th" style="background:#f4efe8">' + blob + '</div><span>Retouch</span><span style="flex:1"></span><div class="ey st-e1"><s class="st-s1"></s></div></div>' +
        '<div class="ly-row"><div class="th" style="background:color-mix(in srgb, var(--accent) 18%, #f4efe8)">' + UI.bottle('', 'left:32px;top:6px', 26) + '</div><span>Photo · camera</span><span style="flex:1"></span><div class="ey"></div></div>' +
      '</div>' +
      UI.print('st-ph', 200, 920, 520, 440, UI.bottle('', 'left:200px;top:70px', 120) + '<div class="st-bl" style="position:absolute;left:250px;top:90px;width:200px;height:170px">' + blob + '</div>') +
      UI.img(kit, 'eye.webp', 'st-eye', 'left:740px;top:930px;width:260px') +
      '<div class="words" style="left:230px;top:1290px"><span class="tag st-tg">Captured by a camera</span></div>' +
      '<div class="words" style="left:120px;top:1400px;gap:4px"><span class="line st-h1" style="font-size:120px">Stored</span><span class="line pink st-h2" style="font-size:120px">data</span></div>',
      2400, '', 'window', UI.ghost('Stored', -60, 1350, 420));
    const q = this.v.q;
    this.k = q('.st-k').style; this.tp = q('.st-tp').style; this.pn = q('.st-pn').style; this.ph = q('.st-ph').style;
    this.e1 = q('.st-e1'); this.s1 = q('.st-s1').style; this.r1 = q('.st-r1').style; this.bl = q('.st-bl').style;
    this.eye = q('.st-eye').style; this.tg = q('.st-tg').style;
    this.h1 = UI.letters(q('.st-h1'), 31, 2.3, 0.32); this.h2 = UI.letters(q('.st-h2'), 32, 2.62, 0.26);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.25, 0.5));
    UI.slam(this.tp, t, 0.6, 0.22, -2, 1.5);
    UI.card(this.pn, t, 1.2, 99, 1, 160);
    UI.card(this.ph, t, 1.5, 99, -1.5, 200);
    UI.reveal(this.h1, t); UI.reveal(this.h2, t);
    UI.pop(this.eye, t, 3.6, -6, 240);
    // the top layer's eye switches off: the retouch goes, the camera's pixels stay
    const off = t >= 4.6;
    this.e1.classList.toggle('off', off);
    this.s1.opacity = off ? 1 : 0; this.s1.transform = 'rotate(-40deg) scaleX(' + eob(seg(t, 4.6, 4.8), 1.4) + ')';
    this.r1.opacity = off ? 0.45 : 1;
    this.bl.opacity = (1 - seg(t, 4.6, 4.75)).toFixed(3);
    this.bl.transform = 'scale(' + lerp(1, 0.6, seg(t, 4.6, 4.75)) + ')';
    UI.slam(this.tg, t, 5.6, 0.22, -1.5, 1.4);
    UI.punch(this.v.roll, t, [0.6, 4.6, 5.6], 0.04);
  },
});
