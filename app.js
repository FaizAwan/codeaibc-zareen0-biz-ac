/* Flowdeck landing page script: GSAP hero intro, nav, pricing toggle, slider, FAQ, reveals. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Sticky navbar border once scrolled */
const nav = $('#nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 8), { passive: true });

/* Mobile menu */
const menuBtn = $('#menuBtn'), mobileMenu = $('#mobileMenu');
menuBtn.addEventListener('click', () => {
  const open = mobileMenu.hidden;
  mobileMenu.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.innerHTML = open ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>' : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
});
$$('#mobileMenu a').forEach(a => a.addEventListener('click', () => {
  mobileMenu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
}));

/* GSAP hero intro: staggered headline lines, then the rest fades up */
if (window.gsap && !reduce) {
  gsap.from('[data-hero-lines] span', { y: 60, opacity: 0, duration: .9, stagger: .12, ease: 'power3.out', delay: .15 });
  gsap.from('[data-hero]', { y: 24, opacity: 0, duration: .7, stagger: .1, ease: 'power2.out', delay: .55 });
  gsap.from('[data-hero-shot]', { y: 60, opacity: 0, scale: .97, duration: 1, ease: 'power3.out', delay: .9 });
} else {
  $$('[data-hero],[data-hero-shot]').forEach(el => el.style.opacity = 1);
}

/* Reveal on scroll (one-time) */
const io = 'IntersectionObserver' in window
  ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -10% 0px' })
  : null;
$$('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

/* Pricing: monthly / yearly toggle updates all prices */
const toggle = $('#billToggle');
toggle.addEventListener('click', () => {
  const yearly = toggle.getAttribute('aria-checked') !== 'true';
  toggle.setAttribute('aria-checked', String(yearly));
  $$('[data-monthly]').forEach(el => { el.textContent = '$' + el.dataset[yearly ? 'yearly' : 'monthly']; });
});

/* Testimonials slider: buttons, dots, auto-advance, pause on hover/focus */
const slides = $$('#slides .slide'), dotsBox = $('#dots');
let idx = 0, timer;
slides.forEach((_, i) => {
  const d = document.createElement('button');
  d.className = 'dot'; d.setAttribute('aria-label', 'Testimonial ' + (i + 1));
  d.addEventListener('click', () => show(i, true));
  dotsBox.append(d);
});
const dots = $$('.dot', dotsBox);
function show(i, manual) {
  idx = (i + slides.length) % slides.length;
  slides.forEach((s, n) => s.classList.toggle('active', n === idx));
  dots.forEach((d, n) => d.classList.toggle('active', n === idx));
  if (manual) restart();
}
function restart() { clearInterval(timer); if (!reduce) timer = setInterval(() => show(idx + 1), 6000); }
$('#prevBtn').addEventListener('click', () => show(idx - 1, true));
$('#nextBtn').addEventListener('click', () => show(idx + 1, true));
const slider = $('#slider');
slider.addEventListener('pointerenter', () => clearInterval(timer));
slider.addEventListener('pointerleave', restart);
show(0); restart();

/* Demo links (checkout/blog not wired in this preview): honest feedback instead of dead links */
$$('[data-demo]').forEach(a => a.addEventListener('click', ev => {
  ev.preventDefault();
  const note = $('.demo-note');
  if (note) { note.textContent = 'This is a demo link — signup is not wired up in the preview.'; note.style.color = 'var(--accent)'; }
}));