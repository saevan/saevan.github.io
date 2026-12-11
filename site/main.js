(() => {
  const EN = {
    skip: 'Skip to content',
    navLabel: 'Main',
    'nav.about': 'About', 'nav.projects': 'Projects', 'nav.experience': 'Experience',
    'nav.awards': 'Awards', 'nav.gallery': 'Gallery', 'nav.contact': 'Contact',
    menu: 'Menu',
    'hero.title': 'A finance student who builds his own financial tools.',
    'hero.lede': 'I’m Samuel Evan HB, a Finance &amp; Investment student at <strong>Universitas Cakrawala</strong> with a <strong>3.98</strong> GPA. I analyse capital markets, place in national trading competitions, and build dashboards and credit models with AI and code.',
    'cta.wa': 'Chat on WhatsApp', 'cta.projects': 'See projects',
    'alt.profile': 'Photo of Samuel Evan HB wearing the Universitas Cakrawala jacket',
    'about.h': 'About', 'about.sub': 'Finance first, then the tools to test it.',
    'about.p1': 'I care about financial analysis and portfolio management, and I want to become an <strong>investment manager</strong>. I co-founded <strong>Disqon</strong>, an operations-system partner for F&amp;B and retail businesses, and I founded and serve as Vice Chair of the <strong>Capital Market Study Group</strong>. Outside class I build my own tools, because the best way to understand a model is to build it.',
    'fact.gpa': 'GPA at Universitas Cakrawala', 'fact.awards': 'Awards and certificates',
    'fact.intern': 'Best Intern in a row', 'fact.projects': 'Projects I built',
    'projects.h': 'Projects', 'projects.sub': 'A business and tools I built. Projects marked Private are described without a link.',
    'status.live': 'Live demo', 'status.private': 'Private',
    'status.biz': 'Running business',
    'p0.t': 'Business operations partner · Co-founder',
    'p0.d': 'A tablet POS that keeps working when the internet drops, attendance with photo and location, and a laundry app for dormitories. We install the system and help run it until the client’s team uses it every day.',
    'alt.disqon': 'Disqon home page: cashier, attendance and stock without manual recaps', 'alt.disqonShort': 'Disqon home page',
    'tag.absen': 'Attendance', 'tag.retail': 'Retail',
    'p1.t': 'Credit analysis platform',
    'p1.d': 'Scores business loans from financial statements: 6 pillars, the 5C framework, a safe loan amount and 20 early-warning signals. Demo data is fictional.',
    'alt.mezs': 'MEZS.id home page: business credit with clear reasons',
    'tag.credit': 'Credit analysis',
    'p2.t': 'Daily stock recommendations',
    'p2.d': 'Every trading day: which stocks to buy, sell or hold tomorrow, plus a sample portfolio and monthly profit and loss.',
    'alt.dash': 'Saevan’s Dashboard: list of stocks still held, with profit and loss',
    'tag.idx': 'IDX stocks', 'tag.auto': 'Data automation', 'tag.viz': 'Visualisation',
    'p3.t': 'Trading strategy research', 'p3.k': 'Stock backtesting',
    'p3.d': 'Testing IDX stock trading strategies in Python before any real money is used.',
    'p3.s1': 'Entry &amp; exit rules', 'p3.s2': 'Backtest on IDX data', 'p3.s3': 'Portfolio management', 'p3.s4': 'Performance by year &amp; market',
    'tag.market': 'Capital markets',
    'p4.t': 'Data-video factory for YouTube', 'p4.k': 'Automated pipeline',
    'p4.d': 'Turns public economic data into explainer videos, automatically.',
    'p4.s1': 'Public data from FRED &amp; BEA', 'p4.s2': 'Data analysis', 'p4.s3': 'Script, every number checked', 'p4.s4': 'AI voice &amp; video in code',
    'tag.autom': 'Automation',
    'exp.h': 'Experience', 'exp.sub': 'The business, organisation and internship that shaped how I work.',
    'e1.when': 'Jun 2025 – Present', 'e1.role': 'Founder &amp; Vice Chair',
    'e0.when': '2026 – Present',
    'e0.b1': 'Build cashier, attendance and laundry systems for F&amp;B outlets, shops and dormitories.',
    'e0.b2': 'Support clients until the system is used every day; the laundry app already runs in one dormitory.',
    'e1.b1': 'Lead program planning and delivery for the organisation.',
    'e1.b2': 'Oversee the Wealth Management, Wealth Police and Manager divisions: research, recommendations and simulated portfolios.',
    'e1.b3': 'Keep every division’s SOPs and workflow in order.',
    'e2.when': 'Mar – May 2025', 'e2.role': 'Finance Intern', 'e2.badge': 'Best Intern, 2 months in a row',
    'e2.b1': 'Built a system for a new product, from inventory to cash flow reports.',
    'e2.b2': 'Validated invoices against company procedures.',
    'alt.intern': 'Best Intern certificate from PT Exioncare Indonesia',
    'edu.h': 'Education', 'edu.when': 'Sep 2024 – Sep 2028 (expected)',
    'edu.degree': 'Bachelor of Finance &amp; Investment', 'edu.gpa': 'GPA out of 4.00',
    'edu.term': 'Semester 5 of 8', 'edu.sks': '99 credits taken',
    'edu.note': 'Focused on financial analysis, portfolio management and financial technology.',
    'edu.courses': 'Relevant courses',
    'awards.h': 'Awards &amp; certificates', 'awards.sub': 'Tap a certificate to see it full size.',
    cert: 'Certificate', certNone: 'Certificate coming soon',
    'a1.t': 'Gold Medal, Mathematics', 'a1.cap': 'Gold Medal in Mathematics, IMSO 2025',
    'a3.t': '3rd Place, StockLab Competition', 'a3.cap': '3rd Place, StockLab Competition, PCMF Perbanas 2025',
    'a4.t': '3rd Place, Trading Competition', 'a4.cap': '3rd Place, Trading Competition, PCMF Perbanas 2025',
    'a5.t': 'Trading Finalist, Top 10 Team', 'a5.cap': 'Top 10 Team, The 25th ICMSS Trading Competition',
    'a6.t': 'Best Intern, 2 months in a row', 'a6.cap': 'Best Intern, PT Exioncare Indonesia',
    'a7.t': 'Business Plan Finalist',
    'a8.t': '2nd Place, Trading Competition', 'a8.cap': '2nd Place, Trading Competition, PCMF Perbanas 2024',
    'a9.t': '2nd Place, Olimpiade Binar', 'a9.cap': '2nd Place, Olimpiade Binar, RADIANCE 2024',
    'skills.h': 'Skills', 'skills.fin': 'Finance', 'skills.tools': 'Tools &amp; technology',
    'skills.ai': 'AI coding agents (Claude Code)', 'skills.soft': 'Soft skills',
    'gallery.h': 'Gallery',
    g1: 'Final presentation at the ICMSS competition', g2: 'Holding the StockLab competition trophy',
    g3: 'National Fintech Month 2025', g4: 'Founding the Capital Market Study Group',
    g5: 'Winning the quiz at a capital market workshop', g6: 'Gala dinner with the ICMSS finalists',
    'contact.h': 'Let’s talk.',
    'contact.p': 'Open to collaboration and questions about finance, investing and data. The fastest way is WhatsApp.',
    'contact.loc': 'Location',
    viewer: 'Image viewer', close: 'Close', prev: 'Previous', next: 'Next',
    _title: 'Samuel Evan HB | Finance, Investing &amp; Builder',
    _desc: 'Portfolio of Samuel Evan HB: Finance & Investment student at Universitas Cakrawala (GPA 3.98) who builds his own financial tools with AI and code.'
  };

  const root = document.documentElement;
  const metaDesc = document.querySelector('meta[name="description"]');
  const ID = { _title: document.title, _desc: metaDesc.content };
  const texts = [...document.querySelectorAll('[data-i18n]')];
  const htmls = [...document.querySelectorAll('[data-i18n-html]')];
  const arias = [...document.querySelectorAll('[data-i18n-aria]')];
  const alts = [...document.querySelectorAll('[data-i18n-alt]')];
  texts.forEach(el => { ID['t:' + el.dataset.i18n + ':' + texts.indexOf(el)] = el.innerHTML; });
  htmls.forEach((el, i) => { ID['h' + i] = el.innerHTML; });
  arias.forEach((el, i) => { ID['a' + i] = el.getAttribute('aria-label'); });
  alts.forEach((el, i) => { ID['alt' + i] = el.alt; });

  let lang = 'id';
  const decode = s => { const t = document.createElement('textarea'); t.innerHTML = s; return t.value; };

  function setLang(next) {
    lang = next === 'en' ? 'en' : 'id';
    const en = lang === 'en';
    root.lang = lang;
    texts.forEach((el, i) => {
      const k = el.dataset.i18n;
      el.innerHTML = en && EN[k] != null ? EN[k] : ID['t:' + k + ':' + i];
    });
    htmls.forEach((el, i) => { el.innerHTML = en && EN[el.dataset.i18nHtml] ? EN[el.dataset.i18nHtml] : ID['h' + i]; });
    arias.forEach((el, i) => { el.setAttribute('aria-label', en && EN[el.dataset.i18nAria] ? EN[el.dataset.i18nAria] : ID['a' + i]); });
    alts.forEach((el, i) => { el.alt = en && EN[el.dataset.i18nAlt] ? EN[el.dataset.i18nAlt] : ID['alt' + i]; });
    document.title = decode(en ? EN._title : ID._title);
    metaDesc.content = en ? EN._desc : ID._desc;
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (fromUrl === 'en' || fromUrl === 'id') saved = fromUrl;
  if (saved === 'en') setLang('en');

  /* nav: border on scroll, mobile menu, current section */
  const nav = document.getElementById('nav');
  const menuBtn = nav.querySelector('.menu-btn');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  const closeMenu = () => { nav.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); };
  menuBtn.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('.nav__links a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); menuBtn.focus(); } });

  const links = new Map([...nav.querySelectorAll('.nav__links a')].map(a => [a.getAttribute('href').slice(1), a]));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const id = { pendidikan: 'pengalaman', keahlian: 'prestasi' }[en.target.id] || en.target.id;
        const a = links.get(id);
        if (!a) return;
        links.forEach(x => x.removeAttribute('aria-current'));
        a.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach(s => io.observe(s));
  }

  /* image viewer */
  const dlg = document.getElementById('viewer');
  const vImg = document.getElementById('viewer-img');
  const vCap = document.getElementById('viewer-cap');
  const vCount = document.getElementById('viewer-count');
  let list = [], idx = 0, opener = null;
  const capOf = el => (lang === 'en' && el.dataset.capKey && EN[el.dataset.capKey]) || el.dataset.cap || '';
  function show(i) {
    idx = (i + list.length) % list.length;
    const el = list[idx];
    const stage = vImg.parentElement;
    vImg.classList.add('is-loading');
    stage.classList.add('is-loading');
    const done = () => { if (list[idx] === el) { vImg.classList.remove('is-loading'); stage.classList.remove('is-loading'); } };
    vImg.onload = done; vImg.onerror = done;
    vImg.src = el.dataset.view;
    if (vImg.complete && vImg.naturalWidth > 1) done();
    vImg.alt = capOf(el);
    vCap.textContent = capOf(el);
    vCount.textContent = (idx + 1) + ' / ' + list.length;
  }
  function open(el) {
    const group = el.dataset.group;
    list = group ? [...document.querySelectorAll('[data-view][data-group="' + group + '"]')] : [...document.querySelectorAll('.cert-btn[data-view]')];
    opener = el;
    dlg.toggleAttribute('data-single', list.length < 2);
    show(list.indexOf(el));
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }
  document.querySelectorAll('[data-view]').forEach(el => el.addEventListener('click', () => open(el)));
  dlg.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => show(idx + Number(b.dataset.step))));
  dlg.querySelector('[data-close]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.classList.contains('viewer__stage')) dlg.close(); });
  dlg.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') show(idx + 1);
    if (e.key === 'ArrowLeft') show(idx - 1);
  });
  dlg.addEventListener('close', () => { if (opener) opener.focus(); });

  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-ready')));
})();
