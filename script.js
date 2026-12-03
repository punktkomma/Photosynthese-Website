// Screenshot-Vergrößerung. Keine Cookies, kein Speicher, keine externen Anfragen.
document.querySelectorAll('a[href^="http://"], a[href^="https://"]').forEach(link => {
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
});

const legalFields = document.querySelectorAll('[data-legal-field]');
if (legalFields.length > 0) {
  if (!window.legalData) {
    throw new Error('legal-data.js fehlt. Erstelle sie aus legal-data.example.js und trage die Angaben ein.');
  }

  legalFields.forEach(element => {
    const field = element.dataset.legalField;
    const value = window.legalData[field];
    if (typeof value !== 'string' || value.trim() === '') {
      throw new Error(`Angabe "${field}" fehlt in legal-data.js.`);
    }
    element.textContent = value;
  });

  document.querySelectorAll('[data-legal-email]').forEach(link => {
    link.href = `mailto:${window.legalData.email}`;
  });
}

const box = document.getElementById('lightbox');
if (box) {
  const big = box.querySelector('img');
  document.querySelectorAll('.shot').forEach(btn => btn.addEventListener('click', () => {
    const img = btn.querySelector('img');
    big.src = img.src;
    big.alt = img.alt;
    box.showModal();
  }));
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
}

// Fehlende Screenshots ausblenden (statt kaputter Bilder)
document.querySelectorAll('.shot img').forEach(img => {
  img.loading = 'eager';
  const drop = () => {
    img.parentElement.remove();
    window.ScrollTrigger?.refresh();
  };
  if (img.complete && !img.naturalWidth) drop(); else img.addEventListener('error', drop);
});

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Loops nur abspielen, wenn sichtbar
if (!calm) {
  const io = new IntersectionObserver(list => list.forEach(e =>
    e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()));
  document.querySelectorAll('[data-loop]').forEach(v => io.observe(v));
}

if (window.gsap && !calm && document.querySelector('.hero')) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from('h1 .logo', { clipPath: 'inset(100% 0 0 0)', scaleY: 1.6, transformOrigin: 'bottom', duration: 1.4, ease: 'expo.out' });
  gsap.from('.hero .lead, .hero .actions', { y: 30, opacity: 0, delay: 0.5, stagger: 0.12 });
  gsap.to('.hero .bg', { scale: 1.25, yPercent: 12, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  gsap.to('.marquee div', { xPercent: -25, duration: 14, ease: 'none', repeat: -1 });

  // Portal: erst die Worte, dann öffnen sie sich und geben den Weg frei
  gsap.timeline({ defaults: { ease: 'none' },
      scrollTrigger: { trigger: '.portal', start: 'top top', end: '+=140%', pin: true, scrub: 0.4, anticipatePin: 1,
        onToggle: self => document.querySelector('header').classList.toggle('away', self.isActive) } })
    .fromTo('.portal-win', { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', ease: 'power2.in', duration: 1 }, 0)
    .fromTo('.portal video', { scale: 1.6 }, { scale: 1, duration: 1.3 }, 0)
    .to('.portal span:first-child', { x: '-60vw', opacity: 0, ease: 'power2.in', duration: 0.8 }, 0.15)
    .to('.portal span:last-child', { x: '60vw', opacity: 0, ease: 'power2.in', duration: 0.8 }, 0.15)
    .to({}, { duration: 0.3 });

  // Horizontale Galerie (nur Desktop, mobil wird gewischt)
  gsap.matchMedia().add('(min-width: 701px)', () => {
    const wrap = document.querySelector('.dreams');
    const track = wrap.querySelector('.track');
    wrap.style.overflow = 'hidden';
    const dist = () => Math.max(0, track.scrollWidth - wrap.clientWidth);
    gsap.to(track, { x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: wrap, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true } });
    return () => { wrap.style.overflow = ''; };
  });

  gsap.utils.toArray('main section h2, .desk, .cols, .chapters article, .facts, .list li, .funding').forEach(el =>
    gsap.from(el, { y: 60, opacity: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));

  // Magnetische Buttons
  if (matchMedia('(pointer: fine)').matches) document.querySelectorAll('.btn').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.3 });
    });
    b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0 }));
  });
}

