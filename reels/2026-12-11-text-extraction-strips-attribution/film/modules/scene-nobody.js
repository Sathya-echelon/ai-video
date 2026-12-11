const { seg, eo, ei, eio, eob, lerp } = kit;
// drops in from above: the shredder keeps running with nobody at the controls
const KEYS = [
  { t: 0, cx: 540, cy: -400, z: 1.05, r: -3 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.6, from: 0.42, cx: 540, cy: 960, z: 1.05, r: 0 },
  { t: 4.0, from: 3.6, cx: 1640, cy: 960, z: 1.06, r: 5, ease: kit.ei },
];
kit.scene('nobody', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:100px;top:320px;gap:12px">' +
        '<span class="sub nb-k" style="font-size:40px">Nobody has to choose</span>' +
        '<span class="line nb-h1" style="font-size:150px">No one</span>' +
        '<span class="line pink nb-h2" style="font-size:150px">chose this</span>' +
      '</div>' +
      '<div class="cl-w nb-m" style="left:110px;top:780px;width:470px">' + UI.img(kit, 'automan.webp', '', 'width:470px') + '</div>' +
      '<div class="cl-w nb-sh" style="left:620px;top:820px;width:340px">' + UI.img(kit, 'shredder.webp', '', 'width:340px') + '</div>' +
      '<div class="cl-doc nb-d1" style="left:700px;top:700px">Byline</div>' +
      '<div class="cl-doc nb-d2" style="left:700px;top:700px">© Notice</div>' +
      '<div class="words" style="left:110px;top:1360px"><span class="tag nb-tg" style="font-size:38px">The scoring does it</span></div>',
      2400, '', 'dark', UI.ghost('Auto', -40, 1420, 480));
    const q = this.v.q;
    this.k = q('.nb-k').style; this.m = q('.nb-m').style; this.sh = q('.nb-sh').style;
    this.d = [q('.nb-d1').style, q('.nb-d2').style]; this.tg = q('.nb-tg').style;
    this.h1 = UI.letters(q('.nb-h1'), 51, 0.55, 0.3); this.h2 = UI.letters(q('.nb-h2'), 52, 0.95, 0.4);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.3, 0.55));
    UI.reveal(this.h1, t); UI.reveal(this.h2, t);
    UI.pop(this.m, t, 0.4, -2, 260);
    UI.pop(this.sh, t, 0.55, 2, 260);
    if (t > 1.2) this.sh.transform = 'translate(' + (Math.sin(t * 58) * 3).toFixed(1) + 'px,0) rotate(2deg)';
    // two short lines drop into the shredder on their own
    this.d.forEach((st, j) => {
      const a = 1.5 + j * 0.7, p = seg(t, a, a + 0.55);
      st.opacity = p > 0 && p < 1 ? 1 : 0;
      st.transform = 'translate(' + (j ? 30 : 0) + 'px,' + lerp(-120, 230, ei(p)).toFixed(1) + 'px) rotate(' + (j ? 6 : -5) + 'deg)';
      st.clipPath = 'inset(0 0 ' + Math.max(0, lerp(-120, 230, ei(p)) + 700 + 60 - 860).toFixed(0) + 'px 0)';
    });
    UI.pop(this.tg, t, 2.4, -2, 90);
    UI.punch(this.v.roll, t, [1.35, 2.4], 0.04);
  },
});
