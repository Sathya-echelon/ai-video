const { seg, eo, ei, eio, eob, lerp } = kit;
// from below: a hand clicks CLEAN HTML, the page drops into the shredder; who decides what counts?
const KEYS = [
  { t: 0, cx: 540, cy: 2300, z: 1.05, r: 4 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.42, cx: 540, cy: 962, z: 1.04, r: 0 },
  { t: 5.0, from: 4.6, cx: -700, cy: 970, z: 1.06, r: -5, ease: kit.ei },
];
const P = n => '<div class="cl-p">' + Array.from({ length: n }, (_, i) => '<i style="width:' + (i === n - 1 ? 60 : 94) + '%"></i>').join('') + '</div>';
kit.scene('cleaner', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:100px;top:320px;gap:12px">' +
        '<span class="sub cn-k" style="font-size:40px">Who decides</span>' +
        '<span class="line cn-h1" style="font-size:150px">What’s</span>' +
        '<span class="line pink cn-h2" style="font-size:150px">content?</span>' +
      '</div>' +
      '<div class="cl-art cn-art" style="left:560px;top:690px;width:400px;padding:26px 28px">' +
        '<div class="cl-hd" style="font-size:36px">City votes on bus lanes</div>' +
        '<div class="cl-by" style="font-size:18px">By Dana Reyes</div>' + P(4) + P(3) +
        '<div class="cl-ft" style="font-size:14px">© 2026 The Harbor Ledger</div>' +
      '</div>' +
      '<div class="cl-w cn-sh" style="left:590px;top:1080px;width:340px">' + UI.img(kit, 'shredder.webp', '', 'width:340px') + '</div>' +
      '<div class="cl-btn cn-btn" style="left:90px;top:900px">Clean HTML</div>' +
      '<div class="cl-w cn-hd" style="left:200px;top:960px;width:360px">' + UI.img(kit, 'mousehand.webp', '', 'width:360px') + '</div>' +
      '<div class="words" style="left:110px;top:1230px"><span class="tag cn-tg" style="font-size:34px">Harmless prep?</span></div>',
      2600, '', 'window', UI.ghost('Clean', -40, 1500, 460));
    const q = this.v.q;
    this.k = q('.cn-k').style; this.art = q('.cn-art').style; this.sh = q('.cn-sh').style;
    this.btn = q('.cn-btn').style; this.H = q('.cn-art').offsetHeight || 430; this.hd = q('.cn-hd').style; this.tg = q('.cn-tg').style;
    this.h1 = UI.letters(q('.cn-h1'), 31, 2.55, 0.3); this.h2 = UI.letters(q('.cn-h2'), 32, 2.9, 0.4);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.slam(this.btn, t, 0.35, 0.22, -2, 1.5);
    const click = 1.05;
    if (t >= click && t < click + 0.16) this.btn.transform = 'rotate(-2deg) scale(.94) translateY(8px)';
    // the hand slides in from the lower left and taps the button
    const hp = eo(seg(t, 0.5, 1.0));
    this.hd.opacity = hp > 0 ? 1 : 0;
    this.hd.transform = 'translate(' + lerp(-500, 0, hp).toFixed(1) + 'px,' + (lerp(300, 0, hp) + (t >= click && t < click + 0.16 ? 10 : 0)).toFixed(1) + 'px) rotate(-6deg)';
    UI.out(this.hd, t, 1.6, 0.3);
    UI.pop(this.art, t, 0.2, 3, 240);
    UI.pop(this.sh, t, 0.45, -2, 260);
    // the page is fed down into the shredder
    const fp = eio(seg(t, 1.3, 2.4));
    if (t >= 1.3) { this.art.transform = 'translateY(' + lerp(0, 420, fp).toFixed(1) + 'px) rotate(' + lerp(3, 0, fp).toFixed(2) + 'deg)'; }
    this.art.clipPath = 'inset(-60px -60px ' + Math.max(0, 690 + this.H + 420 * fp - 1130).toFixed(0) + 'px -60px)';
    if (t >= 2.4) this.art.opacity = 0;
    this.sh.transform = (t > 1.3 && t < 2.5) ? 'translate(' + (Math.sin(t * 60) * 3).toFixed(1) + 'px,0)' : 'none';
    this.k.opacity = eo(seg(t, 2.3, 2.55));
    UI.reveal(this.h1, t); UI.reveal(this.h2, t);
    UI.pop(this.tg, t, 1.6, -2, 90); UI.out(this.tg, t, 3.8, 0.2);
    UI.punch(this.v.roll, t, [click, 3.3], 0.045);
  },
});
