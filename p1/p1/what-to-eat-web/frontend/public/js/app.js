(function(){
  const yearEl = document.getElementById('year'); if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Elements
  const catList = document.getElementById('categoryList');
  const restGrid = document.getElementById('restaurantGrid');
  const cartBtn = document.getElementById('cartBtn');
  const cartPanel = document.getElementById('cartPanel');
  const cartCount = document.getElementById('cartCount');
  const cartItemsEl = document.getElementById('cartItems');
  const cartTotalEl = document.getElementById('cartTotal');
  const modal = document.getElementById('modal');
  const modalClose = document.getElementById('modalClose');
  const modalTitle = document.getElementById('modalTitle');
  const modalMeta = document.getElementById('modalMeta');
  const modalMenu = document.getElementById('modalMenu');

  let restaurants = [];
  let categories = [];
  let cart = [];

  // Local fallback (kept minimal)
  const fallback = [
    { id:1, name:'Tasty Pizza', cuisine:'Italian', rating:4.5, price:299, menu:[] },
    { id:2, name:'Burger Hub', cuisine:'Fast Food', rating:4.2, price:220, menu:[] }
  ];

  // Cart persistence
  function saveCart(){ try{ localStorage.setItem('freshbite_cart', JSON.stringify(cart)); }catch(e){} }
  function loadCart(){ try{ const s = localStorage.getItem('freshbite_cart'); if(s) cart = JSON.parse(s); }catch(e){ cart = []; } }

  function updateCartUI(){
    if(!cartCount) return;
    cartCount.textContent = cart.reduce((s,i)=>s+i.qty,0) || 0;
    if(!cartItemsEl) return;
    cartItemsEl.innerHTML = cart.length ? cart.map((it,i)=>`<div class="cart-row"><strong>${it.name}</strong> x ${it.qty} — ₹${(it.price||0)*it.qty}<button data-i="${i}" class="remove">Remove</button></div>`).join('') : '<div>No items</div>';
    cartItemsEl.querySelectorAll('.remove').forEach(btn=> btn.addEventListener('click', ()=>{ const i = Number(btn.getAttribute('data-i')); cart.splice(i,1); saveCart(); updateCartUI(); }));
    cartTotalEl.textContent = '₹' + (cart.reduce((s,i)=>s + (i.price||0)*i.qty,0)).toFixed(2);
    saveCart();
  }

  function addToCart(item, qty=1){
    const existing = cart.find(x=> String(x.id) === String(item.id) && (x.variant||null) === (item.variant||null));
    if(existing) existing.qty += qty;
    else cart.push({ id: String(item.id), name: item.name, price: item.price || 0, qty, variant: item.variant || null });
    updateCartUI();
  }

  // Render categories
  function deriveCategories(list){ const set = new Set(); list.forEach(r=>{ if(r.cuisine) set.add(r.cuisine); }); return Array.from(set); }
  function renderCategories(){ if(!catList) return; categories = deriveCategories(restaurants); catList.innerHTML = categories.map(c=>`<button class="category" type="button">${c}</button>`).join(''); }

  // Render restaurant cards
  function renderRestaurants(list){ if(!restGrid) return; const arr = list || restaurants; restGrid.innerHTML = arr.map(r=>{
    return `<div class="restaurant">
      ${r.img? `<img src="${r.img}" alt="${r.name}" loading="lazy"/>` : ''}
      <h3>${r.name}</h3>
      <div class="meta">${r.cuisine} · Rating: ${r.rating || '—'} · ${r.eta || ''}</div>
      <div class="row"><button data-id="${r.id}" class="btn viewBtn" type="button">View Menu</button><button class="btn" type="button" data-id="${r.id}" data-add="true">Quick Add</button></div>
    </div>`; }).join('');

    // wire buttons
    restGrid.querySelectorAll('.viewBtn').forEach(b=> b.addEventListener('click', ()=>{ const id = Number(b.getAttribute('data-id')); const r = restaurants.find(x=> x.id===id); if(r) openRestaurantModal(r); }));
    restGrid.querySelectorAll('button[data-add]').forEach(b=> b.addEventListener('click', ()=>{
      const id = b.getAttribute('data-id');
      const r = restaurants.find(x=> String(x.id) === String(id));
      if(r) addToCart({ id: `r_${r.id}`, name: r.name + ' (Meal)', price: r.price || 199 }, 1);
    }));
  }

  // Modal
  function openRestaurantModal(r){
    if(!modal) return;
    modal.removeAttribute('aria-hidden');
    modalTitle.textContent = r.name;
    modalMeta.textContent = `${r.cuisine} · ${r.eta || ''} · Rating: ${r.rating || '—'}`;
    // build menu
    const items = (r.menu && r.menu.length) ? r.menu : [{ id: `${r.id}-1`, name: 'Chef Special', price: r.price || 199 }];
    modalMenu.innerHTML = '';
    const container = document.createElement('div'); container.className = 'menu-list--modal';
    items.forEach(mi=>{
      const el = document.createElement('div'); el.className = 'menu-item';
      el.innerHTML = `
        <div class="name">${mi.name}</div>
        <div class="meta">₹${mi.price || 0}</div>
        <div class="controls">
          <div class="qty-controls"><button class="dec">−</button><div class="qty">1</div><button class="inc">+</button></div>
          <button class="add-to-cart">Add</button>
        </div>`;
      // attach handlers
      const qtyEl = el.querySelector('.qty');
      el.querySelector('.dec').addEventListener('click', ()=>{ let v = Number(qtyEl.textContent)||1; if(v>1) qtyEl.textContent = v-1; });
      el.querySelector('.inc').addEventListener('click', ()=>{ let v = Number(qtyEl.textContent)||1; qtyEl.textContent = v+1; });
      el.querySelector('.add-to-cart').addEventListener('click', ()=>{ const qty = Number(qtyEl.textContent)||1; addToCart({ id: mi.id, name: mi.name, price: mi.price || 0 }, qty); });
      container.appendChild(el);
    });
    // wrap into scroll container
    const scrollWrap = document.createElement('div'); scrollWrap.className = 'menu-scroll'; scrollWrap.appendChild(container);
    modalMenu.appendChild(scrollWrap);
    // focus management: remember previously focused element and move focus into modal
    const prevFocus = document.activeElement;
    setTimeout(()=>{
      modal.addEventListener('click', backdropClick);
      const focusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if(focusable) focusable.focus();
      modal.__prevFocus = prevFocus;
    });
  }

  function backdropClick(e){ if(e.target === modal || e.target.id === 'modalClose'){ closeModal(); } }
  function closeModal(){ if(!modal) return; modal.setAttribute('aria-hidden','true'); modal.removeEventListener('click', backdropClick); if(modal.__prevFocus && typeof modal.__prevFocus.focus === 'function') modal.__prevFocus.focus(); }
  if(modalClose) modalClose.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeModal(); });

  // debounce helper
  function debounce(fn, wait=250){ let t; return (...args)=>{ clearTimeout(t); t = setTimeout(()=> fn(...args), wait); }; }

  const searchInput = document.getElementById('searchInput');
  function doSearch(){ const q = (searchInput||{}).value||''; const ql = q.trim().toLowerCase(); const filtered = restaurants.filter(r=> r.name.toLowerCase().includes(ql) || (r.menu||[]).some(m=> (m.name||'').toLowerCase().includes(ql))); renderRestaurants(filtered); }
  if(searchInput) searchInput.addEventListener('input', debounce(doSearch, 300));

  // delegated category clicks
  document.addEventListener('click', (ev)=>{
    const node = ev.target.closest('.category'); if(!node) return; const cat = node.textContent; if(!cat) return; catList.querySelectorAll('.category').forEach(x=> x.classList.remove('selected')); node.classList.add('selected'); const filtered = restaurants.filter(r=> (r.cuisine||'').toLowerCase().includes(cat.toLowerCase())); renderRestaurants(filtered.length? filtered : restaurants);
  });

  // load restaurants from API (keep full objects including menu)
  async function loadRestaurants(){
    const endpoints = ['/api/restaurants', 'http://localhost:3000/api/restaurants'];
    for(const ep of endpoints){
      try{
        const res = await fetchWithTimeout(ep, { cache: 'no-store' }, 4000);
        if(!res || !res.ok) continue;
        const body = await res.json();
        if(body && body.restaurants && Array.isArray(body.restaurants) && body.restaurants.length){ restaurants = body.restaurants.map(r=> ({ ...r })); renderCategories(); renderRestaurants(); updateCartUI(); console.info('Loaded restaurants from API:', ep); return; }
      }catch(err){}
    }
    restaurants = fallback; renderCategories(); renderRestaurants(); updateCartUI(); console.info('Using local fallback restaurants');
  }

  // cart toggle
  if(cartBtn && cartPanel) cartBtn.addEventListener('click', ()=> cartPanel.classList.toggle('hidden'));

  // profile menu toggle
  const profileBtn = document.getElementById('profileBtn');
  const profileMenuEl = document.getElementById('profileMenu');
  if(profileBtn && profileMenuEl){
    profileBtn.addEventListener('click', (e)=>{ e.stopPropagation(); profileMenuEl.classList.toggle('visually-hidden'); });
    document.addEventListener('click', (e)=>{ if(!e.target.closest('.profile')) profileMenuEl.classList.add('visually-hidden'); });
  }

  // Profile page / panel functionality
  const profilePage = document.getElementById('profilePage');
  const profileClose = document.getElementById('profileClose');
  const ordersListEl = document.getElementById('ordersList');

  // Authentication: use dedicated login page
  function redirectToLogin(){ window.location.href = '/login.html'; }

  async function logout(){
    try{ await fetch('/api/auth/logout', { method:'POST', credentials:'include' }); }catch(e){}
    try{ localStorage.removeItem('freshbite_user'); localStorage.removeItem('freshbite_cart'); }catch(e){}
    updateCartUI(); updateProfileHeader(); redirectToLogin();
  }

  function updateProfileHeader(){ const user = JSON.parse(localStorage.getItem('freshbite_user')||'null'); const bannerName = document.querySelector('.profile-name'); const bannerContact = document.querySelector('.profile-contact'); if(user){ if(bannerName) bannerName.textContent = user.name; if(bannerContact) bannerContact.textContent = user.email; } else { if(bannerName) bannerName.textContent = 'Guest User'; if(bannerContact) bannerContact.textContent = ''; } }


  // sample orders (used when no real orders present)
  const sampleOrders = [
    {
      id: 'ORD-219321',
      restaurant: 'Delhi Darbar',
      image: (restaurants[0] && restaurants[0].img) || '/images/default-food.jpg',
      items: ['2pcs Mutton Curry', '3 Roti', 'Tandoori Roti (1 Pc)'],
      total: 242,
      date: 'Mon, Oct 13, 2025, 07:49 PM',
      status: 'Delivered'
    },
    {
      id: 'ORD-219322',
      restaurant: 'Pratap Chicken',
      image: (restaurants[1] && restaurants[1].img) || '/images/default-food.jpg',
      items: ['Butter Chicken', 'Jeera Rice'],
      total: 319,
      date: 'Thu, Oct 2, 2025, 04:05 PM',
      status: 'Delivered'
    }
  ];

  function renderProfileOrders(){
    const orders = JSON.parse(localStorage.getItem('freshbite_orders') || 'null') || sampleOrders;
    if(!ordersListEl) return;
    if(!orders.length) { ordersListEl.innerHTML = '<div>No past orders</div>'; return; }
    ordersListEl.innerHTML = orders.map(o=>{
      const items = (o.items || []).join(' + ');
      return `<div class="order-card">
        <img src="${o.image}" alt="${o.restaurant}" loading="lazy"/>
        <div class="order-meta">
          <h3>${o.restaurant}</h3>
          <div class="meta">ORDER #${o.id} · ${o.date}</div>
          <div style="margin-top:12px;color:#444">${items}</div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:12px">
          <div class="order-total">Total Paid: ₹${o.total}</div>
          <div class="order-actions"><button class="btn btn--primary" data-reorder="${o.id}">REORDER</button><button class="btn btn--muted">HELP</button></div>
        </div>
      </div>`;
    }).join('');
  }

  function showProfile(){ if(!profilePage) return; profilePage.classList.remove('hidden'); profilePage.setAttribute('aria-hidden','false'); renderProfileOrders(); window.scrollTo(0,0); }
  function hideProfile(){ if(!profilePage) return; profilePage.classList.add('hidden'); profilePage.setAttribute('aria-hidden','true'); }

  if(profileBtn){ profileBtn.addEventListener('click', (e)=>{ e.stopPropagation(); /* prefer menu toggle; if shift-click open profile page */ if(e.shiftKey) showProfile(); }); }
  if(profileClose) profileClose.addEventListener('click', hideProfile);
  // allow opening profile from profile menu if link exists
  document.addEventListener('click', (e)=>{
    const el = e.target.closest('[data-open-profile]');
    if(!el) return;
    e.preventDefault(); showProfile();
  });

  // handle profile menu actions (orders/logout)
  document.addEventListener('click', (e)=>{
    const a = e.target.closest('[data-action]'); if(!a) return; const act = a.getAttribute('data-action'); if(act === 'logout'){ e.preventDefault(); logout(); } if(act === 'orders'){ e.preventDefault(); showProfile(); }
  });

  // handle reorder clicks
  document.addEventListener('click', (e)=>{
    const r = e.target.closest('[data-reorder]');
    if(!r) return;
    const oid = r.getAttribute('data-reorder');
    const orders = JSON.parse(localStorage.getItem('freshbite_orders') || 'null') || sampleOrders;
    const ord = orders.find(o=> o.id === oid) || orders.find(o=> o.id == oid);
    if(!ord) return alert('Order not found');
    // add each item to cart (demo price)
    ord.items.forEach((it, idx)=> addToCart({ id: `re-${oid}-${idx}`, name: it, price: Math.round((ord.total||200)/Math.max(1, ord.items.length)) }, 1));
    // open cart panel
    if(cartPanel) cartPanel.classList.remove('hidden');
    updateCartUI();
  });

  // if no user, check server session and redirect to login page if not authenticated
  const API_BASE = 'http://localhost:3000';
  async function ensureSignedIn(){
    try{
      const res = await fetch(`${API_BASE}/api/auth/me`, { credentials: 'include' });
      if(!res.ok){
        // only redirect to login when we get an explicit unauthorized
        if(res.status === 401 || res.status === 403){
          if(!window.location.pathname.endsWith('/login.html')) redirectToLogin();
        }
        return;
      }
      const body = await res.json();
      if(body && body.user){ try{ localStorage.setItem('freshbite_user', JSON.stringify(body.user)); }catch(e){} updateProfileHeader(); }
      else if(!window.location.pathname.endsWith('/login.html')) redirectToLogin();
    }catch(err){
      // network errors should not force navigation; allow offline/demo mode
      console.warn('Auth check failed:', err && err.message);
    }
  }

  // update UI with user and cart on start
  updateProfileHeader();

  // fetch with timeout wrapper
  function fetchWithTimeout(resource, options = {}, timeout = 5000){
    return new Promise((resolve, reject)=>{
      const timer = setTimeout(()=>{ reject(new Error('Request timed out')); }, timeout);
      fetch(resource, options).then(res=>{ clearTimeout(timer); resolve(res); }).catch(err=>{ clearTimeout(timer); reject(err); });
    }).catch(err=>{ console.warn('Fetch failed:', err && err.message); return null; });
  }

  // initial
  loadCart(); loadRestaurants(); ensureSignedIn();
})();
