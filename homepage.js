// homepage.js

// - Search në faqe (filter cards)
// - Add to cart (localStorage)
// - Login/logout i thjeshtë (localStorage)

const AUTH_KEY = "ps_logged_in";
const CART_KEY = "ps_cart";

// Nëse don me e detyru login në homepage, bëje true:
const REQUIRE_LOGIN_FOR_HOMEPAGE = false;

// ---- DATA (nga PHP variables) ----
const data = {
  brandName: "Aromé",
  byline: "The best perfume seller",
  

  socialLinks: [
    { url: "https://www.linkedin.com/", icon: "fa-brands fa-linkedin-in" },
    { url: "https://x.com/?lang=en", icon: "fa-brands fa-twitter" },
    { url: "https://www.pinterest.com/", icon: "fa-brands fa-pinterest-p" }, // (u ndryshua në PHP)
    { url: "https://www.google.co.uk/", icon: "fa-brands fa-google" },
    { url: "https://www.wifimap.io/", icon: "fa-solid fa-wifi fa-rotate-90" }
  ],

  navItems: [
    { label: "HOMEPAGE", href: "homepage.html", className: "link 1" },
    { label: "WOMEN", href: "women.html", className: "link 4" },
    { label: "MEN", href: "men.html", className: "link 4" },
    { label: "GALLERY", href: "gallery.html", className: "link 5" },
    { label: "ABOUT US", href: "aboutus.html", className: "link 7" },
    { label: "CONTACT", href: "contactus.html", className: "link 8" }
  ],

  heroImage: { src: "images/img_0107.jpg", alt: "Aromé" },
  mainTitle: `"Unveiling Elegance, One Scent at a Time."`,
  // e lë si HTML (ka <u>)
  descriptionHtml: `At <u>Aromé</u>, we take pride in being recognized as the best-selling perfume company,
    setting the standard for luxury and excellence in the fragrance industry.
    Our meticulously crafted perfumes are a harmonious blend of rare ingredients,
    timeless artistry, and innovative design. Loved by customers worldwide, our
    fragrances transcend trends, offering unique, captivating scents that leave an unforgettable
    impression. Whether it's a signature scent for daily elegance or a bold aroma for special occasions,
    our collection caters to every taste, making us the ultimate destination for those seeking the finest in perfumery.
    Experience why we are the top choice for fragrance enthusiasts everywhere.`,

  

  topPerfumes: {
    "Dior Sauvage": 1500,
    "Chanel No. 5": 1350,
    "Tom Ford Black Orchid": 1200,
    "Prada Luna Rossa": 980,
    "YSL La Nuit de l'Homme": 860
  },

  leastUsedPerfumes: {
    "Calvin Klein CK One": 200,
    "Nautica Voyage": 250,
    "Davidoff Cool Water": 300,
    "Azzaro Chrome": 350,
    "Jaguar Classic Black": 480 
  },

  fragrancesTitle: { text: "Some Of Our Fragrances", style: "font-style: italic; color: #eacaca;" },

  perfumes: [
  { name: "Gucci Flora", desc: "Soft with beautiful and romantic, featuring notes like rose, jasmine,or lily.", image: "images/floral.webp", price: 89.99 },
  { name: "Chanel Allure Home", desc: "Warm and sensual with hints of amber, vanilla, and exotic spices.", image: "images/ALLURE.avif", price: 120.00 },
  { name: "Tom Ford Noir De Noir", desc: "Warm, earthy, and grounding scents like sandalwood, cedar, and vetiver.", image: "images/noir tomford.avif", price: 180.50 },
  { name: "YSL Libre", desc: "Modern luxury fragrance with lavender, orange blossom and vanilla.", image: "images/Yves Saint Laurent.jpg", price: 135.00 },
  
],


  galleryLink: { href: "gallery.html", text: "View Our Gallery ..." },

  testimonialsTitle: { text: "What Our Clients Say", style: "font-style: italic; color: #eacaca;" },
  testimonials: [
    { name: "Sarah L", quote: "I’ve been a loyal customer for years, and this company never disappoints! Their fragrances are luxurious, long-lasting, and always receive compliments. Simply the best in the industry!" },
    { name: "James T", quote: "Every perfume I’ve purchased is a masterpiece. The quality, packaging, and unique scents make it clear why they’re a best seller. I wouldn’t go anywhere else for my fragrances!" },
    { name: "Elena R", quote: "From the moment you open the bottle, you can tell this company puts their heart into their craft. The scents are sophisticated, memorable, and worth every penny. Truly exceptional!" }
  ],

  tweets: [
    "🧴 Unveil the essence of elegance ✨. Try our newest fragrance, Velvet Bloom, and let your presence linger long after you've left the room. 🌹 <i>#LuxuryPerfume #FragranceLovers</i>",
    "🧴 Spray happiness, one spritz at a time. 💕 Discover the secret behind our best-seller, Golden Whisper. It's more than a perfume—it's a mood.<i> #FragranceGoals #BestSeller</i>",
    "🧴 Hello, winter! ❄️ Cozy up with our new limited-edition Winter Mist, a blend of vanilla, amber, and warm spices. Perfect for those frosty evenings. <i>#SeasonalFragrance #PerfumeLove</i>",
    "🧴 Every bottle tells a story. 🌿 Our fragrances are crafted with passion and sustainability in mind. Here's a sneak peek behind the creation of Eau Lumière. 🌍✨ <i>#SustainableLuxury #PerfumeJourney</i>",
    "🧴 Every day is an opportunity to reinvent yourself. Start with your signature scent. 🌟✨ <i>#NewBeginnings #SignatureFragrance</i>"
  ],

  collaborations: [
    { name: "Tom Ford", url: "https://www.tomfordbeauty.com/contact-us" },
    
    { name: "Ari Fragrance", url: "https://arianagrandefragrances.com/" },
    { name: "Chanel", url: "https://www.chanel.com/us/fragrance/" },
    { name: "Cologne", url: "https://www.yslbeautyus.com/fragrance/mens-fragrances/" },
    { name: "Dior", url: "https://www.dior.com/en_us" },
    { name: "Prada", url: "https://www.prada-beauty.com/fragrance/" }
  ],

  blogPosts: [
    { title: "Floral Fragrance", author: "Eneida", date: "Friday, 6th December 2024", content: "Introducing Our New Floral Fragrance Collection! 🌸 Immerse yourself in a garden of elegance with our latest arrivals... 🌼✨..." },
    { title: "New Luxury Fragrances", author: "Fiorentina", date: "Thursday, 21st November 2024", content: "✨ Unveil the Art of Sophistication with Our New Luxury Fragrance Collection! ✨ Indulge in the pinnacle of elegance..." }
  ],

  tel: "+383 49 001 001",
  email: "info@arome.com",
  main_address_html: "<span>Main address:</span>",
  qytetet: ["Prizren", "Peje", "Tirane"],
  socialsNames: ["Facebook", "Twitter", "Instagram", "LinkedIn"].map(s => s + " 🔗"),

  ekipi: [
    { emri: "Elsa Krasniqi", pozita: "CEO" },
    { emri: "Hajrije Guri", pozita: "Marketing Director" },
    { emri: "Leonora Berisha ", pozita: "Product Manager" },
    { emri: "Yllka Guri", pozita: "Section1 Manager" },
    { emri: "Era Berisha", pozita: "Section2 Manager" }
  ]
};

