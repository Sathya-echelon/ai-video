const { seg, eo, ei, eob, lerp } = kit;
// whips in from the left onto the shelf, tilts down to the transcript, drops away
const KEYS = [
  { t: 0, cx: -580, cy: 900, z: 1.08, r: 4 },
  { t: 0.5, from: 0, cx: 540, cy: 900, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.4, from: 0.6, cx: 540, cy: 918, z: 1.03, r: 0 },
  { t: 4.05, from: 3.4, cx: 540, cy: 1880, z: 1.0, r: -1 },
  { t: 7.6, from: 4.15, cx: 540, cy: 1898, z: 1.03, r: 0 },
  { t: 8.0, from: 7.6, cx: 540, cy: 2860, z: 1.05, r: 3, ease: kit.ei },
];
const HOOKX = [236, 486, 736];
const ROWS = 7;
kit.scene('toys', {
  init(kit) {
    const hooks = HOOKX.map(x => '<div class="hook2" style="left:' + x + 'px;top:846px;height:56px"></div>').join('');
    const rows = Array.from({ length: ROWS }, (_, i) =>
      '<div class="trow ty-r' + (i === 1 ? ' risk' : '') + '" style="left:118px;top:' + (1600 + i * 84) + 'px;width:520px;height:64px"></div>').join('');
    const chips = Array.from({ length: ROWS }, (_, i) =>
      '<span class="chip2 ty-c' + (i < 3 ? ' pk' : '') + '" style="left:655px;top:' + (1616 + i * 84) + 'px">' + (i < 3 ? 'Refused' : 'Answered') + '</span>').join('');
    this.v = UI.build(kit,
      '<div class="words" style="left:118px;top:340px;width:844px"><span class="sub ty-k">Retailers acted this month</span></div>' +
      '<div class="shelf ty-sh" style="left:118px;top:820px;width:844px;height:24px"></div>' + hooks +
      UI.img(kit, 'robot3.webp', 'ty-rb', 'left:400px;top:474px;width:300px') +
      '<div class="words" style="left:118px;top:920px;width:844px"><span class="tape pk ty-tp" style="position:relative;font-size:78px;transform-origin:0 50%">Pulled</span></div>' +
      '<div class="words" style="left:118px;top:1058px;width:760px"><span class="tag ty-tg">Most AI chatbot toys</span></div>' +
      '<div class="words" style="left:118px;top:1490px;width:844px"><span class="sub ty-k2">Testers found the pattern</span></div>' +
      rows + chips +
      '<div class="words" style="left:118px;top:2250px;width:844px;gap:10px">' +
        '<span class="line ty-h" style="font-size:96px">Held early</span>' +
        '<span class="line pink ty-h2" style="font-size:96px">Then it broke</span></div>',
      2900, '', 'window', UI.ghost('Pulled', -60, 1160, 460));
    const q = this.v.q;
    this.k = q('.ty-k').style; this.k2 = q('.ty-k2').style; this.tg = q('.ty-tg').style;
    this.rb = q('.ty-rb').style; this.tp = q('.ty-tp').style;
    this.sh = q('.ty-sh').style;
    this.rows = [...kit.stage.querySelectorAll('.ty-r')].map(e => e.style);
    this.chips = [...kit.stage.querySelectorAll('.ty-c')].map(e => e.style);
    this.h = q('.ty-h'); this.h2 = q('.ty-h2');
    this.hl = UI.letters(this.h, 61, 6.45, 0.3);
    this.hl2 = UI.letters(this.h2, 62, 6.85, 0.34);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    // part A clears before the camera tilts down to the transcript
    const fa = 1 - eo(seg(t, 3.5, 3.92));
    this.k.opacity = eo(seg(t, 0.15, 0.45)) * fa;
    this.sh.opacity = fa;
    // the toy pops onto the shelf, then is lifted away and the hook is left empty
    const p = UI.pop(this.rb, t, 0.6, -3, 240);
    const lift = eo(seg(t, 2.35, 2.95));
    if (lift > 0) {
      this.rb.transform = 'translateY(' + (-620 * lift).toFixed(1) + 'px) rotate(' + (-3 + 10 * lift).toFixed(2) + 'deg)';
      this.rb.opacity = 1 - lift;
    }
    this.rb.opacity = (+this.rb.opacity || 0) * fa;
    UI.slam(this.tp, t, 3.0, 0.22, -2, 1.6);
    this.tp.opacity = (+this.tp.opacity || 0) * fa;
    UI.pop(this.tg, t, 3.3, -1, 60);
    this.tg.opacity = (+this.tg.opacity || 0) * fa;
    this.k2.opacity = eo(seg(t, 4.0, 4.3));
    // the transcript builds row by row; the early ones carry a refusal, the later ones do not
    this.rows.forEach((st, i) => {
      const a = 4.2 + i * 0.22, q2 = seg(t, a, a + 0.22);
      st.opacity = q2 > 0 ? 1 : 0;
      st.transform = 'translateX(' + ((1 - eo(q2)) * -70).toFixed(1) + 'px)';
      const cs = this.chips[i], b = a + 0.1, q3 = seg(t, b, b + 0.2);
      cs.opacity = q3 > 0 ? (i < 3 ? 1 : 0.42) : 0;
      cs.transform = 'scale(' + (q3 > 0 ? eob(q3, 1.5).toFixed(3) : 0) + ')';
    });
    UI.reveal(this.hl, t); UI.reveal(this.hl2, t);
    UI.punch(this.v.roll, t, [0.6, 3.0, 6.45], 0.045);
  },
});
