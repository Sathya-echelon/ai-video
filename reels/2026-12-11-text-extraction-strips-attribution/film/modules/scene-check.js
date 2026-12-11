const { seg, eo, ei, eio, eob, lerp } = kit;
// from below: one stored chunk opened as JSON, the empty fields ringed; tilt down to the loop line over the article
const KEYS = [
  { t: 0, cx: 540, cy: 2300, z: 1.05, r: 4 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.4, from: 0.42, cx: 540, cy: 966, z: 1.03, r: 0 },
  { t: 4.85, from: 4.4, cx: 540, cy: 1960, z: 1.0, r: 1 },
  { t: 7.6, from: 4.85, cx: 540, cy: 1964, z: 1.03, r: 0 },
  { t: 8.0, from: 7.6, cx: 540, cy: 1964, z: 1.08, r: 0 },
];
const L = [['text', '"Long paragraphs stay..."', 0], ['author', 'null', 1], ['source', 'null', 1], ['licence', 'null', 1]];
kit.scene('check', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:90px;top:320px;gap:8px">' +
        '<span class="sub ck-k" style="font-size:38px">10-second check</span>' +
        '<span class="tape pk ck-t" style="font-size:74px;transform-origin:50% 50%">Check one chunk</span>' +
      '</div>' +
      '<div class="cl-js ck-js" style="left:90px;top:620px;width:900px">' +
        '<div class="hd" style="min-height:0">Vector store · chunk 0412</div>' +
        L.map((l, i) => '<div><b>"' + l[0] + '"</b>: <span class="ck-v' + (l[2] ? ' ck-e' : '') + '"></span></div>').join('') +
      '</div>' +
      L.map((l, i) => l[2] ? '<div class="cl-ring ck-r" style="left:110px;top:' + (700 + i * 66) + 'px;width:' + (70 + (l[0].length + 9) * 23) + 'px;height:76px"></div>' : '').join('') +
      '<div class="cl-w ck-mg" style="left:760px;top:900px;width:180px">' + UI.img(kit, 'magnifier.webp', '', 'width:180px') + '</div>' +
      '<div class="words" style="left:90px;top:1110px"><span class="tag ck-tg" style="font-size:34px">Author, source, licence: empty</span></div>' +
      '<div class="words" style="left:90px;top:1330px;gap:12px">' +
        '<span class="sub ck-k2" style="font-size:38px">It kept the article</span>' +
        '<span class="line ck-h1" style="font-size:118px">Threw away</span>' +
        '<span class="line pink ck-h2" style="font-size:118px">the author</span>' +
      '</div>' +
      '<div class="cl-art ck-art" style="left:120px;top:1980px;width:520px">' +
        '<div class="cl-hd" style="font-size:44px">City votes on new bus lanes</div>' +
        '<span class="cl-gap" style="height:34px"></span>' +
        '<div class="cl-p"><i></i><i></i><i></i><i style="width:58%"></i></div>' +
        '<span class="cl-gap" style="height:26px"></span>' +
      '</div>' +
      '<div class="words" style="left:620px;top:2050px"><span class="stamp ck-s" style="position:relative;font-size:56px;text-align:center;transform-origin:50% 50%">Name:<br>gone</span></div>',
      3000, '', 'soft', UI.ghost('Check', -40, 1150, 470));
    const q = this.v.q;
    this.k = q('.ck-k').style; this.t = q('.ck-t').style; this.js = q('.ck-js').style;
    this.vs = [...kit.stage.querySelectorAll('.ck-v')];
    this.r = [...kit.stage.querySelectorAll('.ck-r')].map(e => e.style);
    this.mg = q('.ck-mg').style; this.tg = q('.ck-tg').style;
    this.k2 = q('.ck-k2').style; this.art = q('.ck-art').style; this.s = q('.ck-s').style;
    this.h1 = UI.letters(q('.ck-h1'), 81, 5.1, 0.4); this.h2 = UI.letters(q('.ck-h2'), 82, 5.6, 0.45);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.25, 0.5));
    UI.slam(this.t, t, 0.5, 0.22, -3, 1.6);
    UI.pop(this.js, t, 0.8, -1, 200);
    L.forEach((l, i) => {
      const el = this.vs[i]; UI.type(el, l[1], t, 1.2 + i * 0.45, 30);
    });
    this.r.forEach((st, j) => { const p = seg(t, 2.9 + j * 0.25, 3.15 + j * 0.25); st.opacity = p > 0 ? 1 : 0; st.transform = 'scale(' + lerp(1.4, 1, eob(p, 1.5)).toFixed(3) + ') rotate(-1deg)'; });
    UI.pop(this.mg, t, 2.6, 8, 200);
    UI.pop(this.tg, t, 3.7, -1, 90);
    for (const st of [this.k, this.t, this.js, this.mg, this.tg, ...this.r]) UI.out(st, t, 4.4, 0.3);
    this.k2.opacity = eo(seg(t, 4.85, 5.1));
    UI.reveal(this.h1, t); UI.reveal(this.h2, t);
    UI.pop(this.art, t, 5.0, -2, 200);
    UI.slam(this.s, t, 6.5, 0.24, -6, 1.8);
    UI.punch(this.v.roll, t, [0.5, 2.9, 6.5], 0.04);
  },
});
