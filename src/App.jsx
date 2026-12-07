import React, { useMemo, useState, useEffect, useRef } from 'react';
import './styles.css';

const initialProducts = [
  {
    id: 1,
    brand: 'NIKE',
    name: 'Air Max 90',
    category: 'Everyday',
    gender: ['MEN'],
    price: 14500,
    sizes: ['39', '40', '41', '42', '43', '44'],
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=85',
    note: 'A familiar classic, done right.',
    label: 'JUST IN'
  },
  {
    id: 2,
    brand: 'ADIDAS',
    name: 'Campus 00s',
    category: 'Lifestyle',
    gender: ['WOMEN'],
    price: 12800,
    sizes: ['38', '39', '40', '41', '42', '43'],
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1000&q=85',
    note: 'Low profile. Big presence.',
    label: 'POPULAR'
  },
  {
    id: 3,
    brand: 'NEW BALANCE',
    name: '574 Core',
    category: 'Everyday',
    gender: ['MEN', 'WOMEN'],
    price: 16200,
    sizes: ['39', '40', '41', '42', '43'],
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1000&q=85',
    note: 'Comfort you can put miles on.',
    label: ''
  },
  {
    id: 4,
    brand: 'PUMA',
    name: 'Suede Classic',
    category: 'Lifestyle',
    gender: ['MEN', 'WOMEN'],
    price: 9900,
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1000&q=85',
    note: 'An old favourite for a reason.',
    label: ''
  },
  {
    id: 5,
    brand: 'CONVERSE',
    name: 'Chuck 70 High',
    category: 'Canvas',
    gender: ['MEN', 'WOMEN'],
    price: 8900,
    sizes: ['37', '38', '39', '40', '41', '42'],
    image: 'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=1000&q=85',
    note: 'The one that goes with everything.',
    label: ''
  },
  {
    id: 6,
    brand: 'NIKE',
    name: 'Dunk Low',
    category: 'Lifestyle',
    gender: ['WOMEN'],
    price: 13900,
    sizes: ['39', '40', '41', '42', '43', '44'],
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1000&q=85',
    note: 'Easy to wear. Hard to ignore.',
    label: 'STAFF PICK'
  }
];

const fmt = n => `KSh ${Number(n).toLocaleString('en-KE')}`;

// Change this one number to your store's support line (country code, no + or spaces)
const SUPPORT_PHONE = '254742280111';

const waLink = text =>
  `https://wa.me/${SUPPORT_PHONE}?text=${encodeURIComponent(text)}`;

const quickAnswers = [
  {
    label: 'Delivery',
    answer:
      'We deliver across Kenya. The delivery cost is confirmed when we arrange your order.'
  },
  {
    label: 'Payments',
    answer: 'You can pay with M-Pesa, bank card or cash on delivery.'
  },
  {
    label: 'Sizes',
    answer:
      'Tap any shoe to see its available sizes. Not sure which to pick? Message us on WhatsApp and we will help.'
  }
];

// Christmas offer videos. Put the files in public/videos/
const christmasVideos = [
  {
    id: 'xmas-1',
    src: '/videos/xmas-offer-1.mp4',
    badge: 'XMAS DEAL',
    title: 'Gift a fresh pair',
    text: 'Make this Christmas one to remember with a brand new pair.',
    cta: 'Shop gifts'
  },
  {
    id: 'xmas-2',
    src: '/videos/xmas-offer-2.mp4',
    badge: 'LIMITED TIME',
    title: 'Christmas offers are live',
    text: 'Selected pairs at special festive prices while stock lasts.',
    cta: 'See the offers'
  },
  {
    id: 'xmas-3',
    src: '/videos/xmas-offer-3.mp4',
    badge: 'NEW IN',
    title: 'Step into the new year',
    text: 'Fresh arrivals for him and for her. Order before the rush.',
    cta: 'Shop new in'
  }
];

