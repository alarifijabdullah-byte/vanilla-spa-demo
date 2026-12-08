(() => {
  'use strict';
  const CFG = {"mark": ["Vanilla", "Spa & More"], "a": "portrait", "b": "macro", "f1": "#f3ebdf", "f2": "#2a2721", "win": "arch", "mirror": true, "org": [0.5, 0.5], "crop": {"a": {"x": 0, "w": 1}, "b": {"x": 0, "w": 1}}, "film": {"d": {"start": {"ax": 0.45, "ay": 0.5, "az": 1.5, "asx": 0.71, "asy": 0.54, "bx": 0.5, "by": 0.5, "bz": 1.12, "bsx": 0.5, "bsy": 0.5, "wx": 0.71, "wy": 0.54, "ww": 0.34, "wh": 0.74, "wr": 1, "dim": 0, "af": 0, "bf": 0, "rev": 0, "fx": 0, "fm": 0}, "keys": [[0, 24, {"wx": 0.5, "wy": 0.5, "ww": 1, "wh": 1, "wr": 0, "az": 1.12, "asx": 0.5, "asy": 0.5}], [6, 16, {"fx": 1}, "none"], [24, 30, {"rev": 1}, "power1.inOut"], [56, 28, {"wx": 0.73, "wy": 0.54, "ww": 0.3, "wh": 0.74, "wr": 1, "bx": 0.47, "by": 0.42, "bz": 1.9, "bsx": 0.73, "bsy": 0.54}]], "text": {"mark": [2, 18], "meta": 4, "end": 81}, "markTo": {"scale": 1.18, "y": -16, "x": -2}}, "p": {"start": {"ax": 0.45, "ay": 0.55, "az": 1.3, "asx": 0.5, "asy": 0.36, "bx": 0.5, "by": 0.5, "bz": 1.0, "bsx": 0.5, "bsy": 0.5, "wx": 0.5, "wy": 0.36, "ww": 0.74, "wh": 0.44, "wr": 1, "dim": 0, "af": 0, "bf": 0, "rev": 0, "fx": 0, "fm": 0}, "keys": [[0, 24, {"wy": 0.5, "ww": 1, "wh": 1, "wr": 0, "az": 1.0, "asy": 0.5}], [6, 16, {"fx": 1}, "none"], [24, 30, {"rev": 1}, "power1.inOut"], [56, 28, {"wy": 0.3, "ww": 0.62, "wh": 0.38, "wr": 1, "bx": 0.5, "by": 0.45, "bz": 1.6, "bsy": 0.3}]], "fitHero": true, "fitEnd": true, "text": {"mark": [2, 18], "meta": 4, "end": 81}, "markTo": {"scale": 1.1, "y": -30, "x": 0}}}, "enter": {"from": 104, "blur": 5, "dur": 1.7, "ease": "power3.out", "stag": 0.26, "sheen": 2.4, "sheenEase": "sine.inOut", "track": ".05em"}, "simg": ["portrait", "macro", "portrait"], "ui": {"services": ["الخدمات", "Services"], "gallery": ["المعرض", "Gallery"], "booking": ["الحجز", "Booking"], "visit": ["الموقع", "Location"], "book": ["احجزي", "Book"], "choose": ["الخدمات", "Services"], "discover": ["اختاري خدمتكِ", "Choose a service"], "step": ["اختاري هذه الخدمة", "Choose this service"], "pick": ["الخدمة", "Service"], "maps": ["الاتجاهات على خرائط Google", "Directions on Google Maps"], "ig": ["انستقرام", "Instagram"], "rights": ["© 2026 فيجل ستوديو. التصميم والكود ملك لفيجل، ولا يُنسخان أو يُستخدمان دون اتفاق مكتوب.", "© 2026 Vigil Studio. Design and code belong to Vigil and may not be copied or used without a written agreement."], "demo": ["تصوّر مستقل من فيجل وليس الموقع الرسمي. الصور مولّدة.", "Independent concept by Vigil, not the official site. Images are generated."], "top": ["إلى الأعلى", "Back to top"], "skip": ["تجاوز إلى الخدمات", "Skip to services"]}, "orgT": [0.5, 0.5]};
  const FX = `vec3 scene(vec2 p,float asp){
 vec2 dir=normalize(vec2(.94,.34)),q=vec2(p.x*asp,p.y);float s=dot(q,dir)/(asp*.94+.34),t=dot(q,vec2(-dir.y,dir.x));
 float live=step(.0001,rev)*(1.-smoothstep(.94,1.,rev));
 float f=mix(-.22,1.22,rev)+.034*sin(t*5.+rev*5.)+.017*sin(t*11.-1.);
 float x=s-f,fold=exp(-x*x/.014);
 vec2 off=dir*vec2(1./asp,1.)*fold*.045*sin(x*36.)*live;
 vec3 a=A(p+off);
 float sh=mix(-.25,1.25,fx);a+=vec3(1,0.95,0.86)*.2*sin(fx*3.1416)*exp(-pow((s-sh)/.08,2.));
 vec3 b=B(p-off*.7);
 float inn=smoothstep(.004,-.004,x);
 vec3 c=mix(a,b,inn);
 float w=.024*(1.+.4*sin(t*7.+2.)),h=clamp(x/w,0.,1.),band=smoothstep(-.003,0.,x)*(1.-smoothstep(w-.003,w,x));
 vec3 n=normalize(vec3(dir*cos(h*3.1416)*1.3,.4+sin(h*3.1416)));vec3 L=normalize(vec3(-.5,-.75,.55));
 float diff=max(dot(n,L),0.),spec=pow(max(dot(reflect(-L,n),vec3(0.,0.,1.)),0.),30.);
 vec3 lac=mix(vec3(0.62,0.5,0.36),vec3(0.97,0.9,0.78),diff)+spec*.8;
 c*=1.-.3*live*(1.-inn)*(1.-band)*smoothstep(w+.08,w,x);
 return mix(c,lac,band*live);
}`;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const data = JSON.parse($('#content').textContent);
  const root = document.documentElement, film = $('.film'), stage = $('.stage'), header = $('header'), cv = $('.gl');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let en = /[?&]lang=en\b/.test(location.search), chosen = -1, tl = null, gl = null, U = {}, ready = false, W = 1, H = 1;
  const TX = { a: null, b: null };
  const S = {}, I = { z: 1, f: 0, d: 0 };
  const L = () => (en ? 1 : 0), t = k => CFG.ui[k][L()];
  const portrait = () => innerHeight > innerWidth;

  /* ---------- text ---------- */
  // Two stacked copies of the same lines: ink below, paper above. The paper copy is clipped to the picture window,
  // so type is always paper over photography and ink over the flat field, even while a word crosses the edge.
  function duo(host, rows, split) {
    host.textContent = '';
    for (const cls of ['k', 'p']) {
      const c = el('div', cls); if (cls === 'p') c.setAttribute('aria-hidden', 'true');
      for (const [rc, text] of rows) {
        const m = el(rc.startsWith('big') || rc.startsWith('ln') ? 'p' : 'p', rc + ' m'), i = el('span', 'i');
        if (split) text.split(' ').forEach((w, n) => { if (n) i.append(' '); i.append(el('span', 'wd', w)); }); else i.textContent = text;
        m.append(i); c.append(m);
      }
      host.append(c);
    }
  }
  function fill() {
    root.lang = en ? 'en' : 'ar'; root.dir = en ? 'ltr' : 'rtl';
    document.title = data.name + ' · ' + (en ? 'Riyadh' : 'الرياض');
    $$('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
    $$('[data-d]').forEach(e => { const v = data[e.dataset.d]; e.textContent = Array.isArray(v) ? v[L()] : v; delete e.dataset.txt; });
    $('#lang').textContent = en ? 'عربي' : 'EN'; $('#lang').setAttribute('aria-label', en ? 'العربية' : 'English');
    duo($('.mark'), CFG.mark.map(x => ['ln', x]), true);
    duo($('#place'), [['sm kd', (en ? '' : data.arabic + ' · ') + data.kind[L()]], ['sm', data.location[L()]]]);
    duo($('#endt'), [['lab', t('services')]].concat(data.services.map(s => ['big', s[L()]])));
    $('#pa img').alt = data[CFG.a][L()]; $('#pb img').alt = data[CFG.b][L()];
    // services list
    const list = $('#list'); list.textContent = '';
    data.services.forEach((s, i) => {
      const d = el('details', 'row'); d.name = 'svc'; d.dataset.i = i;
      const sum = el('summary'), nm = el('span', 'nm'), mk = el('span', 'm'); mk.append(el('span', 'i', s[L()])); nm.append(mk); sum.append(nm, el('span', 'ic'));
      const more = el('div', 'more'), th = el('span', 'thw'), ti = new Image(); ti.alt = ''; ti.loading = 'lazy'; ti.width = 768; ti.height = 1152; ti.src = 'assets/' + CFG.simg[i] + '-tall.webp'; th.append(ti); more.append(th, el('p', '', s[2 + L()]));
      const a = el('a', 'step', t('step')); a.href = '#booking'; a.addEventListener('click', () => choose(i)); more.append(a);
      d.append(sum, more); list.append(d);
    });
    // booking chips
    const chips = $('#chips'); chips.textContent = '';
    data.services.forEach((s, i) => { const b = el('button', 'chip', s[L()]); b.type = 'button'; b.setAttribute('aria-pressed', i === chosen); b.addEventListener('click', () => choose(i === chosen ? -1 : i)); chips.append(b); });
    $$('.g img').forEach(im => { im.alt = data[im.dataset.k][L()]; });
    $('#reserve').href = data.booking; if (/^tel:/.test(data.booking)) $('#reserve').removeAttribute('target'); $('#ig').href = data.instagram;
    const mp = $('#map'); if (data.maps) mp.href = data.maps; else mp.hidden = true;
    choose(chosen);
  }
  function choose(i) {
    chosen = i; const c = $('#chosen');
    c.hidden = i < 0; if (i >= 0) c.textContent = data.chosen[L()].replace('{s}', data.services[i][L()]);
    $$('.chip').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
  }

  /* ---------- WebGL film ---------- */
  const VS = `#version 300 es
in vec2 q;void main(){gl_Position=vec4(q,0.,1.);}`;
  const FS = `#version 300 es
precision highp float;
uniform sampler2D tA,tAs,tB,tBs;uniform vec2 R,org;uniform vec4 ca,cb,box,rr;uniform float fa,fb,rev,fx,dim,fm,dk;uniform vec3 f1,f2;out vec4 o;
vec3 smp(sampler2D t,sampler2D s,vec4 c,float f,vec2 p){vec2 u=clamp(c.xy+p*c.zw,0.,1.);vec3 a=texture(t,u).rgb,b=texture(s,u).rgb;a+=(a-b)*.2*(1.-f);return mix(a,b,f);}
vec3 A(vec2 p){return smp(tA,tAs,ca,fa,p);}vec3 B(vec2 p){return smp(tB,tBs,cb,fb,p);}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float sdRB(vec2 p,vec2 b,vec4 r){r.xy=(p.x>0.)?r.xy:r.zw;r.x=(p.y>0.)?r.x:r.y;vec2 q=abs(p)-b+r.x;return min(max(q.x,q.y),0.)+length(max(q,0.))-r.x;}
${FX}
void main(){vec2 fc=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),p=fc/R;vec3 c=scene(p,R.x/R.y);
c*=1.-dim*(.3+.55*smoothstep(.25,1.,p.y));c*=1.-.5*smoothstep(.15,0.,p.y);c+=(h21(fc)-.5)*.02;
c=mix(c,mix(f1,f2,fm),smoothstep(-.8,.8,sdRB(fc-box.xy,box.zw,rr)));c*=1.-dk;o=vec4(c,1.);}`;
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  function initGL() {
    const g = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' }); if (!g) return null;
    const sh = (type, src) => { const s = g.createShader(type); g.shaderSource(s, src); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(s)); return s; };
    const pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, VS)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(pr);
    if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(pr));
    g.useProgram(pr);
    const buf = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, buf); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);
    const loc = g.getAttribLocation(pr, 'q'); g.enableVertexAttribArray(loc); g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);
    for (const n of ['tA', 'tAs', 'tB', 'tBs', 'R', 'org', 'ca', 'cb', 'box', 'rr', 'fa', 'fb', 'rev', 'fx', 'dim', 'fm', 'dk', 'f1', 'f2']) U[n] = g.getUniformLocation(pr, n);
    ['tA', 'tAs', 'tB', 'tBs'].forEach((n, i) => g.uniform1i(U[n], i));
    g.uniform3fv(U.f1, hex(CFG.f1)); g.uniform3fv(U.f2, hex(CFG.f2));
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); ready = false; toStill(); });
    return g;
  }
  const loadImg = src => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = src; });
  function tex(unit, im) {
    const x = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, x);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    return x;
  }
  // Opened by double-click (file://) a browser will not hand local pictures to WebGL, so the same pictures are read from an inline copy.
  const local = () => new Promise((ok, no) => { if (window.FILM) return ok(); const s = el('script'); s.src = 'assets/film-local.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
  let texKey = '';
  async function textures() {
    const names = ['a', 'b'].map(k => { const im = $('#p' + k + ' img'); return (im.currentSrc || im.src).split('/').pop(); });
    if (names.join() === texKey) return; texKey = names.join();
    const file = location.protocol === 'file:'; if (file) await local();
    const url = n => file ? window.FILM[n] : 'assets/' + n;
    const ims = await Promise.all(names.flatMap(n => [loadImg(url(n)), loadImg(url(n.replace('.webp', '-soft.webp')))]));
    if (names.join() !== texKey) return;
    ['a', 'b'].forEach((k, i) => {
      const im = ims[i * 2]; if (TX[k]) { gl.deleteTexture(TX[k].t); gl.deleteTexture(TX[k].s); }
      TX[k] = { t: tex(i * 2, im), s: tex(i * 2 + 1, ims[i * 2 + 1]), at: im.naturalWidth / im.naturalHeight, crop: { x: 0, w: 1 }, tall: /-tall/.test(names[i]) };
    });
    ready = true; draw();
  }
  const rtl = () => !en && CFG.mirror;
  function cam(k) {
    const T = TX[k], av = W / H, z = S[k + 'z'] * (k === 'a' ? I.z : 1); let vw, vh;
    if (av > T.at) { vw = 1 / z; vh = T.at / av / z; } else { vh = 1 / z; vw = av / T.at / z; }
    const sx = (S[k + 'x'] - T.crop.x) / T.crop.w, ax = rtl() ? 1 - S[k + 'sx'] : S[k + 'sx'];
    return [Math.min(1 - vw, Math.max(0, sx - ax * vw)), Math.min(1 - vh, Math.max(0, S[k + 'y'] - S[k + 'sy'] * vh)), vw, vh];
  }
  let boxPx = [0, 0, 1, 1, 0, 0];
  function draw() {
    if (!gl || !ready) return;
    const ca = cam('a'), cb = cam('b'), T = TX.a;
    const O = T.tall ? CFG.orgT : CFG.org, ox = (O[0] - ca[0]) / ca[2], oy = (O[1] - ca[1]) / ca[3];
    let hw = S.ww * W / 2, hh = S.wh * H / 2; if (CFG.win === 'circle') hw = hw + (Math.min(hw, hh) - hw) * S.wr, hh = hh + (Math.min(hw, hh) - hh) * S.wr;
    const cx = (rtl() ? 1 - S.wx : S.wx) * W, cy = S.wy * H, r = S.wr * Math.min(hw, hh);
    const rr = CFG.win === 'arch' ? [r * .06, r, r * .06, r] : [r, r, r, r];        // br, tr, bl, tl
    boxPx = [cx - hw, cy - hh, cx + hw, cy + hh, rr[3], rr[0]];
    gl.viewport(0, 0, W, H);
    gl.uniform2f(U.R, W, H); gl.uniform2f(U.org, ox, oy); gl.uniform4fv(U.ca, ca); gl.uniform4fv(U.cb, cb);
    gl.uniform4f(U.box, cx, cy, hw, hh); gl.uniform4fv(U.rr, rr);
    gl.uniform1f(U.fa, Math.min(1, S.af + I.f)); gl.uniform1f(U.fb, S.bf); gl.uniform1f(U.rev, S.rev); gl.uniform1f(U.fx, S.fx);
    gl.uniform1f(U.dim, S.dim); gl.uniform1f(U.fm, S.fm); gl.uniform1f(U.dk, I.d);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    clips();
  }
  // keep every paper copy clipped to the picture window, and the header readable over field or photograph
  function clips() {
    const k = W / stage.clientWidth, sr = stage.getBoundingClientRect();
    const b = [boxPx[0] / k, boxPx[1] / k, boxPx[2] / k, boxPx[3] / k], rt = boxPx[4] / k, rb = boxPx[5] / k;
    const full = b[0] <= .5 && b[1] <= .5 && b[2] >= stage.clientWidth - .5 && b[3] >= stage.clientHeight - .5;
    for (const d of $$('.duo', stage)) {
      const p = d.lastElementChild, kk = d.firstElementChild;
      if (getComputedStyle(d).visibility === 'hidden') continue;
      if (full) { p.style.clipPath = 'none'; kk.style.visibility = 'hidden'; continue; }
      const r = d.getBoundingClientRect(), sc = r.width / d.offsetWidth || 1;
      const l = (b[0] - (r.left - sr.left)) / sc, tp = (b[1] - (r.top - sr.top)) / sc, rg = ((r.right - sr.left) - b[2]) / sc, bt = ((r.bottom - sr.top) - b[3]) / sc;
      p.style.clipPath = `inset(${tp}px ${rg}px ${bt}px ${l}px round ${rt / sc}px ${rt / sc}px ${rb / sc}px ${rb / sc}px)`;
      kk.style.visibility = '';
    }
    const fr = film.getBoundingClientRect();
    header.classList.toggle('ink', !full && b[1] > header.offsetHeight * .7 && fr.bottom > header.offsetHeight);
    header.classList.toggle('solid', fr.bottom <= header.offsetHeight + 1);
  }
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 2 : 1.75);
    W = Math.round(stage.clientWidth * dpr); H = Math.round(stage.clientHeight * dpr);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  }

  /* ---------- choreography ---------- */
  function build() {
    if (tl) { tl.scrollTrigger && tl.scrollTrigger.kill(); tl.kill(); }
    ScrollTrigger.getAll().forEach(s => s.kill());
    gsap.set($$('.mark,.mark .m,.duo,.meta,.end,.i,.wd,.g .w,.g img,.row,.rise,.ic,.hd .label,.addr,header .logo', document), { clearProps: 'all' });
    const c = CFG.film[portrait() ? 'p' : 'd'];
    Object.assign(S, c.start);
    // where type sits under the picture, the picture window is measured from the type so the two never touch
    const Hs = stage.clientHeight, fit = e => { const top = header.offsetHeight + 4, bot = e.offsetTop - Hs * .04; return { wy: (top + bot) / 2 / Hs, wh: Math.max(.2, (bot - top) / Hs) }; };
    if (c.fitHero) { const f = fit($('.mark')); S.wy = S.asy = f.wy; S.wh = f.wh; }
    const keys = c.keys.map(k => k.slice());
    if (c.fitEnd) { const f = fit($('.end')), k = keys[keys.length - 1]; k[2] = { ...k[2], wy: f.wy, wh: f.wh, bsy: f.wy }; }
    tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, onUpdate: draw, scrollTrigger: { trigger: film, start: 'top top', end: 'bottom bottom', scrub: .8, onRefresh: draw } });
    for (const [at, dur, props, ease] of keys) tl.to(S, { ...props, duration: dur, ease: ease || 'power2.inOut' }, at);
    const copies = d => [...d.children];
    const show = (sel, tin, tout) => {
      const d = $(sel); gsap.set(d, { autoAlpha: 0 }); tl.set(d, { autoAlpha: 1 }, tin);
      for (const cp of copies(d)) {
        const ii = $$('.i', cp);
        tl.fromTo(ii, { yPercent: 115, filter: 'blur(9px)' }, { yPercent: 0, filter: 'blur(0px)', duration: 6, ease: 'power3.out', stagger: 1.2 }, tin);
        if (tout != null) tl.to(ii, { yPercent: -115, filter: 'blur(7px)', duration: 3.4, ease: 'power2.in', stagger: .25 }, tout);
      }
      if (tout != null) tl.set(d, { autoAlpha: 0 }, tout + 3.9);
    };
    const T = c.text;
    // the wordmark grows with the scroll and dissolves into the picture
    // the wordmark shrinks along the scroll and settles into the header as the logo
    const mk = $('.mark'), lg = $('header .logo'); gsap.set(mk, { transformOrigin: '0 0' });
    const cm = getComputedStyle(mk), cl = getComputedStyle(lg), fm = parseFloat(cm.fontSize), fl = parseFloat(cl.fontSize), ms = fl / fm, d0 = T.mark[1] - T.mark[0], dd = d0 * .8;
    const lsa = parseFloat(cm.letterSpacing) || 0, lsb = (parseFloat(cl.letterSpacing) || 0) / fl * fm, rowsK = $$('.k .m', mk), rowsP = $$('.p .m', mk);
    const sr0 = stage.getBoundingClientRect(), hr0 = header.getBoundingClientRect(), mr = mk.getBoundingClientRect(), lr = lg.getBoundingClientRect();
    // where each line of the name sits inside the logo text (English brand name, measured, never guessed)
    const tn = lg.firstChild, txt = (tn && tn.nodeType === 3 ? tn.textContent : '').toLowerCase(), rg = document.createRange(); let at = 0;
    let tg = rowsK.map(m => { const w = m.textContent.trim().toLowerCase(), i = w ? txt.indexOf(w, at) : -1; if (i < 0) return null; at = i + w.length; rg.setStart(tn, i); rg.setEnd(tn, at); const q = rg.getBoundingClientRect(); return { l: q.left, c: q.top + q.height / 2 }; });
    const exact = tg.every(Boolean); if (!exact) tg = rowsK.map(() => ({ l: lr.left, c: lr.top + lr.height / 2 }));
    // the name measured as it will be when docked: the logo's own letter spacing
    if (exact) mk.style.letterSpacing = lsb + 'px';
    const ln = rowsK.map(m => { const q = $$('.wd', m).map(w => w.getBoundingClientRect()); return { l: Math.min(...q.map(r => r.left)) + .04 * fm, c: (q[0].top + q[0].bottom) / 2 }; });
    const m2 = mk.getBoundingClientRect(); mk.style.letterSpacing = '';   // the box itself moves when its text widens (it is anchored at the inline start)
    const mx = (tg[0].l - hr0.left) - (m2.left - sr0.left) - (ln[0].l - m2.left) * ms, my = (tg[0].c - hr0.top) - (m2.top - sr0.top) - (ln[0].c - m2.top) * ms;
    // order: the name shrinks first, a lower line then slides beside the upper one and lifts last, so nothing leaves a narrow screen and lines never cross
    tl.to(mk, { x: mx, y: my, scale: ms, duration: dd, ease: 'power1.out' }, T.mark[0]);
    if (exact) {
      const sp = { v: 0 }, setLs = () => { mk.style.letterSpacing = sp.v > .0005 ? (lsa + (lsb - lsa) * sp.v).toFixed(3) + 'px' : ''; };
      tl.fromTo(sp, { v: 0 }, { v: 1, duration: dd, ease: 'power2.inOut', immediateRender: false, onUpdate: setLs, onReverseComplete: () => { sp.v = 0; setLs(); } }, T.mark[0]);
      ln.forEach((r, j) => { if (!j) return; const e = [rowsK[j], rowsP[j]];
        tl.to(e, { x: (tg[j].l - tg[0].l) / ms - (r.l - ln[0].l), duration: dd, ease: 'power3.inOut' }, T.mark[0]);
        tl.to(e, { y: (tg[j].c - tg[0].c) / ms - (r.c - ln[0].c), duration: dd, ease: 'expo.in' }, T.mark[0]); });
    }
    tl.to(mk, { autoAlpha: 0, duration: d0 * .2, ease: 'none' }, T.mark[1] - d0 * .2);
    tl.fromTo(lg, { autoAlpha: 0 }, { autoAlpha: 1, duration: d0 * .2, ease: 'none' }, T.mark[1] - d0 * .2);
    tl.to('.meta', { autoAlpha: 0, y: -24, duration: 7, ease: 'power1.in' }, T.meta);
    show('#endt', T.end, null);
    gsap.set('.end .cta', { autoAlpha: 0, y: 18 }); tl.to('.end .cta', { autoAlpha: 1, y: 0, duration: 5, ease: 'power2.out' }, T.end + 5);
    tl.set({}, {}, 100);
    // page sections
    const st = { trigger: '#list', start: 'top 84%' }, rin = () => $$('.row').forEach((r, i) => setTimeout(() => r.classList.add('in'), i * 110));
    ScrollTrigger.create({ ...st, onEnter: rin, onRefresh: x => { if (x.progress > 0) rin(); } });
    gsap.from($$('.nm .i'), { yPercent: 112, duration: 1.15, ease: 'power4.out', stagger: .11, scrollTrigger: st });
    gsap.from($$('.row .ic'), { opacity: 0, scale: .6, duration: .8, ease: 'power2.out', stagger: .11, delay: .3, scrollTrigger: st });
    $$('.hd').forEach(h => {
      const ht = { trigger: h, start: 'top 86%' };
      gsap.from($$('.label,.addr', h), { opacity: 0, y: 14, duration: .9, ease: 'power2.out', scrollTrigger: ht });
      gsap.from(lines($('h2', h)), { yPercent: 112, duration: 1.2, ease: 'power4.out', stagger: .13, scrollTrigger: ht });
    });
    $$('.rise').forEach(e => gsap.from(e, { opacity: 0, y: 40, filter: 'blur(8px)', duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: e, start: 'top 86%' } }));
    $$('.g').forEach(g => {
      const w = $('.w', g), im = $('img', g);
      gsap.fromTo(w, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'power4.out', scrollTrigger: { trigger: g, start: 'top 88%' } });
      gsap.fromTo(im, { yPercent: -7, scale: 1.16 }, { yPercent: 7, scale: 1.16, ease: 'none', scrollTrigger: { trigger: g, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    ScrollTrigger.refresh(); draw();
  }
  // a heading is cut into its rendered lines (whole words, never letters) so each line can rise through its own mask
  function lines(e) {
    const txt = e.dataset.txt || (e.dataset.txt = e.textContent); e.textContent = '';
    const ws = txt.split(' ').map(w => { const x = el('span', 'w', w); e.append(x, ' '); return x; }), rows = []; let top = null;
    for (const w of ws) { if (top === null || Math.abs(w.offsetTop - top) > 4) { rows.push([]); top = w.offsetTop; } rows[rows.length - 1].push(w.textContent); }
    e.textContent = '';
    return rows.map(r => { const m = el('span', 'm'), x = el('span', 'i', r.join(' ')); m.append(x); e.append(m); return x; });
  }
  function intro() {
    if (scrollY > 8) return;
    I.z = 1.1; I.f = 1; I.d = .4;
    gsap.to(I, { z: 1, f: 0, d: 0, duration: 2, ease: 'power2.out', onUpdate: draw });
  }
  // the name comes in once, word by word through its mask, and each brand adds one light effect of its own inside the letters
  function enter() {
    root.classList.add('in');
    if (scrollY > 8) return;
    const E = CFG.enter, mk = $('.mark');
    for (const cp of mk.children) {
      const w = $$('.wd', cp);
      gsap.fromTo(w, { yPercent: E.from, filter: `blur(${E.blur}px)` }, { yPercent: 0, filter: 'blur(0px)', duration: E.dur, ease: E.ease, stagger: E.stag, clearProps: 'filter' });
      if (E.outline) gsap.fromTo(w, { '--fa': 0, '--sw': E.outline + 'px' }, { '--fa': 1, '--sw': '0px', duration: .6, ease: 'power2.inOut', stagger: E.stag, delay: E.dur * .5 });
      gsap.fromTo(w, { backgroundPositionX: '100%' }, { backgroundPositionX: '0%', duration: E.sheen, ease: E.sheenEase, stagger: E.stag * .8, delay: E.dur * .7 + (E.outline ? .35 : 0) });
    }
    if (E.track) gsap.from(mk.children, { letterSpacing: E.track, duration: E.dur * 1.25, ease: 'power2.out', clearProps: 'letterSpacing' });
    const dm = $('#rip feDisplacementMap');
    if (E.ripple && dm) { mk.style.filter = 'url(#rip)'; gsap.fromTo(dm, { attr: { scale: E.ripple } }, { attr: { scale: 0 }, duration: E.dur * 1.4, ease: 'sine.out', onComplete: () => { mk.style.filter = ''; } }); }
    gsap.from('.meta > *', { autoAlpha: 0, y: 14, duration: .55, ease: 'power3.out', stagger: .06 });
    gsap.from('header', { autoAlpha: 0, y: -14, duration: .55, ease: 'power3.out' });
  }
  // pointer devices: the picture that belongs to the service follows the cursor over the list
  function peek() {
    const pk = $('.peek'), list = $('#list'); if (!pk || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const im = $('img', pk), mx = gsap.quickTo(pk, 'x', { duration: .55, ease: 'power3' }), my = gsap.quickTo(pk, 'y', { duration: .55, ease: 'power3' });
    list.addEventListener('pointermove', e => {
      const r = e.target.closest('.row'), show = !!r && !r.open && !still;
      if (show) {
        const f = 'assets/' + CFG.simg[r.dataset.i] + '-tall.webp'; if (!im.src.endsWith(f)) im.src = f;
        const q = r.getBoundingClientRect(), pw = pk.offsetWidth, ph = pk.offsetHeight, below = q.bottom + ph + 16 < innerHeight && r.nextElementSibling;
        const x = Math.max(12, Math.min(innerWidth - pw - 12, e.clientX + (document.dir === 'rtl' ? -pw - 28 : 28))), y = below ? q.bottom + 10 : q.top - ph - 10;
        if (!pk.classList.contains('on')) gsap.set(pk, { x, y }); mx(x); my(y);
      }
      pk.classList.toggle('on', show);
    });
    const off = () => pk.classList.remove('on');
    list.addEventListener('pointerleave', off); list.addEventListener('click', off); addEventListener('scroll', off, { passive: true });
  }
  // the header underlines the section being read
  function spy() {
    const links = $$('nav a[href^="#"]'), secs = links.map(a => $(a.getAttribute('href'))); let last = -2;
    const run = () => { const y = innerHeight * .42; let on = -1; secs.forEach((x, n) => { const r = x.getBoundingClientRect(); if (r.top <= y && r.bottom > y) on = n; });
      if (on === last) return; last = on;
      links.forEach((a, n) => { a.classList.toggle('on', n === on); if (n === on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); };
    addEventListener('scroll', run, { passive: true }); addEventListener('resize', run); run();
  }

  /* ---------- start ---------- */
  function toStill() {
    if (still) return; still = true;
    if (window.gsap && window.ScrollTrigger) {
      if (tl) { tl.scrollTrigger && tl.scrollTrigger.kill(); tl.kill(); }
      ScrollTrigger.getAll().forEach(s => s.kill());
      const all = $$('.mark,.mark .m,.duo,.meta,.meta > *,.end,.end .cta,.i,.wd,.g .w,.g img,.row,.rise,.ic,.hd .label,.addr,header,header .logo,main,footer');
      gsap.killTweensOf(all); gsap.killTweensOf(S); gsap.killTweensOf(I); gsap.set(all, { clearProps: 'all' });
    }
    for (const d of $$('.duo', stage)) { d.lastElementChild.style.clipPath = ''; d.firstElementChild.style.visibility = ''; }
    $('.mark').style.filter = ''; $('.peek') && $('.peek').classList.remove('on');
    root.classList.remove('live'); root.classList.add('still', 'in'); header.classList.remove('ink');
    const hs = () => header.classList.toggle('solid', scrollY > 40); addEventListener('scroll', hs, { passive: true }); hs();
  }
  fill();
  let still = reduce || /[?&]still\b/.test(location.search);
  if (!still) { try { gl = initGL(); } catch (e) { gl = null; } if (!gl || !window.gsap || !window.ScrollTrigger) still = true; }
  if (still) { still = false; toStill(); }
  else {
    gsap.registerPlugin(ScrollTrigger); root.classList.add('live');
    size(); build();
    const go = () => textures().then(intro).catch(toStill);
    let begun = false; const begin = () => { if (begun || still) return; begun = true; build(); enter(); go(); };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(begin); setTimeout(begin, 1400);
    let rw = innerWidth, rh = innerHeight, rt;
    addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (still) return; if (innerWidth === rw && Math.abs(innerHeight - rh) < 120) { rh = innerHeight; return; } rw = innerWidth; rh = innerHeight; size(); build(); textures(); }, 120); });
    addEventListener('pageshow', () => { if (!still) { size(); draw(); } });
    peek();
  }
  spy();
  $('#lang').addEventListener('click', () => {
    const sw = () => { en = !en; fill(); if (!still) { build(); } };
    if (still) return sw();
    gsap.to('main,footer', { autoAlpha: 0, duration: .28, ease: 'power1.in', onComplete: () => { sw(); gsap.to('main,footer', { autoAlpha: 1, duration: .5, ease: 'power1.out', clearProps: 'opacity,visibility' }); } });
  });
})();
