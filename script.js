const WHATSAPP = "213551837779";

const PRODUCTS = [
  {
    brand: "Zara",
    name: "Hypnotic Vanilla",
    dupe: "Dupe de Dior Hypnotic Poison",
    price: "900 DA",
    oldPrice: "18,000 DA",
    discount: "-95%",
    badge: "🔥 Best Seller",
    badgeType: "bestseller",
    rating: "4.9",
    reviews: 234,
    img: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80",
    category: "femme"
  },
  {
    brand: "Zara",
    name: "Iconic Crush",
    dupe: "Dupe de YSL Libre",
    price: "850 DA",
    oldPrice: "16,000 DA",
    discount: "-95%",
    badge: "✨ Nouveau",
    badgeType: "new",
    rating: "4.8",
    reviews: 156,
    img: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80",
    category: "femme"
  },
  {
    brand: "Zara",
    name: "Vibrant Leather",
    dupe: "Dupe de Tom Ford Oud Wood",
    price: "1,100 DA",
    oldPrice: "22,000 DA",
    discount: "-95%",
    badge: "🔥 Best Seller",
    badgeType: "bestseller",
    rating: "4.9",
    reviews: 312,
    img: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&q=80",
    category: "homme"
  },
  {
    brand: "Zara",
    name: "Golden Decade",
    dupe: "Dupe de Tom Ford Tobacco Vanille",
    price: "1,200 DA",
    oldPrice: "24,000 DA",
    discount: "-95%",
    badge: "-20%",
    badgeType: "sale",
    rating: "4.7",
    reviews: 89,
    img: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600&q=80",
    category: "unisexe"
  },
  {
    brand: "Zara",
    name: "Red Temptation",
    dupe: "Dupe de Baccarat Rouge 540",
    price: "1,300 DA",
    oldPrice: "28,000 DA",
    discount: "-95%",
    badge: "🔥 Best Seller",
    badgeType: "bestseller",
    rating: "5.0",
    reviews: 421,
    img: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=600&q=80",
    category: "unisexe"
  },
  {
    brand: "Zara",
    name: "Woman In White",
    dupe: "Dupe de Narciso Rodriguez Pure Musc",
    price: "800 DA",
    oldPrice: "15,000 DA",
    discount: "-95%",
    badge: "✨ Nouveau",
    badgeType: "new",
    rating: "4.6",
    reviews: 67,
    img: "https://images.unsplash.com/photo-1594035910387-fea081ae7aec?w=600&q=80",
    category: "femme"
  }
];

const grid = document.getElementById("products-grid");

// دالة لإنشاء SVG placeholder أنيق
function createPlaceholder(name, brand) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#f4c2c2"/>
          <stop offset="100%" style="stop-color:#d4a574"/>
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill="url(#bg)"/>
      <text x="200" y="180" font-family="Georgia, serif" font-size="60" fill="#2d1b2e" text-anchor="middle" font-weight="bold">🦋</text>
      <text x="200" y="240" font-family="Georgia, serif" font-size="24" fill="#2d1b2e" text-anchor="middle">${brand}</text>
      <text x="200" y="280" font-family="Georgia, serif" font-size="18" fill="#2d1b2e" text-anchor="middle" opacity="0.7">${name}</text>
    </svg>
  `;
  return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
}

PRODUCTS.forEach(p => {
  const card = document.createElement("div");
  card.className = "product-card";
  
  // نبدأ بـ placeholder، ونحاول Unsplash
  const placeholderSrc = createPlaceholder(p.name, p.brand);
  
  card.innerHTML = `
    <div class="product-badge ${p.badgeType}">${p.badge}</div>
    <img src="${p.img}" alt="${p.name}" class="product-img" loading="lazy" 
         onerror="this.src='${placeholderSrc}'">
    <div class="product-info">
      <div class="product-brand">${p.brand}</div>
      <h3 class="product-name">${p.name}</h3>
      <div class="product-dupe">${p.dupe}</div>
      <div class="product-rating">
        <span class="stars">★★★★★</span>
        <span class="rating-count">${p.rating} (${p.reviews} avis)</span>
      </div>
      <div class="product-price-row">
        <span class="product-price">${p.price}</span>
        <span class="product-old-price">${p.oldPrice}</span>
        <span class="product-discount">${p.discount}</span>
      </div>
      <button class="btn-order" onclick="order('${p.brand}', '${p.name}', '${p.price}')">🛒 Commander</button>
    </div>
  `;
  grid.appendChild(card);
});

function order(brand, name, price) {
  const msg = `Bonjour Mariposa 🦋\nJe souhaite commander:\n• ${brand} - ${name}\n• Prix: ${price}\n\nMerci!`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
}

// Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dotsContainer = document.getElementById('sliderDots');

if (slides.length > 0 && dotsContainer) {
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  });

  function goToSlide(n) {
    slides[currentSlide].classList.remove('active');
    dotsContainer.children[currentSlide].classList.remove('active');
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dotsContainer.children[currentSlide].classList.add('active');
  }

  function changeSlide(dir) {
    goToSlide(currentSlide + dir);
  }

  setInterval(() => changeSlide(1), 5000);
}

// Menu
function toggleMenu() {
  const menu = document.getElementById('sideMenu');
  const overlay = document.getElementById('menuOverlay');
  if (menu) menu.classList.toggle('active');
  if (overlay) overlay.classList.toggle('active');
}

// Contact Form
function sendWhatsApp(e) {
  e.preventDefault();
  const name = document.getElementById('contactName').value;
  const phone = document.getElementById('contactPhone').value;
  const message = document.getElementById('contactMessage').value;
  const msg = `Bonjour Mariposa 🦋\nNom: ${name}\nTéléphone: ${phone}\nMessage: ${message}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
}

// QR Code
const qrUrl = window.location.href;
const qrApi = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrUrl)}`;
const qrContainer = document.getElementById("qr-code");
if (qrContainer) {
  qrContainer.innerHTML = `<img src="${qrApi}" alt="QR Code">`;
}
