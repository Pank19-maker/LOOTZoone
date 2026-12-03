/* ============================================
   LOOTZONE - Main JavaScript
   ============================================ */

const LOOTZONE_PRODUCTS = [
  {
    id: 'karambit-fade-fn',
    name: '★ Karambit | Fade — Factory New',
    game: 'CS2',
    gameKey: 'cs2',
    type: 'arma',
    rarity: 'legendar',
    price: 849.99,
    oldPrice: 1099.99,
    rating: 4.9,
    reviews: 127,
    badge: 'HOT',
    image: 'images/karambit-fade.png',
    emoji: '⚔️',
    desc: 'Cuțit Karambit cu pattern Fade complet (98% fade), calitate Factory New cu float value 0.0089 și StatTrak™ activat.',
    specs: [
      'Pattern: Fade 98% — Gradient complet',
      'Calitate: Factory New (FN)',
      'Float Value: 0.0089',
      'StatTrak™: Da — 15,432 kills',
      'Stickere: Natus Vincere (Holo) Katowice 2014',
      'Tranzacționabil: Imediat via Steam Trade',
      'Verificat de LootZone Escrow'
    ],
    seller: { initials: 'VP', name: 'VladPro_Trader ✅', stats: '⭐ 4.9 · 342 tranzacții · Membru din 2022' }
  },
  {
    id: 'dragonclaw-hook',
    name: 'Dragonclaw Hook — Immortal',
    game: 'Dota 2',
    gameKey: 'dota2',
    type: 'skin',
    rarity: 'legendar',
    price: 599.99,
    oldPrice: null,
    rating: 4.8,
    reviews: 94,
    badge: 'NOU',
    image: 'images/dragonclaw-hook.png',
    emoji: '🛡️',
    desc: 'Obiect Immortal legendar pentru Pudge, inscripționat cu gemă prismatică și contor de Meat Hooks reușite.',
    specs: [
      'Erou: Pudge',
      'Raritate: Immortal',
      'Socket: Inscribed Meat Hooks Landed',
      'Tranzacționabil: Imediat',
      'Verificat de LootZone Escrow'
    ],
    seller: { initials: 'MI', name: 'Marius_DotaStore ✅', stats: '⭐ 4.8 · 215 tranzacții · Membru din 2022' }
  },
  {
    id: 'fortnite-og-renegade',
    name: 'Cont OG — Renegade Raider',
    game: 'Fortnite',
    gameKey: 'fortnite',
    type: 'cont',
    rarity: 'legendar',
    price: 349.99,
    oldPrice: 499.99,
    rating: 4.7,
    reviews: 63,
    badge: '-30%',
    image: 'images/fortnite-renegade.png',
    emoji: '🏰',
    desc: 'Cont Epic Games verificat cu skinuri OG Season 1 incluzând Renegade Raider, Black Knight și acces complet la email.',
    specs: [
      'Skinuri totale: 145+ (inclusiv OG Season 1)',
      'Acces complet email original: Da',
      'Platforme compatibile: PC, PSN, Xbox',
      '2FA gata de configurare pe contul tău',
      'Garanție protecție Escrow 14 zile'
    ],
    seller: { initials: 'FN', name: 'FortVault_EU ✅', stats: '⭐ 4.7 · 180 tranzacții · Membru din 2023' }
  },
  {
    id: 'vandal-champions-2021',
    name: 'Champions 2021 Vandal — Bundle',
    game: 'Valorant',
    gameKey: 'valorant',
    type: 'skin',
    rarity: 'epic',
    price: 124.99,
    oldPrice: null,
    rating: 4.9,
    reviews: 82,
    badge: 'RARE',
    image: 'images/vandal-champions.png',
    emoji: '🗡️',
    desc: 'Pachet exclusiv Valorant Champions Tour 2021 cu efecte VFX Champion Aura, sunet custom și finisher unic.',
    specs: [
      'Colecție: Champions 2021 Limited',
      'Upgrade VFX & Finisher: Nivel Maxim',
      'Regiune: EU / Global',
      'Livrare rapidă în 5-15 minute',
      'Verificat de LootZone Experts'
    ],
    seller: { initials: 'VL', name: 'ValoMarket_RO ✅', stats: '⭐ 4.9 · 410 tranzacții · Membru din 2022' }
  },
  {
    id: 'butterfly-marble-fade',
    name: '★ Butterfly Knife | Marble Fade',
    game: 'CS2',
    gameKey: 'cs2',
    type: 'arma',
    rarity: 'legendar',
    price: 1399.99,
    oldPrice: 1599.99,
    rating: 4.9,
    reviews: 108,
    badge: 'HOT',
    image: 'images/butterfly-marble.png',
    emoji: '⚔️',
    desc: 'Cuțit Butterfly | Marble Fade cu red tip curat, calitate Factory New (0.011 float) și animație rară.',
    specs: [
      'Pattern: Marble Fade (Red Tip)',
      'Calitate: Factory New (0.011)',
      'Tranzacționabil imediat via Steam',
      'Audit certificat LootZone Escrow'
    ],
    seller: { initials: 'VP', name: 'VladPro_Trader ✅', stats: '⭐ 4.9 · 342 tranzacții · Membru din 2022' }
  },
  {
    id: 'ak47-fire-serpent',
    name: 'AK-47 | Fire Serpent — Minimal Wear',
    game: 'CS2',
    gameKey: 'cs2',
    type: 'arma',
    rarity: 'legendar',
    price: 1120.00,
    oldPrice: null,
    rating: 4.8,
    reviews: 71,
    badge: 'RARE',
    image: 'images/ak47-fireserpent.png',
    emoji: '🔫',
    desc: 'Skin clasic din Operation Bravo, Minimal Wear cu float 0.08 și sticker Crown (Foil) pe wood.',
    specs: [
      'Colecție: The Bravo Collection',
      'Calitate: Minimal Wear (0.08)',
      'Sticker: Crown (Foil)',
      'Livrare securizată Escrow'
    ],
    seller: { initials: 'DG', name: 'DragonSkins_RO ✅', stats: '⭐ 4.9 · 512 tranzacții · Membru din 2022' }
  },
  {
    id: 'm9-tiger-tooth',
    name: '★ M9 Bayonet | Tiger Tooth — FN',
    game: 'CS2',
    gameKey: 'cs2',
    type: 'arma',
    rarity: 'epic',
    price: 689.99,
    oldPrice: 760.00,
    rating: 4.8,
    reviews: 89,
    badge: '-9%',
    image: 'images/m9-tiger.png',
    emoji: '⚔️',
    desc: 'M9 Bayonet | Tiger Tooth Factory New cu dungi clare și aspect lucios impecabil.',
    specs: [
      'Pattern: Tiger Tooth',
      'Calitate: Factory New (0.009)',
      'Tranzacționabil imediat',
      'Verificat de LootZone Escrow'
    ],
    seller: { initials: 'VP', name: 'VladPro_Trader ✅', stats: '⭐ 4.9 · 342 tranzacții · Membru din 2022' }
  },
  {
    id: 'phantom-champions-2022',
    name: 'Champions 2022 Phantom — Limited',
    game: 'Valorant',
    gameKey: 'valorant',
    type: 'skin',
    rarity: 'epic',
    price: 139.99,
    oldPrice: null,
    rating: 4.9,
    reviews: 65,
    badge: 'NOU',
    image: 'images/phantom-champions.png',
    emoji: '🗡️',
    desc: 'Phantom Champions 2022 ediție limitată, cu efect de evoluție la fiecare 5 kill-uri și imn oficial Champions.',
    specs: [
      'Colecție: Champions 2022',
      'VFX + Finisher + Custom Kill Banner',
      'Regiune: EU / Global',
      'Livrare verificată Escrow'
    ],
    seller: { initials: 'VL', name: 'ValoMarket_RO ✅', stats: '⭐ 4.9 · 410 tranzacții · Membru din 2022' }
  },
  {
    id: 'fortnite-galaxy-og',
    name: 'Cont OG — Galaxy Skin Exclusiv',
    game: 'Fortnite',
    gameKey: 'fortnite',
    type: 'cont',
    rarity: 'legendar',
    price: 279.99,
    oldPrice: 349.99,
    rating: 4.7,
    reviews: 52,
    badge: '-20%',
    image: 'images/fortnite-galaxy.png',
    emoji: '🏰',
    desc: 'Cont rar cu setul complet Samsung Galaxy (skin, back bling, pickaxe, glider) și peste 90 de emote-uri.',
    specs: [
      'Skin exclusiv: Galaxy (Samsung Promo)',
      'Acces complet email original',
      'Compatibil PC / PlayStation / Xbox',
      'Protecție Escrow 14 zile'
    ],
    seller: { initials: 'FN', name: 'FortVault_EU ✅', stats: '⭐ 4.7 · 180 tranzacții · Membru din 2023' }
  },
  {
    id: 'm4a4-howl-ft',
    name: 'M4A4 | Howl — Field Tested',
    game: 'CS2',
    gameKey: 'cs2',
    type: 'arma',
    rarity: 'legendar',
    price: 1899.99,
    oldPrice: null,
    rating: 5.0,
    reviews: 54,
    badge: 'EPIC',
    image: 'images/m4a4-howl.png',
    emoji: '⚔️',
    desc: 'Skin legendar Contraband din Counter-Strike 2 cu float curat 0.16 și sticker Howling Dawn aplicat.',
    specs: [
      'Raritate: Contraband (Nu mai pică din cutii)',
      'Calitate: Field-Tested (Float 0.162)',
      'Sticker: Howling Dawn',
      'Protecție completă Escrow'
    ],
    seller: { initials: 'VP', name: 'VladPro_Trader ✅', stats: '⭐ 4.9 · 342 tranzacții · Membru din 2022' }
  },
  {
    id: 'awp-dragon-lore-fn',
    name: 'AWP | Dragon Lore — Factory New',
    game: 'CS2',
    gameKey: 'cs2',
    type: 'arma',
    rarity: 'legendar',
    price: 1249.99,
    oldPrice: 1499.99,
    rating: 4.9,
    reviews: 76,
    badge: 'TRENDING',
    image: 'images/awp-dragon.png',
    emoji: '⚔️',
    desc: 'Cel mai iconic skin de sniper din istoria CS, colecția Cobblestone, calitate Factory New.',
    specs: [
      'Colecție: The Cobblestone Collection',
      'Calitate: Factory New (0.014)',
      'Tranzacționabil: Imediat',
      'Audit certificat de LootZone'
    ],
    seller: { initials: 'DG', name: 'DragonSkins_RO ✅', stats: '⭐ 4.9 · 512 tranzacții · Membru din 2022' }
  },
  {
    id: 'wow-token-eu',
    name: 'WoW Token — 30 Zile / Gold EU',
    game: 'World of Warcraft',
    gameKey: 'wow',
    type: 'moneda',
    rarity: 'rar',
    price: 18.99,
    oldPrice: 22.99,
    rating: 4.8,
    reviews: 143,
    badge: 'INSTANT',
    image: 'images/wow-token.jpg',
    emoji: '🐉',
    desc: 'WoW Token pentru regiunea EU — convertibil instant în 30 de zile Game Time sau Gold în Auction House.',
    specs: [
      'Regiune: Europe (EU)',
      'Livrare: 5-15 minute în joc',
      'Compatibil Retail & Cataclysm Classic',
      'Verificat de LootZone Escrow'
    ],
    seller: { initials: 'AZ', name: 'AzerothGuild ✅', stats: '⭐ 4.8 · 312 tranzacții · Membru din 2022' }
  },
  {
    id: 'roblox-10k-robux',
    name: '10.000 Robux — Gift Card Digital',
    game: 'Roblox',
    gameKey: 'roblox',
    type: 'giftcard',
    rarity: 'comun',
    price: 84.99,
    oldPrice: 99.99,
    rating: 4.8,
    reviews: 214,
    badge: '-15%',
    image: 'images/robux-gold.svg',
    emoji: '🎮',
    desc: 'Card cadou digital Roblox cu 10.000 Robux și obiect virtual bonus inclus la activare. Cod livrat instant.',
    specs: [
      'Valoare: 10,000 Robux',
      'Tip: Cod Digital Global',
      'Livrare: Instant în contul LootZone',
      'Valabilitate: Nelimitată'
    ],
    seller: { initials: 'RB', name: 'RoCodes_Official ✅', stats: '⭐ 4.8 · 1,120 tranzacții · Membru din 2021' }
  },
  {
    id: 'reaver-vandal-bundle',
    name: 'Reaver Vandal — Account / Skin',
    game: 'Valorant',
    gameKey: 'valorant',
    type: 'skin',
    rarity: 'rar',
    price: 49.99,
    oldPrice: null,
    rating: 4.7,
    reviews: 91,
    badge: 'TOP',
    image: 'images/vandal-reaver.png',
    emoji: '🗡️',
    desc: 'Unul dintre cele mai apreciate skinuri din Valorant cu animații dark fantasy și sunete custom la reîncărcare.',
    specs: [
      'Colecție: Reaver',
      'Variante: Default, Red, Black, White',
      'Regiune: EU / Global',
      'Livrare verificată Escrow'
    ],
    seller: { initials: 'VL', name: 'ValoMarket_RO ✅', stats: '⭐ 4.9 · 410 tranzacții · Membru din 2022' }
  },
  {
    id: 'eafc-1m-coins',
    name: '1.000.000 Coins — PC / Console',
    game: 'EA FC 25',
    gameKey: 'eafc',
    type: 'moneda',
    rarity: 'rar',
    price: 79.99,
    oldPrice: null,
    rating: 4.6,
    reviews: 150,
    badge: 'INSTANT',
    image: 'images/fut-coins.svg',
    emoji: '⚽',
    desc: 'Un milion de monede Ultimate Team cu livrare sigură prin Comfort Trade sau transfer de jucători.',
    specs: [
      'Cantitate: 1,000,000 FUT Coins',
      'Platformă: PC / PS5 / Xbox Series',
      'Taxă EA acoperită de vânzător',
      'Livrare anti-ban în 15-30 min'
    ],
    seller: { initials: 'FC', name: 'FUT_Express ✅', stats: '⭐ 4.6 · 890 tranzacții · Membru din 2021' }
  },
  {
    id: 'minecraft-minecon-cape',
    name: 'Cape Collection — Minecon 2016',
    game: 'Minecraft',
    gameKey: 'minecraft',
    type: 'cont',
    rarity: 'rar',
    price: 89.99,
    oldPrice: null,
    rating: 4.4,
    reviews: 37,
    badge: 'UNIC',
    image: 'images/minecraft-cape.svg',
    emoji: '⛏️',
    desc: 'Cont Minecraft Java & Bedrock migrat cu capă exclusivă Minecon 2016 Enderman și nume curat.',
    specs: [
      'Ediție: Java + Bedrock Edition',
      'Capă rară: Minecon 2016 + Migrator',
      'Fără ban-uri pe Hypixel sau alte servere',
      'Transfer complet de email și parolă'
    ],
    seller: { initials: 'MC', name: 'BlockVault ✅', stats: '⭐ 4.4 · 95 tranzacții · Membru din 2023' }
  }
];

