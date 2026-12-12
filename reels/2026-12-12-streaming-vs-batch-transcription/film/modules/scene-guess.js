const { seg, eo, ei, eio, eob, lerp } = kit;
// in from the right: a cursor walks along the waveform; each word pops out as it passes, the last one is a guess
const KEYS = [
  { t: 0, cx: 1640, cy: 960, z: 1.06, r: 5 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 6.6, from: 0.42, cx: 540, cy: 968, z: 1.04, r: 0 },
  { t: 7.0, from: 6.6, cx: 1660, cy: 970, z: 1.06, r: 5, ease: kit.ei },
];
const X0 = 90, WW = 900, YC = 1010;
const WORDS = [['Please', 100, 1.3], ['send', 330, 2.2], ['the', 510, 2.9], ['contract?', 640, 3.8]];
const cx = t => X0 + WW * eio(seg(t, 0.6, 5.4));
kit.scene('guess', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:80px;top:310px;gap:10px">' +
        '<span class="sub gs-k" style="font-size:44px">Transcription is</span>' +
        '<span class="line m pink gs-h">Guessing</span>' +
      '</div>' +
      UI.wave('gs-b', X0, WW, YC, 46, 17, 230) +
      '<div class="tr-cur gs-c" style="left:0;top:' + (YC - 170) + 'px;height:340px"></div>' +
      WORDS.map((w, i) => '<div class="tr-chip gs-w ' + (i === 3 ? 'p' : '') + '" style="left:' + w[1] + 'px;top:740px;transform-origin:50% 100%">' + w[0] + '</div>').join('') +
      '<div class="tr-chip p gs-alt" style="left:640px;top:640px;transform-origin:50% 100%">contact?</div>' +
      '<div class="gs-mg" style="position:absolute;left:0;top:1170px;width:150px">' + UI.img(kit, 'magnifier.webp', '', 'position:relative;width:150px') + '</div>' +
      '<div class="words" style="left:80px;top:1330px;gap:12px">' +
        '<span class="sub gs-k2" style="font-size:40px">It guesses better</span>' +
        '<span class="tape bl gs-t" style="font-size:44px;transform-origin:50% 50%">with what comes next</span>' +
      '</div>',
      2400, '', 'spot', UI.ghost('Guess', -40, 1560, 460));
    const q = this.v.q, all = s => [...kit.stage.querySelectorAll(s)];
    this.k = q('.gs-k').style; this.h = UI.letters(q('.gs-h'), 31, 0.4, 0.45);
    this.b = all('.gs-b').map(e => [e.style, parseFloat(e.style.left)]);
    this.c = q('.gs-c').style; this.w = all('.gs-w').map(e => e.style); this.alt = q('.gs-alt').style;
    this.mg = q('.gs-mg').style; this.k2 = q('.gs-k2').style; this.t = q('.gs-t').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.2, 0.45)); UI.reveal(this.h, t);
    const x = cx(t);
    this.c.opacity = eo(seg(t, 0.4, 0.6)); this.c.transform = 'translateX(' + x.toFixed(1) + 'px)';
    for (const [st, bx] of this.b) { st.opacity = bx < x ? 1 : 0.28; st.transform = 'scaleY(' + (bx < x ? 1 : 0.7) + ')'; }
    WORDS.forEach((w, i) => UI.pop(this.w[i], t, w[2], [-3, 2, -2, 3][i], 90, 0.3));
    UI.pop(this.alt, t, 4.3, -4, 90, 0.3);
    // the two guesses wobble: undecided
    const wob = Math.sin(t * 5) * 3 * seg(t, 4.3, 4.6);
    if (t > 4.3) { this.w[3].transform += ' rotate(' + wob.toFixed(2) + 'deg)'; this.alt.transform += ' rotate(' + (-wob).toFixed(2) + 'deg)'; }
    this.mg.opacity = eo(seg(t, 0.6, 0.9)); this.mg.transform = 'translate(' + (x - 40).toFixed(1) + 'px,' + (Math.sin(t * 4) * 8).toFixed(1) + 'px) rotate(-12deg)';
    this.k2.opacity = eo(seg(t, 4.9, 5.2)); UI.slam(this.t, t, 5.5, 0.22, -2, 1.5);
    UI.punch(this.v.roll, t, [3.8, 4.3, 5.5], 0.03);
  },
});
