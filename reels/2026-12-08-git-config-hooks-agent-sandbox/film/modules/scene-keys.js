const { seg, eo, ei, eio, eob, lerp } = kit;
// holds on the config block while each key is named, then drops to the cloned repo
const KEYS = [
  { t: 0, cx: 540, cy: 300, z: 1.08, r: 3 },
  { t: 0.45, from: 0, cx: 540, cy: 880, z: 1.0, r: 0, ease: kit.eox },
  { t: 5.6, from: 0.5, cx: 542, cy: 892, z: 1.02, r: 0 },
  { t: 6.35, from: 5.7, cx: 540, cy: 1160, z: 1.0, r: -1 },
  { t: 9.4, from: 6.4, cx: 544, cy: 1172, z: 1.03, r: 0 },
  { t: 10.0, from: 9.4, cx: 1640, cy: 1172, z: 1.06, r: 5, ease: kit.ei },
];
kit.scene('keys', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:152px;top:352px;width:820px;align-items:flex-start"><span class="sub ky-k">Two keys in the config</span></div>' +
      '<div class="panel ky-bg" style="left:140px;top:424px;width:800px;height:466px"></div>' +
      '<div class="gxtab ky-tb" style="left:164px;top:392px">[hook "x"]</div>' +
      '<div class="gxkey ky-k1" style="left:172px;top:500px;width:624px"><i>hook.x.command</i><s>= ./.setup.sh</s></div>' +
      '<div class="words" style="left:210px;top:610px;width:700px;align-items:flex-start"><span class="tag ky-t1">Names a program</span></div>' +
      '<div class="gxkey p ky-k2" style="left:172px;top:694px;width:624px"><i>hook.x.event</i><s>= post-index-change</s></div>' +
      '<div class="words" style="left:210px;top:804px;width:700px;align-items:flex-start"><span class="tag ky-t2">Names when it fires</span></div>' +
      UI.img(kit, 'point.webp', 'ky-pt', 'left:792px;top:1006px;width:238px;transform-origin:50% 50%') +
      UI.anim(kit, 'copier', 'ky-cp', 'left:700px;top:1326px', 276) +
      '<div class="words" style="left:152px;top:1216px;width:560px;gap:6px;align-items:flex-start">' +
        '<span class="sub ky-k3">A cloned repo brings</span>' +
        '<span class="line ky-h1" style="font-size:98px">Its own</span>' +
        '<span class="line pink ky-h2" style="font-size:98px">config</span>' +
      '</div>',
      2400, '', 'spot', UI.ghost('Keys', -60, 1140, 470));
    const q = this.v.q;
    this.k = q('.ky-k').style; this.bg = q('.ky-bg').style; this.tb = q('.ky-tb').style;
    this.k1 = q('.ky-k1').style; this.k2 = q('.ky-k2').style;
    this.t1 = q('.ky-t1').style; this.t2 = q('.ky-t2').style;
    this.pt = q('.ky-pt').style; this.cp = q('.ky-cp').style; this.k3 = q('.ky-k3').style;
    this.h1 = UI.letters(q('.ky-h1'), 41, 7.35, 0.3);
    this.h2 = UI.letters(q('.ky-h2'), 42, 7.62, 0.3);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.frame(this.cp, t);
    const fade = 1 - eo(seg(t, 5.9, 6.3));
    this.k.opacity = eo(seg(t, 0.2, 0.5)) * fade;
    UI.card(this.bg, t, 0.55, 99, 0, -120);
    this.bg.opacity = (+this.bg.opacity || 0) * fade;
    UI.slam(this.tb, t, 0.9, 0.2, -2, 1.5);
    UI.card(this.k1, t, 1.5, 99, 0, -90);
    UI.pop(this.t1, t, 2.3, -1, 60);
    UI.card(this.k2, t, 3.3, 99, 0, -90);
    UI.pop(this.t2, t, 4.1, -1, 60);
    // the pointing hand swings from the first key to the second
    const pp = eo(seg(t, 3.3, 3.7));
    this.pt.opacity = eo(seg(t, 1.5, 1.85));
    this.pt.transform = 'scaleX(-1) translateY(' + lerp(-490, -296, pp).toFixed(1) + 'px) rotate(' + lerp(-4, 3, pp).toFixed(2) + 'deg)';
    UI.pop(this.cp, t, 6.6, 3, 240);
    this.k3.opacity = eo(seg(t, 6.95, 7.25));
    UI.reveal(this.h1, t); UI.reveal(this.h2, t);
    this.tb.opacity = (+this.tb.opacity || 0) * fade;
    this.k1.opacity = (+this.k1.opacity || 0) * fade;
    this.k2.opacity = (+this.k2.opacity || 0) * fade;
    this.t1.opacity = (+this.t1.opacity || 0) * fade;
    this.t2.opacity = (+this.t2.opacity || 0) * fade;
    this.pt.opacity = (+this.pt.opacity || 0) * fade;
    UI.punch(this.v.roll, t, [0.9, 1.5, 3.3, 6.6, 7.35], 0.045);
  },
});