document.addEventListener('DOMContentLoaded', () => {
  // ========== Mobile Navigation ==========
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navOverlay = document.querySelector('.nav-overlay');
  const navLinks = document.querySelectorAll('.nav-menu a');

  const closeMenu = () => {
    if (navToggle) navToggle.classList.remove('active');
    if (navMenu) navMenu.classList.remove('active');
    if (navOverlay) navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
      if (navOverlay) navOverlay.classList.toggle('active');
      document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
  }

  if (navOverlay) {
    navOverlay.addEventListener('click', closeMenu);
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) closeMenu();
    });
  });

  // ========== Navbar Scroll Effect ==========
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // ========== Active Navigation Link ==========
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ========== Scroll to Top Button ==========
  const scrollTopBtn = document.querySelector('.scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ========== Scroll Animations ==========
  const animatedElements = document.querySelectorAll('.fade-in, .slide-left, .slide-right');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { root: null, rootMargin: '0px 0px -40px 0px', threshold: 0.05 });

    animatedElements.forEach(el => observer.observe(el));
  } else {
    animatedElements.forEach(el => el.classList.add('visible'));
  }

  // ========== FAQ Accordion ==========
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isActive) item.classList.add('active');
      });
    }
  });

  // ========== Toast Notifications ==========
  window.showToast = function (message, duration = 3000) {
    const existingToast = document.querySelector('.toast');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, duration);
  };

  // ========== Cart Functionality ==========
  let cart = JSON.parse(localStorage.getItem('lootzone_cart')) || [];
  let promoDiscount = parseFloat(localStorage.getItem('lootzone_promo_discount')) || 0;
  updateCartBadge();

  function updateCartBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    badges.forEach(badge => {
      badge.textContent = cart.length;
      badge.style.display = cart.length > 0 ? 'flex' : 'none';
    });
  }

  window.addToCart = function (product) {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      showToast('Produsul este deja în coș!');
      return;
    }

    cart.push(product);
    localStorage.setItem('lootzone_cart', JSON.stringify(cart));
    updateCartBadge();
    showToast('✓ Produsul a fost adăugat în coș!');
  };

  window.removeFromCart = function (productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('lootzone_cart', JSON.stringify(cart));
    updateCartBadge();
    if (typeof renderCart === 'function') renderCart();
    showToast('Produsul a fost eliminat din coș.');
  };

  window.applyPromoCode = function () {
    const input = document.getElementById('promo-input');
    const note = document.getElementById('promo-note');
    if (!input) return;

    const code = input.value.trim().toUpperCase();
    if (code === 'LOOT10' || code === 'GAMING10') {
      promoDiscount = 0.10;
      localStorage.setItem('lootzone_promo_discount', '0.10');
      if (note) note.textContent = '✓ Cod aplicat: -10% reducere la subtotal!';
      showToast('✓ Cod promoțional aplicat (-10%)!');
    } else if (code === '') {
      showToast('Introdu un cod promoțional (ex: LOOT10).');
    } else {
      promoDiscount = 0;
      localStorage.setItem('lootzone_promo_discount', '0');
      if (note) note.textContent = 'Cod invalid. Încearcă LOOT10 pentru -10%.';
      showToast('Cod promoțional invalid. Încearcă LOOT10.');
    }

    if (typeof renderCart === 'function') renderCart();
  };

  window.completeOrder = function () {
    if (cart.length === 0) {
      showToast('Coșul este gol!');
      return;
    }
    cart = [];
    promoDiscount = 0;
    localStorage.setItem('lootzone_cart', JSON.stringify(cart));
    localStorage.setItem('lootzone_promo_discount', '0');
    updateCartBadge();
    if (typeof renderCart === 'function') renderCart();
    showToast('✓ Comanda a fost plasată și securizată prin Escrow!', 4500);
  };

  // ========== Cart Page Rendering ==========
  if (document.querySelector('.cart-items')) {
    window.renderCart = function () {
      const cartItems = document.querySelector('.cart-items');
      const cartSummary = document.querySelector('.cart-summary');
      cart = JSON.parse(localStorage.getItem('lootzone_cart')) || [];

      if (cart.length === 0) {
        cartItems.innerHTML = `
          <div class="empty-state">
            <div class="empty-state-icon">🛒</div>
            <h3>Coșul tău este gol</h3>
            <p>Adaugă produse din catalogul nostru pentru a începe cumpărăturile.</p>
            <a href="catalog.html" class="btn btn-primary">Explorează Catalogul</a>
          </div>
        `;
        if (cartSummary) cartSummary.style.display = 'none';
        return;
      }

      let subtotal = 0;
      let html = '';
      cart.forEach(item => {
        subtotal += Number(item.price);
        const media = item.image
          ? `<img src="${item.image}" alt="${item.name}">`
          : (item.emoji || '🎮');
        html += `
          <div class="cart-item">
            <div class="cart-item-image">${media}</div>
            <div class="cart-item-info">
              <div class="card-game">${item.game || 'Gaming'}</div>
              <div class="cart-item-title"><a href="product.html?id=${encodeURIComponent(item.id)}">${item.name}</a></div>
              <div class="cart-item-price">$${Number(item.price).toFixed(2)}</div>
            </div>
            <div class="cart-item-remove" onclick="removeFromCart('${item.id}')">✕ Elimină</div>
          </div>
        `;
      });

      cartItems.innerHTML = html;

      if (cartSummary) {
        cartSummary.style.display = '';
        const discountVal = subtotal * promoDiscount;
        const discountedSubtotal = subtotal - discountVal;
        const fee = discountedSubtotal * 0.05;
        const total = discountedSubtotal + fee;

        const subEl = document.querySelector('.summary-subtotal');
        const taxEl = document.querySelector('.summary-tax');
        const totalEl = document.querySelector('.summary-total');
        const discRow = document.getElementById('discount-row');
        const discValEl = document.querySelector('.summary-discount');

        if (subEl) subEl.textContent = '$' + subtotal.toFixed(2);
        if (discRow && discValEl) {
          discRow.style.display = promoDiscount > 0 ? 'flex' : 'none';
          discValEl.textContent = '-$' + discountVal.toFixed(2);
        }
        if (taxEl) taxEl.textContent = '$' + fee.toFixed(2);
        if (totalEl) totalEl.textContent = '$' + total.toFixed(2);
      }
    };

    renderCart();
  }

  // ========== Dynamic Product Detail Page ==========
  const productDetailEl = document.getElementById('product-detail-container');
  if (productDetailEl) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || 'karambit-fade-fn';
    const product = LOOTZONE_PRODUCTS.find(p => p.id === id) || LOOTZONE_PRODUCTS[0];

    document.title = `${product.name} — LootZone`;
    const bcTitle = document.getElementById('product-breadcrumb-title');
    const bcGame = document.getElementById('product-breadcrumb-game');
    if (bcTitle) bcTitle.textContent = product.name;
    if (bcGame) bcGame.textContent = product.game;

    const mainImg = document.getElementById('product-main-img');
    if (mainImg) mainImg.innerHTML = `<img src="${product.image}" alt="${product.name}">`;

    const titleEl = document.getElementById('product-title');
    const gameBadge = document.getElementById('product-game-badge');
    const ratingEl = document.getElementById('product-rating-text');
    const tagEl = document.getElementById('product-status-tag');
    const priceBox = document.getElementById('product-price-box');
    const descEl = document.getElementById('product-description');
    const specsEl = document.getElementById('product-specs-list');
    const sellerAvatar = document.getElementById('seller-avatar');
    const sellerName = document.getElementById('seller-name');
    const sellerStats = document.getElementById('seller-stats');
    const addBtn = document.getElementById('add-to-cart-btn');
    const wishBtn = document.getElementById('wishlist-btn');

    if (titleEl) titleEl.textContent = product.name;
    if (gameBadge) gameBadge.textContent = product.game;
    if (ratingEl) ratingEl.textContent = `(${product.reviews} recenzii)`;
    if (tagEl) tagEl.textContent = product.badge || 'VERIFICAT';
    if (descEl) descEl.innerHTML = `<p>${product.desc}</p>`;

    if (priceBox) {
      let priceHtml = `<span class="product-price-current">$${product.price.toFixed(2)}</span>`;
      if (product.oldPrice) {
        const pct = Math.round((1 - product.price / product.oldPrice) * 100);
        const saved = (product.oldPrice - product.price).toFixed(2);
        priceHtml += `
          <span class="product-price-original">$${product.oldPrice.toFixed(2)}</span>
          <span class="product-discount">-${pct}%</span>
          <div style="margin-top:8px;font-size:0.85rem;color:var(--text-muted);">💚 Economisești $${saved}</div>
        `;
      } else {
        priceHtml += `<div style="margin-top:8px;font-size:0.85rem;color:var(--text-muted);">🛡️ Protecție Escrow inclusă</div>`;
      }
      priceBox.innerHTML = priceHtml;
    }

    if (specsEl) {
      specsEl.innerHTML = product.specs.map(s => `<li>${s}</li>`).join('');
    }

    if (sellerAvatar) sellerAvatar.textContent = product.seller.initials;
    if (sellerName) sellerName.textContent = product.seller.name;
    if (sellerStats) sellerStats.textContent = product.seller.stats;

    if (addBtn) {
      addBtn.addEventListener('click', () => addToCart(product));
    }

    if (wishBtn) {
      let wishlist = JSON.parse(localStorage.getItem('lootzone_wishlist')) || [];
      if (wishlist.includes(product.id)) wishBtn.classList.add('active');
      wishBtn.addEventListener('click', () => {
        wishlist = JSON.parse(localStorage.getItem('lootzone_wishlist')) || [];
        if (wishlist.includes(product.id)) {
          wishlist = wishlist.filter(w => w !== product.id);
          wishBtn.classList.remove('active');
          showToast('Eliminat de la favorite.');
        } else {
          wishlist.push(product.id);
          wishBtn.classList.add('active');
          showToast('❤️ Adăugat la favorite!');
        }
        localStorage.setItem('lootzone_wishlist', JSON.stringify(wishlist));
      });
    }
  }

  // ========== Thumbnail Gallery ==========
  const thumbs = document.querySelectorAll('.product-thumb');
  const mainGalleryImg = document.getElementById('product-main-img');
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      const img = thumb.querySelector('img');
      if (img && mainGalleryImg) {
        mainGalleryImg.innerHTML = `<img src="${img.getAttribute('src')}" alt="${img.getAttribute('alt') || 'Preview'}">`;
      }
    });
  });

  // ========== Catalog Interactive Filtering & Sorting ==========
  const catalogGrid = document.getElementById('catalog-grid');
  if (catalogGrid) {
    const searchInput = document.getElementById('catalog-search');
    const sortSelect = document.getElementById('catalog-sort');
    const minPriceInput = document.getElementById('price-min');
    const maxPriceInput = document.getElementById('price-max');
    const countLabel = document.getElementById('catalog-count');
    const applyBtn = document.getElementById('apply-filters-btn');
    const resetBtn = document.getElementById('reset-filters-btn');
    const filterCheckboxes = document.querySelectorAll('.filter-checkbox');

    // Check URL game filter (?game=cs2)
    const urlParams = new URLSearchParams(window.location.search);
    const initialGame = urlParams.get('game');
    if (initialGame) {
      filterCheckboxes.forEach(cb => {
        if (cb.dataset.filter === 'game' && cb.value === initialGame) {
          cb.checked = true;
        }
      });
    }

    function renderCatalog() {
      const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
      const minPrice = minPriceInput && minPriceInput.value ? parseFloat(minPriceInput.value) : 0;
      const maxPrice = maxPriceInput && maxPriceInput.value ? parseFloat(maxPriceInput.value) : Infinity;
      const sortBy = sortSelect ? sortSelect.value : 'recommended';

      const selectedGames = Array.from(document.querySelectorAll('.filter-checkbox[data-filter="game"]:checked')).map(c => c.value);
      const selectedTypes = Array.from(document.querySelectorAll('.filter-checkbox[data-filter="type"]:checked')).map(c => c.value);
      const selectedRarities = Array.from(document.querySelectorAll('.filter-checkbox[data-filter="rarity"]:checked')).map(c => c.value);
      const selectedRatings = Array.from(document.querySelectorAll('.filter-checkbox[data-filter="rating"]:checked')).map(c => parseFloat(c.value));
      const minRating = selectedRatings.length ? Math.min(...selectedRatings) : 0;

      let filtered = LOOTZONE_PRODUCTS.filter(p => {
        if (query && !(`${p.name} ${p.game} ${p.desc}`).toLowerCase().includes(query)) return false;
        if (selectedGames.length && !selectedGames.includes(p.gameKey)) return false;
        if (selectedTypes.length && !selectedTypes.includes(p.type)) return false;
        if (selectedRarities.length && !selectedRarities.includes(p.rarity)) return false;
        if (p.price < minPrice || p.price > maxPrice) return false;
        if (p.rating < minRating) return false;
        return true;
      });

      if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
      else if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
      else if (sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating);
      else if (sortBy === 'popular') filtered.sort((a, b) => b.reviews - a.reviews);

      if (countLabel) {
        countLabel.innerHTML = `Se afișează <strong>${filtered.length}</strong> din <strong>${LOOTZONE_PRODUCTS.length}</strong> produse`;
      }

      if (filtered.length === 0) {
        catalogGrid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <div class="empty-state-icon">🔍</div>
            <h3>Niciun produs găsit</h3>
            <p>Încearcă să ajustezi filtrele sau termenii de căutare.</p>
            <button class="btn btn-primary" onclick="document.getElementById('reset-filters-btn').click()">Resetează Filtrele</button>
          </div>
        `;
        return;
      }

      catalogGrid.innerHTML = filtered.map(p => {
        const oldHtml = p.oldPrice ? `<span class="card-price-old">$${p.oldPrice.toFixed(2)}</span>` : '';
        const badgeHtml = p.badge ? `<span class="card-badge">${p.badge}</span>` : '';
        return `
          <div class="card fade-in visible" onclick="window.location.href='product.html?id=${encodeURIComponent(p.id)}'">
            <div class="card-image">
              ${badgeHtml}
              <img src="${p.image}" alt="${p.name}">
            </div>
            <div class="card-body">
              <div class="card-game">${p.game}</div>
              <div class="card-title">${p.name}</div>
              <div class="card-desc">${p.desc}</div>
              <div class="card-footer">
                <span class="card-price">$${p.price.toFixed(2)} ${oldHtml}</span>
                <span class="card-rating">⭐ ${p.rating.toFixed(1)}</span>
              </div>
              <div class="card-actions-inline" onclick="event.stopPropagation()">
                <button class="btn btn-outline btn-sm" style="flex:1;" onclick='addToCart(${JSON.stringify({ id: p.id, name: p.name, price: p.price, game: p.game, image: p.image, emoji: p.emoji })})'>🛒 Adaugă în Coș</button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    if (searchInput) searchInput.addEventListener('input', renderCatalog);
    if (sortSelect) sortSelect.addEventListener('change', renderCatalog);
    if (applyBtn) applyBtn.addEventListener('click', renderCatalog);
    filterCheckboxes.forEach(cb => cb.addEventListener('change', renderCatalog));

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        if (minPriceInput) minPriceInput.value = '';
        if (maxPriceInput) maxPriceInput.value = '';
        if (sortSelect) sortSelect.value = 'recommended';
        filterCheckboxes.forEach(cb => cb.checked = false);
        renderCatalog();
        showToast('Filtrele au fost resetate.');
      });
    }

    renderCatalog();
  }

  // ========== Form Validation ==========
  const forms = document.querySelectorAll('form[data-validate]');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;
      const inputs = form.querySelectorAll('[required]');
      form.querySelectorAll('.form-error').forEach(err => err.remove());

      let passwordInput = null;
      let confirmInput = null;

      inputs.forEach(input => {
        if (input.dataset.role === 'password') passwordInput = input;
        if (input.dataset.role === 'confirm-password') confirmInput = input;

        if (input.type === 'checkbox') {
          if (!input.checked) {
            isValid = false;
            showFieldError(input, 'Trebuie să bifezi această opțiune.');
          }
        } else if (!input.value.trim()) {
          isValid = false;
          showFieldError(input, 'Acest câmp este obligatoriu.');
        } else if (input.type === 'email' && !isValidEmail(input.value)) {
          isValid = false;
          showFieldError(input, 'Introduceți o adresă de email validă.');
        } else if (input.type === 'password' && input.value.length < 6) {
          isValid = false;
          showFieldError(input, 'Parola trebuie să aibă cel puțin 6 caractere.');
        }
      });

      if (passwordInput && confirmInput && passwordInput.value !== confirmInput.value) {
        isValid = false;
        showFieldError(confirmInput, 'Parolele nu coincid.');
      }

      if (isValid) {
        const msg = form.getAttribute('data-success') || '✓ Formular trimis cu succes!';
        showToast(msg);
        form.reset();
      }
    });
  });

  function showFieldError(input, message) {
    const error = document.createElement('div');
    error.className = 'form-error';
    error.textContent = message;
    const container = input.type === 'checkbox' ? input.closest('.form-group') : input.parentNode;
    if (container) container.appendChild(error);
    if (input.type !== 'checkbox') input.style.borderColor = '#ff4444';

    input.addEventListener(input.type === 'checkbox' ? 'change' : 'focus', () => {
      if (input.type !== 'checkbox') input.style.borderColor = '';
      if (container) {
        const err = container.querySelector('.form-error');
        if (err) err.remove();
      }
    }, { once: true });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // ========== Counter Animation ==========
  const counters = document.querySelectorAll('[data-counter]');
  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    counters.forEach(counter => counterObserver.observe(counter));
  }

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-counter'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1600;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString() + suffix;
    }, 16);
  }

  // ========== Smooth Scroll for Anchor Links ==========
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ========== Particle Background (Hero) ==========
  const heroCanvas = document.getElementById('hero-particles');
  if (heroCanvas) {
    const ctx = heroCanvas.getContext('2d');
    let particles = [];

    function resizeCanvas() {
      heroCanvas.width = heroCanvas.parentElement.offsetWidth;
      heroCanvas.height = heroCanvas.parentElement.offsetHeight;
    }

    function createParticles() {
      particles = [];
      const count = Math.min(70, Math.floor((heroCanvas.width * heroCanvas.height) / 15000));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * heroCanvas.width,
          y: Math.random() * heroCanvas.height,
          size: Math.random() * 2 + 0.5,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5,
          opacity: Math.random() * 0.5 + 0.1
        });
      }
    }

    function drawParticles() {
      ctx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 255, 136, ${p.opacity})`;
        ctx.fill();

        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0) p.x = heroCanvas.width;
        if (p.x > heroCanvas.width) p.x = 0;
        if (p.y < 0) p.y = heroCanvas.height;
        if (p.y > heroCanvas.height) p.y = 0;
      });

      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 255, 136, ${0.08 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      requestAnimationFrame(drawParticles);
    }

    resizeCanvas();
    createParticles();
    drawParticles();

    window.addEventListener('resize', () => {
      resizeCanvas();
      createParticles();
    });
  }
});