// Das Wartezimmer. Alles nur im Arbeitsspeicher: Neu laden = hinten anstellen.
const pull = document.getElementById('pull');
if (pull) {
  const $ = id => document.getElementById(id);
  const chit = document.querySelector('.chit');
  const chairs = document.querySelector('.chairs');
  chairs.innerHTML = '<i></i>'.repeat(12);
  const pad = n => String(n).padStart(3, '0');
  let called = 3, mine = 0, pulls = 0, asks = 0, ticks = 0, audio = null;
  const say = text => { $('say').textContent = text; };

  // Zweiklang-Gong, direkt im Browser erzeugt. Nur nach Klick auf "Gong".
  const gong = () => {
    if (!audio) return;
    [660, 523].forEach((f, i) => {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * 0.35;
      o.frequency.value = f;
      g.gain.setValueAtTime(0.15, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 1.2);
      o.connect(g).connect(audio.destination);
      o.start(t); o.stop(t + 1.2);
    });
  };
  $('sound').addEventListener('click', e => {
    if (audio) { audio.close(); audio = null; }
    else { audio = new AudioContext(); gong(); }
    e.target.textContent = audio ? 'Gong: an' : 'Gong: aus';
    e.target.setAttribute('aria-pressed', String(!!audio));
  });

  const show = () => {
    $('called').textContent = pad(called);
    [...chairs.children].forEach((c, i) => c.classList.toggle('busy', i !== (called % 12)));
    if (!mine) return;
    $('mine').textContent = chit.querySelector('b').textContent = pad(mine);
    $('ahead').textContent = `Sie sind die ${pad(mine)}. Noch ${mine - called} vor Ihnen.`;
    chit.querySelector('span').textContent = `Noch ${mine - called} vor Ihnen`;
    chit.hidden = false;
  };

  pull.addEventListener('click', () => {
    mine = Math.max(mine, 846) + 1 + pulls * 112;
    say(['Vielen Dank. Bitte nehmen Sie Platz.',
         'Eine neue Nummer. Die alte war leider besser.',
         'Sie ziehen gern Nummern, oder? Das wird vermerkt.',
         'Ihre Akte wurde angelegt. Und direkt verlegt.'][Math.min(pulls, 3)]);
    pulls++;
    pull.textContent = 'Noch eine ziehen';
    $('stamp').textContent = 'Gezogen um ' + new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + ' Uhr';
    $('ticket').hidden = false;
    document.querySelector('.printer .empty').hidden = true;
    show();
    if (window.gsap && !calm) {
      // ruckartig wie ein Thermodrucker, dann kurzes Nachschwingen
      gsap.timeline()
        .fromTo('#ticket', { yPercent: -100, rotation: 0 }, { yPercent: 0, duration: 0.9, ease: 'steps(12)', overwrite: true })
        .to('#ticket', { rotation: 3, duration: 0.12, yoyo: true, repeat: 3 });
      gsap.fromTo('.printer', { x: -3 }, { x: 0, duration: 0.5, ease: 'elastic.out(2, 0.2)' });
    }
  });

  const answers = ['Das sagen alle.', 'Dafür ziehen Sie bitte eine Nummer.',
    'Die Kollegin ist gerade in der Pause.', 'Haben Sie eine Überweisung?',
    'Wir sind jetzt in der Mittagspause. Seit 2024.'];
  $('skip').addEventListener('click', () => say(answers[asks++ % answers.length]));

  // Es geht voran. Meistens.
  setInterval(() => {
    if (document.hidden) return;
    ticks++;
    if (ticks % 5 === 0) { called = Math.max(1, called - 2); say('Ein Privatpatient ist eingetroffen.'); }
    else called++;
    if (mine && called >= mine) { mine += 500; say('Sie wurden aufgerufen, waren aber nicht schnell genug.'); }
    show();
    gong();
    if (window.gsap && !calm) gsap.fromTo('#called', { rotationX: -90 }, { rotationX: 0, duration: 0.5, ease: 'back.out(2)' });
  }, 7000);
  show();

  const title = document.title;
  document.addEventListener('visibilitychange', () => {
    document.title = document.hidden ? 'Ihre Nummer wird gerade aufgerufen!' : title;
  });
}
addEventListener('load', () => window.ScrollTrigger?.refresh());

// Wartezettel ausblenden, solange die Anmeldung selbst zu sehen ist
const desk = document.getElementById('warten');
if (desk) new IntersectionObserver(([e]) =>
  document.querySelector('.chit').classList.toggle('away', e.isIntersecting)).observe(desk);

// Trailer-Ausschnitte: data-start und data-end sind Sekunden in assets/Trailers.mp4.
// Fehlt die Datei, bleibt im Portal der Ersatz-Loop und der Streifen unsichtbar.
const clips = document.querySelectorAll('video[data-trailer]');
if (clips.length) {
  const probe = document.createElement('video');
  probe.preload = 'metadata';
  probe.onloadedmetadata = () => {
    clips.forEach(video => {
      const start = Number(video.dataset.start), end = Number(video.dataset.end);
      const wrap = video.closest('.clip');
      if (wrap) wrap.hidden = false;
      video.loop = false;
      video.removeAttribute('poster');
      video.preload = 'metadata';
      video.src = `assets/Trailers.mp4#t=${start}`;
      const restart = () => { video.currentTime = start; if (!calm) video.play().catch(() => {}); };
      video.addEventListener('timeupdate', () => { if (video.currentTime >= end) restart(); });
      video.addEventListener('ended', restart);
      // ohne Animationen: Standbild mit Bedienelementen
      if (calm) video.controls = true;
      else if (!wrap && video.getBoundingClientRect().top < innerHeight && video.getBoundingClientRect().bottom > 0) video.play().catch(() => {});
    });
    window.ScrollTrigger?.refresh();
  };
  probe.src = 'assets/Trailers.mp4';
}

// Förderlogos, die noch fehlen, nicht als kaputtes Bild zeigen
document.querySelectorAll('.logos img').forEach(img => {
  const drop = () => img.remove();
  if (img.complete && !img.naturalWidth) drop(); else img.addEventListener('error', drop);
});
