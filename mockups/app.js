// shared behaviour: sticky header, mobile menu, reveal-on-scroll, copy buttons, ⌘K palette, toast
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // header shadow on scroll
  const hdr = $('header');
  const onScroll = () => hdr && hdr.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // mobile menu
  const burger = $('.burger');
  burger && burger.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open);
  });

  // reveal
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.rv').forEach((el, i) => { el.style.transitionDelay = (el.dataset.d || 0) + 'ms'; io.observe(el); });

  // toast
  const toast = document.createElement('div'); toast.className = 'toast'; document.body.append(toast);
  let tt; window.toast = msg => { toast.textContent = msg; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('show'), 1800); };

  // copy buttons on .code blocks + [data-copy]
  $$('.code').forEach(c => {
    const b = document.createElement('button'); b.className = 'copy'; b.textContent = 'copy';
    b.onclick = () => { const t = c.cloneNode(true); t.querySelector('.copy').remove(); navigator.clipboard.writeText(t.textContent.trim()); b.textContent = 'copied ✓'; b.classList.add('done'); setTimeout(() => { b.textContent = 'copy'; b.classList.remove('done'); }, 1500); };
    c.append(b);
  });
  $$('[data-copy]').forEach(el => el.addEventListener('click', e => { e.preventDefault(); navigator.clipboard.writeText(el.dataset.copy); toast('Copied ' + el.dataset.copy); }));

  // command palette
  const items = [
    ['Home', 'index.html', 'page'], ['Projects', 'index.html#work', 'section'], ['Experience', 'index.html#exp', 'section'],
    ['Resume', 'resume.html', 'page'], ['Download resume (PDF)', 'resume.html#pdf', 'file'],
    ['Case study: Report engine rewrite', 'project.html', 'project'], ['Nerd spot / uses', 'uses.html', 'page'],
    ['Snippets', 'uses.html#snippets', 'section'], ['Bookmarks', 'uses.html#bookmarks', 'section'],
    ['Cyclebyte studio ↗', 'https://cyclebyte.dev', 'external'], ['GitHub ↗', 'https://github.com/ba5eem', 'external'],
    ['Copy email', '#copy-email', 'action'], ['Contact', 'index.html#contact', 'section']
  ];
  const pal = document.createElement('div'); pal.className = 'cmdk'; pal.setAttribute('role', 'dialog');
  pal.innerHTML = `<div class="cmdk-box"><input placeholder="Jump to… (pages, projects, tools)" aria-label="Command"><ul></ul><div class="hint mono"><span>↑↓ move</span><span>↵ open</span><span>esc close</span></div></div>`;
  document.body.append(pal);
  const inp = $('input', pal), ul = $('ul', pal); let sel = 0, shown = [];
  const draw = () => {
    const q = inp.value.toLowerCase(); shown = items.filter(i => i[0].toLowerCase().includes(q));
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    ul.innerHTML = shown.map((i, n) => `<li class="${n === sel ? 'sel' : ''}"><a href="${i[1]}">${i[0]}<span>${i[2]}</span></a></li>`).join('') || '<li class="soft" style="padding:12px">No matches</li>';
  };
  const open = () => { pal.classList.add('open'); inp.value = ''; sel = 0; draw(); inp.focus(); };
  const close = () => pal.classList.remove('open');
  const go = i => { if (!i) return; close(); if (i[1] === '#copy-email') { navigator.clipboard.writeText('hello@baseem.dev'); toast('Copied hello@baseem.dev'); } else location.href = i[1]; };
  inp.addEventListener('input', () => { sel = 0; draw(); });
  ul.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); go(shown[[...ul.children].indexOf(a.parentElement)]); });
  pal.addEventListener('click', e => e.target === pal && close());
  addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.classList.contains('open') ? close() : open(); return; }
    if (!pal.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowDown') { sel = (sel + 1) % shown.length; draw(); e.preventDefault(); }
    if (e.key === 'ArrowUp') { sel = (sel - 1 + shown.length) % shown.length; draw(); e.preventDefault(); }
    if (e.key === 'Enter') go(shown[sel]);
  });
  $$('[data-cmdk]').forEach(b => b.addEventListener('click', open));

  // year
  $$('[data-year]').forEach(e => e.textContent = new Date().getFullYear());
})();
