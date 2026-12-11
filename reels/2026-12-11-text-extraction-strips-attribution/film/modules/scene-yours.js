const { seg, eo, ei, eio, eob, lerp } = kit;
// in from the right: your intranet files go through the same cleaner into the vector database; tilt down to the cost
const KEYS = [
  { t: 0, cx: 1640, cy: 960, z: 1.06, r: 5 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.0, from: 0.42, cx: 540, cy: 966, z: 1.03, r: 0 },
  { t: 4.45, from: 4.0, cx: 540, cy: 1960, z: 1.0, r: -1 },
  { t: 6.6, from: 4.45, cx: 540, cy: 1964, z: 1.02, r: 0 },
  { t: 7.0, from: 6.6, cx: -700, cy: 1970, z: 1.06, r: -5, ease: kit.ei },
];
const DOCS = [['Policy.pdf', ''], ['Wiki: onboarding', 'b'], ['Q3 report.pdf', ''], ['Contract v4.pdf', 'b']];
kit.scene('yours', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:90px;top:320px;gap:12px">' +
        '<span class="sub yr-k" style="font-size:38px">Your AI knowledge base</span>' +
        '<span class="line yr-h1" style="font-size:150px">Same</span>' +
        '<span class="line pink yr-h2" style="font-size:150px">cleaners</span>' +
      '</div>' +
      '<div class="cl-w yr-lt" style="left:60px;top:800px;width:280px">' + UI.anim(kit, 'letters', '', 'position:relative', 280) + '</div>' +
      '<div class="cl-w yr-sh" style="left:390px;top:780px;width:290px">' + UI.img(kit, 'shredder.webp', '', 'width:290px') + '</div>' +
      '<div class="cl-w yr-sv" style="left:760px;top:720px;width:220px">' + UI.img(kit, 'server.webp', '', 'width:220px') + '</div>' +
      '<div class="words" style="left:720px;top:1080px"><span class="tape bl yr-tp" style="font-size:34px;transform-origin:50% 50%">Vector DB</span></div>' +
      DOCS.map((d, i) => '<div class="cl-doc yr-d ' + d[1] + '" style="left:90px;top:' + (1100 + (i % 2) * 70) + 'px">' + d[0] + '</div>').join('') +
      '<div class="words" style="left:90px;top:1330px;gap:12px">' +
        '<span class="sub yr-k2" style="font-size:38px">Your assistant can quote it</span>' +
        '<span class="line yr-h3" style="font-size:150px">Can’t</span>' +
        '<span class="line pink yr-h4" style="font-size:150px">credit it</span>' +
      '</div>' +
      '<div class="cl-art yr-art" style="left:560px;top:1900px;width:380px;padding:24px 26px"><div class="cl-hd" style="font-size:30px">Q3 report</div><span class="cl-gap"></span><div class="cl-p"><i></i><i></i><i style="width:60%"></i></div><span class="cl-gap"></span></div>' +
      '<div class="words" style="left:600px;top:2190px"><span class="node yr-n" style="font-size:30px;background:var(--main);transform-origin:50% 50%">Source: ?</span></div>',
      3000, '', 'window', UI.ghost('Yours', -40, 1150, 470));
    const q = this.v.q;
    this.k = q('.yr-k').style; this.lt = q('.yr-lt').style; this.ls = q('.yr-lt .spr').style;
    this.sh = q('.yr-sh').style; this.sv = q('.yr-sv').style; this.tp = q('.yr-tp').style;
    this.d = [...kit.stage.querySelectorAll('.yr-d')].map(e => e.style);
    this.k2 = q('.yr-k2').style; this.art = q('.yr-art').style; this.n = q('.yr-n').style;
    this.h1 = UI.letters(q('.yr-h1'), 71, 0.45, 0.25); this.h2 = UI.letters(q('.yr-h2'), 72, 0.8, 0.4);
    this.h3 = UI.letters(q('.yr-h3'), 73, 5.0, 0.25); this.h4 = UI.letters(q('.yr-h4'), 74, 5.35, 0.4);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.25, 0.5));
    UI.reveal(this.h1, t); UI.reveal(this.h2, t);
    UI.pop(this.lt, t, 0.5, -3, 240); UI.frame(this.ls, t);
    UI.pop(this.sh, t, 0.65, 1, 240);
    UI.pop(this.sv, t, 0.8, 2, 240);
    UI.slam(this.tp, t, 1.1, 0.2, -3, 1.5);
    // file chips hop over the cleaner and drop into the database, one after another
    this.d.forEach((st, i) => {
      const a = 1.3 + i * 0.5, p = seg(t, a, a + 0.9);
      st.opacity = p > 0 && p < 0.97 ? 1 : 0;
      const x = lerp(0, 700, eio(p)), y = -Math.sin(p * Math.PI) * 260 + lerp(0, -260 - (i % 2) * 70, p);
      st.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) rotate(' + (p * 14 - 7).toFixed(2) + 'deg) scale(' + lerp(1, 0.55, p).toFixed(3) + ')';
    });
    if (t > 1.3 && t < 3.4) this.sh.transform = 'translate(' + (Math.sin(t * 60) * 3).toFixed(1) + 'px,0) rotate(1deg)';
    this.k2.opacity = eo(seg(t, 4.6, 4.85));
    UI.reveal(this.h3, t); UI.reveal(this.h4, t);
    UI.pop(this.art, t, 4.7, 3, 200);
    UI.slam(this.n, t, 5.9, 0.22, -4, 1.6);
    for (const st of [this.k, this.lt, this.sh, this.sv, this.tp]) UI.out(st, t, 4.0, 0.3);
    UI.punch(this.v.roll, t, [1.1, 5.9], 0.04);
  },
});
