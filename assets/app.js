(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------- Маршрутизація (хеш, щоб працювало на GitHub Pages) ---------- */
  const routes = { '': 'home', '/': 'home', '/dovidnyk': 'guide', '/gra': 'game' };
  function route() {
    const path = location.hash.replace(/^#/, '') || '/';
    const id = routes[path] || 'home';
    $$('.screen').forEach(s => { s.hidden = s.dataset.screen !== id; });
    window.scrollTo(0, 0);
    if (id !== 'game') game.stop(true); else game.ready();
  }

  /* ---------- Рентген на головній ---------- */
  const xray = $('.xray');
  if (xray) {
    const range = $('.xray__range', xray);
    const notes = $$('.xray__notes li', xray);
    let touched = false;
    const set = v => {
      xray.style.setProperty('--x', v + '%');
      const revealed = 100 - v; // скільки відсотків уже просвічено
      notes.forEach(n => n.classList.toggle('on', revealed >= +n.dataset.at));
    };
    range.addEventListener('input', () => { touched = true; xray.classList.add('is-touched'); set(+range.value); });
    set(+range.value);
    // Легкий підказувальний рух лінії, доки людина не торкнулася повзунка
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const t0 = performance.now();
      (function nudge(now) {
        if (touched) return;
        const k = ((now - t0) % 2600) / 2600;
        const v = 82 - Math.sin(k * Math.PI) * 10;
        range.value = v; set(v);
        requestAnimationFrame(nudge);
      })(t0);
    }
  }

  /* ---------- Довідник ---------- */
  let pet = 'dogs';
  function renderGuide() {
    $$('.toggle__seg').forEach(b => b.setAttribute('aria-selected', String(b.dataset.pet === pet)));
    const items = window.GUIDE[pet];
    const bad = $('#cards-bad'), good = $('#cards-good');
    bad.innerHTML = ''; good.innerHTML = '';
    for (const it of items) {
      const el = document.createElement(it.bad ? 'button' : 'div');
      el.className = 'card';
      if (it.bad) el.type = 'button';
      const media = it.img
        ? `<div class="card__media"><img class="n" src="assets/img/${it.img}.webp" alt="${it.name}" loading="lazy"><img class="x" src="assets/img/${it.img}-xray.webp" alt="" aria-hidden="true" loading="lazy"></div>`
        : `<div class="card__media card__media--emoji" aria-hidden="true">${it.emoji}</div>`;
      el.innerHTML = `${media}<div class="card__body">
          <span><span class="chip ${it.bad ? 'chip--bad' : 'chip--good'}">${it.bad ? 'Не давати' : 'Можна потроху'}</span></span>
          <h4 class="h3">${it.name}</h4>
          <p class="small muted">${it.text}</p>
          ${it.bad ? `<span class="card__hint">Торкніться, щоб просвітити</span><span class="card__hidden"><span class="chip chip--xray">Приховано: ${it.hidden}</span></span>` : ''}
        </div>`;
      if (it.bad) {
        el.setAttribute('aria-pressed', 'false');
        el.addEventListener('click', () => {
          const on = el.classList.toggle('is-x');
          el.setAttribute('aria-pressed', String(on));
        });
      }
      (it.bad ? bad : good).appendChild(el);
    }
  }
  $$('.toggle__seg').forEach(b => b.addEventListener('click', () => { pet = b.dataset.pet; renderGuide(); }));
  (function renderSources() {
    const ul = $('#sources');
    for (const s of Object.values(window.SOURCES)) {
      const li = document.createElement('li');
      li.innerHTML = `<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`;
      ul.appendChild(li);
    }
  })();
  renderGuide();

  /* ---------- Мінігра ---------- */
  const ROUND = 30; // секунд
  const field = $('#field'), dogEl = $('#dog'), pop = $('#pop');
  const scoreEl = $('#score'), timeEl = $('#time');
  const ovStart = $('#ov-start'), ovBad = $('#ov-bad'), ovEnd = $('#ov-end');
  const GOOD = window.GAME_ITEMS.filter(i => i.good), BAD = window.GAME_ITEMS.filter(i => !i.good);

  const game = {
    running: false, lane: 1, score: 0, timeLeft: ROUND, items: [], last: 0, spawnIn: 0,
    caught: 0, dodged: 0, raf: 0, elapsed: 0,

    ready() { this.stop(true); this.showOverlay(ovStart); },
    showOverlay(o) { [ovStart, ovBad, ovEnd].forEach(x => { x.hidden = x !== o; }); },
    start() {
      this.stop(true);
      this.showOverlay(null);
      this.running = true; this.score = 0; this.caught = 0; this.dodged = 0;
      this.timeLeft = ROUND; this.elapsed = 0; this.spawnIn = 400; this.last = performance.now();
      this.setLane(1); this.updateHud();
      this.raf = requestAnimationFrame(t => this.tick(t));
    },
    stop(clear) {
      this.running = false; cancelAnimationFrame(this.raf);
      if (clear) { this.items.forEach(i => i.el.remove()); this.items = []; this.score = 0; this.timeLeft = ROUND; this.updateHud(); this.setLane(1); }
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
      pop.textContent = text; pop.classList.remove('show'); void pop.offsetWidth; pop.classList.add('show');
    },
    spawn() {
      const used = new Set(this.items.filter(i => i.y < 90).map(i => i.lane));
      const free = [0, 1, 2].filter(l => !used.has(l));
      if (!free.length) return;
      const lane = free[Math.floor(Math.random() * free.length)];
      const pool = Math.random() < 0.5 ? GOOD : BAD;
      const def = pool[Math.floor(Math.random() * pool.length)];
      const el = document.createElement('div');
      el.className = 'item'; el.textContent = def.e; el.setAttribute('aria-hidden', 'true');
      el.dataset.good = def.good ? '1' : '0';
      field.appendChild(el);
      const it = { def, lane, y: -70, el, done: false };
      this.items.push(it); this.place(it);
    },
    place(it) { it.el.style.transform = `translate(${it.lane * 100}%, ${it.y}px)`; },
    tick(now) {
      if (!this.running) return;
      const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now;
      this.elapsed += dt; this.timeLeft -= dt;
      const H = field.clientHeight;
      const progress = Math.min(1, this.elapsed / ROUND);
      const speed = H * (0.34 + 0.32 * progress); // px/с: ~3 с на падіння на початку, ~1.5 с наприкінці
      this.spawnIn -= dt * 1000;
      if (this.spawnIn <= 0) { this.spawn(); this.spawnIn = 950 - 400 * progress; }

      const dogBox = dogEl.getBoundingClientRect(), fBox = field.getBoundingClientRect();
      const dogTop = dogBox.top - fBox.top + dogBox.height * 0.15;
      const dogBottom = dogBox.bottom - fBox.top - dogBox.height * 0.25;

      for (const it of this.items) {
        if (it.done) continue;
        it.y += speed * dt; this.place(it);
        const size = it.el.offsetHeight || 52;
        const bottom = it.y + size, top = it.y;
        if (it.lane === this.lane && bottom >= dogTop && top <= dogBottom) {
          it.done = true; it.el.remove();
          if (it.def.good) { this.score++; this.caught++; this.flash('+1'); this.bump('is-yum'); }
          else { this.bump('is-hit'); this.lose(it.def); return; }
        } else if (top > H) {
          it.done = true; it.el.remove();
          if (!it.def.good) { this.score++; this.dodged++; this.flash('+1 оминули'); }
        }
      }
      this.items = this.items.filter(i => !i.done);
      this.updateHud();
      if (this.timeLeft <= 0) { this.end(); return; }
      this.raf = requestAnimationFrame(t => this.tick(t));
    },
    bump(cls) { dogEl.classList.remove('is-hit', 'is-yum'); void dogEl.offsetWidth; dogEl.classList.add(cls); },
    lose(def) {
      this.running = false; cancelAnimationFrame(this.raf);
      $('#bad-emo').textContent = def.e;
      $('#bad-title').textContent = `${def.name} — шкода`;
      $('#bad-text').textContent = def.tip;
      $('#bad-score').textContent = this.score;
      this.showOverlay(ovBad);
    },
    end() {
      this.running = false; this.timeLeft = 0; this.updateHud();
      this.items.forEach(i => i.el.remove()); this.items = [];
      $('#end-score').textContent = this.score;
      $('#end-text').textContent = this.score >= 20 ? 'Чудово! Ви знаєте, чим пригощати хвостика.'
        : this.score >= 10 ? `Непогано! Спіймано ${this.caught}, оминуто ${this.dodged}. Спробуйте ще.`
        : `Спіймано ${this.caught}, оминуто ${this.dodged}. Загляньте в довідник і спробуйте ще.`;
      this.showOverlay(ovEnd);
    },
    state() { return { running: this.running, lane: this.lane, score: this.score, timeLeft: this.timeLeft, items: this.items.map(i => ({ e: i.def.e, lane: i.lane, y: Math.round(i.y) })), caught: this.caught, dodged: this.dodged }; }
  };
  window.__game = game; // для перевірки в браузері

  $('#btn-start').addEventListener('click', () => game.start());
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

  window.addEventListener('hashchange', route);
  route();
})();
