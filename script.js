const WHATSAPP = "213551837779";

const PRODUCTS = [
  { brand: "Zara", name: "Hypnotic Vanilla", dupe: "Dupe de Dior Hypnotic Poison", price: "900 DA", oldPrice: "18,000 DA", discount: "-95%", badge: "🔥 Best Seller", badgeType: "bestseller", rating: "4.9", reviews: 234, img: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80", category: "femme" },
  { brand: "Zara", name: "Iconic Crush", dupe: "Dupe de YSL Libre", price: "850 DA", oldPrice: "16,000 DA", discount: "-95%", badge: "✨ Nouveau", badgeType: "new", rating: "4.8", reviews: 156, img: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80", category: "femme" },
  { brand: "Zara", name: "Woman In White", dupe: "Dupe de Narciso Rodriguez Pure Musc", price: "800 DA", oldPrice: "15,000 DA", discount: "-95%", badge: "✨ Nouveau", badgeType: "new", rating: "4.6", reviews: 67, img: "https://images.unsplash.com/photo-1594035910387-fea081ae7aec?w=600&q=80", category: "femme" },
  { brand: "Zara", name: "Gardenia", dupe: "Dupe de Chanel Coco Mademoiselle", price: "900 DA", oldPrice: "17,000 DA", discount: "-95%", badge: "🔥 Best Seller", badgeType: "bestseller", rating: "4.9", reviews: 312, img: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600&q=80", category: "femme" },
  { brand: "Zara", name: "Rose Gourmand", dupe: "Dupe de Lancôme La Vie Est Belle", price: "850 DA", oldPrice: "16,500 DA", discount: "-95%", badge: "-20%", badgeType: "sale", rating: "4.7", reviews: 189, img: "https://images.unsplash.com/photo-1585386959702-51b421930cca?w=600&q=80", category: "femme" },
  { brand: "Zara", name: "Applejuice", dupe: "Dupe de Chanel Chance Eau Tendre", price: "800 DA", oldPrice: "15,500 DA", discount: "-95%", badge: "🔥 Best Seller", badgeType: "bestseller", rating: "4.8", reviews: 278, img: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=600&q=80", category: "femme" },
  { brand: "Zara", name: "Fleur Vanille", dupe: "Dupe de Thierry Mugler Angel", price: "900 DA", oldPrice: "18,000 DA", discount: "-95%", badge: "✨ Nouveau", badgeType: "new", rating: "4.5", reviews: 94, img: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=600&q=80", category: "femme" },
  { brand: "Zara", name: "Orchid", dupe: "Dupe de Tom Ford Black Orchid", price: "1,100 DA", oldPrice: "22,000 DA", discount: "-95%", badge: "🔥 Best Seller", badgeType: "bestseller", rating: "4.9", reviews: 421, img: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600&q=80", category: "femme" },
  { brand: "Zara", name: "Sunrise On The Red Sand Dunes", dupe: "Dupe de Baccarat Rouge 540", price: "1,300 DA", oldPrice: "28,000 DA", discount: "-95%", badge: "🔥 Best Seller", badgeType: "bestseller", rating: "5.0", reviews: 512, img: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=600&q=80", category: "femme" },
  { brand: "Zara", name: "Amalfi Sunray", dupe: "Dupe de Dolce & Gabbana Light Blue", price: "850 DA", oldPrice: "16,000 DA", discount: "-95%", badge: "-15%", badgeType: "sale", rating: "4.7", reviews: 145, img: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=600&q=80", category: "femme" },
  { brand: "Zara", name: "Violet Vibes", dupe: "Dupe de Prada Candy", price: "800 DA", oldPrice: "15,000 DA", discount: "-95%", badge: "✨ Nouveau", badgeType: "new", rating: "4.6", reviews: 78, img: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&q=80", category: "femme" },
  { brand: "Zara", name: "Tuberose", dupe: "Dupe de Dior J'adore", price: "950 DA", oldPrice: "19,000 DA", discount: "-95%", badge: "🔥 Best Seller", badgeType: "bestseller", rating: "4.8", reviews: 267, img: "https://images.unsplash.com/photo-1519669011783-4eaa95fa1b7d?w=600&q=80", category: "femme" },
  { brand: "Zara", name: "Vibrant Leather", dupe: "Dupe de Tom Ford Oud Wood", price: "1,100 DA", oldPrice: "22,000 DA", discount: "-95%", badge: "🔥 Best Seller", badgeType: "bestseller", rating: "4.9", reviews: 312, img: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&q=80", category: "homme" },
  { brand: "Zara", name: "Seoul Man", dupe: "Dupe de Dior Sauvage", price: "1,000 DA", oldPrice: "20,000 DA", discount: "-95%", badge: "🔥 Best Seller", badgeType: "bestseller", rating: "4.9", reviews: 389, img: "https://images.unsplash.com/photo-1594035910387-fea081ae7aec?w=600&q=80", category: "homme" },
  { brand: "Zara", name: "Rich Warm Addictive", dupe: "Dupe de Tom Ford Tobacco Vanille", price: "1,200 DA", oldPrice: "24,000 DA", discount: "-95%", badge: "-20%", badgeType: "sale", rating: "4.8", reviews: 234, img: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600&q=80", category: "homme" },
  { brand: "Zara", name: "Tobacco Collection Rich Warm", dupe: "Dupe de YSL La Nuit de L'Homme", price: "1,100 DA", oldPrice: "21,000 DA", discount: "-95%", badge: "✨ Nouveau", badgeType: "new", rating: "4.7", reviews: 156, img: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600&q=80", category: "homme" },
  { brand: "Zara", name: "Man Gold", dupe: "Dupe de Paco Rabanne 1 Million", price: "950 DA", oldPrice: "19,000 DA", discount: "-95%", badge: "🔥 Best Seller", badgeType: "bestseller", rating: "4.8", reviews: 298, img: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=600&q=80", category: "homme" },
  { brand: "Zara", name: "Night Pour Homme", dupe: "Dupe de Versace Eros", price: "900 DA", oldPrice: "18,000 DA", discount: "-95%", badge: "✨ Nouveau", badgeType: "new", rating: "4.6", reviews: 123, img: "https://images.unsplash.com/photo-1585386959702-51b421930cca?w=600&q=80", category: "homme" },
  { brand: "Zara", name: "Drift", dupe: "Dupe de Acqua di Giò", price: "850 DA", oldPrice: "17,000 DA", discount: "-95%", badge: "-15%", badgeType: "sale", rating: "4.7", reviews: 178, img: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=600&q=80", category: "homme" },
  { brand: "Zara", name: "8.0", dupe: "Dupe de Bleu de Chanel", price: "1,000 DA", oldPrice: "20,000 DA", discount: "-95%", badge: "🔥 Best Seller", badgeType: "bestseller", rating: "4.9", reviews: 345, img: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=600&q=80", category: "homme" },
  { brand: "Zara", name: "Golden Decade", dupe: "Dupe de Tom Ford Tobacco Vanille", price: "1,200 DA", oldPrice: "24,000 DA", discount: "-95%", badge: "-20%", badgeType: "sale", rating: "4.7", reviews: 89, img: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600&q=80", category: "unisexe" },
  { brand: "Zara", name: "Red Temptation", dupe: "Dupe de Baccarat Rouge 540", price: "1,300 DA", oldPrice: "28,000 DA", discount: "-95%", badge: "🔥 Best Seller", badgeType: "bestseller", rating: "5.0", reviews: 421, img: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=600&q=80", category: "unisexe" },
  { brand: "Zara", name: "Ebony Wood", dupe: "Dupe de Santal 33 Le Labo", price: "1,100 DA", oldPrice: "22,000 DA", discount: "-95%", badge: "🔥 Best Seller", badgeType: "bestseller", rating: "4.8", reviews: 267, img: "https://images.unsplash.com/photo-1594035910387-fea081ae7aec?w=600&q=80", category: "unisexe" },
  { brand: "Zara", name: "Woods", dupe: "Dupe de Maison Francis Kurkdjian", price: "1,200 DA", oldPrice: "23,000 DA", discount: "-95%", badge: "✨ Nouveau", badgeType: "new", rating: "4.7", reviews: 134, img: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&q=80", category: "unisexe" },
  { brand: "Zara", name: "Vanilla", dupe: "Dupe de Tom Ford Vanilla Sex", price: "950 DA", oldPrice: "19,000 DA", discount: "-95%", badge: "-15%", badgeType: "sale", rating: "4.6", reviews: 98, img: "https://images.unsplash.com/photo-1585386959702-51b421930cca?w=600&q=80", category: "unisexe" },
  { brand: "Zara", name: "Cashmere", dupe: "Dupe de Byredo Gypsy Water", price: "1,100 DA", oldPrice: "21,000 DA", discount: "-95%", badge: "✨ Nouveau", badgeType: "new", rating: "4.8", reviews: 176, img: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600&q=80", category: "unisexe" }
];

function renderProducts(containerId, category) {
  const grid = document.getElementById(containerId);
  if (!grid) return;
  const filtered = category === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === category);
  filtered.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-badge ${p.badgeType}">${p.badge}</div>
      <img src="${p.img}" alt="${p.name}" class="product-img" loading="lazy" onerror="this.style.display='none'">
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
}

renderProducts("products-grid", "all");
renderProducts("femme-grid", "femme");
renderProducts("homme-grid", "homme");
renderProducts("unisexe-grid", "unisexe");

function order(brand, name, price) {
  const msg = `Bonjour Mariposa 🦋\nJe souhaite commander:\n• ${brand} - ${name}\n• Prix: ${price}\n\nMerci!`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
}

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

  function changeSlide(dir) { goToSlide(currentSlide + dir); }
  setInterval(() => changeSlide(1), 5000);
}

function toggleMenu() {
  const menu = document.getElementById('sideMenu');
  const overlay = document.getElementById('menuOverlay');
  if (menu) menu.classList.toggle('active');
  if (overlay) overlay.classList.toggle('active');
}

function sendWhatsApp(e) {
  e.preventDefault();
  const name = document.getElementById('contactName').value;
  const phone = document.getElementById('contactPhone').value;
  const message = document.getElementById('contactMessage').value;
  const msg = `Bonjour Mariposa 🦋\nNom: ${name}\nTéléphone: ${phone}\nMessage: ${message}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
}

const qrUrl = window.location.href;
const qrApi = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrUrl)}`;
const qrContainer = document.getElementById("qr-code");
if (qrContainer) qrContainer.innerHTML = `<img src="${qrApi}" alt="QR Code">`;