// Real WhatsApp logo
const WhatsAppIcon = ({ size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.523.146-.181.194-.301.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.18 2.095 3.195 5.076 4.483.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);










const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

// Shrinks photos so many of them fit in browser storage
const compressImage = file =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const max = 900;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

// ========================================
// HERO SECTION (styles live in styles.css)
// ========================================

function HeroSection({ products }) {
  const slides = products?.length ? products : initialProducts;
  const [activeSlide, setActiveSlide] = useState(0);

  // Keep the active slide valid if products are removed.
  useEffect(() => {
    setActiveSlide(current => current % slides.length);
  }, [slides.length]);

  const featured = slides[activeSlide] || slides[0];

  // Automatically change the shoe every 4 seconds.
  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveSlide(current => (current + 1) % slides.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  const previousSlide = () => {
    setActiveSlide(current => (current - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setActiveSlide(current => (current + 1) % slides.length);
  };

  const goToShop = () => {
    document.getElementById('collection')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  return (
    <section className="premium-hero">
      <div className="premium-hero-content">
        <div className="premium-offer">
          <span>⚡</span>
          25% OFF · LIMITED TIME
        </div>

        <h1>
          STEPUP
          <span>YOUR GAME</span>
        </h1>

        <p className="premium-description">
          Premium sneakers. Unmatched style.
          <br />
          Built for what's next.
        </p>

        <button className="premium-shop-button" onClick={goToShop}>
          Shop Now <span>→</span>
        </button>

        <div className="premium-services">
          <div className="premium-service">
            <span className="premium-service-icon">🚚</span>
            <span>Fast Delivery<br />Across Kenya</span>
          </div>

          <div className="premium-service-divider" />

          <div className="premium-service">
            <span className="premium-service-icon">🔒</span>
            <span>Secure<br />Payments</span>
          </div>

          <div className="premium-service-divider" />

          <div className="premium-service">
            <span className="premium-service-icon">🎧</span>
            <span>Dedicated<br />Support</span>
          </div>
        </div>
      </div>

      <div className="premium-shoe-wrap">
        <img
          key={featured.id}
          src={featured.image}
          alt={`${featured.brand} ${featured.name}`}
        />
      </div>

      <div className="premium-slider-controls">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            className={activeSlide === index ? 'active' : ''}
            onClick={() => setActiveSlide(index)}
            aria-label={`Show slide ${index + 1}`}
          >
            {String(index + 1).padStart(2, '0')}
          </button>
        ))}

        <div className="premium-arrow-controls">
          <button onClick={previousSlide} aria-label="Previous shoe">
            ‹
          </button>

          <button onClick={nextSlide} aria-label="Next shoe">
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

// ========================================
// CHRISTMAS OFFER VIDEOS
// ========================================

function OfferVideoCard({ video, onShop }) {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);

  // Play only while the card is on screen, which saves customers' mobile data
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduceMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggleSound = () => {
    const next = !muted;
    if (videoRef.current) videoRef.current.muted = next;
    setMuted(next);
  };

  return (
    <article className={`xmas-card ${failed ? 'is-fallback' : ''}`}>
      {!failed && (
        <video
          ref={videoRef}
          src={video.src}
          poster={video.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={video.title}
          onError={() => setFailed(true)}
        />
      )}

      {failed && <span className="xmas-fallback-icon">🎁</span>}

      {!failed && (
        <button
          className="xmas-sound"
          onClick={toggleSound}
          aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
        >
          {muted ? '🔇' : '🔊'}
        </button>
      )}

      <div className="xmas-info">
        <span className="xmas-badge">{video.badge}</span>
        <h3>{video.title}</h3>
        <p>{video.text}</p>

        <button className="xmas-cta" onClick={onShop}>
          {video.cta} <span>→</span>
        </button>
      </div>
    </article>
  );
}

function OfferVideos({ onShop }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const christmas = new Date(today.getFullYear(), 11, 25);
  const daysLeft = Math.round((christmas - today) / 86400000);

  return (
    <section className="xmas-offers" id="offers">
      <div className="xmas-head">
        <div>
          <p className="xmas-kicker">🎄 CHRISTMAS OFFERS</p>
          <h2>
            Gifts that keep
            <br />
            them moving<span>.</span>
          </h2>
        </div>

        {daysLeft > 0 && (
          <div className="xmas-countdown">
            <strong>{daysLeft}</strong>
            <span>{daysLeft === 1 ? 'day' : 'days'} to Christmas</span>
          </div>
        )}

        {daysLeft === 0 && (
          <div className="xmas-countdown">
            <strong>🎅</strong>
            <span>Merry Christmas!</span>
          </div>
        )}
      </div>

      <div className="xmas-track">
        {christmasVideos.map(v => (
          <OfferVideoCard key={v.id} video={v} onShop={onShop} />
        ))}
      </div>
    </section>
  );
}

// ========================================
// MAIN APP
// ========================================

function App() {
  const [products, setProducts] = useState(() => {
    const savedProducts = read('smr-products', initialProducts);

    return savedProducts.map(product => {
      const original = initialProducts.find(item => item.id === product.id);

      return {
        ...product,
        gender: product.gender || original?.gender || ['MEN', 'WOMEN'],
        sizes: product.sizes || original?.sizes || []
      };
    });
  });

  const [cart, setCart] = useState(() => read('smr-cart', []));
  const [orders, setOrders] = useState(() => read('smr-orders', []));

  const [filter, setFilter] = useState('ALL');
  const [audience, setAudience] = useState('ALL');
  const [newArrivalsOnly, setNewArrivalsOnly] = useState(false);

  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');

  const [bagOpen, setBagOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminCode, setAdminCode] = useState('');
  const [activeAdminTab, setActiveAdminTab] = useState('inventory');

  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [favorites, setFavorites] = useState(() => read('smr-favorites', []));
  const [showFavorites, setShowFavorites] = useState(false);

  const [bulkDrafts, setBulkDrafts] = useState([]);
  const [bulkBusy, setBulkBusy] = useState(false);
  const [bulkDefaults, setBulkDefaults] = useState({
    brand: 'NIKE',
    gender: 'MEN',
    category: 'Lifestyle',
    sizes: '39, 40, 41, 42, 43',
    price: ''
  });

  // Customer care
  const [supportOpen, setSupportOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { from: 'bot', text: 'Hi 👋 Welcome to STEPUP. How can we help?' }
  ]);

  const supportRef = useRef(null);
  const chatBodyRef = useRef(null);

  // Close the help dropdown when clicking anywhere else
  useEffect(() => {
    const closeMenu = e => {
      if (supportRef.current && !supportRef.current.contains(e.target)) {
        setSupportOpen(false);
      }
    };

    document.addEventListener('mousedown', closeMenu);
    return () => document.removeEventListener('mousedown', closeMenu);
  }, []);

  // Keep the chat scrolled to the newest message
  useEffect(() => {
    const el = chatBodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [chatMessages, chatOpen]);

  function sendChat(text) {
    const clean = text.trim();
    if (!clean) return;

    const match = quickAnswers.find(q => q.label === clean);

    const reply = match
      ? { from: 'bot', text: match.answer }
      : {
          from: 'bot',
          text: 'Thanks! Our team replies fastest on WhatsApp. Tap below to continue this chat there.',
          wa: clean
        };

    setChatMessages(list => [...list, { from: 'user', text: clean }, reply]);
    setChatInput('');
  }

  const notify = message => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2400);
  };

  // Clear the toast timer when the app unmounts.
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const persist = (p = products, c = cart, o = orders) => {
    try {
      localStorage.setItem('smr-products', JSON.stringify(p));
      localStorage.setItem('smr-cart', JSON.stringify(c));
      localStorage.setItem('smr-orders', JSON.stringify(o));
    } catch {
      notify('Storage full. Try fewer or smaller photos.');
    }
  };

  const saveFavorites = next => {
    try {
      localStorage.setItem('smr-favorites', JSON.stringify(next));
    } catch {
      /* ignore storage errors */
    }
  };

  const visible = useMemo(() => {
    let list = products.filter(p => {
      const productGender = (p.gender || ['MEN', 'WOMEN']).map(g =>
        String(g).toUpperCase()
      );

      const matchesBrand = filter === 'ALL' || p.brand === filter;

      const matchesGender =
        audience === 'ALL' || productGender.includes(audience);

      const matchesNewArrivals =
        !newArrivalsOnly ||
        ['JUST IN', 'NEW'].includes(String(p.label || '').toUpperCase());

      const matchesFavorites = !showFavorites || favorites.includes(p.id);

      const matchesSearch = `${p.brand} ${p.name} ${p.category}`
        .toLowerCase()
        .includes(query.toLowerCase());

      return (
        matchesBrand &&
        matchesGender &&
        matchesNewArrivals &&
        matchesFavorites &&
        matchesSearch
      );
    });

    if (sort === 'low') {
      list = [...list].sort((a, b) => a.price - b.price);
    }

    if (sort === 'high') {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [
    products,
    filter,
    audience,
    newArrivalsOnly,
    query,
    sort,
    showFavorites,
    favorites
  ]);

  const cartLines = cart
    .map(line => ({
      ...line,
      product: products.find(p => p.id === line.id)
    }))
    .filter(x => x.product);

  // Count only items whose product still exists.
  const count = cartLines.reduce((n, x) => n + x.qty, 0);

  const subtotal = cartLines.reduce(
    (n, x) => n + x.product.price * x.qty,
    0
  );

  function resetFilters() {
    setAudience('ALL');
    setFilter('ALL');
    setNewArrivalsOnly(false);
    setShowFavorites(false);
  }

  function goToCollection() {
    document
      .getElementById('collection')
      ?.scrollIntoView({ behavior: 'smooth' });
  }

  function updateCart(next) {
    setCart(next);
    persist(products, next, orders);
  }

  function add(id) {
    const next = cart.some(x => x.id === id)
      ? cart.map(x => (x.id === id ? { ...x, qty: x.qty + 1 } : x))
      : [...cart, { id, qty: 1 }];

    updateCart(next);
    notify('Added to your bag');
  }

  function quantity(id, delta) {
    const next = cart
      .map(x => (x.id === id ? { ...x, qty: x.qty + delta } : x))
      .filter(x => x.qty > 0);

    updateCart(next);
  }

  function remove(id) {
    updateCart(cart.filter(x => x.id !== id));
  }

  function toggleFavorite(id) {
    const next = favorites.includes(id)
      ? favorites.filter(x => x !== id)
      : [...favorites, id];

    setFavorites(next);
    saveFavorites(next);
  }

  function addProduct(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const file = data.get('photo');

    const finish = image => {
      const selectedGender = data.get('gender');

      const next = [
        {
          id: Date.now(),
          brand: data.get('brand'),
          name: data.get('name'),
          category: data.get('category'),
          gender:
            selectedGender === 'UNISEX' ? ['MEN', 'WOMEN'] : [selectedGender],
          price: Number(data.get('price')),
          sizes: String(data.get('sizes'))
            .split(',')
            .map(s => s.trim())
            .filter(Boolean),
          image: image || initialProducts[0].image,
          note: data.get('note') || 'New to the collection.',
          label: 'NEW'
        },
        ...products
      ];

      setProducts(next);
      persist(next, cart, orders);
      form.reset();
      notify('Product added');
    };

    if (file && file.size) {
      compressImage(file)
        .then(finish)
        .catch(() => notify('Could not read that photo'));
    } else {
      finish('');
    }
  }

  function deleteProduct(id) {
    if (!window.confirm('Remove this shoe from the store?')) {
      return;
    }

    const next = products.filter(p => p.id !== id);
    const nextCart = cart.filter(x => x.id !== id);
    const nextFavs = favorites.filter(x => x !== id);

    setProducts(next);
    setCart(nextCart);
    setFavorites(nextFavs);

    persist(next, nextCart, orders);
    saveFavorites(nextFavs);

    notify('Product removed');
  }

  async function handleBulkFiles(e) {
    const files = Array.from(e.target.files || [])
      .filter(f => f.type.startsWith('image/'))
      .slice(0, 30);

    e.target.value = '';
    if (!files.length) return;

    setBulkBusy(true);

    try {
      const drafts = await Promise.all(
        files.map(async (file, i) => ({
          key: `${Date.now()}-${i}`,
          image: await compressImage(file),
          name: file.name
            .replace(/\.[^.]+$/, '')
            .replace(/[-_]+/g, ' ')
            .trim(),
          price: ''
        }))
      );

      setBulkDrafts(prev => [...prev, ...drafts]);
    } catch {
      notify('Some photos could not be read');
    }

    setBulkBusy(false);
  }

  function updateDraft(key, field, value) {
    setBulkDrafts(list =>
      list.map(d => (d.key === key ? { ...d, [field]: value } : d))
    );
  }

  function removeDraft(key) {
    setBulkDrafts(list => list.filter(d => d.key !== key));
  }

  function addBulk() {
    const ready = bulkDrafts.filter(
      d => d.name.trim() && Number(d.price || bulkDefaults.price) > 0
    );

    if (!ready.length) {
      notify('Give each photo a name and a price');
      return;
    }

    const sizes = bulkDefaults.sizes
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    const now = Date.now();

    const created = ready.map((d, i) => ({
      id: now + i,
      brand: bulkDefaults.brand,
      name: d.name.trim(),
      category: bulkDefaults.category || 'Lifestyle',
      gender:
        bulkDefaults.gender === 'UNISEX'
          ? ['MEN', 'WOMEN']
          : [bulkDefaults.gender],
      price: Number(d.price || bulkDefaults.price),
      sizes: sizes.length ? sizes : ['40', '41', '42'],
      image: d.image,
      note: 'New to the collection.',
      label: 'NEW'
    }));

    const next = [...created, ...products];

    setProducts(next);
    persist(next, cart, orders);
    setBulkDrafts(bulkDrafts.filter(d => !ready.includes(d)));
    notify(`${created.length} products added`);
  }

  function placeOrder(event) {
    event.preventDefault();

    const data = Object.fromEntries(new FormData(event.currentTarget));

    const order = {
      id: `SU-${String(Date.now()).slice(-6)}`,
      date: new Date().toLocaleDateString(),
      customer: data,
      items: cartLines.map(x => ({
        name: x.product.name,
        qty: x.qty,
        price: x.product.price
      })),
      total: subtotal,
      status: 'Received'
    };

    const next = [order, ...orders];

    setOrders(next);
    setCart([]);

    persist(products, [], next);

    setCheckoutOpen(false);
    setBagOpen(false);

    notify('Order saved in this demo. Thank you!');
  }

  return (
    <div className="app-shell stepup-shell">
      {/* FIXED NAVIGATION */}
      <header className="stepup-header">
        {/* Top info strip */}
        <div className="stepup-topbar">
          <span>🚚 Fast delivery across Kenya</span>
          <span>🔒 Secure payments</span>
          <span>🎧 Dedicated support</span>
        </div>

        {/* Main row: logo, search, actions */}
        <div className="stepup-main">
          <a href="#top" className="stepup-logo" onClick={resetFilters}>
            👟 STEPUP
          </a>

          <form
            className="stepup-search"
            onSubmit={e => {
              e.preventDefault();
              goToCollection();
            }}
          >
            <input
              id="header-search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search shoes, brands and categories"
              aria-label="Search products"
            />
            <button type="submit">SEARCH</button>
          </form>

          <div className="stepup-nav-actions">
            {/* CUSTOMER CARE */}
            <div className="support-wrap" ref={supportRef}>
              <button
                aria-label="Customer care"
                aria-expanded={supportOpen}
                onClick={() => setSupportOpen(open => !open)}
              >
                <span className="nav-icon">🎧</span>
                <span className="nav-label">Help</span>
                <span className="nav-caret">▾</span>
              </button>

              {supportOpen && (
                <div className="support-menu">
                  <p className="support-title">Customer care</p>
                  <p className="support-sub">How would you like to reach us?</p>

                  <a
                    className="support-item"
                    href={`tel:+${SUPPORT_PHONE}`}
                    onClick={() => setSupportOpen(false)}
                  >
                    <span className="support-icon call">📞</span>
                    <span>
                      <b>Call us</b>
                      <small>+{SUPPORT_PHONE}</small>
                    </span>
                  </a>

                  <button
                    className="support-item"
                    onClick={() => {
                      setChatOpen(true);
                      setSupportOpen(false);
                    }}
                  >
                    <span className="support-icon chat">💬</span>
                    <span>
                      <b>Live chat</b>
                      <small>Chat with us right here</small>
                    </span>
                  </button>

                  <a
                    className="support-item"
                    href={waLink('Hi STEPUP, I need some help.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setSupportOpen(false)}
                >
                  <span className="support-icon wa">
                  <WhatsAppIcon size={22} />
                  </span>
                    <span>
                      <b>WhatsApp</b>
                      <small>Message us on WhatsApp</small>
                    </span>
                  </a>
                </div>
              )}
            </div>

            <button
              aria-label="Favorites"
              className={showFavorites ? 'nav-active' : ''}
              onClick={() => {
                setShowFavorites(prev => !prev);
                goToCollection();
              }}
            >
              <span className="nav-icon">{showFavorites ? '♥' : '♡'}</span>
              <span className="nav-label">Saved</span>
            </button>

            <button aria-label="Shopping bag" onClick={() => setBagOpen(true)}>
              <span className="nav-icon">🛒</span>
              <span className="nav-label">Cart</span>
              {count > 0 && <span className="nav-cart-count">{count}</span>}
            </button>

            <button aria-label="Store desk" onClick={() => setAdminOpen(true)}>
              <span className="nav-icon">♙</span>
              <span className="nav-label">Store desk</span>
            </button>
          </div>
        </div>

        {/* Category strip */}
        <nav className="stepup-nav">
          <a href="#top" onClick={resetFilters}>
            Home
          </a>
          <a href="#collection" onClick={resetFilters}>
            Shop
          </a>

          <a
            href="#collection"
            onClick={() => {
              setAudience('MEN');
              setFilter('ALL');
              setNewArrivalsOnly(false);
              setShowFavorites(false);
              goToCollection();
            }}
          >
            Men
          </a>

          <a
            href="#collection"
            onClick={() => {
              setAudience('WOMEN');
              setFilter('ALL');
              setNewArrivalsOnly(false);
              setShowFavorites(false);
              goToCollection();
            }}
          >
            Women
          </a>

          <a
            href="#collection"
            onClick={() => {
              resetFilters();
              goToCollection();
            }}
          >
            Collections
          </a>

          <a
            href="#collection"
            onClick={() => {
              setAudience('ALL');
              setFilter('ALL');
              setNewArrivalsOnly(true);
              setShowFavorites(false);
              goToCollection();
            }}
          >
            New Arrivals
          </a>
        </nav>
      </header>

      <div className="page-frame">
        <main id="top">
          <HeroSection products={products} />

          {/* PRODUCT COLLECTION */}
          <section className="collection" id="collection">
            <div className="collection-head">
              <div>
                <p className="kicker">THE STEPUP EDIT</p>
                <h2>
                  Find your stride<span>.</span>
                </h2>
              </div>

              <p className="collection-aside">
      
                <br />
          
              </p>
            </div>

            <div className="controls">
              <div className="filters">
                {['ALL', 'NIKE', 'ADIDAS', 'PUMA', 'NEW BALANCE', 'CONVERSE'].map(
                  b => (
                    <button
                      key={b}
                      className={filter === b ? 'selected' : ''}
                      onClick={() => setFilter(b)}
                    >
                      {b}
                    </button>
                  )
                )}
              </div>

              <div className="sort-tools">
                <input
                  id="shoe-search"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Find your pair..."
                  aria-label="Search products"
                />

                <select
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  aria-label="Sort products"
                >
                  <option value="featured">Featured</option>
                  <option value="low">Price: low to high</option>
                  <option value="high">Price: high to low</option>
                </select>
              </div>
            </div>

            <div className="product-grid">
              {visible.map(p => (
                <article className="product-card" key={p.id}>
                  <button
                    className="product-visual"
                    onClick={() => setSelectedProduct(p)}
                    aria-label={`View ${p.name}`}
                  >
                    <img
                      src={p.image}
                      alt={`${p.brand} ${p.name}`}
                      onError={e => {
                        e.currentTarget.src = initialProducts[0].image;
                      }}
                    />

                    {p.label && (
                      <span className="product-label">{p.label}</span>
                    )}

                    <span className="view-product">TAKE A LOOK ↗</span>
                  </button>

                  <button
                    className={`favorite-toggle ${
                      favorites.includes(p.id) ? 'is-favorite' : ''
                    }`}
                    onClick={() => toggleFavorite(p.id)}
                    aria-label="Toggle favourite"
                  >
                    {favorites.includes(p.id) ? '♥' : '♡'}
                  </button>

                  <div className="product-meta">
                    <div>
                      <span className="brand">{p.brand}</span>
                      <h3>{p.name}</h3>
                      <p>{p.note}</p>
                    </div>

                    <strong>{fmt(p.price)}</strong>
                  </div>

                  <button className="add-line" onClick={() => add(p.id)}>
                    ADD TO CART <span>+</span>
                  </button>
                </article>
              ))}

              {!visible.length && (
                <div className="empty-state">
                  <span className="empty-icon">
                    {showFavorites ? '♡' : '👟'}
                  </span>
                  <h3>{showFavorites ? 'No favourites yet' : 'No pairs found'}</h3>
                  <p>
                    {showFavorites
                      ? 'Tap the heart on any shoe to save it here.'
                      : 'Try another search or brand.'}
                  </p>
                  <button
                    onClick={() => {
                      resetFilters();
                      setQuery('');
                    }}
                  >
                    SHOW ALL SHOES
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* CHRISTMAS OFFER VIDEOS */}
          <OfferVideos
            onShop={() => {
              resetFilters();
              goToCollection();
            }}
          />

          {/* BRAND STORY */}
          <section className="stepup-premium-story">
            <div className="premium-story-header">
              <h2>
                STEPUP<span>.</span>
              </h2>
              <p>THE BRAND EDITION — 001</p>
            </div>

            <div className="premium-story-content">
              <div className="premium-story-copy">
                <span className="premium-eyebrow">THE STEPUP EXPERIENCE</span>

                <h1>
                  NOT JUST SHOES.
                  <br />
                  A WAY OF <span>STEPPING UP.</span>
                </h1>

                <p>
                  Curated footwear. Timeless style. Every step makes a
                  statement. Discover shoes that move with your lifestyle.
                </p>

                <a href="#collection" className="premium-story-button">
                  DISCOVER THE COLLECTION
                  <span>↗</span>
                </a>
              </div>

              <div className="premium-story-visual">
                <div className="visual-top">
                  <span>STEP INTO GREATNESS</span>
                  <span>SU / 001</span>
                </div>

                <img
                  src="/addidas.png"
                  alt="STEPUP premium black, white and yellow sneakers"
                  className="premium-shoe-image"
                />

                <div className="visual-bottom">
                  <h2>
                    MAKE EVERY
                    <br />
                    STEP COUNT.
                  </h2>
                  <p>YOUR STYLE. YOUR STATEMENT.</p>
                </div>
              </div>
            </div>

            <div className="premium-story-footer">
              <span>DESIGNED FOR EVERYDAY MOVEMENT</span>
              <span>STEPUP — MOVES YOU FORWARD</span>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="stepup-footer">
          <a className="stepup-logo" href="#top">
            👟 STEPUP
          </a>

          <span>STEP INTO YOUR STYLE.</span>

          <span>© {new Date().getFullYear()} STEPUP</span>
        </footer>
      </div>

      {/* SHOPPING BAG */}
      {bagOpen && (
        <div
          className="scrim"
          onMouseDown={e => e.target === e.currentTarget && setBagOpen(false)}
        >
          <aside className="side-panel">
            <div className="panel-head">
              <div>
                <p className="kicker">YOUR SELECTION</p>
                <h2>
                  The bag <sup>{count}</sup>
                </h2>
              </div>

              <button
                className="x"
                aria-label="Close bag"
                onClick={() => setBagOpen(false)}
              >
                ×
              </button>
            </div>

            <div className="bag-lines">
              {cartLines.length ? (
                cartLines.map(x => (
                  <div className="bag-item" key={x.id}>
                    <img src={x.product.image} alt="" />

                    <div className="bag-detail">
                      <b>{x.product.name}</b>
                      <small>{x.product.brand}</small>
                      <strong>{fmt(x.product.price)}</strong>

                      <div className="stepper">
                        <button
                          aria-label="Decrease quantity"
                          onClick={() => quantity(x.id, -1)}
                        >
                          −
                        </button>

                        <span>{x.qty}</span>

                        <button
                          aria-label="Increase quantity"
                          onClick={() => quantity(x.id, 1)}
                        >
                          +
                        </button>

                        <button
                          className="remove"
                          onClick={() => remove(x.id)}
                        >
                          REMOVE
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="empty">
                  Your bag is taking a breather. Have a look around.
                </p>
              )}
            </div>

            <div className="bag-bottom">
              <div className="subtotal">
                <span>SUBTOTAL</span>
                <strong>{fmt(subtotal)}</strong>
              </div>

              <p>Delivery cost is confirmed when we arrange your order.</p>

              <button
                className="dark-button"
                disabled={!count}
                onClick={() => {
                  setBagOpen(false);
                  setCheckoutOpen(true);
                }}
              >
                CONTINUE TO CHECKOUT <span>↗</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* CHECKOUT */}
      {checkoutOpen && (
        <div
          className="scrim centered"
          onMouseDown={e =>
            e.target === e.currentTarget && setCheckoutOpen(false)
          }
        >
          <section className="dialog">
            <div className="panel-head">
              <div>
                <p className="kicker">ALMOST YOURS</p>
                <h2>Delivery details</h2>
              </div>

              <button
                className="x"
                aria-label="Close checkout"
                onClick={() => setCheckoutOpen(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={placeOrder} className="checkout-form">
              <label>
                Your name
                <input name="name" required placeholder="Full name" />
              </label>

              <label>
                Phone number
                <input name="phone" required placeholder="07xx xxx xxx" />
              </label>

              <label className="wide">
                Email <span>(optional)</span>
                <input name="email" type="email" placeholder="you@example.com" />
              </label>

              <label className="wide">
                Where should we send it?
                <input
                  name="address"
                  required
                  placeholder="Area, street, town"
                />
              </label>

              <label className="wide">
                How would you like to pay?
                <select name="payment">
                  <option>M-Pesa</option>
                  <option>Bank card</option>
                  <option>Cash on delivery</option>
                </select>
              </label>

              <p className="demo-note">
                Prototype only: this form records a sample order in this
                browser. It does not charge a payment method.
              </p>

              <button className="dark-button wide" type="submit">
                PLACE DEMO ORDER · {fmt(subtotal)}
              </button>
            </form>
          </section>
        </div>
      )}

      {/* PRODUCT DETAILS */}
      {selectedProduct && (
        <div
          className="scrim centered"
          onMouseDown={e =>
            e.target === e.currentTarget && setSelectedProduct(null)
          }
        >
          <section className="dialog product-dialog">
            <button
              className="x floating-x"
              aria-label="Close"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>

            <img src={selectedProduct.image} alt={selectedProduct.name} />

            <div className="product-dialog-copy">
              <p className="kicker">{selectedProduct.brand}</p>

              <h2>{selectedProduct.name}</h2>
              <p>{selectedProduct.note}</p>
              <strong>{fmt(selectedProduct.price)}</strong>

              <p className="sizes">
                AVAILABLE SIZES · {(selectedProduct.sizes || []).join(' / ')}
              </p>

              <button
                className="dark-button"
                onClick={() => {
                  add(selectedProduct.id);
                  setSelectedProduct(null);
                }}
              >
                ADD TO CART <span>+</span>
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ADMIN STORE DESK */}
      {adminOpen && (
        <div
          className="scrim centered"
          onMouseDown={e => e.target === e.currentTarget && setAdminOpen(false)}
        >
          <section className="dialog admin-dialog">
            <div className="panel-head admin-head">
              <div>
                <p className="kicker">STEPUP / BACK OFFICE</p>
                <h2>Store desk</h2>
              </div>

              <button
                className="x"
                aria-label="Close store desk"
                onClick={() => setAdminOpen(false)}
              >
                ×
              </button>
            </div>

            <div className="admin-body">
              {!adminUnlocked ? (
                <form
                  onSubmit={e => {
                    e.preventDefault();

                    if (adminCode === 'sole-demo') {
                      setAdminUnlocked(true);
                    } else {
                      notify('That code is not right');
                    }
                  }}
                  className="login-form"
                >
                  <span className="login-icon">🔐</span>
                  <h3>Store owner access</h3>
                  <p>Enter your access code to manage the shop.</p>

                  <label>
                    Access code
                    <input
                      type="password"
                      value={adminCode}
                      onChange={e => setAdminCode(e.target.value)}
                      placeholder="Enter demo code"
                    />
                  </label>

                  <button className="dark-button">OPEN STORE DESK ↗</button>

                  <small>
                    Demo code: sole-demo · Replace with secure authentication
                    before launch.
                  </small>
                </form>
              ) : (
                <>
                  <div className="admin-stats">
                    <div className="admin-stat">
                      <small>PRODUCTS</small>
                      <strong>{products.length}</strong>
                    </div>

                    <div className="admin-stat">
                      <small>ORDERS</small>
                      <strong>{orders.length}</strong>
                    </div>

                    <div className="admin-stat">
                      <small>SALES</small>
                      <strong>
                        {fmt(orders.reduce((n, o) => n + o.total, 0))}
                      </strong>
                    </div>
                  </div>

                  <div className="admin-tabs">
                    <button
                      className={activeAdminTab === 'inventory' ? 'active' : ''}
                      onClick={() => setActiveAdminTab('inventory')}
                    >
                      INVENTORY
                    </button>

                    <button
                      className={activeAdminTab === 'bulk' ? 'active' : ''}
                      onClick={() => setActiveAdminTab('bulk')}
                    >
                      BULK UPLOAD
                    </button>

                    <button
                      className={activeAdminTab === 'orders' ? 'active' : ''}
                      onClick={() => setActiveAdminTab('orders')}
                    >
                      ORDERS ({orders.length})
                    </button>
                  </div>

                  {/* INVENTORY TAB */}
                  {activeAdminTab === 'inventory' && (
                    <>
                      <form className="product-form" onSubmit={addProduct}>
                        <h3>Add a single pair</h3>

                        <label>
                          Product name
                          <input
                            name="name"
                            required
                            placeholder="e.g. Court Classic"
                          />
                        </label>

                        <div className="two-col">
                          <label>
                            Brand
                            <select name="brand">
                              <option>NIKE</option>
                              <option>ADIDAS</option>
                              <option>PUMA</option>
                              <option>NEW BALANCE</option>
                              <option>CONVERSE</option>
                              <option>OTHER</option>
                            </select>
                          </label>

                          <label>
                            Price (KSh)
                            <input
                              name="price"
                              type="number"
                              min="1"
                              required
                            />
                          </label>
                        </div>

                        <div className="two-col">
                          <label>
                            Gender
                            <select name="gender">
                              <option value="MEN">Men</option>
                              <option value="WOMEN">Women</option>
                              <option value="UNISEX">Unisex</option>
                            </select>
                          </label>

                          <label>
                            Category
                            <input name="category" placeholder="Lifestyle" />
                          </label>
                        </div>

                        <label>
                          Sizes
                          <input
                            name="sizes"
                            required
                            placeholder="39, 40, 41, 42"
                          />
                        </label>

                        <label>
                          Short note
                          <input
                            name="note"
                            placeholder="A little about this pair"
                          />
                        </label>

                        <label>
                          Product photo
                          <input name="photo" type="file" accept="image/*" />
                        </label>

                        <button className="dark-button">
                          ADD TO THE SHELF +
                        </button>
                      </form>

                      <h3 className="list-title">
                        ON THE SHELF · {products.length}
                      </h3>

                      {products.map(p => (
                        <div className="inventory-row" key={p.id}>
                          <img
                            className="inventory-thumb"
                            src={p.image}
                            alt=""
                          />

                          <span className="inventory-info">
                            <b>{p.name}</b>
                            <small>
                              {p.brand} · {fmt(p.price)}
                            </small>
                          </span>

                          <button onClick={() => deleteProduct(p.id)}>
                            REMOVE
                          </button>
                        </div>
                      ))}
                    </>
                  )}

                  {/* BULK UPLOAD TAB */}
                  {activeAdminTab === 'bulk' && (
                    <div className="bulk-panel">
                      <div className="product-form">
                        <h3>Shared details</h3>
                        <p className="bulk-help">
                          These apply to every photo. You can still give each
                          photo its own name and price below.
                        </p>

                        <div className="two-col">
                          <label>
                            Brand
                            <select
                              value={bulkDefaults.brand}
                              onChange={e =>
                                setBulkDefaults({
                                  ...bulkDefaults,
                                  brand: e.target.value
                                })
                              }
                            >
                              <option>NIKE</option>
                              <option>ADIDAS</option>
                              <option>PUMA</option>
                              <option>NEW BALANCE</option>
                              <option>CONVERSE</option>
                              <option>OTHER</option>
                            </select>
                          </label>

                          <label>
                            Gender
                            <select
                              value={bulkDefaults.gender}
                              onChange={e =>
                                setBulkDefaults({
                                  ...bulkDefaults,
                                  gender: e.target.value
                                })
                              }
                            >
                              <option value="MEN">Men</option>
                              <option value="WOMEN">Women</option>
                              <option value="UNISEX">Unisex</option>
                            </select>
                          </label>
                        </div>

                        <div className="two-col">
                          <label>
                            Category
                            <input
                              value={bulkDefaults.category}
                              onChange={e =>
                                setBulkDefaults({
                                  ...bulkDefaults,
                                  category: e.target.value
                                })
                              }
                              placeholder="Lifestyle"
                            />
                          </label>

                          <label>
                            Default price (KSh)
                            <input
                              type="number"
                              min="1"
                              value={bulkDefaults.price}
                              onChange={e =>
                                setBulkDefaults({
                                  ...bulkDefaults,
                                  price: e.target.value
                                })
                              }
                              placeholder="Optional"
                            />
                          </label>
                        </div>

                        <label>
                          Sizes
                          <input
                            value={bulkDefaults.sizes}
                            onChange={e =>
                              setBulkDefaults({
                                ...bulkDefaults,
                                sizes: e.target.value
                              })
                            }
                            placeholder="39, 40, 41, 42"
                          />
                        </label>
                      </div>

                      <label className="dropzone">
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handleBulkFiles}
                        />
                        <span className="dropzone-icon">📷</span>
                        <b>
                          {bulkBusy
                            ? 'Preparing your photos...'
                            : 'Choose many photos at once'}
                        </b>
                        <small>
                          Up to 30 photos · they are resized automatically
                        </small>
                      </label>

                      {bulkDrafts.length > 0 && (
                        <>
                          <div className="bulk-head">
                            <h3>{bulkDrafts.length} photos ready</h3>

                            <button
                              className="link-button"
                              onClick={() => setBulkDrafts([])}
                            >
                              CLEAR ALL
                            </button>
                          </div>

                          <div className="draft-grid">
                            {bulkDrafts.map(d => (
                              <div className="draft-card" key={d.key}>
                                <div className="draft-photo">
                                  <img src={d.image} alt="" />

                                  <button
                                    className="draft-remove"
                                    aria-label="Remove photo"
                                    onClick={() => removeDraft(d.key)}
                                  >
                                    ×
                                  </button>
                                </div>

                                <input
                                  value={d.name}
                                  onChange={e =>
                                    updateDraft(d.key, 'name', e.target.value)
                                  }
                                  placeholder="Shoe name"
                                />

                                <input
                                  type="number"
                                  min="1"
                                  value={d.price}
                                  onChange={e =>
                                    updateDraft(d.key, 'price', e.target.value)
                                  }
                                  placeholder={
                                    bulkDefaults.price
                                      ? `KSh ${bulkDefaults.price}`
                                      : 'Price (KSh)'
                                  }
                                />
                              </div>
                            ))}
                          </div>

                          <button className="dark-button" onClick={addBulk}>
                            ADD {bulkDrafts.length} TO THE SHELF +
                          </button>
                        </>
                      )}
                    </div>
                  )}

                  {/* ORDERS TAB */}
                  {activeAdminTab === 'orders' && (
                    <div className="order-list">
                      {orders.length ? (
                        orders.map(o => (
                          <div className="order-card" key={o.id}>
                            <div>
                              <b>{o.id}</b>

                              <small>
                                {o.customer.name} · {o.customer.phone}
                              </small>

                              <small>
                                {o.customer.payment} · {o.date}
                              </small>
                            </div>

                            <strong>{fmt(o.total)}</strong>
                          </div>
                        ))
                      ) : (
                        <p className="empty">No orders yet.</p>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </section>
        </div>
      )}

      {/* FLOATING WHATSAPP BUTTON */}
<a
  className="whatsapp-float"
  href={waLink("Hi STEPUP, I'd like to ask about your shoes.")}
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Chat with us on WhatsApp"
>
  <WhatsAppIcon size={30} />
  <span className="whatsapp-float-label">Chat with us</span>
</a>
      {/* LIVE CHAT */}
      {chatOpen && (
        <section className="chat-window" aria-label="Customer care chat">
          <div className="chat-head">
            <div>
              <b>STEPUP Support</b>
              <small>We're here to help</small>
            </div>

            <button aria-label="Close chat" onClick={() => setChatOpen(false)}>
              ×
            </button>
          </div>

          <div className="chat-body" ref={chatBodyRef}>
            {chatMessages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.from}`}>
                <p>{m.text}</p>

                {m.wa && (
                  <a
                    className="chat-wa"
                    href={waLink(m.wa)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Continue on WhatsApp ↗
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="chat-quick">
            {quickAnswers.map(q => (
              <button key={q.label} onClick={() => sendChat(q.label)}>
                {q.label}
              </button>
            ))}
          </div>

          <form
            className="chat-form"
            onSubmit={e => {
              e.preventDefault();
              sendChat(chatInput);
            }}
          >
            <input
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              placeholder="Type your message..."
              aria-label="Type your message"
            />
            <button type="submit">SEND</button>
          </form>
        </section>
      )}

      {/* TOAST MESSAGE */}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default App;