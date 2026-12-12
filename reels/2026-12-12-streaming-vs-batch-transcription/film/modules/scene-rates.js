const { seg, eo, ei, eio, eob, lerp } = kit;
// from above: the two reported error rates count up; the footnote says where they come from
const KEYS = [
  { t: 0, cx: 540, cy: -400, z: 1.05, r: 3 },
  { t: 0.4, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.4, cx: 540, cy: 964, z: 1.04, r: 0 },
  { t: 5.0, from: 4.6, cx: -700, cy: 970, z: 1.05, r: -5, ease: kit.ei },
];
kit.scene('rates', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:80px;top:300px"><span class="sub rt-k" style="font-size:38px">Google reports · words wrong</span></div>' +
      '<div class="words" style="left:80px;top:420px;gap:6px"><span class="tape pk rt-t1" style="font-size:46px;transform-origin:50% 50%">Live · streaming</span><span class="num pink rt-n1" style="font-size:230px">0.0%</span></div>' +
      '<svg class="art" viewBox="0 0 1080 2400" style="height:2400px"><path class="pk-line rt-u" d="M90 712 C 240 694, 420 722, 640 700"/></svg>' +
      '<div class="words" style="left:80px;top:840px;gap:6px"><span class="tape bl rt-t2" style="font-size:46px;transform-origin:50% 50%">Recorded</span><span class="num bluet rt-n2" style="font-size:230px">0.0%</span></div>' +
      '<div class="cl-w rt-sw" style="position:absolute;left:740px;top:400px;width:250px">' + UI.anim(kit, 'stopwatch', '', 'position:relative', 250) + '</div>' +
      '<div class="rt-ds" style="position:absolute;left:720px;top:880px;width:290px">' + UI.img(kit, 'docstack.webp', '', 'position:relative;width:290px') + '</div>' +
      '<div class="words" style="left:80px;top:1320px;gap:16px">' +
        '<span class="tag rt-g1" style="font-size:30px">Google-reported · Artificial Analysis</span>' +
        '<span class="tag rt-g2" style="font-size:30px;border-color:var(--main)">Different models, different tests</span>' +
      '</div>',
      2400, '', 'window', UI.ghost('Error', -40, 1560, 460));
    const q = this.v.q;
    this.k = q('.rt-k').style; this.t1 = q('.rt-t1').style; this.t2 = q('.rt-t2').style;
    this.n1 = q('.rt-n1'); this.n2 = q('.rt-n2'); this.u = UI.draw(q('.rt-u'));
    this.sw = q('.rt-sw').style; this.ss = q('.rt-sw .spr').style; this.ds = q('.rt-ds').style;
    this.g1 = q('.rt-g1').style; this.g2 = q('.rt-g2').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.25, 0.5));
    UI.slam(this.t1, t, 0.5, 0.2, -3, 1.5); UI.slam(this.t2, t, 1.3, 0.2, 2, 1.5);
    this.n1.textContent = (2.6 * eo(seg(t, 0.6, 1.5))).toFixed(1) + '%';
    this.n2.textContent = (2.2 * eo(seg(t, 1.4, 2.3))).toFixed(1) + '%';
    this.n1.style.opacity = t >= 0.6 ? 1 : 0; this.n2.style.opacity = t >= 1.4 ? 1 : 0;
    this.u(eo(seg(t, 1.6, 2.0)));
    UI.pop(this.sw, t, 0.7, 6, 220); UI.frame(this.ss, t);
    UI.pop(this.ds, t, 1.5, -4, 220);
    UI.slam(this.g1, t, 2.9, 0.2, -1, 1.3); UI.slam(this.g2, t, 3.4, 0.2, 1, 1.3);
    UI.punch(this.v.roll, t, [0.5, 1.3, 2.9, 3.4], 0.03);
  },
});
