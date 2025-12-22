// women.js (frontend-only for GitHub Pages)
// Replaces: PHP sessions, DB fetch, AJAX, theme cookie.
// Uses localStorage for cart + theme.

const CART_KEY = "ps_cart";
const THEME_KEY = "ps_theme";

const site = {
  name: "Online Shop",
  currency: "$",
  slogans: [
    "Smell like never before!",
    "Find your signature scent.",
    "Elegance in every drop.",
    "Style. Fragrance. You."
  ]
};

// ---------- Products (placeholder) ----------
// DB query in PHP: kategoria='Women' AND nenkategoria in [Floral, WarmAndSpicy, FruitScent]
// Replace these arrays with your real products later or use JSON fetch.
/* =========================
   WOMEN PRODUCTS (me foto reale nga /images)
: Floral / Warm & Spicy / Fruit
   ========================= */

const floral = [
  // FLORAL SCENT (lule, elegante, “fresh floral”)
  { id: 101, name: "Gucci (Floral Edition)", desc: "Fresh floral scent – light and elegant.", price: 115.00, img: "images/gucci.webp" },
  { id: 102, name: "Chanel Allure", desc: "Classic floral with a clean luxury vibe.", price: 135.00, img: "images/ALLURE.avif" },
  { id: 103, name: "Lancôme (Floral)", desc: "Soft floral scent – perfect for daily wear.", price: 120.00, img: "images/lancome2.jpg" },
  { id: 104, name: "Floral", desc: "Beautiful fresh floral scent.", price: 50.00, img: "images/floral.jpg" },
  { id: 105, name: "Gucci Flora", desc: "Soft and romantic, featuring notes like rose, jasmine,or lily.", price: 80.00, img: "images/floral.webp" },
  { id: 106, name: "Floral scent", desc: "Beautiful floral scent – the perfect choice for everyday.", price: 120.00, img: "images/floralscent.jpg" },
  { id: 107, name: "Rose", desc: "Thes best floral scent.", price: 70.00, img: "images/rosee.jpg" },
  { id: 108, name: "Prada", desc: "It has floral components neroli, orange blossom, jasmine.", price: 80.00, img: "images/prrada.webp" },
  { id: 109, name: "Black Tulip", desc: "An amazing floral scent.", price: 70.00, img: "images/tulip.jpg" },
  { id: 110, name: "Valentino Donna Eau De Parfum", desc: "A classic floral scent.", price: 100.00, img: "images/valentioni.jpg" },
  { id: 111, name: "Prada Ocean Luna Rossa", desc: "This is an incredible floral scent .", price: 70.00, img: "images/lunarosa.webp" },
  { id: 112, name: "Lavender Perfume", desc: "A lavender scented perfume ", price: 110.00, img: "images/lavender.webp" }
];



const warmAndSpicy = [
  // WARM & SPICY (vanilje, amber, coffee, oriental)
  { id: 201, name: "YSL Black Opium", desc: "Warm vanilla + coffee – bold and addictive.", price: 145.00, img: "images/blackopium.jpg" },
  { id: 202, name: "Tom Ford Noir", desc: "Deep warm spicy scent with amber notes.", price: 180.00, img: "images/noirtomford.avif" },
  { id: 203, name: "Kayali (Warm)", desc: "Sweet warm notes – cozy and long lasting.", price: 160.00, img: "images/Kayali.jpg" },
  { id: 205, name: "Oriental Blend", desc: "Oriental spicy vibe – rich and powerful.", price: 110.00, img: "images/oriental.webp" },
  { id: 206, name: "Burberry Goddess", desc: "It has vanilla as the main component,but also a hint of lavender", price: 100.00, img: "images/burberry goddess.webp" },
  { id: 207, name: "Tom Ford Noir", desc: "Deep warm spicy scent with amber notes.", price: 90.00, img: "images/noir.tomford.webp" },
  { id: 208, name: "Tom ford fabulous", desc: "This scent is luxirious ans strong.", price: 160.00, img: "images/fabulous.jpg" },
  { id: 209, name: "Tom Ford", desc: "Beautiful vanilla scent.", price: 110.00, img: "images/vanile.jpg" },
  
];

