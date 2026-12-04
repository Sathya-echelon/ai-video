const { seg, eo, ei, eio, eob, lerp } = kit;
// drops back onto the opening row, resolves the actor, then tilts to the last line
const KEYS = [
  { t: 0, cx: 540, cy: -340, z: 1.08, r: -3 },
  { t: 0.45, from: 0, cx: 540, cy: 900, z: 1.0, r: 0, ease: kit.eox },
  { t: 3.7, from: 0.55, cx: 540, cy: 916, z: 1.03, r: 0 },
  { t: 4.35, from: 3.7, cx: 540, cy: 2080, z: 1.0, r: 1 },
  { t: 6.6, from: 4.45, cx: 540, cy: 2096, z: 1.03, r: 0 },
  { t: 7.0, from: 6.6, cx: 540, cy: 2102, z: 1.04, r: 0 },
];
const ROWS = [['02:09', 'Login', 0], ['02:11', 'Assign', 0], ['02:14', 'Update', 1], ['02:16', 'Export', 0]];
kit.scene('close', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:130px;top:300px;width:900px"><span class="sub cs-k">Open one audit entry</span></div>' +
      '<div class="ag-pan cs-pan" style="left:120px;top:430px;width:720px;height:466px">' +
        '<div class="ag-hd"><u></u>Audit trail</div>' +
        '<div class="ag-cols"><span class="ag-t">Time</span><span class="ag-a">Action</span><span class="ag-w">Actor</span></div>' +
        ROWS.map((r, i) => '<div class="ag-r' + (r[2] ? ' on' : '') + '"><span class="ag-t">' + r[0] + '</span><span class="ag-a">' + r[1] + '</span><span class="ag-w"><b class="cs-ac' + i + '">A. Mendis</b></span></div>').join('') +
      '</div>' +
      '<div class="ag-mark cs-mk" style="left:116px;top:716px;width:728px;height:92px"></div>' +
      UI.img(kit, 'loupe.webp', 'cs-lp', 'left:620px;top:806px;width:300px') +
      '<div class="words" style="left:130px;top:1060px;width:760px"><span class="tag cs-tg">Read the actor field</span></div>' +
      '<div class="words" style="left:130px;top:1200px;width:700px"><span class="node cs-n" style="background:var(--main)">Now you can tell</span></div>' +
      '<div class="words" style="left:130px;top:1960px;width:900px">' +
        '<span class="sub cs-k2">If it still names a person</span>' +
        '<span class="line cs-h1" style="font-size:116px">A person</span>' +
        '<span class="line pink cs-h2" style="font-size:116px">With extra</span>' +
        '<span class="line pink cs-h3" style="font-size:116px">Hands</span>' +
      '</div>' +
      '<div class="words" style="left:130px;top:2480px;width:800px"><span class="stamp cs-s" style="position:relative;font-size:70px;transform-origin:0 50%">Not governance</span></div>',
      3000, '', 'window', UI.ghost('Actor', -70, 1210, 440));
    const q = this.v.q;
    this.k = q('.cs-k').style; this.pan = q('.cs-pan').style; this.mk = q('.cs-mk').style;
    this.lp = q('.cs-lp').style; this.tg = q('.cs-tg').style; this.n = q('.cs-n').style;
    this.k2 = q('.cs-k2').style; this.s = q('.cs-s').style;
    this.ac = q('.cs-ac2');
    this.h1 = UI.letters(q('.cs-h1'), 111, 4.8, 0.3);
    this.h2 = UI.letters(q('.cs-h2'), 112, 5.3, 0.32);
    this.h3 = UI.letters(q('.cs-h3'), 113, 5.72, 0.26);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.2, 0.5));
    this.pan.transform = 'rotate(' + (-0.5 + 0.25 * Math.sin(t * 0.8)).toFixed(3) + 'deg)';
    UI.slam(this.mk, t, 0.6, 0.24, 0, 1.4);
    UI.pop(this.lp, t, 1.1, -5, 230);
    // the actor resolves from a person to the agent that acted
    this.ac.textContent = t >= 1.9 ? 'Agent-0471' : 'A. Mendis';
    this.ac.style.color = t >= 1.9 ? 'var(--accent)' : 'var(--second)';
    UI.glitch(kit, t, 1.9, 23);
    UI.pop(this.tg, t, 2.4, -1, -60);
    UI.slam(this.n, t, 3.0, 0.22, -2, 1.5);
    // part A clears before the tilt
    const gone = 1 - eo(seg(t, 3.95, 4.3));
    for (const st of [this.mk, this.lp, this.tg, this.n]) st.opacity = (+st.opacity || 0) * gone;
    this.pan.opacity = gone; this.k.opacity = (+this.k.opacity || 0) * gone;
    this.k2.opacity = eo(seg(t, 4.5, 4.8));
    UI.reveal(this.h1, t); UI.reveal(this.h2, t); UI.reveal(this.h3, t);
    UI.slam(this.s, t, 6.3, 0.26, -3, 1.7);
    UI.punch(this.v.roll, t, [0.6, 1.9, 3.0, 6.3], 0.05);
  },
});
