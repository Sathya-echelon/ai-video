const { seg, eo, ei, eio, eob, lerp } = kit;
// in from the right: a live caption streams and then rewrites two words; a save snaps a copy mid-rewrite and keeps the draft
const KEYS = [
  { t: 0, cx: 1640, cy: 960, z: 1.06, r: 5 },
  { t: 0.42, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 8.6, from: 0.42, cx: 540, cy: 966, z: 1.02, r: 0 },
  { t: 9.0, from: 8.6, cx: 540, cy: 2300, z: 1.05, r: -3, ease: kit.ei },
];
const W1 = ['Send', 'the', '#1', 'to', 'Mrs', '#2', 'by', 'Friday.'];
const FIX = { '#1': ['contact', 'contract', 3.1], '#2': ['Perera', 'Pereira', 3.7] };
const words = (cls) => W1.map(w => FIX[w] ? '<span class="tr-w ' + cls + '" data-k="' + w + '"></span>' : '<span class="tr-w ' + cls + '">' + w + '</span>').join(' ');
kit.scene('rewrite', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:92px;top:300px;gap:10px">' +
        '<span class="tape pk rw-t" style="font-size:46px;transform-origin:50% 50%">Live captions</span>' +
        '<span class="sub rw-k" style="font-size:34px;margin-top:20px">Rewrite words already shown</span>' +
      '</div>' +
      '<div class="tr-cap rw-c" style="left:84px;top:540px;width:912px;min-height:300px"><div class="tr-hd"><i></i>Live · in the call</div><div>' + words('rw-w') + '</div></div>' +
      '<div class="tr-snap rw-sn" style="left:250px;top:960px;width:610px;transform-origin:50% 0"><div class="tr-cap"><div class="tr-hd"><i></i>Saved copy</div><div>Send the <span class="tr-e">contact</span> to Mrs <span class="tr-e">Perera</span> by Friday.</div></div><div class="tr-snl">Saved mid-call</div></div>' +
      '<div class="cl-w rw-fl" style="position:absolute;left:60px;top:950px;width:190px">' + UI.anim(kit, 'floppy', '', 'position:relative', 190) + '</div>' +
      '<div class="tr-chip b rw-sv" style="left:92px;top:1170px">Save</div>' +
      '<div class="words" style="left:80px;top:1420px;gap:22px">' +
        '<span class="stamp solid rw-s" style="position:relative;font-size:60px;transform-origin:50% 50%">Saved: the draft?</span>' +
        '<span class="tag rw-g" style="font-size:30px">Kept the draft, not the correction</span>' +
      '</div>',
      2400, '<div class="tr-flash rw-x"></div>', 'window', UI.ghost('Draft', -40, 1600, 480));
    const q = this.v.q, all = s => [...kit.stage.querySelectorAll(s)];
    this.t = q('.rw-t').style; this.k = q('.rw-k').style; this.c = q('.rw-c').style;
    this.w = all('.rw-w').map(e => ({ e, s: e.style, k: e.dataset.k }));
    this.sn = q('.rw-sn').style; this.fl = q('.rw-fl').style; this.fs = q('.rw-fl .spr').style; this.sv = q('.rw-sv').style;
    this.x = q('.rw-x').style; this.s = q('.rw-s').style; this.g = q('.rw-g').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.slam(this.t, t, 0.3, 0.2, -3, 1.5); this.k.opacity = eo(seg(t, 0.45, 0.7));
    this.c.transform = 'rotate(' + (-0.8 + 0.25 * Math.sin(t)).toFixed(3) + 'deg)';
    this.w.forEach((w, i) => {
      const at = 0.6 + i * 0.2;
      w.s.opacity = t >= at ? 1 : 0;
      if (w.k) {
        const f = FIX[w.k], fixed = t >= f[2];
        w.e.textContent = fixed ? f[1] : f[0];
        w.e.className = 'tr-w rw-w ' + (fixed ? 'tr-k' : 'tr-e');
        const d = fixed ? t - f[2] : t - at;
        w.s.transform = t >= at ? 'translateY(' + (-30 * Math.exp(-d * 9)).toFixed(1) + 'px) scale(' + (1 + 0.25 * Math.exp(-d * 8)).toFixed(3) + ')' : 'none';
      } else w.s.transform = 'none';
    });
    // the save: floppy pops, the shutter flashes once, a copy of the caption (still wrong) flies down and pins
    UI.pop(this.fl, t, 1.9, -6, 200); UI.frame(this.fs, t);
    UI.slam(this.sv, t, 2.15, 0.2, -4, 1.4);
    this.x.opacity = (0.75 * (1 - seg(t, 2.4, 2.62)) * (t >= 2.4 ? 1 : 0)).toFixed(3);
    const m = eio(seg(t, 2.45, 2.95));
    this.sn.opacity = t >= 2.45 ? 1 : 0;
    this.sn.transform = 'translate(' + lerp(-180, 0, m).toFixed(1) + 'px,' + lerp(-420, 0, m).toFixed(1) + 'px) scale(' + lerp(1.5, 1, m).toFixed(3) + ') rotate(' + lerp(0, -3, m).toFixed(2) + 'deg)';
    UI.slam(this.s, t, 4.6, 0.24, -3, 1.75);
    this.g.opacity = eo(seg(t, 6.0, 6.3));
    UI.punch(this.v.roll, t, [2.4, 3.1, 3.7, 4.6], 0.035);
  },
});
