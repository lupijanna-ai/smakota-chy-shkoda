(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const imgSrc = name => `assets/img/${name}.webp`;
  // Типографіка: короткі слова (в, у, з, і, й, а, я, до, на, не, чи, та…) прив'язуємо нерозривним пробілом
  // до наступного слова, а тире — до попереднього, щоб вони не висіли в кінці чи на початку рядка
  const nb = t => String(t)
    .replace(/(^|[\s\u00A0(«„"])([А-ЩЬЮЯЄІЇҐа-щьюяєіїґ'’]{1,2}|та|Та|що|Що|але|Але) (?=\S)/g, '$1$2\u00A0')
    .replace(/(^|[\s\u00A0(«„"])([А-ЩЬЮЯЄІЇҐа-щьюяєіїґ'’]{1,2}|та|Та|що|Що|але|Але) (?=\S)/g, '$1$2\u00A0')
    .replace(/ —/g, '\u00A0—');
  function nbDom(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentNode.closest('script,style') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    for (let n = w.nextNode(); n; n = w.nextNode()) { const v = nb(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
  }
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- Маршрутизація (хеш, щоб працювало на GitHub Pages) ---------- */
  const routes = { '': 'home', '/': 'home', '/dovidnyk': 'guide', '/gra': 'game' };
  function route() {
    const path = location.hash.replace(/^#/, '') || '/';
    const id = routes[path] || 'home';
    $$('.screen').forEach(s => { s.hidden = s.dataset.screen !== id; });
    window.scrollTo(0, 0);
    if (id !== 'game') game.stop(true); else game.ready();
  }

  /* ---------- Довідник ---------- */
  let pet = 'dogs';
  function renderGuide() {
    $$('.toggle__seg').forEach(b => b.setAttribute('aria-selected', String(b.dataset.pet === pet)));
    const list = $('#cards');
    list.innerHTML = '';
    const groups = [
      { bad: true, title: 'Шкідливі продукти', sub: 'Краще не давати' },
      { bad: false, title: 'Корисні продукти', sub: 'Можна трохи як ласощі' }
    ];
    for (const g of groups) {
      const sec = document.createElement('section');
      sec.className = `group group--${g.bad ? 'bad' : 'good'}`;
      sec.innerHTML = `<h3 class="group__title">${g.title}</h3><p class="group__sub">${g.sub}</p><div class="cards"></div>`;
      const box = sec.querySelector('.cards');
      for (const it of window.GUIDE[pet].filter(i => !!i.bad === g.bad)) {
        const el = document.createElement('article');
        el.className = `card ${it.bad ? 'card--bad' : 'card--good'}`;
        const media = it.img
          ? `<div class="card__media card__media--${it.id}"><picture>${it.gameImg ? `<source srcset="${imgSrc(it.gameImg)}" media="(prefers-color-scheme: dark)">` : ''}<img src="${imgSrc(it.img)}" alt="" loading="lazy"></picture></div>`
          : `<div class="card__media card__media--emoji" aria-hidden="true">${it.emoji}</div>`;
        el.innerHTML = `${media}<div class="card__body">
            <h4 class="card__title">${esc(nb(it.name))}</h4>
            <p class="card__text">${esc(nb(it.text))}</p>
          </div>`;
        box.appendChild(el);
      }
      list.appendChild(sec);
    }
  }
  // Перегортання сторінки: «Собаки» праворуч — сторінка їде ліворуч, «Коти» — навпаки
  const PET_ORDER = $$('.toggle__seg').map(b => b.dataset.pet);
  let flipping = null;
  function flipTo(next) {
    if (next === pet) return;
    const dir = PET_ORDER.indexOf(next) > PET_ORDER.indexOf(pet) ? 1 : -1;
    const box = $('#cards');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || !box.animate;
    pet = next;
    if (still) { renderGuide(); return; }
    $$('.toggle__seg').forEach(b => b.setAttribute('aria-selected', String(b.dataset.pet === pet)));
    if (flipping) flipping.cancel();
    const ease = 'cubic-bezier(.4,0,.2,1)';
    const out = box.animate([{ transform: 'none', opacity: 1 }, { transform: `translateX(${-dir * 28}%)`, opacity: 0 }], { duration: 200, easing: ease, fill: 'forwards' });
    flipping = out;
    out.onfinish = () => {
      renderGuide();
      out.cancel();
      flipping = box.animate([{ transform: `translateX(${dir * 28}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 280, easing: 'cubic-bezier(.2,.7,.3,1)' });
      flipping.onfinish = () => { flipping = null; };
    };
  }
  $$('.toggle__seg').forEach(b => b.addEventListener('click', () => flipTo(b.dataset.pet)));
  (function renderSources() {
    const ul = $('#sources');
    for (const s of Object.values(window.SOURCES)) {
      const li = document.createElement('li');
      li.innerHTML = `<a href="${s.url}" target="_blank" rel="noopener">${esc(s.label)}</a>`;
      ul.appendChild(li);
    }
  })();
  renderGuide();

  /* ---------- Мінігра ---------- */
  const ROUND = 30; // секунд
  const field = $('#field'), dogEl = $('#dog'), dogImg = $('#dog-img'), pop = $('#pop');
  const scoreEl = $('#score'), timeEl = $('#time');
  const ovStart = $('#ov-start'), ovBad = $('#ov-bad'), ovEnd = $('#ov-end');
  const HEROES = { dogs: { src: 'assets/img/pick-dog.webp', alt: 'Песик' }, cats: { src: 'assets/img/pick-cat.webp', alt: 'Котик' } };
  const gamePool = p => window.GUIDE[p].filter(i => !(window.GAME_SKIP || []).includes(i.id));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // У грі можна мати окреме фото (gameImg), наприклад скло на чорному фоні
  const visual = it => (it.gameImg || it.img) ? `<img src="${imgSrc(it.gameImg || it.img)}" alt="">` : it.emoji;
  let GOOD = [], BAD = [];
  // Попереднє завантаження фото гри: інакше на мобільному інтернеті продукт «вискакує» посеред доріжки,
  // коли фото довантажилося вже під час падіння
  const imgCache = {};
  const imgName = it => it.gameImg || it.img;
  function preload(list) {
    for (const it of list) {
      const n = imgName(it); if (!n || imgCache[n]) continue;
      const im = new Image(); im.decoding = 'async'; im.src = imgSrc(n);
      imgCache[n] = im; if (im.decode) im.decode().catch(() => {});
    }
  }
  const isReady = it => { const n = imgName(it); if (!n) return true; const im = imgCache[n]; return !!(im && im.complete && im.naturalWidth); };

  function choosePet(p) {
    game.pet = p; pet = p; renderGuide();
    preload(gamePool(p));
    GOOD = gamePool(p).filter(i => !i.bad);
    BAD = gamePool(p).filter(i => i.bad);
    dogImg.src = HEROES[p].src; dogImg.alt = HEROES[p].alt;
    dogEl.classList.toggle('is-cat', p === 'cats');
  }

  // Кнопки «Ліворуч/Праворуч» активні лише під час раунду
  const setControls = on => ['#btn-left', '#btn-right'].forEach(id => { $(id).disabled = !on; });

  // Класи висоти поля для компактних екранів (замість container queries: у полі-флексі вони бачать висоту 0)
  function sizeField() { const h = field.clientHeight; field.classList.toggle('field--m', h <= 560); field.classList.toggle('field--s', h <= 470); }
  window.addEventListener('resize', sizeField);

  const game = {
    running: false, pet: null, lane: 1, score: 0, timeLeft: ROUND, items: [], last: 0, spawnIn: 0,
    caught: 0, raf: 0, elapsed: 0,

    ready() { this.stop(true); this.showOverlay(ovStart); preload(gamePool('dogs')); preload(gamePool('cats')); },
    showOverlay(o) { sizeField(); [ovStart, ovBad, ovEnd].forEach(x => { x.hidden = x !== o; }); },
    start() {
      this.stop(true);
      this.showOverlay(null);
      this.running = true; this.score = 0; this.caught = 0; setControls(true);
      this.timeLeft = ROUND; this.elapsed = 0; this.spawnIn = 400; this.last = performance.now();
      // Мішечки не скидаємо між раундами: продукти, що не встигли впасти, підуть першими в наступному раунді.
      // Скидаємо лише при зміні тварини.
      if (this.bagPet !== this.pet) { this.goodBag = []; this.badBag = []; this.bagPet = this.pet; }
      this.setLane(1); this.updateHud();
      this.raf = requestAnimationFrame(t => this.tick(t));
    },
    clearItems() { this.items.forEach(i => i.el.parentNode && field.removeChild(i.el)); this.items = []; },
    stop(clear) {
      this.running = false; cancelAnimationFrame(this.raf); setControls(false);
      if (clear) { this.clearItems(); this.score = 0; this.timeLeft = ROUND; this.updateHud(); this.setLane(1); }
    },
    setLane(l) {
      this.lane = Math.max(0, Math.min(2, l));
      dogEl.style.transform = `translateX(${this.lane * 100}%)`;
    },
    move(d) { if (this.running) this.setLane(this.lane + d); },
    updateHud() {
      scoreEl.textContent = this.score;
      const s = Math.max(0, Math.ceil(this.timeLeft));
      timeEl.textContent = `0:${String(s).padStart(2, '0')}`;
    },
    flash(text) {
      pop.textContent = text; pop.classList.toggle('show', false); void pop.offsetWidth; pop.classList.add('show');
    },
    spawn() {
      const used = new Set(this.items.filter(i => i.y < 90).map(i => i.lane));
      const free = [0, 1, 2].filter(l => !used.has(l));
      if (!free.length) return;
      const lane = free[Math.floor(Math.random() * free.length)];
      // «Мішечки»: кожен продукт випадає по разу, перш ніж почнуться повтори
      // Від шкідливого завжди має бути змога ухилитися: новий шкідливий продукт з'являється,
      // лише коли попередній уже пролетів ~40% висоти поля (інакше падає корисний)
      const H = field.clientHeight;
      const badNear = this.items.some(i => i.def.bad && i.y < H * 0.4);
      const good = badNear || Math.random() < 0.35;
      const bag = good ? this.goodBag : this.badBag;
      if (!bag.length) bag.push(...shuffle(good ? GOOD : BAD));
      // беремо продукт, фото якого вже завантажене; неготові лишаються в мішечку на потім
      const k = bag.map(isReady).lastIndexOf(true);
      if (k < 0) return;
      const def = bag.splice(k, 1)[0];
      const el = document.createElement('div');
      el.className = `item item--${def.id}`; el.innerHTML = visual(def); el.setAttribute('aria-hidden', 'true');
      el.dataset.good = def.bad ? '0' : '1';
      field.appendChild(el);
      const it = { def, lane, y: -((el.offsetHeight || 64) + 8), el, done: false };
      this.items.push(it); this.place(it);
    },
    place(it) { it.el.style.transform = `translate(${it.lane * 100}%, ${it.y}px)`; },
    drop(it) { it.done = true; if (it.el.parentNode) field.removeChild(it.el); },
    tick(now) {
      if (!this.running) return;
      const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now;
      this.elapsed += dt; this.timeLeft -= dt;
      const H = field.clientHeight;
      const progress = Math.min(1, this.elapsed / ROUND);
      // Швидкість у висотах поля за секунду: ~4,5 с на падіння на старті, ~2,6 с наприкінці (не швидше)
      const speed = H * Math.min(0.38, 0.22 + 0.16 * progress);
      this.spawnIn -= dt * 1000;
      if (this.spawnIn <= 0) { this.spawn(); this.spawnIn = 1350 - 450 * progress; }

      const dogBox = dogEl.getBoundingClientRect(), fBox = field.getBoundingClientRect();
      const dogTop = dogBox.top - fBox.top + dogBox.height * 0.15;
      const dogBottom = dogBox.bottom - fBox.top - dogBox.height * 0.25;

      for (const it of this.items) {
        if (it.done) continue;
        it.y += speed * dt; this.place(it);
        const size = it.el.offsetHeight || 64;
        const bottom = it.y + size, top = it.y;
        if (it.lane === this.lane && bottom >= dogTop && top <= dogBottom) {
          this.drop(it);
          if (!it.def.bad) { this.score++; this.caught++; this.flash('+1'); this.bump('is-yum'); }
          else { this.bump('is-hit'); this.lose(it.def); return; }
        } else if (top > H) {
          this.drop(it); // шкідливе оминули або корисне пропустили: балів не додаємо
        }
      }
      this.items = this.items.filter(i => !i.done);
      this.updateHud();
      if (this.timeLeft <= 0) { this.end(); return; }
      this.raf = requestAnimationFrame(t => this.tick(t));
    },
    bump(cls) { dogEl.classList.toggle('is-hit', false); dogEl.classList.toggle('is-yum', false); void dogEl.offsetWidth; dogEl.classList.add(cls); },
    lose(def) {
      this.running = false; cancelAnimationFrame(this.raf); setControls(false);
      $('#bad-emo').innerHTML = visual(def); $('#bad-emo').dataset.id = def.id;
      $('#bad-title').textContent = nb(`${def.gameName || def.name} — шкода`);
      $('#bad-text').textContent = nb(def.gameText || def.text);
      $('#bad-score').textContent = this.score;
      this.showOverlay(ovBad);
    },
    end() {
      this.running = false; this.timeLeft = 0; this.updateHud(); setControls(false);
      this.clearItems();
      $('#end-score').textContent = this.score;
      $('#end-text').textContent = nb(this.score >= 15 ? 'Чудово! Ви знаєте, чим пригощати хвостика.'
        : this.score >= 8 ? 'Непогано! Спробуйте ще раз, щоб спіймати більше.'
        : 'Загляньте в довідник і спробуйте ще.');
      this.showOverlay(ovEnd);
    },
    state() { return { running: this.running, pet: this.pet, lane: this.lane, score: this.score, timeLeft: this.timeLeft, items: this.items.map(i => ({ id: i.def.id, bad: !!i.def.bad, lane: i.lane, y: Math.round(i.y) })), caught: this.caught }; }
  };
  window.__game = game; // для перевірки в браузері

  $$('[data-pick]').forEach(b => b.addEventListener('click', () => { choosePet(b.dataset.pick); game.start(); }));
  $$('[data-repick]').forEach(b => b.addEventListener('click', () => game.ready()));
  $$('[data-restart]').forEach(b => b.addEventListener('click', () => game.start()));
  $('#btn-left').addEventListener('click', () => game.move(-1));
  $('#btn-right').addEventListener('click', () => game.move(1));
  $$('.lane', field).forEach(l => l.addEventListener('pointerdown', e => { e.preventDefault(); if (game.running) game.setLane(+l.dataset.lane); }));
  document.addEventListener('keydown', e => {
    if ($('#game').hidden) return;
    if (e.key === 'ArrowLeft') { game.move(-1); e.preventDefault(); }
    if (e.key === 'ArrowRight') { game.move(1); e.preventDefault(); }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && game.running) { game.running = false; cancelAnimationFrame(game.raf); game.paused = true; }
    else if (!document.hidden && game.paused) { game.paused = false; game.running = true; game.last = performance.now(); game.raf = requestAnimationFrame(t => game.tick(t)); }
  });

  nbDom(document.body);
  window.addEventListener('hashchange', route);
  route();
})();
