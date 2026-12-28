// Site interactions. Small on purpose: nothing here runs on every scroll frame except the header check.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* header */
const header = $('[data-header]'), bar = $('[data-actionbar]'), menu = $('[data-menu]'), opener = $('[data-menu-open]');
let last = scrollY, queued = false;
const onScroll = () => {
  queued = false; const y = scrollY, open = menu?.classList.contains('is-open');
  header?.classList.toggle('is-solid', y > 40);
  if (!open) header?.classList.toggle('is-hidden', y > 500 && y > last + 4 ? true : y < last - 4 || y < 500 ? false : header.classList.contains('is-hidden'));
  bar?.classList.toggle('is-shown', y > 400); last = y;
};
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();

/* menu */
const setMenu = (open) => { if (!menu) return; menu.classList.toggle('is-open', open); menu.inert = !open; opener?.setAttribute('aria-expanded', String(open)); document.documentElement.style.overflow = open ? 'hidden' : ''; if (open) $('a,button', menu)?.focus({ preventScroll: true }); else opener?.focus({ preventScroll: true }); };
if (menu) { menu.inert = true; opener?.addEventListener('click', () => setMenu(!menu.classList.contains('is-open'))); $('[data-menu-close]')?.addEventListener('click', () => setMenu(false)); addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false); }); addEventListener('pagehide', () => { menu.classList.remove('is-open'); document.documentElement.style.overflow = ''; }); }

/* reveals, once each. Children of [data-stagger] get their delay from their place in the row */
$$('[data-stagger]').forEach((p) => [...p.children].forEach((c, i) => c.style.setProperty('--i', i % 6)));
$$('[data-lines]').forEach((h) => $$('.ln', h).forEach((l, i) => l.firstElementChild?.style.setProperty('--i', i)));
const items = $$('[data-lines],[data-rise],[data-wipe],[data-draw]').filter((el) => !el.closest('[data-rail]'));
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -7% 0px' });
items.forEach((el) => io.observe(el));
// a wipe starts fully clipped, which some browsers count as "not on screen": watch its parent instead
items.filter((el) => el.hasAttribute('data-wipe')).forEach((el) => { io.unobserve(el); new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { el.classList.add('in'); o.disconnect(); } }, { rootMargin: '0px 0px -7% 0px' }).observe(el.parentElement); });

// inside a rail, show the whole row at once: cards off to the side would otherwise stay hidden until swiped to
$$('[data-rail]').forEach((r) => new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { $$('[data-rise],[data-wipe],[data-draw]', r).forEach((el) => el.classList.add('in')); o.disconnect(); } }, { rootMargin: '0px 0px -7% 0px' }).observe(r));

/* rails: arrows and mouse drag. Touch already works */
$$('[data-rail]').forEach((rail) => {
  const n = rail.dataset.rail, prev = $(`[data-rail-prev="${n}"]`), next = $(`[data-rail-next="${n}"]`), step = () => (rail.children[1]?.offsetLeft ?? 316) - (rail.children[0]?.offsetLeft ?? 0);
  const update = () => { const max = rail.scrollWidth - rail.clientWidth; if (prev) prev.disabled = rail.scrollLeft < 4; if (next) next.disabled = rail.scrollLeft > max - 4; };
  const go = (d) => rail.scrollBy({ left: d * step(), behavior: still ? 'auto' : 'smooth' });
  prev?.addEventListener('click', () => go(-1)); next?.addEventListener('click', () => go(1));
  rail.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true }); addEventListener('resize', update); update();
  let down = false, x0 = 0, l0 = 0;
  rail.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && !e.button) { down = true; x0 = e.clientX; l0 = rail.scrollLeft; } });
  addEventListener('pointermove', (e) => { if (down && (rail.classList.contains('is-dragging') || Math.abs(e.clientX - x0) > 6)) { rail.classList.add('is-dragging'); rail.scrollLeft = l0 - (e.clientX - x0); } });
  addEventListener('pointerup', () => { if (!down) return; down = false; if (!rail.classList.contains('is-dragging')) return; rail.classList.remove('is-dragging'); const block = (ev) => { ev.preventDefault(); ev.stopPropagation(); }; rail.addEventListener('click', block, { capture: true, once: true }); setTimeout(() => rail.removeEventListener('click', block, { capture: true }), 60); });
  $$('img', rail).forEach((i) => (i.draggable = false));
});

/* map: <div data-map="https://maps.google.com/maps?q=...&output=embed" data-map-title="Map showing ..."> loads when nearly on screen */
$$('[data-map]').forEach((m) => new IntersectionObserver((es, o) => { if (!es.some((e) => e.isIntersecting)) return; o.disconnect(); const f = document.createElement('iframe'); f.title = m.dataset.mapTitle; f.src = m.dataset.map; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade'; f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0'; m.append(f); }, { rootMargin: '300px' }).observe(m));

/* forms: check in place, then a sending state */
$$('[data-form]').forEach((form) => {
  form.noValidate = true;
  const check = (i) => { const v = i.value.trim(); let ok = !(i.required && !v); if (ok && i.type === 'email' && v) ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); if (ok && i.type === 'tel' && v) ok = v.replace(/\D/g, '').length >= 6; i.closest('.field')?.classList.toggle('is-invalid', !ok); i.setAttribute('aria-invalid', String(!ok)); return ok; };
  const inputs = $$('.field input, .field textarea, .field select', form);
  inputs.forEach((i) => { i.addEventListener('blur', () => i.value && check(i)); i.addEventListener('input', () => i.getAttribute('aria-invalid') === 'true' && check(i)); });
  form.addEventListener('submit', (e) => { const bad = inputs.filter((i) => !check(i)); if (bad.length) { e.preventDefault(); bad[0].focus(); return; } if ('off' in form.dataset) { e.preventDefault(); $('.form-off', form).hidden = false; return; } const b = $('[data-submit]', form); if (b) { b.disabled = true; b.textContent = 'Sending'; } });
});
$$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

