const { seg, eo, ei, eio, eob, lerp } = kit;
// frame 0 is already mid-action: the upload bar is running under a full credential panel
const KEYS = [
  { t: 0, cx: 540, cy: 888, z: 1.085, r: -2.4 },
  { t: 0.55, from: 0.05, cx: 540, cy: 940, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.6, cx: 540, cy: 952, z: 1.03, r: 1 },
  { t: 5.0, from: 4.6, cx: 1640, cy: 952, z: 1.06, r: 5, ease: kit.ei },
];
const ROWS = [
  ['Content type', '<b>AI generated</b>'],
  ['Signed manifest', '<b>Present</b>'],
  ['Issued', '11:42'],
];
kit.scene('hook', {
  init(kit) {
    const rows = ROWS.map((r, i) => '<div class="ac-row hk-r' + i + '" style="top:' + (118 + i * 96) + 'px"><span>' + r[0] + '</span><span>' + r[1] + '</span></div>').join('');
    this.v = UI.build(kit,
      '<div class="words" style="left:120px;top:318px;width:860px;align-items:flex-start"><span class="sub hk-k">Content credentials</span></div>' +
      '<div class="ac-pan hk-pan" style="left:134px;top:378px;width:826px;height:520px">' +
        '<div class="ac-hd">asset-4417.png</div>' + rows +
        '<div class="ac-none hk-non" style="top:216px;opacity:0">No credentials found</div>' +
        '<div class="ac-bar hk-bar" style="left:26px;right:26px;top:428px"><i class="hk-fill"></i></div>' +
        '<div class="ac-row hk-up" style="top:452px;border:0;height:48px;font-size:28px"><span>Uploading</span><span class="hk-pct">55%</span></div>' +
      '</div>' +
      UI.anim(kit, 'crackloupe', 'hk-lp', 'left:600px;top:812px', 400) +
      '<div class="words" style="left:110px;top:1128px;width:860px;align-items:flex-start"><span class="stamp hk-s" style="position:relative;font-size:70px;transform-origin:0 50%">Pipeline deleted it</span></div>' +
      '<div class="words" style="left:110px;top:1262px;width:860px;align-items:flex-start"><span class="tag hk-tg">Same file, after upload</span></div>',
      2600, '', 'window', UI.ghost('Marked', -70, 1180, 470));
    const q = this.v.q;
    this.k = q('.hk-k').style; this.pan = q('.hk-pan').style;
    this.rows = ROWS.map((r, i) => q('.hk-r' + i).style);
    this.non = q('.hk-non').style; this.fill = q('.hk-fill').style;
    this.up = q('.hk-up').style; this.pct = q('.hk-pct');
    this.lp = q('.hk-lp').style; this.s = q('.hk-s').style; this.tg = q('.hk-tg').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.frame(this.lp, t);
    this.k.opacity = 1;
    this.pan.transform = 'rotate(' + (-0.5 + 0.28 * Math.sin(t * 0.9)).toFixed(3) + 'deg)';
    // the upload finishes, and the rows go with it
    const up = 0.55 + 0.45 * eo(seg(t, 0, 0.95));
    this.fill.transform = 'scaleX(' + up.toFixed(4) + ')';
    this.pct.textContent = Math.round(up * 100) + '%';
    const gone = seg(t, 1.0, 1.18);
    for (let i = 0; i < this.rows.length; i++) {
      const g = seg(t, 1.0 + i * 0.06, 1.14 + i * 0.06);
      this.rows[i].opacity = (1 - g).toFixed(3);
      this.rows[i].transform = 'translateX(' + (g * 26).toFixed(1) + 'px)';
    }
    this.up.opacity = (1 - gone).toFixed(3);
    this.fill.opacity = (1 - gone).toFixed(3);
    this.non.opacity = eo(seg(t, 1.2, 1.55)).toFixed(3);
    UI.pop(this.lp, t, 1.6, -7, 230);
    UI.slam(this.s, t, 2.6, 0.24, -3, 1.7);
    UI.pop(this.tg, t, 3.4, -1, -70);
    UI.punch(this.v.roll, t, [1.05, 2.6], 0.05);
  },
});
