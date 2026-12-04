const { seg, eo, ei, eio, eob, lerp } = kit;
// drops in from above, pulls the two badges apart, lands the date
const KEYS = [
  { t: 0, cx: 540, cy: -320, z: 1.08, r: -3 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.5, cx: 540, cy: 976, z: 1.03, r: 0 },
  { t: 5.0, from: 4.6, cx: -780, cy: 976, z: 1.06, r: -5, ease: kit.ei },
];
const badge = (cls, big, who, left, col) =>
  '<div class="bdg ' + cls + '" style="left:' + left + 'px;top:560px;width:280px"><i class="bpin"></i><i class="bclip"></i>' +
  '<div class="hd">Access</div><i class="hole"></i><b>Signed in</b><i style="font-size:84px' + (col ? ';color:' + col : '') + '">' + big + '</i><small>' + who + '</small></div>';
kit.scene('split', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:130px;top:300px;width:900px">' +
        '<span class="sub sp-k">Now they come apart</span>' +
        '<span class="line sp-h" style="font-size:96px">Agent identity</span>' +
      '</div>' +
      '<svg class="art sp-sv" viewBox="0 0 1080 2400" preserveAspectRatio="none">' +
        '<path class="pk-line sp-cut" style="stroke-width:16" d="M540 520 L540 880"/>' +
      '</svg>' +
      badge('sp-b1', 'You', 'Employee', 170) + badge('sp-b2', 'Agent', 'Its own id', 630, 'var(--accent)') +
      UI.img(kit, 'calendar.webp', 'sp-cal', 'left:380px;top:900px;width:320px') +
      '<div class="words" style="left:380px;top:980px;width:320px;align-items:center"><span class="num pink sp-n" style="font-size:92px">Dec 8</span></div>' +
      '<div class="words" style="left:130px;top:1240px;width:800px"><span class="tape bl sp-d" style="font-size:72px">Goes live Dec 8</span></div>' +
      '<div class="words" style="left:130px;top:1380px;width:800px"><span class="tag sp-t">For employee-facing agents</span></div>',
      2400, '', 'spot', UI.ghost('Apart', -70, 1250, 440));
    const q = this.v.q;
    this.k = q('.sp-k').style; this.cal = q('.sp-cal').style; this.n = q('.sp-n').style;
    this.d = q('.sp-d').style; this.tg = q('.sp-t').style;
    this.b1 = q('.sp-b1').style; this.b2 = q('.sp-b2').style;
    this.cut = UI.draw(q('.sp-cut'));
    this.hl = UI.letters(q('.sp-h'), 61, 0.5, 0.36);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.2, 0.5));
    UI.reveal(this.hl, t);
    // the two badges drop in together, then slide apart
    const dx = lerp(0, 90, eo(seg(t, 1.9, 2.45)));
    const drop = (st, a, rot, sx) => {
      const p = seg(t, a, a + 0.3);
      st.opacity = p > 0 ? 1 : 0;
      st.transform = 'translate(' + (sx * dx).toFixed(1) + 'px,' + ((1 - eob(p, 1.4)) * -230).toFixed(1) + 'px) rotate(' + (rot * (2 - eo(p)) + sx * dx * 0.03).toFixed(2) + 'deg)';
    };
    drop(this.b1, 1.1, -4, -1); drop(this.b2, 1.3, 4, 1);
    this.cut(eo(seg(t, 1.95, 2.5)));
    UI.pop(this.cal, t, 2.5, -4, 230);
    UI.slam(this.n, t, 2.95, 0.24, -3, 1.7);
    UI.slam(this.d, t, 3.4, 0.24, -1.5, 1.5);
    UI.pop(this.tg, t, 4.0, 0, -50);
    UI.punch(this.v.roll, t, [2.95, 3.4], 0.05);
  },
});
