const { seg, eo, ei, eio, eob, lerp } = kit;
// whips in from the left onto the invoice, tilts down to the quality gauge, drops out
const KEYS = [
  { t: 0, cx: -560, cy: 910, z: 1.05, r: 4 },
  { t: 0.46, from: 0, cx: 540, cy: 910, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.9, from: 0.54, cx: 540, cy: 924, z: 1.03, r: 0 },
  { t: 5.55, from: 4.9, cx: 540, cy: 2410, z: 1.0, r: -1 },
  { t: 8.55, from: 5.65, cx: 540, cy: 2424, z: 1.03, r: 0 },
  { t: 9.0, from: 8.55, cx: 540, cy: 3760, z: 1.06, r: 3, ease: kit.ei },
];
const JOBS = ['Faq reply', 'Tag a ticket', 'Spell check', 'Debug a service', 'Draft a contract'];
kit.scene('flat', {
  init(kit) {
    const rows = JOBS.map((j, i) =>
      '<div class="rtrow fl-row" style="left:120px;top:' + (556 + i * 100) + 'px;width:800px;height:84px">' +
        '<span class="rtmono">' + j + '</span>' +
        '<span class="rtrate fl-rt">One rate</span>' +
      '</div>').join('');
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:300px;width:840px;gap:16px">' +
        '<span class="sub fl-k">Most teams cut costs</span>' +
        '<span class="tape pk fl-tp" style="font-size:60px;transform-origin:0 50%">One cheap rate</span>' +
      '</div>' + rows +
      UI.anim(kit, 'ticker', 'fl-tk', 'left:140px;top:1130px', 320) +
      '<div class="words" style="left:120px;top:1400px;width:700px"><span class="tag fl-tg">Easy and hard, same price</span></div>' +
      '<div class="words" style="left:120px;top:1800px;width:840px;gap:8px">' +
        '<span class="sub fl-k2">Then on the hard ones</span>' +
        '<span class="line s fl-h1">Quality</span>' +
        '<span class="line s pink fl-h2">collapses</span>' +
      '</div>' +
      UI.anim(kit, 'gauge', 'fl-g', 'left:560px;top:2180px', 390) +
      '<div class="words" style="left:120px;top:2260px;width:700px"><span class="tag fl-tg2">Same price, worse answer</span></div>' +
      '<span class="stamp fl-s" style="left:130px;top:2520px;font-size:64px;transform-origin:50% 50%">Blunt</span>',
      3820, '', 'soft', UI.ghost('Flat', -70, 1240, 470));
    const q = this.v.q;
    this.k = q('.fl-k').style; this.tp = q('.fl-tp').style;
    this.rows = [...kit.stage.querySelectorAll('.fl-row')].map(e => e.style);
    this.rts = [...kit.stage.querySelectorAll('.fl-rt')].map(e => e.style);
    this.tk = q('.fl-tk').style; this.tg = q('.fl-tg').style;
    this.k2 = q('.fl-k2').style; this.h1 = q('.fl-h1'); this.h2 = q('.fl-h2');
    this.g = q('.fl-g').style; this.tg2 = q('.fl-tg2').style; this.s = q('.fl-s').style;
    this.l1 = UI.letters(this.h1, 41, 6.0, 0.34);
    this.l2 = UI.letters(this.h2, 42, 6.26, 0.36);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.frame(this.tk, t); UI.frame(this.g, t + 0.5);
    this.k.opacity = eo(seg(t, 0.15, 0.45));
    UI.slam(this.tp, t, 0.45, 0.22, -1.5, 1.6);
    // every job lands on the same flat rate, one after another
    this.rows.forEach((st, i) => {
      const a = 0.9 + i * 0.3, p = seg(t, a, a + 0.26);
      st.opacity = p > 0 ? 1 : 0;
      st.transform = 'translateX(' + ((1 - eob(p, 1.35)) * -280).toFixed(1) + 'px)';
      UI.slam(this.rts[i], t, a + 0.18, 0.2, i % 2 ? 1.5 : -1.5, 1.6);
    });
    UI.pop(this.tk, t, 2.7, -5, 230);
    UI.pop(this.tg, t, 3.3, -1, -70);
    this.k2.opacity = eo(seg(t, 5.75, 6.05));
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    UI.pop(this.g, t, 6.9, 3, 240);
    UI.pop(this.tg2, t, 7.4, -1, -70);
    UI.slam(this.s, t, 7.95, 0.24, -5, 1.75);
    UI.punch(this.v.roll, t, [1.08, 1.38, 1.68, 1.98, 2.28, 6.9, 7.95], 0.045);
  },
});
