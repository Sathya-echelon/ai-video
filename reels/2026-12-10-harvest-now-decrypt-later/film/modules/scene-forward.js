const { seg, eo, ei, eio, eob, lerp } = kit;
// in from the right: the forward-secrecy shield stops a stolen key, then broken math walks straight through
const KEYS = [
  { t: 0, cx: 1620, cy: 960, z: 1.06, r: 5 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 5.6, from: 0.42, cx: 540, cy: 970, z: 1.04, r: 0 },
  { t: 6.0, from: 5.6, cx: 540, cy: -500, z: 1.05, r: -3, ease: kit.ei },
];
kit.scene('forward', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:100px;top:340px"><span class="tape bl fw-t" style="font-size:70px;transform-origin:50% 50%">Forward secrecy</span></div>' +
      '<svg class="art" viewBox="0 0 1080 2600" preserveAspectRatio="none">' +
        '<g class="fw-sh" style="transform-origin:540px 760px"><path class="hn-sh" d="M540 540 L700 600 C700 760 650 880 540 950 C430 880 380 760 380 600 Z"/>' +
        '<path class="hn-crk fw-c" d="M560 545 L520 640 L575 700 L505 790 L560 860 L530 945"/></g>' +
      '</svg>' +
      '<div class="hn-w fw-key" style="left:0;top:640px;width:120px">' + UI.img(kit, 'key.webp', '', 'width:120px') + '</div>' +
      '<div class="hn-w fw-bl" style="left:0;top:640px;width:170px">' + UI.img(kit, 'brokenlock.webp', '', 'width:170px') + '</div>' +
      '<div class="words" style="left:100px;top:1010px;gap:16px">' +
        '<span class="node fw-n1">Stolen server key - stopped</span>' +
        '<span class="node fw-n2" style="background:var(--main)">Broken math - gets through</span>' +
      '</div>' +
      '<div class="words" style="left:0;top:700px;width:1080px;align-items:center"><span class="stamp solid fw-s" style="position:relative;font-size:84px;transform-origin:50% 50%">Won’t save you</span></div>',
      2600, '', 'window', UI.ghost('Secrecy', -60, 1400, 420));
    const q = this.v.q;
    this.tp = q('.fw-t').style; this.sh = q('.fw-sh').style; this.key = q('.fw-key').style; this.bl = q('.fw-bl').style;
    this.c = UI.draw(q('.fw-c')); this.n1 = q('.fw-n1').style; this.n2 = q('.fw-n2').style; this.s = q('.fw-s').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.slam(this.tp, t, 0.45, 0.22, -3, 1.7);
    const sp = seg(t, 0.7, 1.0);
    this.sh.opacity = sp > 0 ? 1 : 0;
    const hit = 1.65, rk = seg(t, hit, hit + 0.12) * (1 - seg(t, hit + 0.12, hit + 0.4));
    this.sh.transform = 'scale(' + (0.6 + 0.4 * eob(sp, 1.5) - 0.04 * rk).toFixed(3) + ') rotate(' + (rk * 3).toFixed(2) + 'deg)';
    // the stolen key flies in from the right and bounces off the shield
    const a = seg(t, 1.2, hit), b = seg(t, hit, hit + 0.55);
    this.key.opacity = t >= 1.2 && t < 3.0 ? 1 - seg(t, 2.6, 3.0) : 0;
    const kx = t < hit ? lerp(1120, 700, ei(a)) : lerp(700, 880, eo(b)), ky = t < hit ? 0 : -Math.sin(b * Math.PI) * 90 + b * 140;
    this.key.transform = 'translate(' + kx.toFixed(1) + 'px,' + ky.toFixed(1) + 'px) rotate(' + (t < hit ? -20 : -20 + b * 140).toFixed(1) + 'deg)';
    UI.slam(this.n1, t, hit + 0.15, 0.22, -1, 1.5);
    // broken math passes straight through, cracking it
    const thru = 3.2, m = seg(t, 2.6, 3.8);
    this.bl.opacity = m > 0 && m < 1 ? 1 : 0;
    this.bl.transform = 'translateX(' + lerp(1120, -260, m).toFixed(1) + 'px) rotate(' + (-8 + m * 10).toFixed(1) + 'deg)';
    this.c(eo(seg(t, thru - 0.05, thru + 0.25)));
    UI.slam(this.n2, t, thru + 0.2, 0.22, 1, 1.5);
    UI.slam(this.s, t, 4.25, 0.24, -6, 1.8);
    UI.punch(this.v.roll, t, [hit, thru, 4.25], 0.045);
  },
});
