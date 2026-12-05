const { seg, eo, ei, eob, lerp } = kit;
// in from the right onto the three meters, tilts down to the verdict, whips out right
const KEYS = [
  { t: 0, cx: 1640, cy: 900, z: 1.07, r: -4 },
  { t: 0.5, from: 0, cx: 540, cy: 900, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.9, from: 0.6, cx: 540, cy: 918, z: 1.035, r: 0 },
  { t: 4.5, from: 3.9, cx: 540, cy: 1900, z: 1.0, r: 1 },
  { t: 7.6, from: 4.6, cx: 540, cy: 1918, z: 1.035, r: 0 },
  { t: 8.0, from: 7.6, cx: 1660, cy: 1918, z: 1.06, r: 5, ease: kit.ei },
];
const MX = [118, 400, 682], MN = ['Attention', 'Margin', 'Verdict'];
const FROM = [0.86, 0.8, 0.74], TO = [0.2, 0.17, 0.12];
kit.scene('chain', {
  init(kit) {
    const met = MX.map((x, i) => '<div class="meter ch-m" style="left:' + x + 'px;top:740px;width:240px;height:300px">' +
      '<div class="mfill ch-f" style="height:0"></div></div>').join('');
    const nds = MX.map((x, i) => '<div class="words" style="left:' + x + 'px;top:1066px;width:250px">' +
      '<span class="node ch-n" style="font-size:34px">' + MN[i] + '</span></div>').join('');
    this.v = UI.build(kit,
      '<div class="words" style="left:118px;top:330px;width:844px"><span class="sub ch-k">They traced the chain</span></div>' +
      '<div class="words" style="left:118px;top:418px;width:844px;gap:8px">' +
        '<span class="line ch-h1" style="font-size:96px">Dials fall</span>' +
        '<span class="line pink ch-h2" style="font-size:96px">together</span></div>' +
      UI.anim(kit, 'gauge', 'ch-g', 'left:718px;top:400px', 230) + met + nds +
      '<div class="words" style="left:118px;top:1560px;width:844px"><span class="sub ch-k2">And the call flips</span></div>' +
      '<div class="words" style="left:118px;top:1680px;width:844px"><span class="stamp bl ch-s" style="position:relative;font-size:146px;transform-origin:50% 50%">Allow</span></div>' +
      '<div class="words" style="left:118px;top:1920px;width:760px"><span class="tag ch-tg">Same text, new verdict</span></div>',
      2800, '', 'spot', UI.ghost('Chain', -60, 2060, 470));
    const q = this.v.q;
    this.k = q('.ch-k').style; this.k2 = q('.ch-k2').style; this.tg = q('.ch-tg').style;
    this.g = q('.ch-g').style; this.s = q('.ch-s').style;
    this.met = [...kit.stage.querySelectorAll('.ch-m')].map(e => e.style);
    this.fil = [...kit.stage.querySelectorAll('.ch-f')].map(e => e.style);
    this.nds = [...kit.stage.querySelectorAll('.ch-n')].map(e => e.style);
    this.h1 = q('.ch-h1'); this.h2 = q('.ch-h2');
    this.l1 = UI.letters(this.h1, 101, 0.5, 0.26);
    this.l2 = UI.letters(this.h2, 102, 0.85, 0.32);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.frame(this.g, t);
    // part A clears before the camera tilts down to the verdict
    const fa = 1 - eo(seg(t, 4.0, 4.4));
    this.k.opacity = eo(seg(t, 0.15, 0.45)) * fa;
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    this.h1.style.opacity = fa; this.h2.style.opacity = fa;
    UI.pop(this.g, t, 0.8, 5, 200);
    this.g.opacity = (+this.g.opacity || 0) * fa;
    // each meter rises, then falls - attention first, then the margin, then the call
    this.met.forEach((st, i) => {
      const a = 1.15 + i * 0.2, p = seg(t, a, a + 0.26);
      st.opacity = p > 0 ? 1 : 0;
      st.transform = 'translateY(' + ((1 - eob(p, 1.4)) * 170).toFixed(1) + 'px)';
      const b = 2.15 + i * 0.52, d = eo(seg(t, b, b + 0.8));
      const h = lerp(FROM[i], TO[i], d);
      this.fil[i].height = (h * 100).toFixed(1) + '%';
      this.fil[i].background = d > 0.55 ? 'var(--main)' : 'var(--accent)';
      UI.slam(this.nds[i], t, a + 0.26, 0.2, i === 1 ? 1.5 : -1.5, 1.5);
      this.nds[i].opacity = (+this.nds[i].opacity || 0) * fa;
      st.opacity = (+st.opacity || 0) * fa;
    });
    this.k2.opacity = eo(seg(t, 4.5, 4.8));
    UI.slam(this.s, t, 4.95, 0.26, -3, 1.75);
    UI.pop(this.tg, t, 6.0, -1, 70);
    UI.punch(this.v.roll, t, [2.15, 2.67, 3.19, 4.95], 0.05);
  },
});