const fruitScent = [
  // FRUIT SCENT (cherry, sweet fruity, playful)
  { id: 301, name: "Tom Ford Lost Cherry", desc: "Sweet cherry scent – luxury fruity style.", price: 80.00, img: "images/lostcherry.jpg" },
  { id: 302, name: "Ariana Grande", desc: "Sweet fruity scent – playful and soft.", price: 95.00, img: "images/Ariana%20Grande.jpg" },
  { id: 303, name: "Yves Saint Laurent", desc: "Fruity-floral mix – clean and modern.", price: 130.00, img: "images/Yves%20Saint%20Laurent.jpg" },
  { id: 304, name: "Cherry Edition", desc: "Fruity cherry vibe – fresh & sweet.", price: 190.00, img: "images/cherry.jpg" },
  { id: 305, name: "Tom Ford peach", desc: "Tom Ford offers a sweet peach scent.", price:100.00, img: "images/tomfordpeach.jpg" },
  { id: 306, name: "Valentino Donna born in Roma coral fantasy", desc: "Main vibe: Fruity, sweet, modern", price: 130.00, img: "images/valentino2.jpg.png" },
  { id: 307, name: "Channel Chance Eau Tendre", desc: "Key notes: Grapefruit, quince, jasmine.", price: 100.00, img: "images/chanel.jpg" },
  { id: 308, name: "Ariana Grande Perfume", desc: "Perfume by Ariana Grande sweet like candy.", price: 100.00, img: "images/ariana.jpg" },
  { id: 309, name: "Jimmy Choo Eau De parfum", desc: "The scent is sweet fruity-floral.Very feminine and elegant", price: 85.00, img: "images/JIMMY CHOO.jpg" },
  { id: 310, name: "Red opium", desc: "A fruity floral scent with orange and jasmine.", price: 70.00, img: "images/opiumred.jpg" },
  { id: 311, name: "Phlur not you baby", desc: "A fruity floral scent.", price: 75.00, img: "images/PHLUR.jpg" },
  { id: 312, name: "Arome", desc: "A fruity scent perfect for the day.", price: 60.00, img: "images/aromeimg.webp" },
];





// 
floral.sort((a, b) => a.price - b.price);
warmAndSpicy.sort((a, b) => a.price - b.price);
fruitScent.sort((a, b) => a.price - b.price);

// ---------- Helpers ----------
function $(id) { return document.getElementById(id); }

function formatPrice(price) {
  return site.currency + Number(price).toFixed(2);
}

function checkFreeShippingForProduct(price) {
  return Number(price) > 50 ? "Free Shipping!" : "Shipping Cost: $3.99";
}

function shkurtoPershkrimin(desc) {
  return String(desc || "").replace(/\bEau de Parfum\b/gi, "EDP");
}

function getDailyMessage() {
  const day = new Date().getDay(); // 0 Sun..6 Sat
  switch (day) {
    case 1: return "Happy Monday! Fresh week, fresh scents!";
    case 2: return "Tuesday Treat! Free shipping on all orders!";
    case 3: return "Midweek Special! Buy 2, get 1 free!";
    case 4: return "Thursday Thrill! 15% off all men's fragrances!";
    case 5: return "Friday Deal! Get 10% off!";
    case 6: return "Weekend Vibes! 20% off select perfumes!";
    case 0: return "Sunday Relax! Enjoy free samples with your order!";
    default: return `Welcome to ${site.name}`;
  }
}

// ---------- Theme (replaces cookie theme) ----------
function getTheme() {
  return localStorage.getItem(THEME_KEY) || "light";
}

function setTheme(theme) {
  document.body.className = theme;
  localStorage.setItem(THEME_KEY, theme);
  updateThemeButton(theme);
}

function updateThemeButton(theme) {
  const btn = $("themeToggle");
  if (!btn) return;
  btn.textContent = theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode";
}

// ---------- Cart (replaces $_SESSION cart + ajax) ----------
function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}

function setCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function cartCount(cart) {
  return cart.reduce((s, it) => s + (it.quantity || 0), 0);
}

function cartTotal(cart) {
  return cart.reduce((s, it) => s + (Number(it.price) * (it.quantity || 0)), 0);
}

