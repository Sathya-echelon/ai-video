const { seg, eo, ei, eio, eob, lerp } = kit;
// drops in from above: a tap on the wire copies the handshake and the traffic into a vault
const KEYS = [
  { t: 0, cx: 540, cy: -400, z: 1.08, r: 3 },
  { t: 0.4, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 2.6, from: 0.4, cx: 540, cy: 970, z: 1.03, r: 0 },
  { t: 3.0, from: 2.6, cx: -620, cy: 970, z: 1.06, r: -5, ease: kit.ei },
];
kit.scene('tap', {
  init(kit) {
    const pp = [0, 1, 2, 3, 4, 5].map(i => '<span class="hn-pp tp-p" style="left:520px;top:930px"></span>').join('');
    this.v = UI.build(kit,
      '<div class="words" style="left:100px;top:330px;gap:14px">' +
        '<span class="sub tp-k">Anyone on the path</span>' +
        '<span class="line pink tp-h" style="font-size:110px">can record it</span>' +
      '</div>' +
      '<div class="hn-tl" style="left:-40px;top:690px;width:1160px;background:var(--accent)"></div>' +
      '<span class="hn-pk tp-a" style="left:0;top:648px">Handshake</span>' +
      '<span class="hn-pk p tp-b" style="left:0;top:648px">Traffic</span>' +
      '<div class="hn-w tp-man" style="left:70px;top:760px;width:220px">' + UI.img(kit, 'noir.webp', '', 'width:220px') + '</div>' +
      UI.anim(kit, 'copier', 'tp-cp', 'left:330px;top:800px', 330) +
      '<svg class="art" viewBox="0 0 1080 2600" preserveAspectRatio="none"><path class="pk-line tp-w" d="M495 700 L495 820" style="stroke-dasharray:4 22"/></svg>' +
      pp +
      '<div class="words" style="left:740px;top:820px"><span class="tape tp-v" style="font-size:52px;transform-origin:50% 50%">Vault</span></div>' +
      '<div class="hn-w tp-vt" style="left:720px;top:900px;width:260px">' + UI.img(kit, 'vault.webp', '', 'width:260px') + '</div>',
      2600, '', 'dark', UI.ghost('Record', -60, 1450, 440));
    const q = this.v.q;
    this.k = q('.tp-k').style; this.a = q('.tp-a').style; this.b = q('.tp-b').style;
    this.man = q('.tp-man').style; this.cp = q('.tp-cp').style; this.v2 = q('.tp-v').style; this.vt = q('.tp-vt').style;
    this.pp = [...kit.stage.querySelectorAll('.tp-p')].map(e => e.style);
    this.w = q('.tp-w').style;
    this.hl = UI.letters(q('.tp-h'), 61, 0.35, 0.4);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.15, 0.4));
    UI.reveal(this.hl, t);
    // packets ride the wire left to right
    const ride = (st, a, s) => { const x = -260 + (t - a) * s; st.opacity = t >= a ? 1 : 0; st.transform = 'translateX(' + x.toFixed(1) + 'px)'; };
    ride(this.a, 0.3, 620); ride(this.b, 0.75, 620);
    UI.pop(this.man, t, 0.6, -2, 240);
    UI.frame(this.cp, t);
    UI.pop(this.cp, t, 0.85, 2, 240);
    this.w.opacity = t >= 1.05 ? 1 : 0;
    UI.pop(this.vt, t, 1.1, 3, 240);
    UI.slam(this.v2, t, 1.4, 0.22, 4, 1.7);
    // copies fly from the copier into the vault
    this.pp.forEach((st, i) => {
      const a = 1.6 + i * 0.12, p = seg(t, a, a + 0.45);
      st.opacity = p > 0 && p < 1 ? 1 : 0;
      st.transform = 'translate(' + (p * 300).toFixed(1) + 'px,' + (-Math.sin(p * Math.PI) * 140 + p * 80).toFixed(1) + 'px) rotate(' + (p * 160 - 20 + i * 9) + 'deg)';
    });
    UI.punch(this.v.roll, t, [1.1, 1.4], 0.04);
  },
});
