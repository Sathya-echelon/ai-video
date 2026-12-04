const { seg, eo, ei, eio, eob, lerp } = kit;
// Frame 0 is already mid-action and is the poster: the log is open, the row is marked,
// the cursor sits on the name. The camera only eases out of its push.
const KEYS = [
  { t: 0, cx: 520, cy: 920, z: 1.12, r: -2.5 },
  { t: 0.6, from: 0, cx: 540, cy: 950, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.6, from: 0.7, cx: 540, cy: 952, z: 1.03, r: 0 },
  { t: 5.0, from: 4.6, cx: 1600, cy: 952, z: 1.06, r: 5, ease: kit.ei },
];
const ROWS = [['02:09', 'Login', 0], ['02:11', 'Assign', 0], ['02:14', 'Update', 1], ['02:16', 'Export', 0]];
kit.scene('hook', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words hk-w" style="left:130px;top:300px;width:860px">' +
        '<span class="sub hk-sb">Your agent acted today</span>' +
        '<span class="line m hk-l1">The log</span>' +
        '<span class="line m pink hk-l2">Says you</span>' +
      '</div>' +
      '<div class="ag-pan hk-pan" style="left:120px;top:700px;width:720px;height:466px">' +
        '<div class="ag-hd"><u></u>Audit trail</div>' +
        '<div class="ag-cols"><span class="ag-t">Time</span><span class="ag-a">Action</span><span class="ag-w">Actor</span></div>' +
        ROWS.map(r => '<div class="ag-r' + (r[2] ? ' on' : '') + '"><span class="ag-t">' + r[0] + '</span><span class="ag-a">' + r[1] + '</span><span class="ag-w"><b>A. Mendis</b></span></div>').join('') +
      '</div>' +
      '<div class="ag-mark hk-mk" style="left:116px;top:986px;width:728px;height:92px"></div>' +
      '<svg class="art hk-sv" viewBox="0 0 1080 2400" preserveAspectRatio="none">' +
        '<path class="pk-line hk-un" style="stroke-width:13" d="M512 1070 Q600 1062 696 1068"/>' +
      '</svg>' +
      UI.anim(kit, 'handmouse', 'hk-cur', 'left:634px;top:1004px', 300) +
      '<div class="words" style="left:130px;top:1222px;width:760px"><span class="tag hk-tg">Nobody was at the desk</span></div>' +
      '<div class="words" style="left:150px;top:1340px;width:760px"><span class="stamp hk-s" style="position:relative;font-size:64px;transform-origin:0 50%">Asleep at 02:14</span></div>',
      2400, '', 'window', UI.ghost('Actor', -70, 1210, 440));
    const q = this.v.q;
    this.sb = q('.hk-sb').style; this.mk = q('.hk-mk').style;
    this.cur = q('.hk-cur').style; this.tg = q('.hk-tg').style;
    this.pan = q('.hk-pan').style; this.s = q('.hk-s').style;
    this.un = UI.draw(q('.hk-un'));
    this.L1 = UI.letters(q('.hk-l1'), 41, -0.62, 0.34);
    this.L2 = UI.letters(q('.hk-l2'), 42, -0.50, 0.38);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.003);
    UI.frame(this.cur, t);
    this.sb.opacity = 1;
    UI.reveal(this.L1, t); UI.reveal(this.L2, t);
    this.pan.transform = 'rotate(' + (-0.5 + 0.25 * Math.sin(t * 0.8)).toFixed(3) + 'deg)';
    UI.slam(this.mk, t, -0.35, 0.26, 0, 1.45);
    UI.pop(this.cur, t, -0.35, -4, 170);
    this.cur.transform = 'translateY(' + (Math.sin(t * 2.1) * 7).toFixed(2) + 'px) rotate(' + (-4 + Math.sin(t * 1.4) * 1.5).toFixed(2) + 'deg)';
    this.un(eo(seg(t, 0.9, 1.45)));
    UI.pop(this.tg, t, 2.2, -1, -60);
    UI.slam(this.s, t, 3.2, 0.26, -3, 1.7);
    UI.punch(this.v.roll, t, [1.0, 3.2], 0.05);
  },
});