function addToCart(product, category) {
  const cart = getCart();
  const found = cart.find(x => x.id === product.id);
  if (found) found.quantity += 1;
  else {
    cart.push({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      image: product.img,
      category,
      quantity: 1
    });
  }
  setCart(cart);
  renderCart();
  alert(`"${product.name}" u shtua me sukses në shportë!`);
}

function removeOneFromCart(productId) {
  const cart = getCart();
  const idx = cart.findIndex(x => x.id === productId);
  if (idx === -1) return;

  if (cart[idx].quantity > 1) cart[idx].quantity -= 1;
  else cart.splice(idx, 1);

  setCart(cart);
  renderCart();
}

function resetCart() {
  setCart([]);
  renderCart();
}

// ---------- Render products ----------
function productCardHTML(p, category) {
  return `
    <div class="product">
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${shkurtoPershkrimin(p.desc)}</p>
      <span class="price">${formatPrice(p.price)}</span>
      <p>${checkFreeShippingForProduct(p.price)}</p>
      <button type="button" class="btn addBtn" data-id="${p.id}" data-cat="${category}">Add to Cart</button>
    </div>
  `;
}

function renderProductLists() {
  $("floralList").innerHTML = floral.map(p => productCardHTML(p, "floral")).join("");
  $("warmList").innerHTML = warmAndSpicy.map(p => productCardHTML(p, "warmAndSpicy")).join("");
  $("fruitList").innerHTML = fruitScent.map(p => productCardHTML(p, "fruitScent")).join("");

  document.querySelectorAll(".addBtn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      const cat = btn.dataset.cat;

      const arr = cat === "floral" ? floral : cat === "warmAndSpicy" ? warmAndSpicy : fruitScent;
      const prod = arr.find(x => x.id === id);
      if (prod) addToCart(prod, cat);
    });
  });
}

// ---------- Render cart dropdown ----------
function renderCart() {
  const cart = getCart();
  $("cartCount").textContent = String(cartCount(cart));

  const list = $("cartItemsList");
  if (!cart.length) {
    list.innerHTML = `<p>Your cart is empty</p>`;
    return;
  }

  list.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <p>${formatPrice(item.price)}</p>
        <p>Quantity: ${item.quantity}</p>
        <button type="button" class="remove-btn" title="Remove item" data-id="${item.id}">❌</button>
      </div>
    </div>
  `).join("") + `
    <div class="cart-total">Total: ${formatPrice(cartTotal(cart))}</div>
    <div class="checkout-button" style="text-align: center; margin-top: 10px;">
      <a href="cart.html" class="btn-checkout" style="padding: 10px 20px; background-color: #ff69b4; color: white; text-decoration: none; border-radius: 5px;">
        Proceed to Checkout
      </a>
    </div>
  `;

  list.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", () => removeOneFromCart(Number(btn.dataset.id)));
  });
}

// ---------- Dropdown + menu ----------
function setupUI() {
  // cart dropdown toggle
  $("cart-toggle").addEventListener("click", (e) => {
    e.preventDefault();
    $("cart-dropdown").classList.toggle("show");
  });

  // reset cart
  $("resetCartBtn").addEventListener("click", () => {
    resetCart();
    // optional: scroll to top like PHP location hash
    location.hash = "#top";
  });

  // theme toggle
  $("themeToggle").addEventListener("click", (e) => {
    e.preventDefault();
    const current = getTheme();
    setTheme(current === "light" ? "dark" : "light");
  });

  // menu: start hidden + slideDown-ish
  const menu = $("menu");
  menu.style.display = "none";
  $("menuBtn").addEventListener("mouseenter", () => {
    menu.style.display = "block";
  });
}

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", () => {
  // site meta
  $("siteName").textContent = site.name;
  $("siteNameFooter").textContent = site.name;
  $("yearNow").textContent = String(new Date().getFullYear());

  // welcome section
  $("dailyMessage").textContent = getDailyMessage();
  $("randomSlogan").textContent = site.slogans[Math.floor(Math.random() * site.slogans.length)];

  // theme
  const initialTheme = getTheme();
  setTheme(initialTheme);

  // render
  renderProductLists();
  renderCart();
  setupUI();
});
