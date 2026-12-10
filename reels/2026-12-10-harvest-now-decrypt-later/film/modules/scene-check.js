const { seg, eo, ei, eio, eob, lerp } = kit;
// drops in from above onto a dev-tools Security panel; the key-exchange line types itself; back to the REC dot
const KEYS = [
  { t: 0, cx: 540, cy: -400, z: 1.08, r: 3 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 6.4, from: 0.42, cx: 540, cy: 975, z: 1.04, r: 0 },
  { t: 7.0, from: 6.4, cx: 300, cy: 1270, z: 2.2, r: 0, ease: kit.ei },
];
const VAL = 'X25519MLKEM768';
kit.scene('check', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:100px;top:330px;gap:10px">' +
        '<span class="sub ck-k">10-second check</span>' +
        '<span class="line ck-h1" style="font-size:110px">Check for</span>' +
        '<span class="line pink ck-h2" style="font-size:110px">MLKEM</span>' +
      '</div>' +
      '<div class="hn-dt ck-dt" style="left:100px;top:650px;width:880px;height:370px">' +
        '<div class="hd"><i></i><i></i><i></i>Dev tools (F12)</div>' +
        '<div class="tb"><span>Elements</span><span>Network</span><span class="on">Security</span></div>' +
        '<div class="rw"><span class="lb">Connection · key exchange</span><span class="vl ck-v"></span></div>' +
      '</div>' +
      '<div class="hn-w ck-pt" style="left:580px;top:1040px;width:320px">' + UI.img(kit, 'point.webp', 'hn-mir', 'width:320px') + '</div>' +
      '<div class="words" style="left:100px;top:1240px;gap:16px">' +
        '<span class="hn-rec ck-rec" style="position:relative;align-self:flex-start"><i class="ck-dot"></i>REC</span>' +
        '<span class="tag ck-tg1" style="font-size:36px">No MLKEM?</span>' +
        '<span class="tag ck-tg2" style="font-size:36px;background:var(--main);color:#fff;border-color:var(--main)">Could be opened later</span>' +
      '</div>',
      2600, '', 'window', UI.ghost('Check', -60, 1560, 460));
    const q = this.v.q;
    this.k = q('.ck-k').style; this.dt = q('.ck-dt').style; this.vl = q('.ck-v'); this.pt = q('.ck-pt').style;
    this.rec = q('.ck-rec').style; this.dot = q('.ck-dot').style; this.t1 = q('.ck-tg1').style; this.t2 = q('.ck-tg2').style;
    this.h1 = UI.letters(q('.ck-h1'), 101, 0.35, 0.3); this.h2 = UI.letters(q('.ck-h2'), 102, 0.65, 0.3);
    this.last = '';
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.2, 0.45));
    UI.reveal(this.h1, t); UI.reveal(this.h2, t);
    UI.card(this.dt, t, 1.0, 99, -1, -140);
    const n = t < 1.6 ? 0 : Math.min(VAL.length, Math.floor((t - 1.6) * 16));
    const s = VAL.slice(0, n), html = n > 6 ? s.slice(0, 6) + '<b>' + s.slice(6, 11) + '</b>' + s.slice(11) : s;
    if (html !== this.last) { this.vl.innerHTML = html; this.last = html; }
    const hp = seg(t, 2.6, 2.9);
    const b = this.vl.querySelector('b');
    if (b) { b.style.outline = hp > 0 ? (14 - 6 * eob(hp, 1.4)).toFixed(1) + 'px solid var(--main)' : 'none'; b.style.outlineOffset = '8px'; b.style.borderRadius = '10px'; }
    UI.pop(this.pt, t, 2.9, -8, 200);
    UI.slam(this.rec, t, 4.1, 0.22, -3, 1.6);
    this.dot.opacity = t < 4.1 ? 1 : (Math.floor((t - 4.1) / 0.5) % 2 ? 0.25 : 1);
    UI.slam(this.t1, t, 4.45, 0.22, -2, 1.5);
    UI.slam(this.t2, t, 4.85, 0.22, 2, 1.6);
    UI.punch(this.v.roll, t, [2.6, 4.1, 4.85], 0.045);
  },
});
