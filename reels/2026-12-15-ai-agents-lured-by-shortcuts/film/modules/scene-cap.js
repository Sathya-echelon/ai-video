const { seg, eo, ei, eio, eob, lerp } = kit;
// drops in on a business agent's run log; one subtask balloons until a cap line cuts it; CAP IT. LOG IT.
const KEYS = [
  { t: 0, cx: 540, cy: -400, z: 1.06, r: -3 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 6.1, from: 0.5, cx: 540, cy: 985, z: 1.04, r: 0 },
  { t: 6.5, from: 6.1, cx: 1640, cy: 985, z: 1.06, r: 5, ease: kit.ei },
];
const ROWS = [{ n: 'Read tickets', m: 6 }, { n: 'Draft replies', m: 9 }, { n: 'Check refund page', m: 48 }];
kit.scene('cap', {
  init(kit) {
    const rows = ROWS.map((r, i) => '<div class="gmrow cp-r" style="top:' + (80 + i * 140) + 'px"><b>' + r.n + '</b><em class="cp-v">0 min</em><div class="gmtrk"><div class="gmfil ' + (i === 2 ? 'p' : '') + ' cp-f"></div></div></div>').join('');
    this.v = UI.build(kit,
      '<div class="words" style="left:104px;top:330px;width:880px"><span class="sub cp-k">Your own agents too</span></div>' +
      '<div class="gmlist cp-l" style="left:90px;top:420px;width:900px;height:520px"><div class="hd">Your agent · run log</div>' + rows +
        '<div class="gmcap cp-cap" style="left:' + (34 + 832 * 0.3) + 'px;top:150px;height:330px"><span style="top:auto;bottom:-58px">Subtask cap</span></div>' +
      '</div>' +
      '<div class="words" style="left:104px;top:1020px;width:620px;gap:10px">' +
        '<span class="line cp-h1" style="font-size:150px">Cap it.</span>' +
        '<span class="line pink cp-h2" style="font-size:150px">Log it.</span>' +
      '</div>' +
      UI.anim(kit, 'gauge', 'cp-g', 'left:700px;top:1010px', 260),
      2600, '', 'soft', UI.ghost('Cap', -40, 1300, 560));
    const q = this.v.q;
    Object.assign(this, { k: q('.cp-k').style, l: q('.cp-l').style, cap: q('.cp-cap').style, g: q('.cp-g').style });
    this.f = [...kit.stage.querySelectorAll('.cp-f')].map(e => e.style);
    this.vv = [...kit.stage.querySelectorAll('.cp-v')];
    this.l1 = UI.letters(q('.cp-h1'), 71, 3.3, 0.3);
    this.l2 = UI.letters(q('.cp-h2'), 72, 4.1, 0.3);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.1, 0.4));
    UI.pop(this.l, t, 0.15, -1, 200, 0.4);
    const capT = 2.4;
    ROWS.forEach((r, i) => {
      let m = r.m * eo(seg(t, 0.6 + i * 0.2, 1.1 + i * 0.2));
      if (i === 2) m = t < capT ? lerp(0, 48, ei(seg(t, 1.0, capT))) : lerp(Math.min(48, 48), 15, eo(seg(t, capT, capT + 0.35)));
      this.f[i].width = Math.min(100, m / 50 * 100).toFixed(2) + '%';
      this.vv[i].textContent = i === 2 && t >= capT + 0.35 ? '15 min · capped' : Math.round(m) + ' min';
    });
    const c = seg(t, capT - 0.25, capT);
    this.cap.opacity = c > 0 ? 1 : 0;
    this.cap.transform = 'translateY(' + (-260 * (1 - eob(c, 1.4))).toFixed(1) + 'px)';
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    UI.pop(this.g, t, 4.6, 5, 220); UI.frame(this.g, t);
    UI.punch(this.v.roll, t, [capT, 3.6, 4.4], 0.05);
  },
});
