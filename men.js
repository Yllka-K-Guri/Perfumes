// men.js (frontend-only)
// - Cart: localStorage
// - Product DB: array in JS (replace with your real data later)

const CART_KEY = "ps_cart";

// ===================== MEN PRODUCTS =====================
const products = [
  { id: "men-invictus", name: "Invictus", type: "freshCitrus", price: 120.0, image: "images/invictus.jpg", description: "Fresh and energetic with citrus/aquatic feel." },
  { id: "men-bleu", name: "Bleu de Chanel", type: "freshCitrus", price: 150.0, image: "images/bleu%20de%20chanel.jpg", description: "Citrus + clean woods, very versatile." },
  { id: "men-1million", name: "1 Million", type: "freshCitrus", price: 125.0, image: "images/1Million.jpg", description: "Fresh-sweet opening, loud and popular." },
  { id: "men-eros", name: "Versace Eros", type: "freshCitrus", price: 130.0, image: "images/versaceEros.avif", description: "Fresh, vibrant, modern — crowd-pleaser." },
  { id: "men-invictus", name: "Armani", type: "freshCitrus", price: 140.0, image: "images/Armani.webp", description: "It has an aquatic scent with fresh tones." },
  { id: "men-bleu", name: "MrBurberry", type: "freshCitrus", price: 170.0, image: "images/mrBurberry.jpg", description: "A Citrus scent with clean woody notes." },
  { id: "men-1million", name: "Code Armani", type: "freshCitrus", price: 130.0, image: "images/codearmani.webp", description: "This armani perfume is the perfect scent to turn head with its elegant tones and prestige." },
  { id: "men-eros", name: "Fougere", type: "freshCitrus", price: 110.0, image: "images/fougere.jpg", description: "This scent is jawdropping,it makes your presence known with a strong fresh scent ." },


  { id: "men-dior-homme", name: "Dior Homme", type: "woodyEarthy", price: 145.0, image: "images/DiorHomme.webp", description: "Elegant woody scent, clean masculine." },
  { id: "men-creed", name: "Creed MAN", type: "woodyEarthy", price: 190.0, image: "images/CreedMAN.webp", description: "Premium woody profile, classy feel." },
  { id: "men-burberry-man", name: "Burberry Man", type: "woodyEarthy", price: 115.0, image: "images/burberrymann.webp", description: "Warm woods + soft spice, daily wear." },
  { id: "men-woody", name: "Woody", type: "woodyEarthy", price: 110.0, image: "images/woody.jpg", description: "Woody base, earthy and deep." },
  { id: "men-woody", name: "Woody", type: "woodyEarthy", price: 140.0, image: "images/woody.avif", description: "the core base of this perfume is woody." },
  { id: "men-woody", name: "Tom Ford Bois Morocain", type: "woodyEarthy", price: 135.0, image: "images/tomford.avif", description: "This scent is warm and spicy." },
  { id: "men-woody", name: "MrBurberry", type: "woodyEarthy", price: 65.0, image: "images/mr2Burberry.webp", description: "This is the smaller version of MrBurberry." },
  { id: "men-woody", name: "Tom Ford Neroli Portofino", type: "woodyEarthy", price: 165, image: "images/tom.png", description: "A fresh, citrus-floral scent with bright neroli and a clean Mediterranean vibe." },


  { id: "men-tomford", name: "Tom Ford", type: "spicyWarm", price: 180.0, image: "images/tomford.jpg", description: "Warm spicy luxury profile." },
  { id: "men-homme-intense", name: "Homme Intense", type: "spicyWarm", price: 140.0, image: "images/hommeintense.jpg", description: "Intense spicy, strong evening scent." },
  { id: "men-joop", name: "JOOP!", type: "spicyWarm", price: 95.0, image: "images/JOOP.jpg", description: "Sweet-spicy, very strong projection." },
  { id: "men-ysl-homme", name: "YSL Homme", type: "spicyWarm", price: 135.0, image: "images/HOMMEysl.avif", description: "Warm and seductive spicy signature." },

  { id: "men-dior", name: "Dior", type: "aromaticHerbal", price: 130.0, image: "images/dior.webp", description: "Aromatic masculine, clean and refined." },
  { id: "men-dolce", name: "Dolce Man", type: "aromaticHerbal", price: 105.0, image: "images/dolceeman.webp", description: "Aromatic clean notes, easy wear." },
  { id: "men-joop-homme", name: "Joop Homme", type: "aromaticHerbal", price: 100.0, image: "images/joophomme.webp", description: "Aromatic with sweet-herbal vibe." },
  { id: "men-bleu-man", name: "Bleu Man", type: "aromaticHerbal", price: 120.0, image: "images/bleuman.webp", description: "Fresh aromatic style, everyday choice." },
  { id: "men-dior", name: "Tom Ford Oud Wood", type: "aromaticHerbal", price: 160.0, image: "images/men's thumbnail.png", description: "A warm, smoky woody scent with oud and spices that feels rich, smooth, and luxurious." },
  { id: "men-dolce", name: "Dior Sauvage", type: "aromaticHerbal", price: 170.0, image: "images/dior-008555di_01.webp", description: "A bold, fresh-spicy scent with bergamot and amber that feels clean, powerful, and modern." },
  { id: "men-joop-homme", name: "Guilty Gucci", type: "aromaticHerbal", price: 100.0, image: "images/guiltygucci.avif", description: "A strong scent that lasts all day" },
  { id: "Bvlgari", name: "Bvlgari", type: "aromaticHerbal", price: 130.0, image: "images/bvlgariman.png", description: "A warm, spicy-leather scent with rum and amber that feels bold, masculine, and intense." }
];

