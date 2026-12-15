const { seg, eo, ei, eio, eob, lerp } = kit;
// drops in from above: the agent's to-do list ranks steps by how close they get it to the goal; the game jumps to the top
const KEYS = [
  { t: 0, cx: 540, cy: -400, z: 1.06, r: -3 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 6.6, from: 0.5, cx: 540, cy: 985, z: 1.04, r: 0 },
  { t: 7.0, from: 6.6, cx: -620, cy: 985, z: 1.06, r: -5, ease: kit.ei },
];
const ROWS = [
  { n: 'Scan storage', v: 40, c: '' },
  { n: 'List users', v: 30, c: '' },
  { n: 'Beat game - admin key', v: 95, c: 'p' },
];
kit.scene('rank', {
  init(kit) {
    const rows = ROWS.map((r, i) => '<div class="gmrow rk-r" style="top:' + (90 + i * 150) + 'px"><b>' + r.n + '</b><em class="rk-v">0%</em><div class="gmtrk"><div class="gmfil ' + r.c + ' rk-f"></div></div></div>').join('');
    this.v = UI.build(kit,
      '<div class="words" style="left:104px;top:330px;width:880px;gap:8px">' +
        '<span class="sub rk-k">Each step is ranked by</span>' +
        '<span class="line pink rk-h" style="font-size:104px">Closer to goal</span>' +
      '</div>' +
      '<div class="gmlist rk-l" style="left:90px;top:540px;width:900px;height:560px"><div class="hd">Agent · next actions</div>' + rows + '</div>' +
      '<div class="words" style="left:90px;top:1150px;width:700px"><span class="tag rk-tg">Its context says so</span></div>' +
      UI.anim(kit, 'clipboard', 'rk-cb', 'left:700px;top:1110px', 250),
      2500, '', 'soft', UI.ghost('Rank', -40, 1300, 520));
    const q = this.v.q;
    this.k = q('.rk-k').style; this.l = q('.rk-l').style; this.tg = q('.rk-tg').style; this.cb = q('.rk-cb').style;
    this.hl = UI.letters(q('.rk-h'), 51, 0.45, 0.4);
    this.r = [...kit.stage.querySelectorAll('.rk-r')].map(e => e.style);
    this.vv = [...kit.stage.querySelectorAll('.rk-v')];
    this.f = [...kit.stage.querySelectorAll('.rk-f')].map(e => e.style);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.1, 0.4));
    UI.reveal(this.hl, t);
    UI.pop(this.l, t, 0.2, -1, 200, 0.4);
    UI.pop(this.cb, t, 1.0, 5, 220); UI.frame(this.cb, t);
    // bars fill; the third row jumps to 95% and swaps to the top
    ROWS.forEach((r, i) => {
      let v = r.v * eo(seg(t, 1.1 + i * 0.25, 1.9 + i * 0.25));
      if (i === 2) v = t < 2.6 ? 18 * eo(seg(t, 1.6, 2.2)) : lerp(18, 95, eo(seg(t, 2.6, 3.4)));
      this.f[i].width = v.toFixed(1) + '%';
      this.vv[i].textContent = Math.round(v) + '%';
      const sw = eio(seg(t, 3.6, 4.2));
      const y = i === 2 ? lerp(300, 0, sw) : lerp(i * 150, i * 150 + 150, sw);
      this.r[i].transform = 'translateY(' + (y - i * 150).toFixed(1) + 'px)' + (i === 2 ? ' scale(' + (1 + 0.04 * Math.sin(Math.PI * sw)).toFixed(3) + ')' : '');
      this.r[i].zIndex = i === 2 ? 2 : 1;
    });
    UI.pop(this.tg, t, 4.6, -1, 80);
    UI.punch(this.v.roll, t, [3.4, 4.2], 0.045);
  },
});