// ---- helpers ----
const $ = (id) => document.getElementById(id);

function formatEUR(n) {
  const num = Number(n) || 0;
  return `€${num.toFixed(2)}`;
}

function safeText(str) {
  return String(str ?? "");
}

function slugify(str) {
  return safeText(str).toLowerCase().trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

// ---- Auth UI ----
function isLoggedIn() {
  return localStorage.getItem(AUTH_KEY) === "true";
}

function setupAuthButton() {
  const btn = $("authBtn");
  if (!btn) return;

  const update = () => {
    btn.textContent = isLoggedIn() ? "Logout" : "Login";
  };

  btn.addEventListener("click", () => {
    if (isLoggedIn()) {
      localStorage.setItem(AUTH_KEY, "false");
      localStorage.removeItem("ps_user");
      update();
    } else {
      window.location.href = "login.html";
    }
  });

  update();
}

function authGuard() {
  if (!REQUIRE_LOGIN_FOR_HOMEPAGE) return;
  if (!isLoggedIn()) window.location.replace("login.html");
}

// ---- Cart ----
function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}
function setCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}
function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((s, it) => s + (it.qty || 0), 0);
  const el = $("cartCount");
  if (el) el.textContent = String(count);
}
function addToCart(product) {
  const cart = getCart();
  const id = product.id;
  const found = cart.find(x => x.id === id);
  if (found) found.qty += 1;
  else cart.push({ id, name: product.name, price: product.price, image: product.image, qty: 1 });
  setCart(cart);
  updateCartCount();
  const cartIcon = document.querySelector(".cart-link");
cartIcon.classList.add("cart-bounce");
setTimeout(() => cartIcon.classList.remove("cart-bounce"), 350);


}

