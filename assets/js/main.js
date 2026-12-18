// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Portfolio filter
const filters = document.querySelectorAll('.filter');
const pieces = document.querySelectorAll('.masonry figure');
filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    filters.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
    pieces.forEach((p) => { p.hidden = !(f === 'all' || p.dataset.style === f); });
  });
});

// Lightbox
const box = document.querySelector('.lightbox');
if (box) {
  const big = box.querySelector('img');
  const close = () => { box.classList.remove('open'); big.src = ''; };
  document.querySelectorAll('.masonry img, .book-spreads img, .book-cover img').forEach((img) => {
    img.addEventListener('click', () => { big.src = img.src; big.alt = img.alt; box.classList.add('open'); });
  });
  box.addEventListener('click', (e) => { if (e.target !== big) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

// Project brief form -> WhatsApp or email
const form = document.querySelector('form.brief');
if (form) {
  const compose = () => {
    const d = new FormData(form);
    return [
      'Hi Arkhan Studio! New project brief:',
      'Name: ' + (d.get('name') || '-'),
      'Email: ' + (d.get('email') || '-'),
      'Project: ' + (d.get('type') || '-'),
      'Style: ' + (d.get('style') || '-'),
      'Pages / illustrations: ' + (d.get('pages') || '-'),
      'Deadline: ' + (d.get('deadline') || '-'),
      'About the book: ' + (d.get('message') || '-')
    ].join('\n');
  };
  form.querySelector('[data-send="whatsapp"]').addEventListener('click', () => {
    if (!form.reportValidity()) return;
    window.open('https://wa.me/6282115982969?text=' + encodeURIComponent(compose()), '_blank', 'noopener');
  });
  form.querySelector('[data-send="email"]').addEventListener('click', () => {
    if (!form.reportValidity()) return;
    window.location.href = 'mailto:studioarkhan@gmail.com?subject=' + encodeURIComponent('Book project brief') + '&body=' + encodeURIComponent(compose());
  });
}

// Sliders (the top banner plays by itself; the style sliders only move when used)
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.carousel').forEach((car) => {
  const track = car.querySelector('.track');
  const slides = [...car.querySelectorAll('.slide')];
  const dots = [...car.querySelectorAll('.dot')];
  const auto = !car.classList.contains('mini') && !still;
  let cur = 0;
  let timer = null;
  const go = (i) => {
    cur = (i + slides.length) % slides.length;
    track.scrollTo({ left: slides[cur].offsetLeft - track.offsetLeft, behavior: still ? 'auto' : 'smooth' });
    mark();
  };
  const mark = () => dots.forEach((d, i) => d.setAttribute('aria-current', i === cur ? 'true' : 'false'));
  const stop = () => { clearInterval(timer); timer = null; };
  const play = () => { if (auto && !timer) timer = setInterval(() => go(cur + 1), 5000); };
  car.querySelector('.prev').addEventListener('click', () => { stop(); go(cur - 1); });
  car.querySelector('.next').addEventListener('click', () => { stop(); go(cur + 1); });
  dots.forEach((d, i) => d.addEventListener('click', () => { stop(); go(i); }));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); stop(); go(cur + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); stop(); go(cur - 1); }
  });
  track.addEventListener('pointerdown', stop);
  track.addEventListener('scroll', () => {
    if (!track.clientWidth) return;
    cur = Math.round(track.scrollLeft / track.clientWidth);
    mark();
  }, { passive: true });
  car.addEventListener('mouseenter', stop);
  car.addEventListener('mouseleave', play);
  mark();
  play();
});

// Whimsical finish switch
const finishBtns = document.querySelectorAll('[data-finish]');
finishBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    finishBtns.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
    document.querySelectorAll('.mini[data-set="crayon"], .mini[data-set="watercolor"]').forEach((m) => {
      m.hidden = m.dataset.set !== btn.dataset.finish;
    });
  });
});

// Sketch to final compare
const cmp = document.querySelector('.compare');
if (cmp) {
  const range = cmp.querySelector('.compare-range');
  const set = () => cmp.style.setProperty('--pos', range.value + '%');
  range.addEventListener('input', set);
  set();
  const pairBtns = document.querySelectorAll('[data-pair]');
  pairBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.pair;
      pairBtns.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      cmp.querySelectorAll('img').forEach((im) => { im.src = im.dataset[key]; });
      const fin = cmp.querySelector('.compare-final');
      fin.alt = key === 'attic' ? 'Finished watercolor page: two kids reading a map in an attic' : 'Finished watercolor page: a sailboat with dolphins leaping alongside';
      range.value = 50; set();
    });
  });
}
