const { seg, eo, ei, eio, eob, lerp } = kit;
// in from the left: the gavel over a copier making the copy; tilt down to the statutory range
const KEYS = [
  { t: 0, cx: -560, cy: 960, z: 1.06, r: -5 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.9, from: 0.42, cx: 540, cy: 966, z: 1.03, r: 0 },
  { t: 5.35, from: 4.9, cx: 540, cy: 1960, z: 1.0, r: 1 },
  { t: 10.6, from: 5.35, cx: 540, cy: 1966, z: 1.03, r: 0 },
  { t: 11.0, from: 10.6, cx: 540, cy: 3200, z: 1.05, r: -4, ease: kit.ei },
];
kit.scene('law', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:90px;top:320px;gap:12px">' +
        '<span class="sub lw-k" style="font-size:38px">The court: that copy is</span>' +
        '<span class="line lw-h1" style="font-size:150px">Harm</span>' +
        '<span class="line pink lw-h2" style="font-size:150px">enough</span>' +
        '<span class="sub lw-k2" style="font-size:36px">for the case to proceed</span>' +
      '</div>' +
      '<div class="cl-w lw-cp" style="left:90px;top:800px;width:400px">' + UI.anim(kit, 'copier', '', 'position:relative', 400) + '</div>' +
      '<div class="cl-art lw-p1" style="left:560px;top:860px;width:220px;padding:16px 18px;gap:8px"><div class="cl-p"><i></i><i></i><i style="width:60%"></i></div><div class="cl-p"><i></i><i style="width:70%"></i></div></div>' +
      '<div class="cl-art lw-p2" style="left:560px;top:860px;width:220px;padding:16px 18px;gap:8px"><div class="cl-p"><i></i><i></i><i style="width:60%"></i></div><div class="cl-p"><i></i><i style="width:70%"></i></div></div>' +
      '<div class="cl-w lw-gv" style="left:700px;top:1000px;width:300px">' + UI.anim(kit, 'gavel', '', 'position:relative', 300) + '</div>' +
      '<div class="words" style="left:330px;top:1190px"><span class="node lw-n" style="font-size:30px;transform-origin:50% 50%">Copy made in extraction</span></div>' +
      '<div class="words" style="left:90px;top:1330px;gap:12px">' +
        '<span class="sub lw-k3" style="font-size:38px">Knowingly stripping it</span>' +
        '<span class="num lw-n1" style="font-size:150px">$2,500-</span>' +
        '<span class="num pink lw-n2" style="font-size:150px">$25,000</span>' +
        '<span class="tag lw-tg" style="font-size:34px">per violation · 17 U.S.C. § 1203</span>' +
      '</div>' +
      '<div class="cl-w lw-co" style="left:660px;top:1380px;width:300px">' + UI.img(kit, 'coins.webp', '', 'width:300px') + '</div>' +
      '<div class="words" style="left:100px;top:2100px"><span class="stamp solid lw-s" style="position:relative;font-size:62px;transform-origin:50% 50%">Intent: undecided</span></div>',
      3400, '', 'spot', UI.ghost('Law', -40, 1150, 520));
    const q = this.v.q;
    this.k = q('.lw-k').style; this.k2 = q('.lw-k2').style; this.cp = q('.lw-cp').style; this.cs = q('.lw-cp .spr').style;
    this.p1 = q('.lw-p1').style; this.p2 = q('.lw-p2').style; this.gv = q('.lw-gv').style; this.gs = q('.lw-gv .spr').style;
    this.n = q('.lw-n').style; this.k3 = q('.lw-k3').style;
    this.n1 = q('.lw-n1').style; this.n2 = q('.lw-n2'); this.tg = q('.lw-tg').style; this.co = q('.lw-co').style; this.s = q('.lw-s').style;
    this.h1 = UI.letters(q('.lw-h1'), 61, 2.6, 0.25); this.h2 = UI.letters(q('.lw-h2'), 62, 2.95, 0.35);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.pop(this.cp, t, 0.35, -2, 260); UI.frame(this.cs, t);
    UI.pop(this.p1, t, 0.7, 4, 160);
    // the copier spits out a second copy beside the first
    const cp = eo(seg(t, 1.2, 1.7));
    this.p2.opacity = cp > 0 ? 1 : 0;
    this.p2.transform = 'translate(' + lerp(-300, 50, cp).toFixed(1) + 'px,' + lerp(40, 70, cp).toFixed(1) + 'px) rotate(' + lerp(0, -6, cp).toFixed(2) + 'deg)';
    UI.pop(this.gv, t, 1.9, 3, 240); UI.frame(this.gs, t);
    UI.slam(this.n, t, 2.2, 0.22, -3, 1.6);
    this.k.opacity = eo(seg(t, 2.35, 2.6));
    UI.reveal(this.h1, t); UI.reveal(this.h2, t);
    this.k2.opacity = eo(seg(t, 3.5, 3.8));
    this.k3.opacity = eo(seg(t, 5.35, 5.6));
    UI.slam(this.n1, t, 5.8, 0.22, 0, 1.4);
    // the upper figure counts up as it lands
    const c = eo(seg(t, 6.4, 7.1));
    this.n2.style.opacity = c > 0 ? 1 : 0;
    const txt = '$' + UI.num(lerp(2500, 25000, c));
    if (this.n2.textContent !== txt) this.n2.textContent = txt;
    UI.pop(this.co, t, 6.6, 3, 240);
    UI.pop(this.tg, t, 7.3, -1, 90);
    UI.slam(this.s, t, 8.4, 0.24, -4, 1.8);
    for (const st of [this.cp, this.p1, this.p2, this.gv, this.n, this.k, this.k2]) UI.out(st, t, 4.9, 0.3);
    UI.punch(this.v.roll, t, [2.2, 5.8, 7.1, 8.4], 0.045);
  },
});
