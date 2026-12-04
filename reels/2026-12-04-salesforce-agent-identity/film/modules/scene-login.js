const { seg, eo, ei, eio, eob, lerp } = kit;
// whips in from the left onto the sign-in box, then tilts down to the two badges
const KEYS = [
  { t: 0, cx: -760, cy: 900, z: 1.06, r: -4 },
  { t: 0.42, from: 0, cx: 540, cy: 900, z: 1.0, r: 0, ease: kit.eox },
  { t: 5.0, from: 0.5, cx: 540, cy: 918, z: 1.03, r: 0 },
  { t: 5.6, from: 5.0, cx: 540, cy: 2060, z: 1.0, r: 1 },
  { t: 9.5, from: 5.7, cx: 540, cy: 2078, z: 1.03, r: 0 },
  { t: 10.0, from: 9.5, cx: 1760, cy: 2078, z: 1.06, r: 4, ease: kit.ei },
];
const badge = (cls, who, left) =>
  '<div class="bdg ' + cls + '" style="left:' + left + 'px;top:2360px"><i class="bpin"></i><i class="bclip"></i>' +
  '<div class="hd">Access</div><i class="hole"></i><b>Signed in</b><i>You</i><small>' + who + '</small></div>';
kit.scene('login', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:130px;top:300px;width:900px"><span class="tag ln-tg">They sign in as the employee</span></div>' +
      '<div class="card ln-box" style="left:290px;top:392px;width:500px;padding:38px 40px;gap:18px">' +
        '<span class="lbl">Sign in</span>' +
        '<div class="field"><span>a.mendis</span></div>' +
        '<div class="field"><span class="ln-pw" style="letter-spacing:.14em"></span></div>' +
      '</div>' +
      '<svg class="art ln-sv" viewBox="0 0 1080 3000" preserveAspectRatio="none">' +
        '<path class="cvwire ln-w1" d="M215 816 C140 742 136 642 284 640"/>' +
        '<path class="cvwire ln-w2" d="M862 876 C964 792 964 642 796 640"/>' +
      '</svg>' +
      UI.img(kit, 'man.webp', 'ln-man', 'left:90px;top:820px;width:250px') +
      UI.img(kit, 'robot3.webp', 'ln-bot', 'left:700px;top:880px;width:320px') +
      '<div class="words" style="left:95px;top:1530px;width:420px"><span class="node ln-n1">Employee</span></div>' +
      '<div class="words" style="left:600px;top:1292px;width:300px"><span class="node ln-n2" style="background:var(--main)">AI agent</span></div>' +
      '<div class="words ln-wb" style="left:130px;top:1830px;width:900px">' +
        '<span class="sub ln-k">One shared credential</span>' +
        '<span class="line ln-h1" style="font-size:118px">One login</span>' +
        '<span class="line pink ln-h2" style="font-size:118px">Two actors</span>' +
      '</div>' +
      '<div class="words" style="left:130px;top:2210px;width:760px"><span class="stamp ln-s" style="position:relative;font-size:76px;transform-origin:0 50%">Same password</span></div>' +
      badge('ln-b1', 'Employee', 230) + badge('ln-b2', 'AI agent', 630),
      3000, '', 'soft', UI.ghost('Shared', -70, 1230, 430));
    const q = this.v.q;
    this.tg = q('.ln-tg').style; this.box = q('.ln-box').style; this.pw = q('.ln-pw');
    this.man = q('.ln-man').style; this.bot = q('.ln-bot').style;
    this.n1 = q('.ln-n1').style; this.n2 = q('.ln-n2').style;
    this.k = q('.ln-k').style; this.s = q('.ln-s').style;
    this.b1 = q('.ln-b1').style; this.b2 = q('.ln-b2').style;
    this.sv = q('.ln-sv').style;
    this.w1 = UI.draw(q('.ln-w1')); this.w2 = UI.draw(q('.ln-w2'));
    this.h1 = UI.letters(q('.ln-h1'), 51, 6.0, 0.34);
    this.h2 = UI.letters(q('.ln-h2'), 52, 6.5, 0.36);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.pop(this.tg, t, 0.3, -1, -60);
    const b = seg(t, 0.8, 1.2);
    this.box.opacity = b > 0 ? 1 : 0;
    this.box.transform = 'translateY(' + lerp(170, 0, eob(b, 1.3)).toFixed(1) + 'px) rotate(' + lerp(2.4, -0.8, eo(b)).toFixed(2) + 'deg)';
    UI.pop(this.man, t, 1.5, -3, 240);
    UI.pop(this.bot, t, 1.95, 4, 240);
    this.w1(eo(seg(t, 2.6, 3.15)));
    this.w2(eo(seg(t, 3.2, 3.75)));
    UI.type(this.pw, '········', t, 3.5, 16);
    UI.slam(this.n1, t, 4.2, 0.22, -2, 1.5);
    UI.slam(this.n2, t, 4.45, 0.22, 2, 1.5);
    // part A clears before the camera tilts away, so nothing is left hanging off-frame
    const gone = 1 - eo(seg(t, 4.85, 5.25));
    for (const st of [this.tg, this.box, this.man, this.bot, this.n1, this.n2]) st.opacity = (+st.opacity || 0) * gone;
    this.sv.opacity = gone;
    this.pw.parentElement.style.opacity = gone;
    this.k.opacity = eo(seg(t, 5.75, 6.05));
    UI.reveal(this.h1, t); UI.reveal(this.h2, t);
    UI.slam(this.s, t, 7.4, 0.26, -3, 1.7);
    UI.card(this.b1, t, 8.0, 99, -4, -220);
    UI.card(this.b2, t, 8.25, 99, 4, -220);
    UI.punch(this.v.roll, t, [4.2, 4.45, 7.4, 8.0, 8.25], 0.045);
  },
});
