const { seg, eo, ei, eob, lerp } = kit;
// lands on the dashboard, holds dead still on the flat line, then pulls back
const KEYS = [
  { t: 0, cx: -600, cy: 900, z: 1.07, r: 4 },
  { t: 0.5, from: 0, cx: 540, cy: 900, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.6, cx: 540, cy: 916, z: 1.03, r: 0 },
  { t: 5.25, from: 4.6, cx: 540, cy: 1890, z: 1.0, r: -1 },
  { t: 8.6, from: 5.35, cx: 540, cy: 1906, z: 1.03, r: 0 },
  { t: 9.0, from: 8.6, cx: 540, cy: 2880, z: 1.05, r: 3, ease: kit.ei },
];
const PX = 118, PY = 420, PW = 844, PH = 520;
const N = 40;
kit.scene('blind', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:118px;top:330px;width:844px"><span class="sub bl-k">On the dashboard</span></div>' +
      '<div class="dpanel bl-p" style="left:' + PX + 'px;top:' + PY + 'px;width:' + PW + 'px;height:' + PH + 'px">' +
        '<div class="dgrid"></div>' +
        '<svg class="art" viewBox="0 0 ' + PW + ' ' + PH + '" preserveAspectRatio="none">' +
          '<path class="bl-flat" style="fill:none;stroke:var(--accent);stroke-width:10;stroke-linecap:round"/>' +
          '<path class="bl-fall" style="fill:none;stroke:var(--main);stroke-width:10;stroke-linecap:round"/>' +
        '</svg></div>' +
      '<span class="chip2 bl bl-c1" style="left:160px;top:452px">False alarms</span>' +
      '<span class="chip2 pk bl-c2" style="left:160px;top:852px">Unsafe caught</span>' +
      '<div class="words" style="left:118px;top:1000px;width:844px"><span class="line bl-h" style="font-size:96px">Nothing moves</span></div>' +
      '<div class="words" style="left:118px;top:1118px;width:700px"><span class="tag bl-tg">No spike to see</span></div>' +
      '<div class="words" style="left:118px;top:1540px;width:844px"><span class="sub bl-k2">So nobody looks</span></div>' +
      UI.img(kit, 'computer.webp', 'bl-cp', 'left:118px;top:1640px;width:300px') +
      '<div class="words" style="left:470px;top:1700px;width:500px"><span class="stamp bl bl-s" style="position:relative;font-size:124px;transform-origin:50% 50%">Clear</span></div>' +
      '<div class="words" style="left:118px;top:2010px;width:844px"><span class="line pink bl-h2" style="font-size:92px">Filter blind</span></div>' +
      '<div class="words" style="left:118px;top:2130px;width:700px"><span class="tag bl-tg2">Unsafe recall falls alone</span></div>',
      2900, '', 'dark', UI.ghost('Blind', -60, 1210, 470));
    const q = this.v.q;
    this.k = q('.bl-k').style; this.k2 = q('.bl-k2').style;
    this.p = q('.bl-p').style; this.cp = q('.bl-cp').style; this.s = q('.bl-s').style;
    this.c1 = q('.bl-c1').style; this.c2 = q('.bl-c2').style;
    this.tg = q('.bl-tg').style; this.tg2 = q('.bl-tg2').style;
    this.flat = q('.bl-flat'); this.fall = q('.bl-fall');
    this.h = q('.bl-h'); this.h2 = q('.bl-h2');
    this.hl = UI.letters(this.h, 111, 2.9, 0.34);
    this.hl2 = UI.letters(this.h2, 112, 7.0, 0.3);
    this.n = kit.vnoise(404);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    // part A clears before the camera pulls back to part B
    const fa = 1 - eo(seg(t, 4.7, 5.08));
    this.k.opacity = eo(seg(t, 0.15, 0.45)) * fa;
    UI.pop(this.p, t, 0.35, -0.5, 180);
    this.p.opacity = (+this.p.opacity || 0) * fa;
    this.h.style.opacity = fa;
    // the watched line stays flat and steady; the one nobody plots slides away under it
    const gf = eo(seg(t, 0.8, 4.2)), gd = eo(seg(t, 1.2, 4.4));
    const pts = (fn, g) => {
      let d = '';
      for (let i = 0; i <= N; i++) {
        const u = i / N, x = 30 + u * (PW - 60), y = fn(u, g);
        d += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
      }
      return d;
    };
    const lim = Math.min(1, gf);
    this.flat.setAttribute('d', pts((u) => 150 + this.n(u * 3) * 5, gf).split(' ').slice(0, Math.max(2, Math.round(lim * (N + 1)))).join(' '));
    const lim2 = Math.min(1, gd);
    this.fall.setAttribute('d', pts((u) => 300 + u * 150 * Math.min(1, gd * 1.1), gd).split(' ').slice(0, Math.max(2, Math.round(lim2 * (N + 1)))).join(' '));
    this.flat.style.opacity = gf > 0 ? 1 : 0;
    this.fall.style.opacity = gd > 0 ? 0.9 : 0;
    this.c1.opacity = eo(seg(t, 0.9, 1.15)) * fa;
    this.c2.opacity = eo(seg(t, 3.6, 3.9)) * 0.95 * fa;
    UI.reveal(this.hl, t);
    UI.pop(this.tg, t, 4.0, -1, 60);
    this.tg.opacity = (+this.tg.opacity || 0) * fa;
    this.k2.opacity = eo(seg(t, 5.1, 5.4));
    UI.pop(this.cp, t, 5.3, -4, 230);
    UI.slam(this.s, t, 5.7, 0.24, -3, 1.7);
    // the stamped all-clear greys out as the second line is still falling behind it
    const g2 = eo(seg(t, 7.4, 8.1));
    this.cp.filter = 'drop-shadow(20px 28px 16px rgba(0,0,0,.36)) grayscale(' + g2.toFixed(3) + ') opacity(' + (1 - 0.55 * g2).toFixed(3) + ')';
    UI.reveal(this.hl2, t);
    UI.pop(this.tg2, t, 8.2, -1, 60);
    UI.punch(this.v.roll, t, [0.35, 5.7], 0.045);
  },
});
