(() => {
  const API_BASE = String(window.GEEK_REVIEWS_API_BASE || '').replace(/\/$/, '');
  const SITE_KEY = String(window.GEEK_REVIEWS_SITE_KEY || 'geek-bo').trim();
  const PAGE_SIZE = 12;
  const state = { page: 0, total: 0, averageRating: 0, hasMore: true, loading: false, reviews: [] };
  const $ = (id) => document.getElementById(id);
  const grid = $('reviews-archive-grid');
  const loadMore = $('reviews-load-more');

  const COPY = {
    es: { back:'← Volver a GEEK',title:'Lo que nuestros clientes cuentan sobre GEEK',subtitle:'Reunimos aquí todas las reseñas publicadas para que puedas conocer experiencias reales antes de trabajar con nosotros.',total:'reseñas publicadas',average:'calificación promedio',leave:'Dejar mi reseña',contact:'Hablar con GEEK',kicker:'RESEÑAS VERIFICADAS',list:'Todas las experiencias',note:'El orden de publicación es administrado desde GOS.',loading:'Cargando reseñas…',more:'Cargar más reseñas',empty:'Todavía no hay reseñas publicadas.',error:'No pudimos cargar las reseñas en este momento. Intenta nuevamente más tarde.' },
    en: { back:'← Back to GEEK',title:'What our clients say about GEEK',subtitle:'All published reviews are gathered here so you can learn from real experiences before working with us.',total:'published reviews',average:'average rating',leave:'Leave my review',contact:'Talk to GEEK',kicker:'VERIFIED REVIEWS',list:'All experiences',note:'Publication order is managed from GOS.',loading:'Loading reviews…',more:'Load more reviews',empty:'There are no published reviews yet.',error:'We could not load the reviews right now. Please try again later.' },
    zh: { back:'← 返回 GEEK',title:'客户如何评价 GEEK',subtitle:'这里汇集了所有已发布的评价，帮助您在与我们合作之前了解真实体验。',total:'已发布评价',average:'平均评分',leave:'留下评价',contact:'联系 GEEK',kicker:'已验证评价',list:'所有体验',note:'发布顺序由 GOS 管理。',loading:'正在加载评价…',more:'加载更多评价',empty:'目前还没有已发布的评价。',error:'暂时无法加载评价，请稍后再试。' }
  };

  function language() { return window.GeekI18n?.getLanguage?.() || document.documentElement.dataset.language || 'es'; }
  function copy() { return COPY[language()] || COPY.es; }
  function escapeHtml(value) { return String(value ?? '').replace(/[&<>'"]/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char])); }
  function formatDate(value) { try { return new Intl.DateTimeFormat(language()==='en'?'en-US':language()==='zh'?'zh-CN':'es-BO',{year:'numeric',month:'long',day:'numeric'}).format(new Date(value)); } catch (_) { return ''; } }

  function applyCopy() {
    const t = copy();
    const map = { 'reviews-back-link':t.back,'reviews-archive-title':t.title,'reviews-archive-subtitle':t.subtitle,'reviews-total-label':t.total,'reviews-average-label':t.average,'reviews-leave-link':t.leave,'reviews-contact-link':t.contact,'reviews-list-kicker':t.kicker,'reviews-list-title':t.list,'reviews-list-note':t.note,'reviews-load-more':t.more };
    Object.entries(map).forEach(([id,text]) => { const el=$(id); if(el) el.textContent=text; });
  }

  function card(review) {
    const rating = Math.max(0, Math.min(5, Number(review.rating || 0)));
    return `<article class="reviews-archive-card"><div class="reviews-archive-card-head"><img class="reviews-archive-avatar" src="${escapeHtml(review.photo || '')}" alt="${escapeHtml(review.name || '')}" loading="lazy" decoding="async"><div class="reviews-archive-identity"><strong>${escapeHtml(review.name || '')}</strong><span>${escapeHtml(review.role || '')}</span></div></div><div class="reviews-archive-stars" aria-label="${rating} de 5">${'★'.repeat(rating)}${'☆'.repeat(5-rating)}</div><blockquote>“${escapeHtml(review.text || '')}”</blockquote>${review.createdAt ? `<time datetime="${escapeHtml(review.createdAt)}">${escapeHtml(formatDate(review.createdAt))}</time>` : ''}</article>`;
  }

  function updateStats() {
    $('reviews-total').textContent = String(state.total || 0);
    const average = Number(state.averageRating || 0);
    $('reviews-average').textContent = state.total > 0 ? `${average.toFixed(1)} / 5` : '—';
  }

  async function loadNext(reset = false) {
    if (state.loading || (!state.hasMore && !reset) || !API_BASE) return;
    if (reset) { state.page=0; state.total=0; state.averageRating=0; state.hasMore=true; state.reviews=[]; grid.innerHTML=`<div class="reviews-archive-loading">${escapeHtml(copy().loading)}</div>`; }
    state.loading = true; loadMore.disabled = true;
    try {
      const nextPage = state.page + 1;
      const url = `${API_BASE}/?site=${encodeURIComponent(SITE_KEY)}&page=${nextPage}&limit=${PAGE_SIZE}&lang=${encodeURIComponent(language())}`;
      const response = await fetch(url,{cache:'no-store'});
      const data = await response.json().catch(()=>({}));
      if(!response.ok || data.ok===false) throw new Error(data.error || copy().error);
      const items = data.reviews || [];
      if (reset || state.page === 0) grid.innerHTML = '';
      if (!items.length && nextPage === 1) grid.innerHTML = `<div class="reviews-archive-empty">${escapeHtml(copy().empty)}</div>`;
      else grid.insertAdjacentHTML('beforeend',items.map(card).join(''));
      state.page = nextPage;
      state.total = Number(data.summary?.total ?? data.pagination?.total ?? items.length);
      state.averageRating = Number(data.summary?.averageRating || 0);
      state.hasMore = Boolean(data.pagination?.hasMore);
      state.reviews.push(...items);
      updateStats();
      loadMore.classList.toggle('hidden', !state.hasMore);
    } catch (error) {
      if (state.page === 0) grid.innerHTML = `<div class="reviews-archive-error">${escapeHtml(error.message || copy().error)}</div>`;
      loadMore.classList.add('hidden');
    } finally { state.loading=false; loadMore.disabled=false; }
  }

  loadMore?.addEventListener('click',()=>loadNext(false));
  document.addEventListener('geek:languageChanged',()=>{ applyCopy(); loadNext(true); });
  $('reviews-burger')?.addEventListener('click',()=>document.getElementById('main-nav')?.classList.toggle('active'));
  document.querySelectorAll('#main-nav a').forEach((link)=>link.addEventListener('click',()=>document.getElementById('main-nav')?.classList.remove('active')));
  applyCopy();
  loadNext(true);
})();