// ---- Renderers ----
function renderHeader() {
  $("brandName").textContent = data.brandName;
  $("byline").textContent = data.byline;

  // nav
  const nav = $("navList");
  nav.innerHTML = "";
  data.navItems.forEach(item => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = item.href;
    a.className = item.className || "";
    a.textContent = item.label;
    li.appendChild(a);
    nav.appendChild(li);
  });

  // socials
  const socials = $("socials");
  socials.innerHTML = "";
  data.socialLinks.forEach(s => {
    const a = document.createElement("a");
    a.href = s.url;
    a.target = "_blank";
    a.rel = "noopener";
    a.innerHTML = `<i class="${s.icon}"></i>`;
    socials.appendChild(a);
  });
}

function renderSearch() {
  const input = $("searchInput");
  input.placeholder = data.searchPlaceholder;

  const form = $("searchForm");
  const reset = $("searchReset");

  const apply = (q) => {
    const query = safeText(q).trim().toLowerCase();
    const filtered = data.perfumes.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.desc.toLowerCase().includes(query)
    );
    renderPerfumeCards(filtered);

    const info = $("searchInfo");
    info.textContent = query
      ? `Results for "${q}" (${filtered.length})`
      : `Showing all fragrances (${data.perfumes.length})`;
      
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    apply(input.value);
  });

  reset.addEventListener("click", () => {
    input.value = "";
    apply("");
  });

  // initial
  apply("");
}

function renderHero() {
  const title = $("mainTitle");
  if (title) title.textContent = data.mainTitle;

  const desc = $("description");
  if (desc) desc.innerHTML = data.descriptionHtml;

  const img = $("heroImage");
  if (img) {
    img.src = data.heroImage.src;
    img.alt = data.heroImage.alt;
  }

  const video = $("videoLink");
  if (video) video.href = data.videoLink;

  const more = $("moreLink");
  if (more) {
    more.href = data.moreLink.href;
    more.textContent = data.moreLink.text;
  }
}


function renderKeyValueList(obj) {
  const wrap = document.createElement("div");
  wrap.className = "kv-list";
  Object.entries(obj).forEach(([k, v]) => {
    const row = document.createElement("div");
    row.className = "kv-row";
    row.innerHTML = `<span class="kv-key">${safeText(k)}</span><span class="kv-val">${safeText(v)}</span>`;
    wrap.appendChild(row);
  });
  return wrap;
}

function renderStats() {
  const top = $("topPerfumes");
  top.innerHTML = "";
  top.appendChild(renderKeyValueList(data.topPerfumes));

  const least = $("leastPerfumes");
  least.innerHTML = "";
  least.appendChild(renderKeyValueList(data.leastUsedPerfumes));
}

