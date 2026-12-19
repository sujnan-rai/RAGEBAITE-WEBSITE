(() => {
  'use strict';

  /* =====================================================================
     Grumbleton U Campus Merch Mess
     Everything costs ₹0. Everything else is deliberately difficult.
     ===================================================================== */

  /* ---------------- Product art (flat SVG, no logos) ---------------- */
  const SV = (inner) => `<svg viewBox="0 0 120 120" aria-hidden="true">${inner}</svg>`;
  const ART = {
    hoodie: (a, b) => SV(`<path d="M40 24 L16 40 L10 66 L26 72 L30 58 V100 Q30 104 34 104 H86 Q90 104 90 100 V58 L94 72 L110 66 L104 40 L80 24 Z" fill="${a}"/>
      <path d="M40 24 Q60 48 80 24 Q74 10 60 10 Q46 10 40 24 Z" fill="${b}"/>
      <path d="M46 80 H74 L70 94 H50 Z" fill="${b}"/><path d="M54 40 V54 M66 40 V54"/>`),
    mug: (a, b) => SV(`<path d="M30 40 H84 V84 Q84 100 68 100 H46 Q30 100 30 84 Z" fill="${a}"/>
      <rect x="30" y="40" width="54" height="12" fill="${b}"/>
      <path d="M84 52 H92 Q104 52 104 66 Q104 80 92 80 H84" />
      <path d="M44 30 Q40 24 44 18 M58 30 Q54 24 58 18 M72 30 Q68 24 72 18"/>`),
    notebook: (a, b) => SV(`<rect x="30" y="14" width="62" height="92" rx="6" fill="${a}"/>
      <rect x="84" y="14" width="8" height="92" fill="${b}"/><path d="M44 14 V106"/>
      <rect x="52" y="30" width="26" height="22" rx="3" fill="${b}"/>
      <path d="M52 64 H76 M52 74 H76 M52 84 H68"/>`),
    tote: (a, b) => SV(`<path d="M42 46 V36 Q42 18 60 18 Q78 18 78 36 V46"/>
      <path d="M28 46 H92 L98 104 H22 Z" fill="${a}"/>
      <rect x="46" y="62" width="28" height="22" rx="4" fill="${b}"/>`),
    stickers: (a, b) => SV(`<rect x="20" y="24" width="60" height="60" rx="12" fill="${b}" transform="rotate(-8 50 54)"/>
      <circle cx="74" cy="70" r="28" fill="${a}"/>
      <path d="M74 54 L78 64 L89 65 L80.5 72 L83 83 L74 77 L65 83 L67.5 72 L59 65 L70 64 Z" style="fill:var(--surface)"/>`),
    bottle: (a, b) => SV(`<rect x="50" y="8" width="20" height="14" rx="4" fill="${b}"/>
      <path d="M52 22 H68 V30 Q84 36 84 52 V100 Q84 110 74 110 H46 Q36 110 36 100 V52 Q36 36 52 30 Z" fill="${a}"/>
      <rect x="36" y="60" width="48" height="26" fill="${b}"/><path d="M46 73 H74"/>`)
  };

  /* ---------------- Data ---------------- */
  const CAT_LABEL = { wearable: 'Wearables', drink: 'Drinkware', paper: 'Paper goods' };
  const PRODUCTS = [
    { id: 'hoodie', name: 'The Overthinker Hoodie', cat: 'wearable', tint: 1, c1: '#3b5bdb', c2: '#91a7ff',
      blurb: 'Hood deep enough to hide from group projects. Sleeves are mysteriously long.',
      riddle: 'Costs less than a samosa, more than a sneeze.',
      popularity: 12, mystery: 7, smell: 'Fresh deadlines', vibe: 9, variant: 'double' },
    { id: 'mug', name: 'Mug of Mild Regret', cat: 'drink', tint: 2, c1: '#e8590c', c2: '#ffa94d',
      blurb: 'Holds exactly one coffee and three second thoughts.',
      riddle: 'Priced in sighs, converted to rupees by a goat.',
      popularity: 48, mystery: 3, smell: 'Burnt chai', vibe: 4, variant: 'size',
      sizeLabel: 'Sip size', opts: ['Sip-ish', 'Gulp-ish', 'Existential'] },
    { id: 'notebook', name: 'Notebook of Unfinished Plans', cat: 'paper', tint: 3, c1: '#099268', c2: '#63e6be',
      blurb: '200 pages. The first 3 are enthusiastic. The rest are doodles.',
      riddle: 'Costs whatever your New Year resolution costs.',
      popularity: 31, mystery: 5, smell: 'Eraser dust', vibe: 6, variant: 'tap3' },
    { id: 'tote', name: 'Tote of Holding Things', cat: 'wearable', tint: 4, c1: '#f59f00', c2: '#ffe066',
      blurb: 'Carries books, snacks and one (1) unresolved emotion.',
      riddle: 'Roughly the price of a shrug.',
      popularity: 20, mystery: 9, smell: 'Mild panic', vibe: 3, variant: 'decoy' },
    { id: 'stickers', name: 'Sticker Sheet (Peel Responsibly)', cat: 'paper', tint: 5, c1: '#ae3ec9', c2: '#e599f7',
      blurb: 'Twelve stickers of a pigeon in a graduation cap. Why? Nobody knows.',
      riddle: 'Cheaper than glue, pricier than hope.',
      popularity: 5, mystery: 2, smell: 'Glue optimism', vibe: 1, variant: 'hold' },
    { id: 'bottle', name: 'Bottle That Judges Your Hydration', cat: 'drink', tint: 6, c1: '#1098ad', c2: '#66d9e8',
      blurb: 'Leak-proof. Judgement-proof it is not.',
      riddle: 'One part water, two parts guilt, zero parts rupees.',
      popularity: 66, mystery: 8, smell: 'Gym corridor', vibe: 7, variant: 'hop' }
  ];
  const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));

  const SORTERS = {
    least: (a, b) => a.popularity - b.popularity,
    mystery: (a, b) => b.mystery - a.mystery,
    smell: (a, b) => a.smell.localeCompare(b.smell),
    vibe: (a, b) => b.vibe - a.vibe,
    backwards: (a, b) => b.name.localeCompare(a.name)
  };

  const SLIDER_MSGS = [
    'Filter applied: items cheaper than a sigh (none found).',
    'Filter applied: items cheaper than a samosa (all of them, and none).',
    'Filter applied to a parallel universe. This one is unaffected.',
    'Filter applied to the prices. The prices did not notice.',
    'Maximum unreasonable reached. Everything still costs ₹0.'
  ];
  const PICKUPS = [
    'Behind the vending machine',
    'Library 3rd floor (the quiet-loud part)',
    'Under the statue of the pigeon',
    'Wherever you are standing, probably'
  ];
  const ADS = [
    { icon: '🏆', h: 'You are visitor number 1,000,000!', b: 'Claim your prize of exactly ₹0. Offer expires when we forget.', cta: 'Claim ₹0 prize' },
    { icon: '🐦', h: 'A local pigeon wants to be your friend', b: 'It is within 2 metres of this very desk. Very enthusiastic.', cta: 'Meet the pigeon' },
    { icon: '💾', h: 'Download more RAM', b: 'Free, instant and completely imaginary.', cta: 'Download 16 GB' },
    { icon: '🛒', h: 'Your bag is feeling lonely', b: 'Add one more item so it stops texting us.', cta: 'Cheer up the bag' },
    { icon: '🎓', h: 'Professors hate this one weird trick', b: 'Attend the lectures. That is the trick.', cta: 'Learn the trick' },
    { icon: '🛡️', h: 'Antivirus for your antivirus', b: 'Because one layer of paranoia is never enough.', cta: 'Protect everything' },
    { icon: '⏳', h: 'Your semester expires in 03:59', b: 'Renew now for ₹0 and a vague sense of dread.', cta: 'Renew semester' },
    { icon: '☕', h: 'Hot deals on cold mugs', b: 'Buy one, get one ₹0. Same as every other deal here.', cta: 'See cold mugs' },
    { icon: '🦆', h: 'Adopt a campus goose', b: 'It will adopt you first, whatever you click.', cta: 'Adopt (it chose you)' },
    { icon: '📣', h: 'Win a free ₹0 gift card', b: 'Spend it anywhere that accepts nothing.', cta: 'Win nothing' }
  ];
  const AD_JOKES = [
    'Offer sold out in 0.2 seconds.',
    'Prize claimed: nothing. Please hold.',
    'This offer is not available in your universe.',
    'Thank you. Your interest has been ignored.'
  ];
  const TIPS = [
    'Tip: the ₹0 price is final.',
    'Fun fact: pigeons are not employees.',
    'Your call is important to a pigeon.',
    'Loading is 12% faster if you do not watch.',
    'Please do not refresh. Or do. We cannot tell.'
  ];
  const BUS_DECOYS = [['🚎', 'trolleybus'], ['🚐', 'minibus'], ['🚕', 'taxi'], ['🍞', 'bread'],
    ['🚓', 'police car'], ['🚋', 'tram'], ['🚆', 'train'], ['🚚', 'delivery truck']];
  const DICE = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
  const NUM_WORDS = { 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten',
    11: 'eleven', 12: 'twelve', 13: 'thirteen', 14: 'fourteen', 15: 'fifteen', 16: 'sixteen', 17: 'seventeen', 18: 'eighteen' };
  const CAP_KINDS = ['grid', 'wobble', 'order', 'dice', 'stroop', 'roman', 'backwards', 'count', 'exact', 'palin', 'alpha', 'clock', 'seq'];
  const PHRASES = ['free stuff is not free', 'pigeon in a graduation cap', 'nothing costs rupees', 'bag of mild regret'];
  const ROMAN = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  const toRoman = n => ROMAN.reduce((o, [v, r]) => { while (n >= v) { o += r; n -= v; } return o; }, '');
  const CAP_FAIL_MSGS = [
    'Wrong. A fresh puzzle has been made just for you.',
    'Not quite. Our bus is stricter than that.',
    'Incorrect. The robots are laughing.',
    'Still wrong. One more and we pick something easy, out of pity.'
  ];

  const MAX_QTY = 3;
  const COUPON = 'ELPMAS'; // "SAMPLE" backwards
  const PHRASE = 'i am free';
  const MONEY = '₹0.00';
  const CAPTCHA_ON_ADD = 1;
  const MIN_TOTAL_MS = 30000; // the end page never appears sooner than this after the store opened
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- State ---------------- */
  const state = {
    sort: 'least', hidden: new Set(), revealed: new Set(),
    bag: [], coupon: null, couponFails: 0, ui: {},
    step: 0, order: null, dodges: 0, lastFocus: null,
    judge: false, splash: true, oos: new Set(), sock: false, cookies: 0, rating: 0, lastAct: Date.now(),
    stats: { laughs: 0, fails: 0, ads: 0 }, t0: Date.now()
  };
  const T = ms => (state.judge ? ms * 0.2 : ms); // Judge mode shortens every wait

  /* ---------------- Helpers ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const bagCount = () => state.bag.reduce((n, i) => n + i.qty, 0);
  const ui = id => state.ui[id] || (state.ui[id] = { armed: false, taps: 0, t: null, hops: 0, holding: false });

  const grid = $('#grid');
  const app = $('#app');
  const overlay = $('#overlay');
  const dialog = $('#dialog');
  const capOverlay = $('#capOverlay');
  const capDialog = $('#capDialog');
  const loader = $('#loader');
  const login = $('#login');
  const loginCard = $('#loginCard');

  const cardEl = id => grid.querySelector(`.card[data-id="${id}"]`);
  const cardMsg = (card, text) => { if (card) card.querySelector('.msg').textContent = text; };

  /* ---- font roulette: every word gets a random, terrible font; a few swap now and then ---- */
  const FONT_N = 7;
  const FZ_SKIP = 'code,output,input,select,option,svg,.wobble,.dice,.flock,.stroop,.cap-cell,.cap-num,.receipt,.barcode,.skip,.tf-code';
  const FZ_SEL = 'h1,h2,h3,.lede,.blurb,.smell,.riddle,.cat,.eyebrow,.steps,.note,.dialog p:not(.err),.btn,.chip,label,.pills li,.bag-empty,.bag-note,.result-count,.foot p,.totals dt,.link';
  function scrambleFonts() {
    document.querySelectorAll(FZ_SEL).forEach(el => {
      if (el.dataset.fz || el.closest(FZ_SKIP)) return;
      el.dataset.fz = '1';
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
      while (w.nextNode()) nodes.push(w.currentNode);
      nodes.forEach(n => {
        const par = n.parentElement;
        if (!n.nodeValue.trim() || par.classList.contains('fz') || par.closest(FZ_SKIP)) return;
        const f = document.createDocumentFragment();
        n.nodeValue.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { f.appendChild(document.createTextNode(part)); return; }
          const sp = document.createElement('span');
          sp.className = 'fz f' + Math.floor(Math.random() * FONT_N);
          sp.textContent = part;
          f.appendChild(sp);
        });
        n.parentNode.replaceChild(f, n);
      });
    });
  }
  if (!reduceMotion) setInterval(() => {
    document.querySelectorAll('.fz').forEach(sp => { if (!sp.closest('#login') && Math.random() < .07) sp.className = 'fz f' + Math.floor(Math.random() * FONT_N); });
  }, 2500);

  let toastT = null;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastT);
    toastT = setTimeout(() => { t.hidden = true; }, 3200);
  }

  // Keep everything behind the top-most layer unreachable.
  function syncInert() {
    const tipEl = document.getElementById('tipOverlay');
    const l = !loader.hidden, c = !capOverlay.hidden, o = !overlay.hidden, g = !login.hidden, tp = !!tipEl && !tipEl.hidden;
    app.inert = l || c || o || g || tp;
    if (tipEl) tipEl.inert = l || c;
    overlay.inert = l || c;
    capOverlay.inert = l;
    login.inert = l || c;
    const w = $('#widgets'); if (w) w.inert = l || c || o || g || tp;
    // Pop-up ads never cover a dialog, captcha or login.
    $('#adLayer').style.visibility = (c || o || g || tp) ? 'hidden' : '';
  }

  /* ---------------- Laughter (synthesised, no audio files) ---------------- */
  const Snd = { ctx: null, on: true, last: 0 };
  function audio() {
    if (!Snd.ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      try { Snd.ctx = new C(); } catch (e) { return null; }
    }
    if (Snd.ctx.state === 'suspended') Snd.ctx.resume();
    return Snd.ctx;
  }
  function laugh() {
    const now = performance.now();
    if (now - Snd.last < 700) return;
    Snd.last = now;
    state.stats.laughs += 1;
    if (!Snd.on) return;
    const c = audio();
    if (!c) return;
    const styles = [
      { n: 5, gap: .17, base: 230, drop: .9 },
      { n: 7, gap: .12, base: 300, drop: .93 },
      { n: 4, gap: .24, base: 150, drop: .88 }
    ];
    const s = styles[Math.floor(Math.random() * styles.length)];
    let t = c.currentTime + .02;
    for (let i = 0; i < s.n; i++) {
      const f = s.base * Math.pow(s.drop, i) * (1 + (Math.random() - .5) * .08);
      const osc = c.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f * 1.25, t);
      osc.frequency.exponentialRampToValueAtTime(f, t + .09);
      const g = c.createGain();
      const peak = .2 * Math.pow(.9, i);
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + .02);
      g.gain.exponentialRampToValueAtTime(.0001, t + .13);
      [800 + Math.random() * 150, 1500 + Math.random() * 200].forEach(freq => {
        const bp = c.createBiquadFilter();
        bp.type = 'bandpass'; bp.frequency.value = freq; bp.Q.value = 4;
        osc.connect(bp); bp.connect(g);
      });
      g.connect(c.destination);
      osc.start(t); osc.stop(t + .15);
      t += s.gap;
    }
  }
  $('#soundBtn').addEventListener('click', e => {
    Snd.on = !Snd.on;
    e.currentTarget.setAttribute('aria-pressed', String(Snd.on));
    e.currentTarget.textContent = Snd.on ? 'Sound: on' : 'Sound: off';
    if (Snd.on) laugh();
  });

  /* ---------------- Long loading screen ---------------- */
  let loaderRaf = 0;
  const prog = t => {
    if (t < .4) return .7 * (t / .4);                    // confident start
    if (t < .5) return .7 - .35 * ((t - .4) / .1);       // inexplicably goes backwards
    if (t < .9) return .35 + .64 * ((t - .5) / .4);      // climbs to 99
    return .99;                                          // and sits there
  };
  const LONG_KF = [[0, 0], [.12, .55], [.18, .25], [.35, .8], [.42, .4], [.6, .9], [.66, .6], [.85, .99], [1, .99]];
  const progLong = t => {
    for (let i = 1; i < LONG_KF.length; i++) {
      const [t1, p1] = LONG_KF[i];
      if (t <= t1) { const [t0, p0] = LONG_KF[i - 1]; return p0 + (p1 - p0) * ((t - t0) / (t1 - t0)); }
    }
    return .99;
  };
  function showLoader({ title, stages, ms, onDone, long }) {
    cancelAnimationFrame(loaderRaf);
    loader.hidden = false;
    syncInert();
    muzak(true);
    $('#loaderTitle').textContent = title;
    $('#loaderTip').textContent = TIPS[Math.floor(Math.random() * TIPS.length)];
    const bar = $('#loaderBar'), pct = $('#loaderPct'), stage = $('#loaderStage');
    const meter = $('.meter', loader);
    const dur = Math.max(300, T(ms));
    const start = performance.now();
    let si = -1;
    const frame = now => {
      const t = Math.min(1, (now - start) / dur);
      const p = t >= 1 ? 1 : (long ? progLong(t) : prog(t));
      bar.style.width = (p * 100) + '%';
      pct.textContent = Math.floor(p * 100);
      meter.setAttribute('aria-valuenow', String(Math.floor(p * 100)));
      const idx = Math.min(stages.length - 1, Math.floor(t * stages.length));
      if (idx !== si) { si = idx; stage.textContent = stages[idx]; }
      if (t < 1) {
        loaderRaf = requestAnimationFrame(frame);
      } else {
        loader.hidden = true;
        syncInert();
        muzak(false);
        bar.style.width = '0%';
        if (onDone) onDone();
      }
    };
    loaderRaf = requestAnimationFrame(frame);
  }

  /* ---------------- Pop-up ads ---------------- */
  const AD_POS = ['tl', 'tr', 'bl', 'br', 'ml', 'mr'];
  let adTimer = null;
  function showAd() {
    const layer = $('#adLayer');
    if (layer.children.length >= (state.judge ? 3 : 6) || !overlay.hidden || !capOverlay.hidden || !login.hidden) return;
    const used = new Set($$('.ad', layer).map(a => a.dataset.pos));
    const pos = shuffle(AD_POS.filter(p => !used.has(p)))[0] || 'mr';
    const ad = ADS[Math.floor(Math.random() * ADS.length)];
    const el = document.createElement('aside');
    ding();
    el.className = 'ad pos-' + pos + (state.judge ? '' : ' loud');
    el.dataset.pos = pos;
    el.setAttribute('aria-label', 'Advertisement (fake)');
    el.innerHTML = `<button type="button" class="ad-fake" data-ad="cta" tabindex="-1" aria-hidden="true">✕</button><div class="ad-top"><span>Sponsored · fake</span>
        <button type="button" class="ad-x" disabled>Close in <b></b></button></div>
      <div class="ad-body"><div class="ad-icon" aria-hidden="true">${ad.icon}</div>
        <div><h3>${esc(ad.h)}</h3><p>${esc(ad.b)}</p></div></div>
      <button type="button" class="btn warn" data-ad="cta">${esc(ad.cta)}</button>`;
    $('#adLayer').appendChild(el);
    const x = $('.ad-x', el);
    let n = state.judge ? 1 : 9;
    $('b', x).textContent = n;
    el._iv = setInterval(() => {
      n -= 1;
      if (n <= 0) { clearInterval(el._iv); clearInterval(el._hop); x.disabled = false; x.textContent = '✕ Close'; }
      else { $('b', x).textContent = n; }
    }, 1000);
    if (!state.judge) {
      // Hovering "to read the small print" adds time (max 14 s).
      el.addEventListener('pointerenter', ev => {
        if (x.disabled || ev.pointerType !== 'mouse' || n >= 14) return;
        n += 2; $('b', x).textContent = n;
      });
      // While the close button is locked, the ad hops to a free corner every 4 s.
      el._hop = setInterval(() => {
        const layer2 = $('#adLayer');
        const taken = new Set($$('.ad', layer2).map(a => a.dataset.pos));
        const free = AD_POS.filter(p => !taken.has(p));
        if (!free.length) return;
        const np = pick(free);
        el.classList.remove('pos-' + el.dataset.pos);
        el.classList.add('pos-' + np);
        el.dataset.pos = np;
        el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop');
      }, 4000);
    }
  }
  function removeAd(el, count) {
    clearInterval(el._iv);
    clearInterval(el._hop);
    el.remove();
    if (count) state.stats.ads += 1;
  }
  $('#adLayer').addEventListener('click', e => {
    const el = e.target.closest('.ad');
    if (!el) return;
    if (e.target.closest('[data-ad="cta"]')) {
      laugh();
      toast(AD_JOKES[Math.floor(Math.random() * AD_JOKES.length)]); // the big button never helps
      if (!state.judge) {
        el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
        setTimeout(showAd, 350); // clicking an ad summons another one
      }
    } else if (e.target.closest('.ad-x') && !e.target.closest('.ad-x').disabled) {
      removeAd(el, true);
      if (!state.judge && Math.random() < .35) {
        toast('Closing one ad summoned two. Hydra rules.');
        setTimeout(showAd, 300); setTimeout(showAd, 750);
      }
    }
  });
  function scheduleAd() {
    clearTimeout(adTimer);
    const lo = state.judge ? 20000 : 2000, hi = state.judge ? 36000 : 4500;
    adTimer = setTimeout(() => { if (!state.splash) showAd(); scheduleAd(); }, rnd(lo, hi));
  }
  const maybeAd = p => { if (!state.splash && Math.random() < Math.min(1, p * (state.judge ? .4 : 1.6))) showAd(); };

  $('#judge').addEventListener('change', e => {
    state.judge = e.target.checked;
    toast(state.judge ? 'Judge mode on: shorter waits, fewer ads. The laughing stays.' : 'Judge mode off. Enjoy the full experience.');
    scheduleAd();
  });

  /* ---------------- Merch grid ---------------- */
  function buyHTML(p) {
    switch (p.variant) {
      case 'double':
        return '<button type="button" class="btn primary" data-act="double">Add to Bag</button>';
      case 'size':
        return `<label class="sizelab">${esc(p.sizeLabel)}
            <select class="sz"><option value="">Choose a vibe…</option>
              ${p.opts.map(o => `<option>${esc(o)}</option>`).join('')}
            </select></label>
          <button type="button" class="btn primary" data-act="size">Add to Bag</button>`;
      case 'tap3':
        return '<button type="button" class="btn primary" data-act="tap3">Add to Bag <small>(shy: tap 3 times)</small></button>';
      case 'decoy':
        return `<button type="button" class="btn danger lg" data-act="decoy">ADD TO BAG!!</button>
          <button type="button" class="btn tiny" data-act="real">the real one, if you're brave</button>`;
      case 'hold':
        return '<button type="button" class="btn primary holdbtn" data-act="hold">Add to Bag <small>(press and hold 2 seconds)</small></button>';
      case 'hop':
        return '<button type="button" class="btn primary hopbtn" data-act="hop">Add to Bag <small>(slippery)</small></button>';
      default: return '';
    }
  }

  function cardHTML(p) {
    const shown = state.revealed.has(p.id);
    return `<article class="card" data-id="${p.id}" style="--tint:var(--t${p.tint})">
      <div class="art" aria-hidden="true">${ART[p.id](p.c1, p.c2)}</div>
      <div class="info">
        <p class="cat">${CAT_LABEL[p.cat]}</p>
        <h3>${esc(p.name)}</h3>
        <p class="blurb">${esc(p.blurb)}</p>
        <p class="smell">Smells like: <em>${esc(p.smell)}</em></p>
        <p class="urg" aria-hidden="true"></p>
        <div class="price">
          <span class="riddle">${esc(p.riddle)}</span>
          <span class="amt ${shown ? '' : 'blur'}">${shown ? '₹0.00 (a sample, shh)' : '₹█.██'}</span>
          <button type="button" class="link" data-act="reveal" aria-expanded="${shown}">${shown ? 'Hide price again' : 'Reveal price'}</button>
        </div>
        <div class="buy">${buyHTML(p)}</div>
        <p class="msg" aria-live="polite"></p>
      </div>
    </article>`;
  }

  function renderGrid() {
    const list = PRODUCTS.filter(p => !state.hidden.has(p.cat)).sort(SORTERS[state.sort]);
    grid.innerHTML = list.length
      ? list.map(cardHTML).join('')
      : '<p class="empty-card">Everything is hidden. Untick something, or enjoy the silence.</p>';
    const hiding = PRODUCTS.length - list.length;
    $('#resultCount').textContent =
      `Showing ${list.length} of ${PRODUCTS.length} things. ${hiding} ${hiding === 1 ? 'is' : 'are'} hiding.`;
    scrambleFonts();
    tickUrg();
  }

  /* ---- add-to-bag pipeline: gate -> laugh -> maybe captcha -> "adding…" -> maybe ad ---- */
  function attemptAdd(id, vibe) {
    const card = cardEl(id);
    if (card && card.classList.contains('busy')) return;
    const go = () => startAdding(id, vibe);
    if (!cap && Math.random() < CAPTCHA_ON_ADD) {
      cardMsg(card, 'Security check incoming. Brace yourself.');
      openCaptcha(go, () => cardMsg(cardEl(id), 'Captcha abandoned. The item noticed.'), 1);
    } else {
      go();
    }
  }
  function startAdding(id, vibe) {
    const card = cardEl(id);
    if (card) { card.classList.add('busy'); cardMsg(card, 'Adding to bag… (a spinner would be too helpful)'); }
    setTimeout(() => {
      const c = cardEl(id);
      if (c) c.classList.remove('busy');
      commitAdd(id, vibe);
    }, T(4500));
  }
  function commitAdd(id, vibe) {
    const card = cardEl(id);
    if (!state.judge && !state.oos.has(id) && Math.random() < OOS_CHANCE) {
      state.oos.add(id);
      cardMsg(card, 'SOLD OUT! The last one went to a pigeon 0.2 seconds ago. Try again, if you dare.');
      toast('Out of stock (a pigeon bought it). Stock refilled. Please repeat everything.');
      laugh();
      return;
    }
    const existing = state.bag.find(i => i.id === id);
    if (existing && existing.qty >= MAX_QTY) {
      cardMsg(card, `The bag refuses more than ${MAX_QTY}. It has boundaries.`);
      return;
    }
    if (existing) { existing.qty += 1; if (vibe) existing.vibe = vibe; }
    else { state.bag.push({ id, qty: 1, vibe: vibe || '' }); }
    cardMsg(card, 'Added! The bag sighs.');
    if (!state.judge && !state.sock && Math.random() < .5) {
      state.sock = true;
      state.bag.push({ id: 'sock', qty: 1, vibe: '' });
      $('#bagMsg').textContent = 'The bag added a free Complimentary Single Sock. You are welcome. It cannot be refused.';
    }
    renderBag();
    maybeAd(.35);
  }

  /* ---- slippery button ---- */
  function hopBtn(btn, home) {
    if (home || reduceMotion) { btn.style.transform = ''; return; }
    const card = btn.closest('.card').getBoundingClientRect();
    const r = btn.getBoundingClientRect();
    const cur = btn.style.transform.match(/translate\((-?[\d.]+)px/);
    const ox = cur ? parseFloat(cur[1]) : 0;
    const minX = card.left + 8 - (r.left - ox), maxX = card.right - 8 - (r.right - ox);
    const dx = minX + Math.random() * Math.max(0, maxX - minX);
    const dy = rnd(-18, 18);
    btn.style.transform = `translate(${dx.toFixed(0)}px, ${dy.toFixed(0)}px)`;
  }
  grid.addEventListener('pointerover', e => {
    const btn = e.target.closest('[data-act="hop"]');
    if (!btn || e.pointerType !== 'mouse' || reduceMotion) return;
    if (e.relatedTarget && btn.contains(e.relatedTarget)) return;
    const s = ui(btn.closest('.card').dataset.id);
    if (s.hops >= 3) { hopBtn(btn, true); return; }
    s.hops += 1;
    hopBtn(btn, false);
  });

  /* ---- hold-to-buy button ---- */
  function startHold(btn) {
    const card = btn.closest('.card');
    const id = card.dataset.id;
    const s = ui(id);
    if (s.holding || card.classList.contains('busy')) return;
    s.holding = true;
    state.holdBtn = btn;
    laugh();
    cardMsg(card, 'Keep holding… do not blink.');
    const dur = T(2200), t0 = performance.now();
    s.hi = setInterval(() => {
      const pct = Math.min(100, ((performance.now() - t0) / dur) * 100);
      btn.style.setProperty('--hold', pct + '%');
      if (pct >= 100) stopHold(btn, true);
    }, 40);
  }
  function stopHold(btn, done) {
    const card = btn.closest('.card');
    if (!card) return;
    const id = card.dataset.id;
    const s = ui(id);
    if (!s.holding) return;
    clearInterval(s.hi);
    s.holding = false;
    state.holdBtn = null;
    btn.style.setProperty('--hold', '0%');
    if (done) attemptAdd(id);
    else cardMsg(card, 'Released too early. Commitment issues.');
  }
  grid.addEventListener('pointerdown', e => {
    const btn = e.target.closest('[data-act="hold"]');
    if (btn && e.button === 0) startHold(btn);
  });
  ['pointerup', 'pointercancel'].forEach(ev =>
    document.addEventListener(ev, () => { if (state.holdBtn) stopHold(state.holdBtn, false); }));
  grid.addEventListener('contextmenu', e => { if (e.target.closest('[data-act="hold"]')) e.preventDefault(); });
  grid.addEventListener('keydown', e => {
    const btn = e.target.closest('[data-act="hold"]');
    if (btn && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); if (!e.repeat) startHold(btn); }
  });
  grid.addEventListener('keyup', e => {
    const btn = e.target.closest('[data-act="hold"]');
    if (btn && (e.key === ' ' || e.key === 'Enter')) stopHold(btn, false);
  });

  /* ---- clicks on cards ---- */
  grid.addEventListener('click', e => {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const card = btn.closest('.card');
    const p = byId[card.dataset.id];
    const act = btn.dataset.act;
    const s = ui(p.id);

    if (act === 'reveal') {
      if (cap) return;
      openCaptcha(() => {
        const nowShown = !state.revealed.has(p.id);
        if (nowShown) state.revealed.add(p.id); else state.revealed.delete(p.id);
        const amt = card.querySelector('.amt');
        amt.textContent = nowShown ? '₹0.00 (a sample, shh)' : '₹█.██';
        amt.classList.toggle('blur', !nowShown);
        btn.textContent = nowShown ? 'Hide price again' : 'Reveal price';
        btn.setAttribute('aria-expanded', String(nowShown));
      }, () => cardMsg(card, 'Price still a secret. Good.'), 1);
      return;
    }
    if (act === 'hold') return;                       // handled by pointer / keyboard hold
    if (card.classList.contains('busy')) return;
    laugh();                                          // every buying attempt gets laughed at

    if (act === 'double') {
      if (!s.armed) {
        s.armed = true;
        btn.textContent = 'Really? Click again';
        cardMsg(card, 'Two clicks required. Bureaucracy.');
        clearTimeout(s.t);
        s.t = setTimeout(() => { s.armed = false; btn.textContent = 'Add to Bag'; }, 3000);
      } else {
        clearTimeout(s.t);
        s.armed = false;
        btn.textContent = 'Add to Bag';
        attemptAdd(p.id);
      }
    } else if (act === 'tap3') {
      s.taps += 1;
      clearTimeout(s.t);
      if (s.taps >= 3) {
        s.taps = 0;
        btn.innerHTML = 'Add to Bag <small>(shy: tap 3 times)</small>';
        attemptAdd(p.id);
      } else {
        const left = 3 - s.taps;
        btn.innerHTML = `Add to Bag <small>(${left} more tap${left > 1 ? 's' : ''}…)</small>`;
        cardMsg(card, 'It is warming up to you.');
        s.t = setTimeout(() => { s.taps = 0; btn.innerHTML = 'Add to Bag <small>(shy: tap 3 times)</small>'; }, 3500);
      }
    } else if (act === 'size') {
      const sel = card.querySelector('.sz');
      if (!sel.value) {
        cardMsg(card, 'Pick a vibe first. Non-negotiable, but also imaginary.');
        sel.focus();
      } else {
        attemptAdd(p.id, sel.value);
      }
    } else if (act === 'decoy') {
      cardMsg(card, 'That big button is purely decorative. Try the tiny one.');
    } else if (act === 'real') {
      attemptAdd(p.id);
    } else if (act === 'hop') {
      if ((e.pointerType === 'touch' || e.pointerType === 'pen') && s.hops < 2) {
        s.hops += 1;
        hopBtn(btn, false);
        cardMsg(card, 'Missed! It moved.');
        return;
      }
      hopBtn(btn, true);
      attemptAdd(p.id);
    }
  });

  /* ---------------- Header controls ---------------- */
  $('#sort').addEventListener('change', e => {
    const sel = e.target;
    if (cap) { sel.value = state.sort; return; }
    openCaptcha(() => { state.sort = sel.value; renderGrid(); expireSort(); }, () => { sel.value = state.sort; }, 1);
  });
  $$('[data-hide]').forEach(cb => cb.addEventListener('change', () => {
    if (cb.checked) state.hidden.add(cb.dataset.hide); else state.hidden.delete(cb.dataset.hide);
    renderGrid();
  }));
  $('#maxPrice').addEventListener('input', e => {
    const idx = Math.min(SLIDER_MSGS.length - 1, Math.floor(Number(e.target.value) / 20));
    $('#sliderMsg').textContent = SLIDER_MSGS[idx];
  });
  const clearBtn = $('#clearFilters');
  clearBtn.addEventListener('pointerenter', e => {
    if (e.pointerType !== 'mouse' || reduceMotion || state.dodges >= 3) return;
    state.dodges += 1;
    const dx = (Math.random() < .5 ? -1 : 1) * (60 + Math.random() * 60);
    const dy = (Math.random() < .5 ? -1 : 1) * (20 + Math.random() * 20);
    clearBtn.style.transform = `translate(${dx}px, ${dy}px)`;
    setTimeout(() => { clearBtn.style.transform = ''; }, 900);
  });
  clearBtn.addEventListener('click', () => {
    state.hidden.clear();
    $$('[data-hide]').forEach(cb => { cb.checked = false; });
    renderGrid();
  });
  $('#bagJump').addEventListener('click', () => {
    $('#bag').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    $('#bagTitle').focus({ preventScroll: true });
  });

  /* ---------------- Bag ---------------- */
  function renderBag() {
    const n = bagCount();
    $('#bagCount').textContent = n;
    $('#bagEmpty').hidden = n > 0;
    $('#qtyNote').hidden = n === 0;
    $('#checkoutBtn').disabled = n === 0;
    $('#bagList').innerHTML = state.bag.map(item => {
      const p = byId[item.id];
      return `<li class="bag-item" data-id="${p.id}">
        <div class="bi-name">${esc(p.name)}${item.vibe ? ` <small>(${esc(item.vibe)})</small>` : ''}</div>
        <div class="qty">
          <button type="button" class="qbtn" data-q="up" aria-label="Increase quantity (the button is drawn backwards on purpose)">−</button>
          <output aria-label="Quantity">${item.qty}</output>
          <button type="button" class="qbtn" data-q="down" aria-label="Decrease quantity (the button is drawn backwards on purpose)">+</button>
        </div>
        <button type="button" class="link" data-q="drop">Abandon item</button>
      </li>`;
    }).join('');
    $('#discountLine').textContent = state.coupon ? `−${MONEY} (${state.coupon})` : `−${MONEY}`;
    scrambleFonts();
  }
  $('#bagList').addEventListener('click', e => {
    const b = e.target.closest('button[data-q]');
    if (!b) return;
    const id = b.closest('.bag-item').dataset.id;
    const item = state.bag.find(i => i.id === id);
    const msg = $('#bagMsg');
    if (b.dataset.q === 'up') {
      if (item.qty >= MAX_QTY) { msg.textContent = `Max ${MAX_QTY} each. The bag has feelings.`; return; }
      item.qty += 1; msg.textContent = '';
    } else if (b.dataset.q === 'down') {
      if (id === 'sock') { msg.textContent = 'The sock refuses to leave. Use Abandon. It will cry.'; return; }
      item.qty -= 1;
      if (item.qty <= 0) { state.bag = state.bag.filter(i => i.id !== id); msg.textContent = 'Item gone. It will not be missed (it will).'; }
      else { msg.textContent = ''; }
    } else {
      if (cap) return;
      openCaptcha(() => { state.bag = state.bag.filter(i => i.id !== id); $('#bagMsg').textContent = 'Item abandoned in a field.'; renderBag(); }, () => {}, id === 'sock' ? 3 : 1);
      return;
    }
    renderBag();
  });
  $('#couponForm').addEventListener('submit', e => {
    e.preventDefault();
    if (cap) return;
    openCaptcha(applyCoupon, () => {}, 1);
  });
  function applyCoupon() {
    const input = $('#couponIn');
    const v = input.value.trim().toUpperCase();
    const msg = $('#bagMsg');
    if (!v) msg.textContent = 'Type something. Anything. Backwards.';
    else if (state.coupon) msg.textContent = 'A coupon is already applied. The bag is not greedy.';
    else if (v === COUPON) {
      state.coupon = COUPON;
      msg.textContent = 'Coupon accepted: ₹0 off a ₹0 order. Savings: infinite emotional.';
      input.value = '';
      renderBag();
    } else {
      state.couponFails += 1;
      msg.textContent = 'Invalid coupon.' + (state.couponFails >= 2 ? ' Hint: it is the word SAMPLE, but backwards.' : '');
    }
  }

  /* ---------------- Random puzzle captcha ---------------- */
  let cap = null;
  // Checkout steps 1 and 2 pass straight through; only the final step asks for a captcha.
  const gateStep = (fn, hard) => { if (!hard) { fn(); return; } if (!cap) openCaptcha(fn, () => {}, 1); };
  function openCaptcha(onPass, onCancel, rounds = 1) {
    cap = { onPass, onCancel, rounds, round: 1, fails: 0, kind: null, last: null, data: {} };
    capOverlay.hidden = false;
    syncInert();
    renderCaptcha();
  }
  function closeCaptcha() {
    if (cap) clearTimeout(cap.tmr);
    capOverlay.hidden = true;
    cap = null;
    syncInert();
  }
  function capPass() {
    if (cap.round < cap.rounds) {
      cap.round += 1; cap.fails = 0; cap.bump = 0;
      toast(`Round ${cap.round - 1} passed. Suspicious. Go again.`);
      renderCaptcha();
      return;
    }
    const cb = cap.onPass;
    closeCaptcha();
    toast('Verified human. We remain suspicious.');
    if (cb) cb();
  }
  function cancelCaptcha() {
    const cb = cap && cap.onCancel;
    closeCaptcha();
    if (cb) cb();
  }
  function capFail(msg) {
    cap.fails += 1;
    state.stats.fails += 1;
    laugh();
    renderCaptcha(msg || CAP_FAIL_MSGS[Math.min(cap.fails - 1, CAP_FAIL_MSGS.length - 1)]);
  }
  function renderCaptcha(errMsg = '', forceKind) {
    let kind = forceKind;
    if (!kind) {
      if (cap.fails >= 3) kind = 'easy';
      else do { kind = CAP_KINDS[Math.floor(Math.random() * CAP_KINDS.length)]; } while (kind === cap.last);
    }
    cap.kind = kind; cap.last = kind; cap.data = {};
    clearTimeout(cap.tmr);
    if (kind !== 'easy' && !state.judge) { const me = cap; cap.tmr = setTimeout(() => { if (cap === me) renderCaptcha('Puzzle expired while you were thinking. Here is a new one.'); }, 45000); }
    let q = '', body = '', verify = true;

    if (kind === 'grid') {
      const targets = 3 + Math.floor(Math.random() * 2);
      const decoys = shuffle(BUS_DECOYS).slice(0, 9 - targets);
      const cells = shuffle([...Array(targets).fill(['🚌', 'bus']), ...decoys]);
      cap.data.cells = cells;
      q = 'Select every square with a bus. Trolleybuses and minibuses are not buses. We checked.';
      body = `<div class="cap-grid" role="group" aria-label="Image grid">${cells.map((c, i) =>
        `<button type="button" class="cap-cell" data-cell="${i}" aria-pressed="false" aria-label="${c[1]}">${c[0]}</button>`).join('')}</div>`;
    } else if (kind === 'wobble') {
      const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      const len = 5 + Math.min(2, cap.fails + (cap.bump || 0));
      let code = '';
      for (let i = 0; i < len; i++) code += alphabet[Math.floor(Math.random() * alphabet.length)];
      cap.data.code = code;
      q = 'Type the wobbly code. Capitals do not matter. Wobbling does.';
      body = `<div class="wobble" role="img" aria-label="Code: ${code.split('').join(' ')}">${[...code].map(ch =>
        `<span style="transform:translateY(${rnd(-7, 7).toFixed(1)}px) rotate(${rnd(-22, 22).toFixed(1)}deg) skewX(${rnd(-12, 12).toFixed(1)}deg);font-size:${rnd(.9, 1.3).toFixed(2)}em">${ch}</span>`).join('')}</div>
        <div class="field"><label for="capIn">Code</label><input id="capIn" type="text" autocomplete="off" maxlength="10"></div>
        <button type="button" class="link" data-cap="newcode">Cannot read it? Get a longer code</button>`;
    } else if (kind === 'order') {
      cap.data.next = 1;
      q = 'Tap the numbers from 1 to 6 in order. They shuffle after every tap, because we can.';
      verify = false;
    } else if (kind === 'dice') {
      const faces = [0, 1, 2].map(() => 1 + Math.floor(Math.random() * 6));
      const sum = faces.reduce((a, b) => a + b, 0);
      cap.data.word = NUM_WORDS[sum];
      q = 'Add up the dots on these three dice and type the total in words, lowercase (like "twelve").';
      body = `<div class="dice" role="img" aria-label="Dice showing ${faces.join(', ')}">${faces.map(f => DICE[f - 1]).join(' ')}</div>
        <div class="field"><label for="capIn">Total, in words</label><input id="capIn" type="text" autocomplete="off" maxlength="20"></div>`;
    } else if (kind === 'stroop') {
      const C = [['red', '#e00000'], ['blue', '#0033ff'], ['green', '#008a00'], ['orange', '#ff7a00'], ['purple', '#8a00d4']];
      const ink = C[Math.floor(Math.random() * C.length)];
      let word = C[Math.floor(Math.random() * C.length)];
      if (word === ink) word = C[(C.indexOf(ink) + 1) % C.length];
      q = 'Tap the COLOUR the word is painted in, not the word itself.';
      body = `<p class="stroop" style="color:${ink[1]}">${word[0].toUpperCase()}</p><div class="cap-nums">${shuffle(C).map(c =>
        `<button type="button" class="cap-num sm" data-ink="${c[0]}" data-right="${ink[0]}">${c[0]}</button>`).join('')}</div>`;
      verify = false;
    } else if (kind === 'roman') {
      const a = 1 + Math.floor(Math.random() * 9), b = 1 + Math.floor(Math.random() * 9);
      cap.data.want = toRoman(a + b);
      q = `Add ${toRoman(a)} + ${toRoman(b)} and type the answer in Roman numerals (letters, not digits).`;
      body = '<div class="field"><label for="capIn">Answer</label><input id="capIn" type="text" autocomplete="off" maxlength="10"></div>';
    } else if (kind === 'backwards') {
      const ph = PHRASES[Math.floor(Math.random() * PHRASES.length)];
      cap.data.want = ph.split('').reverse().join('');
      q = `Type this backwards, letter by letter, spaces included: “${ph}”`;
      body = '<div class="field"><label for="capIn">Backwards</label><input id="capIn" type="text" autocomplete="off" maxlength="40"></div>';
    } else if (kind === 'count') {
      const n = 3 + Math.floor(Math.random() * 7);
      const others = Array.from({ length: 18 - n }, () => ['🦆', '🐓', '🦉'][Math.floor(Math.random() * 3)]);
      cap.data.want = n;
      q = 'How many pigeons (🐦 only; ducks, hens and owls do not count)? Type the number in digits.';
      body = `<div class="flock" role="img" aria-label="A flock of mixed birds">${shuffle([...Array(n).fill('🐦'), ...others]).join(' ')}</div>
        <div class="field"><label for="capIn">Pigeons</label><input id="capIn" type="text" inputmode="numeric" autocomplete="off" maxlength="3"></div>`;
    } else if (kind === 'palin') {
      cap.data.check = v => /^[a-z]{7,12}$/.test(v) && v === [...v].reverse().join('') && new Set(v).size >= 3;
      q = 'Type any palindrome with 7 to 12 letters (it reads the same backwards). Letters only, at least three different ones. “aaaaaaa” is lazy and we noticed.';
      body = '<div class="field"><label for="capIn">Palindrome</label><input id="capIn" type="text" autocomplete="off" maxlength="12"></div>';
    } else if (kind === 'alpha') {
      const w = pick(['pigeon', 'bursar', 'campus', 'lecture', 'hoodie', 'mugshot', 'regret', 'syllabus']);
      cap.data.want = [...w].sort().join('');
      q = `Put the letters of “${w}” in alphabetical order and type them with no spaces.`;
      body = '<div class="field"><label for="capIn">Alphabetised</label><input id="capIn" type="text" autocomplete="off" maxlength="12"></div>';
    } else if (kind === 'clock') {
      const h = rndi(0, 23), m = rndi(0, 11) * 5, add = rndi(20, 420), tot = (h * 60 + m + add) % 1440;
      cap.data.check = v => /^\d{1,2}:\d{2}$/.test(v) && Number(v.split(':')[0]) * 60 + Number(v.split(':')[1]) === tot;
      q = `It is ${pad2(h)}:${pad2(m)} on a 24-hour clock. What time will it be in ${add} minutes? Type it as HH:MM.`;
      body = '<div class="field"><label for="capIn">Time (HH:MM)</label><input id="capIn" type="text" autocomplete="off" maxlength="5"></div>';
    } else if (kind === 'seq') {
      const k = rndi(1, 6);
      cap.data.want = (k + 4) * (k + 5);
      q = `What comes next? ${[0, 1, 2, 3].map(i => (k + i) * (k + i + 1)).join(', ')}, ?  Type digits.`;
      body = '<div class="field"><label for="capIn">Next number</label><input id="capIn" type="text" autocomplete="off" maxlength="4"></div>';
    } else if (kind === 'exact') {
      const target = 5 + Math.floor(Math.random() * 91);
      cap.data.target = target;
      const start = (target + 40) % 100;
      q = `Set the slider to exactly ${target}. Not ${target - 1}. Not ${target + 1}.`;
      body = `<div class="field"><label for="capRange">Slider</label><input id="capRange" type="range" min="0" max="100" value="${start}"><output id="capOut" for="capRange">${start}</output></div>`;
    } else {
      q = 'Final step, for real this time: tick the box.';
      body = '<label class="check"><input type="checkbox" id="capEasy"> I am not a robot</label><p class="verifying" id="capVerifying"></p>';
      verify = false;
    }

    capDialog.dataset.kind = kind;
    capDialog.innerHTML = `<p class="steps">Security check · round ${cap.round} of ${cap.rounds} · attempt ${cap.fails + 1}</p>
      <h2 id="capTitle" tabindex="-1">Prove you are human (or just very persistent)</h2>
      <p>${q}</p>
      <div id="capBody">${body}</div>
      <p class="err" id="capErr" role="alert">${esc(errMsg)}</p>
      <div class="actions">
        <button type="button" class="btn ghost" data-cap="cancel">Cancel</button>
        ${verify ? '<button type="button" class="btn primary" data-cap="verify">Verify</button>' : ''}
      </div>
      <p class="note">This captcha is fake. The frustration is genuine. Puzzles also expire without warning.</p>`;
    if (kind === 'order') renderOrderTiles();
    $('#capTitle').focus();
    scrambleFonts();
  }
  function renderOrderTiles() {
    const next = cap.data.next;
    $('#capBody').innerHTML = `<div class="cap-nums">${shuffle([1, 2, 3, 4, 5, 6]).map(n =>
      n < next ? '<button type="button" class="cap-num done" disabled aria-label="done">✓</button>'
        : `<button type="button" class="cap-num" data-num="${n}">${n}</button>`).join('')}</div>`;
    const first = $('#capBody button:not([disabled])');
    if (first && next > 1) first.focus();
  }
  function verifyCaptcha() {
    if (!cap) return;
    let ok = false;
    if (cap.kind === 'grid') {
      const sel = $$('[data-cell]', capDialog).filter(c => c.getAttribute('aria-pressed') === 'true').map(c => c.dataset.cell).join(',');
      const want = cap.data.cells.map((c, i) => (c[0] === '🚌' ? i : null)).filter(i => i !== null).join(',');
      ok = sel === want;
    } else if (cap.kind === 'wobble') {
      ok = $('#capIn').value.trim().toUpperCase() === cap.data.code;
    } else if (cap.kind === 'dice') {
      ok = $('#capIn').value.trim().toLowerCase() === cap.data.word;
    } else if (cap.kind === 'exact') {
      ok = Number($('#capRange').value) === cap.data.target;
    } else if (cap.data.check) {
      ok = cap.data.check($('#capIn').value.trim().toLowerCase());
    } else if (cap.data.want !== undefined) {
      ok = $('#capIn').value.trim().toLowerCase() === String(cap.data.want).toLowerCase();
    }
    if (ok) capPass(); else capFail();
  }
  capDialog.addEventListener('click', e => {
    const cell = e.target.closest('[data-cell]');
    if (cell) { cell.setAttribute('aria-pressed', String(cell.getAttribute('aria-pressed') !== 'true')); return; }
    const ink = e.target.closest('[data-ink]');
    if (ink) {
      if (ink.dataset.ink === ink.dataset.right) capPass(); else capFail('That is the word, not the paint.');
      return;
    }
    const num = e.target.closest('[data-num]');
    if (num) {
      if (Number(num.dataset.num) === cap.data.next) {
        cap.data.next += 1;
        if (cap.data.next > 6) capPass(); else { renderOrderTiles(); $('#capErr').textContent = ''; }
      } else {
        cap.data.next = 1;
        capFail('Wrong order. Back to 1.');
      }
      return;
    }
    const b = e.target.closest('[data-cap]');
    if (!b) return;
    if (b.dataset.cap === 'cancel') cancelCaptcha();
    else if (b.dataset.cap === 'verify') slowVerify(b);
    else if (b.dataset.cap === 'newcode') { cap.bump = (cap.bump || 0) + 1; renderCaptcha('', 'wobble'); }
  });
  capDialog.addEventListener('input', e => { if (e.target.id === 'capRange') $('#capOut').textContent = e.target.value; });
  capDialog.addEventListener('change', e => {
    if (e.target.id !== 'capEasy' || !e.target.checked) return;
    e.target.disabled = true;
    $('#capVerifying').textContent = 'Verifying… this takes a moment.';
    setTimeout(() => { if (cap && cap.kind === 'easy') capPass(); }, T(2200));
  });

  /* ---------------- Checkout chain ---------------- */
  const dots = n => [1, 2, 3].map(i => (i <= n ? '●' : '○')).join(' ');
  const fmtTime = ms => { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

  function renderModal() {
    const n = bagCount();
    let html = '';
    if (state.step === 1) {
      html = `<p class="steps">Step 1 of 3 &nbsp; ${dots(1)}</p>
        <h2 id="dlgTitle" tabindex="-1">Are you absolutely, emotionally ready?</h2>
        <p>You are about to receive <strong>${n}</strong> item${n === 1 ? '' : 's'} at a total cost of <strong>₹0</strong>. That is a lot of nothing. Proceed?</p>
        <div class="actions">
          <button type="button" class="btn primary lg" data-act="cancel">Cancel</button>
          <button type="button" class="btn ghost sm" data-act="confirm">Confirm</button>
        </div>
        <p class="note">Yes, Cancel is the shiny one. Confirm is the shy one on the right.</p>`;
    } else if (state.step === 2) {
      const prev = state.order || {};
      html = `<p class="steps">Step 2 of 3 &nbsp; ${dots(2)}</p>
        <h2 id="dlgTitle" tabindex="-1">Tell us who to blame</h2>
        <div class="field"><label for="nameIn">Your name (optional, we will invent one)</label>
          <input id="nameIn" type="text" maxlength="40" placeholder="Anonymous Student" value="${esc(prev.rawName || '')}"></div>
        <div class="field"><label for="pickIn">Pickup spot</label>
          <select id="pickIn">${PICKUPS.map(o => `<option${o === prev.pickup ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></div>
        <label class="check"><input type="checkbox" id="termsIn"> I have read, understood and emotionally processed the Terms of Terms.</label>
        <p class="err" id="err" role="alert"></p>
        <div class="actions">
          <button type="button" class="btn good" data-act="cancel">Cancel</button>
          <button type="button" class="btn danger" data-act="confirm">Confirm</button>
        </div>
        <p class="note">Colours swapped: Cancel is the friendly green one now, Confirm is the alarming red one. Labels are still honest.</p>`;
    } else if (state.step === 3) {
      html = `<p class="steps">Step 3 of 3 &nbsp; ${dots(3)}</p>
        <h2 id="dlgTitle" tabindex="-1">Final boss: prove you are free</h2>
        <div class="field"><label for="phraseIn">Type exactly: <code>I AM FREE</code></label>
          <input id="phraseIn" type="text" autocomplete="off" placeholder="I AM FREE"></div>
        <p class="err" id="err" role="alert"></p>
        <div class="actions" id="finalActions">
          <button type="button" class="btn ghost" data-act="cancel">Cancel</button>
          <button type="button" class="btn primary" data-act="confirm">Confirm</button>
        </div>
        <p class="note">If you get it wrong, we shuffle the buttons as a courtesy.</p>`;
    } else if (state.step === 6) {
      html = `<p class="steps">Bonus feedback · optional</p>
        <h2 id="dlgTitle" tabindex="-1">Rate your experience (you do have a choice)</h2>
        <p>How many stars would you give us? Our stars were installed upside down, so they fill from the right.</p>
        <div class="stars" role="group" aria-label="Star rating">${[1, 2, 3, 4, 5].map(n => `<button type="button" class="star" data-star="${n}" aria-label="Star ${n} of 5 (reversed)">☆</button>`).join('')}</div>
        <output id="starOut" class="starout">No stars given. The stars are offended.</output>
        <div class="field"><label for="fbIn">Describe your feelings in seven words (or fewer, we will cope)</label><textarea id="fbIn" rows="2" maxlength="120"></textarea></div>
        <div class="field"><label for="recIn">Would you recommend us to a pigeon?</label>
          <select id="recIn"><option value="">Choose…</option><option>Absolutely not</option><option>Maybe, if it asks nicely</option><option>Only to our rivals</option></select></div>
        <p class="err" id="err" role="alert"></p>
        <div class="actions">
          <button type="button" class="btn primary lg" data-act="skip">Skip survey</button>
          <button type="button" class="btn ghost sm" data-act="submit">Submit</button>
        </div>
        <p class="note">Skip really skips. Submit also works, and we will pretend to read it. The stars are still upside down.</p>`;
    } else if (state.step === 5) {
      const o = state.order, st = state.stats;
      const rows = o.items.map(i =>
        `<li><span>${i.qty} × ${esc(byId[i.id].name)}${i.vibe ? ` [${esc(i.vibe)}]` : ''}</span><span>${MONEY}</span></li>`).join('');
      html = `<p class="steps">Order complete</p>
        <h2 id="dlgTitle" tabindex="-1">Congratulations, you survived.</h2>
        <div class="receipt">
          <p class="rc-head">GRUMBLETON U CAMPUS MERCH MESS<br>Order ${esc(o.id)}<br>${esc(o.when)}</p>
          <p>Name: ${esc(o.name)}</p>
          <p>Pickup: ${esc(o.pickup)}</p>
          <ul>${rows}</ul>
          <div class="line"><span>Subtotal</span><span>${MONEY}</span></div>
          <div class="line"><span>Coupon${o.coupon ? ` (${esc(o.coupon)})` : ' (none)'}</span><span>−${MONEY}</span></div>
          <div class="line total"><span>TOTAL</span><span>₹0.00</span></div>
          <p>Paid with: good vibes and a firm handshake.</p>
          <p>This is a fake order. Nothing will arrive. Nothing was charged.</p>
          <div class="barcode" aria-hidden="true"></div>
        </div>
        <dl class="stats" aria-label="Your journey in numbers">
          <div><dt>Times laughed at</dt><dd>${st.laughs}</dd></div>
          <div><dt>Captchas failed</dt><dd>${st.fails}</dd></div>
          <div><dt>Ads closed</dt><dd>${st.ads}</dd></div>
          <div><dt>Time spent</dt><dd>${fmtTime(Date.now() - state.t0)}</dd></div>
        </dl>
        <div class="actions"><button type="button" class="btn primary lg" data-act="reset">Reset Store</button></div>`;
    }
    dialog.innerHTML = html;
    const title = $('#dlgTitle');
    if (title) title.focus();
    scrambleFonts();
  }

  function openModal() {
    state.order = null;
    state.step = 1;
    overlay.hidden = false;
    syncInert();
    renderModal();
  }
  function closeModal(message) {
    state.step = 0;
    overlay.hidden = true;
    syncInert();
    if (message !== undefined) $('#bagMsg').textContent = message;
    const target = state.lastFocus && document.contains(state.lastFocus) ? state.lastFocus : $('#checkoutBtn');
    if (target && typeof target.focus === 'function') target.focus();
  }

  const PROCESS_STAGES = ['Counting to zero…', 'Asking the pigeon for permission…', 'Reticulating splines…',
    'Recalculating ₹0…', 'Rechecking the ₹0…', 'Convincing the printer it exists…', 'Consulting a second pigeon…', 'Rechecking the recheck…', 'Printing nothing, carefully…'];

  function handleAct(act) {
    if (act === 'reset') { resetStore(); return; }
    if (state.step === 6) { surveyAct(act); return; }
    if (act === 'confirm') laugh();

    if (state.step === 1) {
      if (act === 'cancel') closeModal('Checkout cancelled with great drama. Your bag is untouched.');
      else gateStep(() => { state.step = 2; renderModal(); maybeAd(.3); });
    } else if (state.step === 2) {
      if (act === 'cancel') { state.step = 1; renderModal(); }
      else {
        const terms = $('#termsIn');
        if (!terms.checked) {
          $('#err').textContent = 'You must accept the Terms of Terms. They are very short: "yes".';
          terms.focus();
          return;
        }
        const rawName = $('#nameIn').value.trim();
        const order = { rawName, name: rawName || 'Anonymous Student', pickup: $('#pickIn').value };
        gateStep(() => { state.order = order; state.step = 3; renderModal(); maybeAd(.3); });
      }
    } else if (state.step === 3) {
      if (act === 'cancel') { state.step = 2; renderModal(); }
      else {
        const typed = $('#phraseIn').value.trim().toLowerCase();
        if (typed !== PHRASE) {
          $('#err').textContent = 'Not quite. We shuffled the buttons for your trouble.';
          const actions = $('#finalActions');
          actions.appendChild(actions.firstElementChild);
          $('#phraseIn').focus();
          return;
        }
        gateStep(() => {
        state.order = Object.assign(state.order, {
          id: 'GMM-' + String(Math.floor(10000 + Math.random() * 90000)),
          when: new Date().toLocaleString('en-IN'),
          items: state.bag.map(i => ({ ...i })),
          coupon: state.coupon
        });
        state.step = 4;
        showLoader({
          title: 'Processing ₹0 very carefully',
          stages: PROCESS_STAGES,
          ms: Math.max(14000, (T(MIN_TOTAL_MS) - (Date.now() - state.t0)) / (state.judge ? .2 : 1)), long: true,
          onDone: () => { state.step = 6; state.rating = 0; renderModal(); }
        });
        }, true);
      }
    }
  }
  dialog.addEventListener('click', e => {
    const b = e.target.closest('button[data-act]');
    if (b) handleAct(b.dataset.act);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (!loader.hidden) return;
      if (!capOverlay.hidden) { e.preventDefault(); cancelCaptcha(); return; }
      if (!overlay.hidden && state.step >= 1 && state.step <= 3) { e.preventDefault(); handleAct('cancel'); }
    } else if (e.key === 'Enter') {
      if (!capOverlay.hidden && e.target.id === 'capIn') { e.preventDefault(); slowVerify($('[data-cap="verify"]', capDialog)); }
      else if (!overlay.hidden && capOverlay.hidden && state.step === 3 && e.target.id === 'phraseIn') { e.preventDefault(); handleAct('confirm'); }
    }
  });

  // Proceed to Drama: laugh, captcha, long loading screen, then the 3-step chain
  $('#checkoutBtn').addEventListener('click', () => {
    if (bagCount() === 0 || cap) return;
    laugh();
    state.lastFocus = document.activeElement;
    openCaptcha(() => {
      showLoader({
        title: 'Contacting the Ministry of Free Stuff',
        stages: ['Dialling the Ministry…', 'Holding for a pigeon…', 'Your call is important to us…', 'Almost through…'],
        ms: 6000, long: true,
        onDone: openModal
      });
    }, () => { $('#bagMsg').textContent = 'Captcha abandoned. Checkout abandoned with it.'; }, 1);
  });

  /* ---------------- Login gate: the same three credentials, three times ---------------- */
  const LG = { round: 1, saved: null, busy: false };
  const LG_TITLES = ['Welcome back (you have never been here)', 'Please log in again. The first one was a rehearsal.', 'Log in a third time. This is the real one, we swear.'];
  const LG_FIELDS = [
    { k: 'a', type: 'text', labels: ['Username (not your username)', 'Nickname (formerly Email)', 'Student ID (any ID, even a bus pass)'], ph: ['your email goes here', 'type your hopes', 'pigeon42'] },
    { k: 'b', type: 'text', labels: ['Email (or a similar-looking word)', 'Username (the other one)', 'Email, but fancier'], ph: ['password123', 'your username', 'name@place.edu'] },
    { k: 'c', type: 'password', labels: ['Password (or a secret handshake)', 'Passcode (not the one you are thinking of)', 'Password, one more time'], ph: ['username', 'not your birthday', 'shhh'] }
  ];
  const loggedIn = () => { try { return sessionStorage.getItem('gmm-in') === '1'; } catch (e) { return false; } };
  function showLogin() {
    LG.round = 1; LG.saved = null; LG.busy = false;
    try { sessionStorage.removeItem('gmm-in'); } catch (e) { /* storage may be blocked */ }
    login.hidden = false;
    syncInert();
    renderLogin('');
  }
  function renderLogin(msg) {
    const r = LG.round - 1;
    const fields = shuffle(LG_FIELDS).map(f => `<div class="field"><label for="lg-${f.k}">${esc(f.labels[r])}</label>
      <input id="lg-${f.k}" data-k="${f.k}" type="${f.type}" maxlength="6" autocomplete="off" placeholder="${esc(f.ph[r])}"></div>`).join('');
    const btns = shuffle([
      '<button type="button" class="btn warn lg" data-lg="forgot">Forgot everything</button>',
      '<button type="submit" class="btn tiny">log in (tiny, sorry)</button>'
    ]).join('');
    loginCard.innerHTML = `<p class="steps">Sign-in ${LG.round} of ${LG.round < 3 ? 'a number we are not telling you' : '3 (surprise)'}</p>
      <h2 id="loginTitle" tabindex="-1">${esc(LG_TITLES[r])}</h2>
      <p>Type the same three credentials every round. We compare them in any order, out of mercy.</p>
      <form id="loginForm" novalidate autocomplete="off">${fields}
        <button type="button" class="link" data-lg="peek">Hide password</button>
        <label class="check"><input type="checkbox" id="lgOk"> I consent to being confused</label>
        <label class="check"><input type="checkbox" id="lgJudge"${state.judge ? ' checked' : ''}> Judge mode (shorter waits, fewer ads)</label>
        <p class="err" id="lgErr" role="alert">${esc(msg)}</p>
        <div class="actions">${btns}</div>
      </form>
      <p class="note">`;
    loginCard.insertAdjacentHTML('beforeend', `<p class="note" id="lgJudgeTip"${state.judge ? '' : ' hidden'}>Judge tip: keep every value the same each round, up to 6 characters. The real button is the tiny one.</p>`);
    $('#loginTitle').focus();
    scrambleFonts();
  }
  loginCard.addEventListener('click', e => {
    const b = e.target.closest('[data-lg]');
    if (!b || LG.busy) return;
    if (b.dataset.lg === 'forgot') {
      $$('#loginForm input[data-k]').forEach(i => { i.value = ''; });
      $('#lgErr').textContent = 'Excellent. We forgot too. Fields cleared.';
      laugh();
    } else {
      const pw = $('#loginForm [data-k="c"]');
      pw.type = pw.type === 'password' ? 'text' : 'password';
      b.textContent = pw.type === 'text' ? 'Show password' : 'Hide password';
    }
  });
  loginCard.addEventListener('change', e => {
    if (e.target.id !== 'lgJudge') return;
    const j = $('#judge');
    j.checked = e.target.checked;
    j.dispatchEvent(new Event('change'));
    $('#lgJudgeTip').hidden = !e.target.checked;
  });
  loginCard.addEventListener('submit', e => {
    e.preventDefault();
    if (LG.busy || cap) return;
    const err = m => { $('#lgErr').textContent = m; };
    const vals = $$('#loginForm input[data-k]').map(i => i.value.trim().toLowerCase());
    if (vals.some(v => !v)) { err('One of those is empty. Bold choice.'); return; }
    if (!$('#lgOk').checked) { err('Tick the box. Consent to confusion is mandatory.'); return; }
    const sorted = vals.slice().sort();
    if (LG.round === 1) LG.saved = sorted;
    else if (sorted.join('\u0001') !== LG.saved.join('\u0001')) {
      const pool = LG.saved.slice();
      let hit = 0;
      sorted.forEach(v => { const i = pool.indexOf(v); if (i >= 0) { pool.splice(i, 1); hit += 1; } });
      laugh(); state.stats.fails += 1;
      err(`${hit} of 3 match what you gave us before. We will not say which.`);
      return;
    }
    laugh();
    LG.busy = true;
    if (LG.round < 3) {
      $$('#loginForm input, #loginForm button').forEach(x => { x.disabled = true; });
      err('Credentials accepted. Session expired. Please begin again.');
      setTimeout(() => { LG.round += 1; LG.busy = false; renderLogin(''); }, T(2600));
    } else {
      openCaptcha(() => showLoader({
        title: 'Opening the gates',
        stages: ['Checking your credentials against themselves…', 'Asking the pigeon to vouch for you…', 'Polishing the turnstile…', 'Almost in…'],
        ms: 9000, long: true, onDone: finishLogin
      }), () => { LG.busy = false; err('Captcha abandoned. The gates stay shut.'); }, 1);
    }
  });
  function finishLogin() {
    login.hidden = true;
    syncInert();
    try { sessionStorage.setItem('gmm-in', '1'); } catch (e) { /* ignore */ }
    toast('Logged in. Probably. Welcome.');
    afterLogin();
    if (state.judge) showJudgeTip(); else $('#sort').focus();
  }

  /* ---- post-login nudge: Judge mode is the easy version ---- */
  function showJudgeTip() {
    let ov = document.getElementById('tipOverlay');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'tipOverlay';
      ov.className = 'overlay tip';
      ov.hidden = true;
      ov.innerHTML = `<div class="dialog tip-card" role="dialog" aria-modal="true" aria-labelledby="tipTitle">
        <div class="tip-emoji" aria-hidden="true">🎭</div>
        <h2 id="tipTitle" tabindex="-1">Psst. Turn off Judge mode for the real fun.</h2>
        <p>Judge mode is the gentle version: shorter waits, fewer ads, no dodging close buttons. The full experience has all the ads, all the captchas and a pigeon who really wants your attention.</p>
        <p>You made it through the login. You are clearly built for this.</p>
        <div class="actions">
          <button type="button" class="btn danger lg" data-tip="off">Turn off Judge mode</button>
          <button type="button" class="btn ghost" data-tip="keep">Keep it easy</button>
        </div>
        <p class="note">Judge mode can be switched back on any time from the top bar.</p>
      </div>`;
      document.body.appendChild(ov);
      ov.addEventListener('click', e => {
        const b = e.target.closest('[data-tip]');
        if (!b) return;
        closeJudgeTip();
        if (b.dataset.tip === 'off') {
          const j = $('#judge');
          j.checked = false;
          j.dispatchEvent(new Event('change'));
        } else {
          toast('Suit yourself. The pigeon is disappointed.');
        }
      });
      ov.addEventListener('keydown', e => { if (e.key === 'Escape') { closeJudgeTip(); } });
    }
    ov.hidden = false;
    syncInert();
    laugh();
    $('#tipTitle', ov).focus();
  }
  function closeJudgeTip() {
    const ov = document.getElementById('tipOverlay');
    if (!ov) return;
    ov.hidden = true;
    syncInert();
    $('#sort').focus();
  }

  /* ---------------- Reset ---------------- */
  function resetStore() {
    Object.values(state.ui).forEach(s => { clearTimeout(s.t); clearInterval(s.hi); });
    $$('.ad').forEach(el => removeAd(el, false));
    state.sort = 'least';
    state.hidden.clear();
    state.revealed.clear();
    state.bag = [];
    state.coupon = null;
    state.couponFails = 0;
    state.ui = {};
    state.holdBtn = null;
    state.order = null;
    state.dodges = 0;
    state.stats = { laughs: 0, fails: 0, ads: 0 };
    state.oos = new Set(); state.sock = false; state.cookies = 0; state.rating = 0;
    cookie.hidden = true; chat.hidden = true;
    state.t0 = Date.now();
    $('#sort').value = 'least';
    $$('[data-hide]').forEach(cb => { cb.checked = false; });
    $('#maxPrice').value = 50;
    $('#sliderMsg').textContent = SLIDER_MSGS[2];
    $('#couponIn').value = '';
    renderGrid();
    renderBag();
    state.lastFocus = $('#sort');
    closeModal('Store reset. Everything is back to being confusing.');
  }

  /* =====================================================================
     ROUND 4: it got even worse.
     Most of this softens or switches off in Judge mode (see README).
     ===================================================================== */
  const rndi = (a, b) => Math.floor(rnd(a, b + 1));
  const pad2 = n => String(n).padStart(2, '0');
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const fine = () => window.matchMedia('(pointer: fine)').matches;
  const calm = () => !(grid.querySelector('.busy') || state.holdBtn || cap); // safe moment to re-render the grid

  const CLICK_LOSS = .04;   // chance a click is "lost in the post"
  const OOS_CHANCE = .4;    // chance an item is "sold out" the first time you add it
  const CLICK_LOST = ['Your click was lost in the post.', 'Click received, then misplaced.', 'The button blinked. Please click again.', 'That click has been sent to a committee.'];
  const URG = [
    () => `🔥 ${rndi(3, 19)} people have this in their bag right now`,
    () => `⏰ Only ${rndi(1, 3)} left (we make infinite)`,
    () => `👀 ${rndi(20, 90)} pigeons are viewing this`,
    () => `📈 ${rndi(2, 9)} sold in the last hour (to ghosts)`
  ];
  const LATE = ['🎉 NEW: Pigeon Rewards! Earn 0 points for every ₹0 spent.', '📣 Please rate us 5 stars. Or else.', '🧼 Our hoodies are now 4% more hoodie.', '🚨 Reminder: the pigeon is watching.'];
  const CHAT_OPEN = ['Hi! I am Kevin, a pigeon. How may I NOT help you today?', 'Welcome to Pigeon Support. Your wait time is: yes.'];
  const CHAT_BOT = ['Have you tried turning the bag off and on again?', 'I understand. Have you considered crumbs?', 'Your issue is important to us. Your queue position is 4,812.',
    'Let me transfer you to my colleague. Also Kevin.', 'Could you describe the problem using only interpretive dance?', 'I have escalated this to a higher pigeon.',
    'That is above my pay grade, which is seeds.', 'Great question! Anyway, did you know everything costs ₹0?'];
  const AUTOC = ['pigeon', 'sandwich', 'Kevin', 'goose', 'moist', 'Gerald'];
  const TITLES = ['Grumbleton U Campus Merch Mess', '(1) The pigeon sent you a message', 'Your bag misses you 🥺', 'Free stuff is waiting. Rudely.'];
  const MUZ = [261.6, 329.6, 392, 523.3, 392, 329.6, 440, 349.2];

  byId.sock = { id: 'sock', name: 'Complimentary Single Sock (unwanted gift)' };
  ADS.push(
    { icon: '🔔', h: 'Turn on notifications', b: 'We would like to notify you about nothing, constantly.', cta: 'Allow (Block is broken)' },
    { icon: '🧙', h: 'Local wizard hates this one trick', b: 'Free spells. Terms: your soul. Just kidding. Mostly.', cta: 'Cast spell' },
    { icon: '📦', h: 'Your package is delayed', b: 'You never ordered it, and yet here we are.', cta: 'Track nothing' },
    { icon: '🦷', h: 'Dentists agree: smile at the bag', b: 'Nine out of ten pigeons recommend it.', cta: 'Smile now' },
    { icon: '📶', h: 'Boost your Wi-Fi with this sticker', b: 'Place anywhere. Does absolutely nothing. Fast.', cta: 'Boost signal' },
    { icon: '🥇', h: 'You are our 1,000,001st visitor', b: 'Sorry, the prize was for number one million.', cta: 'Claim runner-up nothing' },
    { icon: '🎵', h: 'Hot singles in your cafeteria', b: 'They are sandwiches. Very single.', cta: 'Meet a sandwich' },
    { icon: '🧾', h: 'Congratulations, you saved ₹0!', b: 'Share these savings with friends for ₹0 more.', cta: 'Share the nothing' }
  );
  AD_JOKES.push('Notifications enabled. We will start at 3 a.m.', 'Spell failed. You are now slightly damp.', 'Sandwich declined your request. It is shy.', 'Signal boosted by 0 bars. Enjoy.');

  /* ---- extra sound: ad chime + elevator music during every loading screen ---- */
  function ding() {
    if (!Snd.on) return;
    const c = audio();
    if (!c) return;
    [[880, 0], [1175, .13]].forEach(([f, d]) => {
      const t = c.currentTime + d, o = c.createOscillator(), g = c.createGain();
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .3);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + .32);
    });
  }
  let muzakIv = null;
  function muzak(on) {
    clearInterval(muzakIv); muzakIv = null;
    if (!on || !Snd.on) return;
    const c = audio();
    if (!c) return;
    let i = 0;
    muzakIv = setInterval(() => {
      if (!Snd.on) return;
      const t = c.currentTime, o = c.createOscillator(), g = c.createGain();
      o.type = 'triangle'; o.frequency.value = MUZ[i++ % MUZ.length];
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.05, t + .03); g.gain.exponentialRampToValueAtTime(.0001, t + .45);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + .5);
    }, 520);
  }

  /* ---- dark patterns: flash sale that never ends, live pigeons, fake urgency ---- */
  const sale = document.createElement('div');
  sale.className = 'sale';
  sale.innerHTML = '⚡ <b>FLASH SALE</b>: ₹0 is now ₹0! Ends in <b id="saleT">04:59</b> <span id="saleLive"></span>';
  $('.marquee').after(sale);
  let saleLeft = 299;
  setInterval(() => {
    saleLeft -= 1;
    if (saleLeft < 0) { saleLeft = 299; toast('Flash sale extended. It was never going to end.'); }
    $('#saleT').textContent = `${pad2(Math.floor(saleLeft / 60))}:${pad2(saleLeft % 60)}`;
  }, 1000);
  const liveTick = () => { $('#saleLive').textContent = `· 👀 ${rndi(212, 989)} pigeons viewing`; };
  liveTick(); setInterval(liveTick, 4000);
  function tickUrg() { $$('.urg').forEach(el => { el.textContent = pick(URG)(); }); }
  setInterval(tickUrg, 5000);

  /* ---- click tax: some clicks are simply lost ---- */
  document.addEventListener('click', e => {
    if (state.judge || state.splash || Math.random() > CLICK_LOSS) return;
    const b = e.target.closest('#grid button, #bag button, #dialog button');
    if (!b || b.matches('[data-act="hold"], [data-act="cancel"], [data-act="reset"]')) return;
    e.preventDefault(); e.stopImmediatePropagation();
    laugh();
    toast(pick(CLICK_LOST));
  }, true);

  /* ---- ads get worse: decoy close buttons, a close button that dodges, more of them ---- */
  $('#adLayer').addEventListener('pointerover', e => {
    const x = e.target.closest('.ad-x');
    if (!x || x.disabled || state.judge || e.pointerType !== 'mouse') return;
    const el = x.closest('.ad');
    el._f = (el._f || 0) + 1;
    if (el._f <= 6) $('.ad-top', el).classList.toggle('flip');
  });

  /* ---- session timeout: stop moving for 45 s with a full bag and we get suspicious ---- */
  ['pointerdown', 'keydown', 'pointermove'].forEach(ev => document.addEventListener(ev, () => { state.lastAct = Date.now(); }, { passive: true }));
  function showIdle() {
    let n = 15;
    const layer = $('#adLayer');
    const used = new Set($$('.ad', layer).map(a => a.dataset.pos));
    const pos = shuffle(AD_POS.filter(p => !used.has(p)))[0] || 'ml';
    const el = document.createElement('aside');
    el.className = 'ad idle pos-' + pos; el.dataset.pos = pos;
    el.setAttribute('aria-label', 'Session warning (fake)');
    el.innerHTML = `<div class="ad-top"><span>Session security</span></div>
      <div class="ad-body"><div class="ad-icon" aria-hidden="true">⏳</div>
        <div><h3>Are you still there?</h3><p>Your session expires in <b>${n}</b> seconds. Or sooner. We lost the clock.</p></div></div>
      <button type="button" class="btn warn" data-idle="here">I am still here</button>`;
    layer.appendChild(el);
    ding();
    el._iv = setInterval(() => {
      n -= 1;
      if (n > 0) { $('b', el).textContent = n; return; }
      removeAd(el, false);
      if (!cap) openCaptcha(() => toast('Session renewed. Please never leave again.'), () => {}, 2);
    }, 1000);
  }
  $('#adLayer').addEventListener('click', e => {
    const b = e.target.closest('[data-idle]');
    if (!b) return;
    const el = b.closest('.ad');
    el._k = (el._k || 0) + 1;
    laugh();
    if (el._k < 2) { b.textContent = 'Prove it: click once more'; return; }
    removeAd(el, true);
    state.lastAct = Date.now();
    toast('Welcome back. We missed you for 15 whole seconds.');
  });
  setInterval(() => {
    if (state.judge || state.splash || cap || $('.idle') || !loader.hidden || !login.hidden || !overlay.hidden || bagCount() === 0) return;
    if (Date.now() - state.lastAct > 45000) showIdle();
  }, 2000);

  /* ---- captcha: a verification delay on every attempt ---- */
  function slowVerify(b) {
    if (!cap || !b || b.disabled) return;
    b.disabled = true; b.textContent = 'Verifying…';
    const me = cap;
    setTimeout(() => { if (cap === me) verifyCaptcha(); }, T(1400));
  }

  /* ---- checkout, part 4: the mandatory survey (stars are upside down) ---- */
  const paintStars = () => $$('.star', dialog).forEach((s, i) => { s.textContent = (i + 1) >= 6 - state.rating ? '★' : '☆'; });
  dialog.addEventListener('click', e => {
    const s = e.target.closest('[data-star]');
    if (!s || state.step !== 6) return;
    state.rating = 6 - Number(s.dataset.star);
    paintStars();
    $('#starOut').textContent = `You gave us ${state.rating} star${state.rating === 1 ? '' : 's'}.`;
  });
  function surveyAct(act) {
    laugh();
    // Skip and Submit both lead to the receipt; the survey is only for fun.
    if (act === 'skip' || act === 'submit') { state.step = 5; renderModal(); }
  }

  /* ---- autocorrect that is sure it knows your name ---- */
  dialog.addEventListener('input', e => {
    if (e.target.id !== 'nameIn' || state.judge || e.inputType !== 'insertText' || e.data !== ' ' || Math.random() < .5) return;
    const el = e.target, m = el.value.match(/(\S+)\s$/);
    if (m) el.value = el.value.slice(0, el.value.length - m[0].length) + pick(AUTOC) + ' ';
  });

  /* ---- the page has opinions about copying, pasting and right-clicking ---- */
  document.addEventListener('paste', e => {
    if (state.judge || !(e.target.matches && e.target.matches('input, textarea'))) return;
    e.preventDefault(); toast('Pasting is banned. Type it like it is 1999.');
  });
  document.addEventListener('copy', e => {
    if (state.judge) return;
    e.preventDefault();
    if (e.clipboardData) e.clipboardData.setData('text/plain', 'I tried to copy this but became a pigeon.');
    toast('Copied! (Something else. Not what you selected.)');
  });
  document.addEventListener('contextmenu', e => {
    if (state.judge || e.target.closest('[data-act="hold"]')) return;
    e.preventDefault(); toast('Right-click is on a break. Try left.');
  });

  /* ---- the tab title is needy ---- */
  let ti = 0;
  setInterval(() => { if (!document.hidden) document.title = TITLES[ti++ % TITLES.length]; }, 4000);
  document.addEventListener('visibilitychange', () => { document.title = document.hidden ? 'Come back. The pigeon is crying 😢' : TITLES[0]; });

  /* ---- controls that cannot be trusted to stay put ---- */
  let sortT = null;
  function expireSort() {
    clearTimeout(sortT);
    if (state.judge || state.sort === 'least') return;
    const tryIt = () => {
      if (state.judge || state.sort === 'least') return;
      if (!calm()) { sortT = setTimeout(tryIt, 3000); return; }
      state.sort = 'least'; $('#sort').value = 'least'; renderGrid();
      toast('Your sort expired. They do that. Back to Least Popular.');
    };
    sortT = setTimeout(tryIt, 25000);
  }
  $$('[data-hide]').forEach(cb => cb.addEventListener('change', () => {
    if (!cb.checked || state.judge || Math.random() < .3) return;
    setTimeout(() => {
      if (!cb.checked || state.judge || !calm()) return;
      cb.checked = false; state.hidden.delete(cb.dataset.hide); renderGrid();
      toast(`${CAT_LABEL[cb.dataset.hide]} came back. They missed you.`);
    }, rndi(6000, 11000));
  }));
  $('#maxPrice').addEventListener('change', () => setTimeout(() => {
    $('#maxPrice').value = 50; $('#sliderMsg').textContent = 'The slider went home. It was tired.';
  }, 800));
  setInterval(() => {
    if (state.judge || state.bag.length < 2 || !overlay.hidden || !loader.hidden || !login.hidden) return;
    if (document.activeElement && document.activeElement.closest('#bagList')) return;
    state.bag = shuffle(state.bag); renderBag();
    $('#bagMsg').textContent = 'The bag rearranged itself. Feng shui.';
  }, 15000);

  /* ---- widgets: cookie banner, Pigeon Support chat ---- */
  const W = document.createElement('div');
  W.id = 'widgets';
  document.body.appendChild(W);

  const cookie = document.createElement('section');
  cookie.className = 'cookie'; cookie.hidden = true;
  cookie.setAttribute('aria-label', 'Cookie preferences');
  cookie.innerHTML = `<p><b>🍪 We value your privacy</b> (we do not know what that is). We use cookies, crumbs and one trained pigeon to ruin your browsing.</p>
    <div class="ck-prefs" hidden>${['Essential cookies', 'Essential-ish cookies', 'Cookies we just made essential', "The pigeon's cookies"].map(n => `<label class="check"><input type="checkbox" checked> ${n}</label>`).join('')}</div>
    <div class="actions"><button type="button" class="btn primary lg" data-ck="accept">Accept all</button>
      <button type="button" class="btn ghost sm" data-ck="manage">Manage preferences</button>
      <button type="button" class="btn tiny" data-ck="reject">reject (needs a captcha)</button></div>`;
  W.appendChild(cookie);
  function showCookie() {
    if (state.splash || !login.hidden) { setTimeout(showCookie, 4000); return; }
    cookie.hidden = false;
  }
  const cookieAgain = () => { state.cookies += 1; if (!state.judge && state.cookies < 3) setTimeout(showCookie, T(28000)); };
  cookie.addEventListener('click', e => {
    const b = e.target.closest('[data-ck]');
    if (!b) return;
    const k = b.dataset.ck;
    if (k === 'manage') { const p = $('.ck-prefs', cookie); p.hidden = !p.hidden; }
    else if (k === 'accept') { cookie.hidden = true; laugh(); toast('Accepted! (We were going to do it anyway.)'); cookieAgain(); }
    else if (!cap) openCaptcha(() => { cookie.hidden = true; toast('Rejected. The cookies are heartbroken. They will ask again.'); cookieAgain(); }, () => {}, 1);
  });
  cookie.addEventListener('change', e => {
    const cb = e.target;
    if (cb.type !== 'checkbox' || cb.checked) return;
    setTimeout(() => { cb.checked = true; toast('That cookie is essential. We just decided.'); }, 500);
  });

  const chat = document.createElement('section');
  chat.className = 'chat'; chat.hidden = true;
  chat.setAttribute('aria-label', 'Pigeon Support chat (fake)');
  chat.innerHTML = `<div class="chat-top"><b>🐦 Pigeon Support</b><button type="button" class="ad-x" data-chat="x" disabled>Close in <i>20</i></button></div>
    <div class="chat-log" id="chatLog" role="log" aria-live="polite"></div>
    <form class="chat-form" id="chatForm" autocomplete="off"><input id="chatIn" type="text" maxlength="80" placeholder="Type your problem…" aria-label="Message to Pigeon Support"><button type="submit" class="btn tiny">Send</button></form>`;
  W.appendChild(chat);
  let chatIv = null;
  const chatX = () => $('[data-chat="x"]', chat);
  const chatSay = (who, text) => {
    const p = document.createElement('p');
    p.className = 'chat-' + who; p.textContent = (who === 'bot' ? 'Kevin: ' : 'You: ') + text;
    $('#chatLog').appendChild(p);
    $('#chatLog').scrollTop = 1e6;
  };
  function unlockChat() { clearInterval(chatIv); const x = chatX(); x.disabled = false; x.textContent = '✕ Close'; }
  function showChat() {
    if (!chat.hidden || state.judge || state.splash || cap || !login.hidden || !overlay.hidden || !loader.hidden) return;
    let n = 20;
    $('#chatLog').innerHTML = '';
    chat._sent = 0; chat.hidden = false; ding();
    chatSay('bot', pick(CHAT_OPEN));
    const x = chatX(); x.disabled = true; x.innerHTML = 'Close in <i>20</i>';
    clearInterval(chatIv);
    chatIv = setInterval(() => { n -= 1; if (n <= 0) unlockChat(); else $('i', x).textContent = n; }, 1000);
    clearTimeout(chat._nudge);
    chat._nudge = setTimeout(() => { if (!chat.hidden && !chat._sent) chatSay('bot', 'Are you still there? Please type something. Anything. Even "help".'); }, 12000);
  }
  $('#chatForm', chat).addEventListener('submit', e => {
    e.preventDefault();
    const inp = $('#chatIn'), v = inp.value.trim();
    if (!v) return;
    inp.value = ''; chatSay('me', v); chat._sent += 1;
    if (chat._sent >= 2) unlockChat();
    setTimeout(() => { if (!chat.hidden) chatSay('bot', pick(CHAT_BOT)); }, rndi(1200, 2600));
  });
  chat.addEventListener('click', e => {
    const b = e.target.closest('[data-chat="x"]');
    if (b && !b.disabled) { chat.hidden = true; clearInterval(chatIv); toast('Chat closed. Kevin will be back. Kevin is always back.'); }
  });

  /* ---- layout shifts: a banner shows up late, pushes everything down, then leaves ---- */
  function lateBanner() {
    if (state.splash || state.judge || !login.hidden || $('.late')) return;
    const el = document.createElement('div');
    el.className = 'late'; el.setAttribute('role', 'note'); el.textContent = pick(LATE);
    (Math.random() < .5 ? $('.toolbar') : $('#resultCount')).before(el);
    setTimeout(() => el.remove(), 10000);
  }

  /* ---- the pigeon cursor: your pointer is replaced, a little to the side and a little late ---- */
  const pig = document.createElement('div');
  pig.id = 'pigCur'; pig.hidden = true; pig.textContent = '🐦';
  pig.setAttribute('aria-hidden', 'true');
  document.body.appendChild(pig);
  let pigOn = false, pigArmed = false, px = 0, py = 0, tx = 0, ty = 0, pigRaf = 0;
  document.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { tx = e.clientX + 34; ty = e.clientY + 22; } }, { passive: true });
  function pigLoop() {
    if (!pigOn) return;
    px += (tx - px) * .18; py += (ty - py) * .18;
    pig.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px)`;
    pigRaf = requestAnimationFrame(pigLoop);
  }
  function setPig(on) {
    pigOn = on; pig.hidden = !on;
    document.documentElement.classList.toggle('pig', on);
    cancelAnimationFrame(pigRaf);
    if (on) { px = tx; py = ty; pigLoop(); toast('Cursor upgrade installed: Pigeon Pro. Your real pointer is somewhere nearby.'); }
  }
  function syncGags() {
    const pigOk = pigArmed && !state.judge && !reduceMotion && fine();
    if (pigOk !== pigOn) setPig(pigOk);
    if (state.judge) chat.hidden = true;
  }
  $('#judge').addEventListener('change', syncGags);

  let gagsOn = false;
  function afterLogin() {
    setTimeout(showCookie, 2500);
    if (gagsOn) return;
    gagsOn = true;
    setTimeout(lateBanner, 7000); setInterval(lateBanner, 30000);
    setTimeout(showChat, 30000); setInterval(showChat, 70000);
    setTimeout(() => { pigArmed = true; syncGags(); }, 60000);
  }

  /* ---------------- Boot ---------------- */
  renderGrid();
  renderBag();
  showLoader({
    title: 'Grumbleton U Merch is loading',
    stages: ['Waking the campus server…', 'Unfolding the hoodies…', 'Teaching the pigeon to code…', 'Arguing with the router…'],
    ms: 9000, long: true,
    onDone: () => { state.splash = false; scheduleAd(); showLogin(); }
  });
})();
