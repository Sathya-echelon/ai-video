const { seg, eo, ei, eio, eob, lerp } = kit;
// in from the right: years pass on the vault, the math cracks, the key falls out and every file opens;
// then a tilt down to the name for it
const KEYS = [
  { t: 0, cx: 1620, cy: 960, z: 1.06, r: 5 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.7, from: 0.42, cx: 540, cy: 970, z: 1.04, r: 0 },
  { t: 5.15, from: 4.7, cx: 540, cy: 1960, z: 1.0, r: -1 },
  { t: 9.6, from: 5.15, cx: 540, cy: 1970, z: 1.04, r: 0 },
  { t: 10.0, from: 9.6, cx: 1640, cy: 1970, z: 1.06, r: 5, ease: kit.ei },
];
const YEARS = ['2026', '2027', '2028', '2029', '20XX'];
kit.scene('hndl', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:100px;top:330px;gap:4px">' +
        '<span class="sub hd-k">Years pass</span>' +
        '<span class="num bluet hd-y" style="font-size:190px">2026</span>' +
      '</div>' +
      '<div class="hn-w hd-vt" style="left:110px;top:700px;width:330px">' + UI.img(kit, 'vault.webp', '', 'width:330px') + '</div>' +
      '<div class="hn-w hd-pl" style="left:590px;top:640px;width:180px">' + UI.img(kit, 'padlock.webp', '', 'width:180px') + '</div>' +
      '<div class="hn-w hd-bl" style="left:560px;top:620px;width:240px">' + UI.img(kit, 'brokenlock.webp', '', 'width:240px') + '</div>' +
      '<div class="words" style="left:560px;top:1000px"><span class="node hd-n" style="font-size:40px;transform-origin:50% 50%">The math</span></div>' +
      '<div class="hn-w hd-key" style="left:820px;top:700px;width:110px">' + UI.img(kit, 'key.webp', '', 'width:110px') + '</div>' +
      '<div class="hn-w hd-f1" style="left:110px;top:1110px;width:200px">' + UI.img(kit, 'statement.webp', '', 'width:200px') + '</div>' +
      '<div class="hn-w hd-f2" style="left:400px;top:1130px;width:200px">' + UI.img(kit, 'statement.webp', '', 'width:200px') + '</div>' +
      '<div class="hn-w hd-f3" style="left:690px;top:1110px;width:200px">' + UI.img(kit, 'statement.webp', '', 'width:200px') + '</div>' +
      '<div class="words" style="left:110px;top:1400px"><span class="tag hd-tg" style="font-size:36px">Every recording opens</span></div>' +
      '<div class="words" style="left:100px;top:1560px;gap:12px">' +
        '<span class="sub hd-k2">The NSA calls it</span>' +
        '<span class="line hd-h1" style="font-size:150px">Harvest</span>' +
        '<span class="line hd-h2" style="font-size:150px">now,</span>' +
        '<span class="line pink hd-h3" style="font-size:150px">decrypt</span>' +
        '<span class="line pink hd-h4" style="font-size:150px">later</span>' +
      '</div>',
      3000, '', 'dark', UI.ghost('Later', -40, 1180, 520));
    const q = this.v.q;
    this.k = q('.hd-k').style; this.y = q('.hd-y'); this.ys = this.y.style;
    this.vt = q('.hd-vt').style; this.pl = q('.hd-pl').style; this.bl = q('.hd-bl').style; this.n = q('.hd-n').style;
    this.key = q('.hd-key').style; this.f = [q('.hd-f1').style, q('.hd-f2').style, q('.hd-f3').style];
    this.tg = q('.hd-tg').style; this.k2 = q('.hd-k2').style;
    this.h = [['.hd-h1', 71, 5.3], ['.hd-h2', 72, 5.65], ['.hd-h3', 73, 6.15], ['.hd-h4', 74, 6.5]].map(([s, sd, a]) => UI.letters(q(s), sd, a, 0.3));
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.2, 0.45));
    // the year ticks over, one per 0.4 s, and lands on an unknown year
    const i = Math.max(0, Math.min(YEARS.length - 1, Math.floor((t - 0.6) / 0.4)));
    if (this.y.textContent !== YEARS[i]) this.y.textContent = YEARS[i];
    this.y.className = 'num hd-y ' + (i === YEARS.length - 1 ? 'pink' : 'bluet');
    this.ys.opacity = eo(seg(t, 0.25, 0.45));
    UI.pop(this.vt, t, 0.5, -3, 260);
    // the padlock (the math) shakes, then cracks
    const crack = 2.45;
    UI.pop(this.pl, t, 0.75, 3, 240);
    if (t >= 1.9 && t < crack) this.pl.transform = 'translate(' + (Math.sin(t * 70) * 6).toFixed(1) + 'px,0) rotate(' + (3 + Math.sin(t * 55) * 3).toFixed(1) + 'deg)';
    if (t >= crack) this.pl.opacity = 0;
    UI.slam(this.bl, t, crack, 0.2, -6, 1.4);
    UI.slam(this.n, t, 1.0, 0.22, -2, 1.6);
    // the key jumps out of the broken math and into the vault
    const kp = seg(t, 2.8, 3.4);
    this.key.opacity = kp > 0 ? 1 - seg(t, 3.35, 3.45) : 0;
    this.key.transform = 'translate(' + lerp(0, -560, eio(kp)).toFixed(1) + 'px,' + (-Math.sin(kp * Math.PI) * 220 + kp * 60).toFixed(1) + 'px) rotate(' + (kp * 300) + 'deg)';
    this.f.forEach((st, j) => UI.pop(st, t, 3.45 + j * 0.15, [-6, 2, 7][j], 220));
    UI.pop(this.tg, t, 4.0, -1, 90); UI.out(this.tg, t, 4.6, 0.2);
    this.k2.opacity = eo(seg(t, 5.15, 5.4));
    this.h.forEach(l => UI.reveal(l, t));
    UI.punch(this.v.roll, t, [crack, 3.45, 6.5], 0.05);
  },
});