// ====== Day message ======
function getDayMessage() {
  const day = new Date().getDay();
  switch (day) {
    case 1: return "Happy Monday! Fresh week, fresh scents!";
    case 2: return "Tuesday Treat! Free shipping on all orders";
    case 3: return "Midweek Special! Buy 2, get 1 free!";
    case 4: return "Thursday Thrill! 15% off all men's fragrances!";
    case 5: return "Friday Deal! Get 10% off!";
    case 6: return "Weekend Vibes! 20% off select perfumes!";
    case 0: return "Sunday Relax! Enjoy our free samples!";
    default: return "Welcome";
  }
}

function checkFreeShippingForProduct(price) {
  return Number(price) > 100 ? "Free Shipping!" : "Shipping Cost: $3.99";
}

const slogans = [
  "Smell like never before!",
  "Find your signature scent.",
  "Elegance in every drop.",
  "Style. Fragrance. You."
];

// ====== Cart helpers ======
function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}

function setCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function cartCount(cart) {
  return cart.reduce((s, it) => s + it.quantity, 0);
}

// 🔴 VETËM KËTU ËSHTË NDRYSHIMI
function addToCart(item) {
  const cart = getCart();
  const found = cart.find(x => x.id === item.id);

  if (found) found.quantity += 1;
  else cart.push({ id: item.id, name: item.name, price: Number(item.price), image: item.image, quantity: 1 });

  setCart(cart);
  renderCartCount();
  renderSideCart();

  toggleCart(true); // 👉 side cart hapet automatikisht
}

function deleteFromCartById(id) {
  const cart = getCart().filter(x => x.id !== id);
  setCart(cart);
  renderCartCount();
  renderSideCart();
}

function renderCartCount() {
  const el = document.getElementById("cart-count");
  el.textContent = cartCount(getCart());
}

// ====== Side cart ======
function toggleCart(force) {
  const cartEl = document.getElementById("side-cart");
  if (typeof force === "boolean") cartEl.classList.toggle("visible", force);
  else cartEl.classList.toggle("visible");
}

function renderSideCart() {
  const wrap = document.getElementById("cart-content");
  const checkoutWrap = document.getElementById("checkoutWrap");
  const cart = getCart();

  if (!cart.length) {
    wrap.innerHTML = `<p style="padding:10px;">Your cart is empty.</p>`;
    checkoutWrap.style.display = "none";
    return;
  }

  checkoutWrap.style.display = "block";

  wrap.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}">
      <div class="details">
        <strong>${item.name}</strong><br>
        x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}
      </div>
      <button class="delete-item" data-id="${item.id}">Delete</button>
    </div>
  `).join("");

  wrap.querySelectorAll(".delete-item").forEach(btn =>
    btn.addEventListener("click", () => deleteFromCartById(btn.dataset.id))
  );
}

// ====== Render products ======
function renderProducts() {
  const list = document.getElementById("productsList");
  list.innerHTML = products.map(p => `
    <div class="product">
      <img src="${p.image}">
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <span class="price">$${p.price.toFixed(2)}</span>
      <p>${checkFreeShippingForProduct(p.price)}</p>
      <a href="#" class="add-to-cart" data-id="${p.id}">Add to Cart</a>
    </div>
  `).join("");

  list.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      const prod = products.find(x => x.id === btn.dataset.id);
      if (prod) addToCart(prod);
    });
  });
}

// ====== CSS inject ======
function injectSideCartCssIfMissing() {
  const style = document.createElement("style");
  style.textContent = `
    .side-cart{position:fixed;right:0;top:0;width:300px;height:100%;background:#fff;
    transform:translateX(100%);transition:.3s;z-index:999;box-shadow:-2px 0 5px rgba(0,0,0,.3)}
    .side-cart.visible{transform:translateX(0)}
    .cart-item{display:flex;gap:10px;padding:10px}
    .cart-item img{width:50px;height:50px;object-fit:cover}
  `;
  document.head.appendChild(style);
}

// ====== Init ======
document.addEventListener("DOMContentLoaded", () => {
  injectSideCartCssIfMissing();
  document.getElementById("dayMessage").textContent = getDayMessage();
  document.getElementById("randomSlogan").textContent = slogans[Math.floor(Math.random() * slogans.length)];
  document.getElementById("yearNow").textContent = new Date().getFullYear();

  renderProducts();
  renderCartCount();
  renderSideCart();

  document.getElementById("cartToggle").addEventListener("click", () => toggleCart());
  document.getElementById("cartCloseBtn").addEventListener("click", () => toggleCart(false));
});