/* ---- Pretty You ---- */
const waLink = (text) => `https://wa.me/447700343710?text=${encodeURIComponent(text)}`;
const askFor = (name) => waLink(`Hi, I’d like nails like the “${name}” set on your website. When could you fit me in?`);

/* polish wall: tap a bottle, see the nails. Arrow keys move along the shelves */
const rack = $('[data-wall-rack]');
if (rack) {
  const bottles = $$('.bottle', rack), show = $('[data-wall-show]'), pic = $('.wall-pic', show), scroller = rack.parentElement; let now = bottles.findIndex((b) => b.getAttribute('aria-pressed') === 'true');
  const set = (i, focus) => {
    if (i === now) return; const b = bottles[i], old = bottles[now]; now = i;
    old.setAttribute('aria-pressed', 'false'); old.tabIndex = -1; b.setAttribute('aria-pressed', 'true'); b.tabIndex = 0; if (focus) b.focus({ preventScroll: true });
    const img = new Image(); img.alt = b.dataset.alt; img.width = 1000; img.height = 1250; img.src = innerWidth < 1024 && devicePixelRatio < 2 ? b.dataset.sm : b.dataset.src;
    img.decode().catch(() => {}).then(() => { if (now !== i) return; img.className = 'in'; pic.append(img); while (pic.children.length > 2) pic.firstElementChild.remove(); });
    $('[data-wall-name]', show).textContent = b.dataset.name; $('[data-wall-ask]', show).href = askFor(b.dataset.name);
  };
  bottles.forEach((b, i) => { b.addEventListener('click', () => set(i)); b.addEventListener('pointerenter', () => { new Image().src = innerWidth < 1024 && devicePixelRatio < 2 ? b.dataset.sm : b.dataset.src; }, { once: true }); });
  rack.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); const n = (now + d + bottles.length) % bottles.length; set(n, true); bottles[n].scrollIntoView({ inline: 'center', block: 'nearest' }); } });
  if (scroller.scrollWidth > scroller.clientWidth + 4) scroller.scrollLeft = 96;
}
/* start the triangle strip part way along on a phone, so both sides run off the edge */
$$('[data-tris]').forEach((t) => { if (t.scrollWidth > t.clientWidth + 4) t.scrollLeft = 120; });

/* price list: ticks become a WhatsApp message */
const basket = $('[data-basket]');
if (basket) {
  const picks = $$('[data-pick]'), list = $('[data-list]', basket), send = $('[data-send]', basket);
  const draw = () => { const on = picks.filter((p) => p.checked).map((p) => p.value); list.replaceChildren(...on.map((n) => Object.assign(document.createElement('li'), { textContent: n }))); $('[data-empty]', basket).hidden = on.length > 0; const barBtn = $('[data-actionbar] a'); if (barBtn) { $('span', barBtn).textContent = on.length ? `Send my list (${on.length})` : 'Message us'; } send.href = waLink(on.length ? `Hi, I’d like to book: ${on.join(', ')}. Which days have you got?` : 'Hi, I’d like to book in at Pretty You. '); if (barBtn) barBtn.href = send.href; };
  picks.forEach((p) => p.addEventListener('change', draw)); draw();
}

/* gallery: filter by style, open big */
const gal = $('[data-gallery]');
if (gal) {
  const shots = $$('.shot', gal), filters = $$('[data-filter]'), lb = $('[data-lb]'), big = $('img', lb), name = $('strong', lb), ask = $('a', lb); let live = shots, at = 0;
  const filter = (k) => { filters.forEach((f) => f.setAttribute('aria-pressed', String(f.dataset.filter === k))); live = shots.filter((s) => { const on = k === 'all' || s.dataset.tags.split(' ').includes(k); s.hidden = !on; s.classList.remove('enter'); if (on) { void s.offsetWidth; s.classList.add('enter'); } return on; }); };
  filters.forEach((f) => f.addEventListener('click', () => filter(f.dataset.filter)));
  const wanted = new URLSearchParams(location.search).get('style'); if (wanted && filters.some((f) => f.dataset.filter === wanted)) filter(wanted);
  const open = (i) => { at = (i + live.length) % live.length; const s = live[at]; big.src = s.dataset.full; big.alt = $('img', s).alt; name.textContent = s.dataset.name; ask.href = askFor(s.dataset.name); if (!lb.open) { lb.showModal(); document.documentElement.style.overflow = 'hidden'; } };
  shots.forEach((s) => s.addEventListener('click', () => open(live.indexOf(s))));
  $('[data-prev]', lb).addEventListener('click', () => open(at - 1)); $('[data-next]', lb).addEventListener('click', () => open(at + 1)); $('[data-close]', lb).addEventListener('click', () => lb.close());
  lb.addEventListener('close', () => { document.documentElement.style.overflow = ''; live[at]?.focus({ preventScroll: true }); });
  lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') open(at + 1); if (e.key === 'ArrowLeft') open(at - 1); });
  let x0 = 0; big.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true }); big.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) open(at + (d < 0 ? 1 : -1)); });
}