function renderPerfumeCards(perfumes) {
  const wrap = $("perfumeCards");
  wrap.innerHTML = "";

  perfumes.forEach(p => {
    const id = slugify(p.name);

    const card = document.createElement("article");
    card.className = "perfume-card";
    card.innerHTML = `
      <img class="perfume-img" src="${p.image}" alt="${safeText(p.name)}" />
      <div class="perfume-body">
        <h3 class="perfume-name">${safeText(p.name)}</h3>
        <p class="perfume-desc">${safeText(p.desc)}</p>
        <div class="perfume-bottom">
          <strong class="perfume-price">${formatEUR(p.price)}</strong>
          <button class="add-cart-btn" data-id="${id}">Add to cart</button>
        </div>
      </div>
    `;
    wrap.appendChild(card);

    card.querySelector(".add-cart-btn").addEventListener("click", () => {
      addToCart({ id, name: p.name, price: p.price, image: p.image });
    });
  });

  // title + style
  const t = $("fragrancesTitle");
  t.textContent = data.fragrancesTitle.text;
  t.setAttribute("style", data.fragrancesTitle.style);

  // gallery link
  const gl = $("galleryLink");
  gl.href = data.galleryLink.href;
  gl.textContent = data.galleryLink.text;
}

function renderTestimonials() {
  const title = $("testimonialsTitle");
  title.textContent = data.testimonialsTitle.text;
  title.setAttribute("style", data.testimonialsTitle.style);

  const wrap = $("testimonialsList");
  wrap.innerHTML = "";

  data.testimonials.forEach(t => {
    const card = document.createElement("div");
    card.className = "testimonial";
    card.innerHTML = `
      <p class="quote">“${safeText(t.quote)}”</p>
      <p class="name">— ${safeText(t.name)}</p>
    `;
    wrap.appendChild(card);
  });
}

function renderTweets() {
  const ul = $("tweetsList");
  ul.innerHTML = "";
  data.tweets.forEach(t => {
    const li = document.createElement("li");
    li.className = "tweet";
    // tweets have <i> tags - keep as HTML
    li.innerHTML = t;
    ul.appendChild(li);
  });
}

function renderCollaborations() {
  const wrap = $("collabsList");
  wrap.innerHTML = "";
  data.collaborations.forEach(c => {
    const a = document.createElement("a");
    a.href = c.url;
    a.target = "_blank";
    a.rel = "noopener";
    a.className = "collab";
    a.textContent = c.name;
    wrap.appendChild(a);
  });
}

function renderBlog() {
  const wrap = $("blogList");
  wrap.innerHTML = "";
  data.blogPosts.forEach(p => {
    const card = document.createElement("article");
    card.className = "blog-post";
    card.innerHTML = `
      <h3>${safeText(p.title)}</h3>
      <p class="meta">By ${safeText(p.author)} • ${safeText(p.date)}</p>
      <p class="content">${safeText(p.content)}</p>
    `;
    wrap.appendChild(card);
  });
}

function renderContactTeam() {
  const tel = $("telLink");
  tel.textContent = data.tel;
  tel.href = `tel:${data.tel.replace(/\s+/g, "")}`;

  const email = $("emailLink");
  email.textContent = data.email;
  email.href = `mailto:${data.email}`;

  $("mainAddress").innerHTML = data.main_address_html;

  $("cities").textContent = data.qytetet.join(", ");
  $("socialNames").textContent = data.socialsNames.join(", ");

  const team = $("teamList");
  team.innerHTML = "";
  data.ekipi.forEach(m => {
    const row = document.createElement("div");
    row.className = "team-member";
    row.innerHTML = `<strong>${safeText(m.emri)}</strong> — <span>${safeText(m.pozita)}</span>`;
    team.appendChild(row);
  });
}

function renderFooter() {
  $("copyright").textContent =
    `© ${new Date().getFullYear()} ${data.brandName}. All Rights Reserved.`;
}

// ---- init ----
document.addEventListener("DOMContentLoaded", () => {
  authGuard();
  setupAuthButton();

  renderHeader();
  renderHero();
  renderStats();
  renderTestimonials();
  renderTweets();
  renderCollaborations();
  renderBlog();
  renderContactTeam();
  renderFooter();

  renderPerfumeCards(data.perfumes);
  renderSearch();

  updateCartCount();
  
});
