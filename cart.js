// cart.js
const CART_KEY = "ps_cart";
const AUTH_KEY = "ps_logged_in";

const fmt = (n) => `€${Number(n).toFixed(2)}`;

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}
function setCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function calc(cart) {
  const items = cart.reduce((s, it) => s + (it.qty || 0), 0);
  const subtotal = cart.reduce((s, it) => s + (Number(it.price) * Number(it.qty || 0)), 0);
  const shipping = subtotal > 0 ? 0 : 0; // ndrysho si don
  const total = subtotal + shipping;
  return { items, subtotal, shipping, total };
}

function render() {
  const cart = getCart();
  const wrap = document.getElementById("cartItems");
  const empty = document.getElementById("empty");

  if (!wrap || !empty) return;

  wrap.innerHTML = "";
  empty.hidden = cart.length !== 0;

  for (const item of cart) {
    const row = document.createElement("div");
    row.className = "item";

    const safeName = item.name ?? "Item";
    const safePrice = Number(item.price || 0);
    const safeQty = Number(item.qty || 1);
    const safeImg = item.image;

    row.innerHTML = `
      <div class="thumb">
        ${safeImg ? `<img src="${safeImg}" alt="">` : `No image`}
      </div>
      <div class="meta">
        <h3>${safeName}</h3>
        <small>${fmt(safePrice)} / item</small>
      </div>
      <div class="controls">
        <div class="qty">
          <button data-act="dec" data-id="${item.id}">-</button>
          <strong>${safeQty}</strong>
          <button data-act="inc" data-id="${item.id}">+</button>
        </div>
        <button class="remove" data-act="rm" data-id="${item.id}">Remove</button>
        <strong>${fmt(safePrice * safeQty)}</strong>
      </div>
    `;
    wrap.appendChild(row);
  }

  const s = calc(cart);
  document.getElementById("sumItems").textContent = s.items;
  document.getElementById("sumSubtotal").textContent = fmt(s.subtotal);
  document.getElementById("sumShip").textContent = fmt(s.shipping);
  document.getElementById("sumTotal").textContent = fmt(s.total);
}

function updateQty(id, delta) {
  const cart = getCart();
  const idx = cart.findIndex((x) => String(x.id) === String(id));
  if (idx === -1) return;

  cart[idx].qty = Number(cart[idx].qty || 1) + delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);

  setCart(cart);
  render();
}

function removeItem(id) {
  const cart = getCart().filter((x) => String(x.id) !== String(id));
  setCart(cart);
  render();
}

document.addEventListener("DOMContentLoaded", () => {
  const isLogged = localStorage.getItem(AUTH_KEY) === "true";

  const logoutBtn = document.getElementById("logoutBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const clearBtn = document.getElementById("clearBtn");

  // ✅ Mos e bëj redirect automatikisht te login kur hapet Cart
  // Vetëm checkout kërkon login.

  if (logoutBtn) {
    if (!isLogged) {
      logoutBtn.textContent = "Login";
      logoutBtn.addEventListener("click", () => {
        window.location.href = "login.html";
      });
    } else {
      logoutBtn.textContent = "Logout";
      logoutBtn.addEventListener("click", () => {
        localStorage.setItem(AUTH_KEY, "false");
        localStorage.removeItem("ps_user");
        window.location.replace("login.html");
      });
    }
  }

  if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    const cart = getCart();
    const isLoggedNow = localStorage.getItem(AUTH_KEY) === "true";

    // 🛒 Cart bosh
    if (!cart.length) {
      alert("🛒 Shporta është bosh.");
      return;
    }

    // 🔐 Jo login
    if (!isLoggedNow) {
      alert("Ju lutem kyçuni (login) për të vazhduar checkout.");
      window.location.href = "login.html";
      return;
    }

    // ✅ Login + ka produkte → shfaq zgjedhjen e pagesës
    document.getElementById("paymentModal").hidden = false;
  });
}



  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      setCart([]);
      render();
    });
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-act]");
    if (!btn) return;

    const act = btn.getAttribute("data-act");
    const id = btn.getAttribute("data-id");

    if (act === "inc") updateQty(id, +1);
    if (act === "dec") updateQty(id, -1);
    if (act === "rm") removeItem(id);
  });

  render();
});
const paymentModal = document.getElementById("paymentModal");

const payCash = document.getElementById("payCash");
const payCard = document.getElementById("payCard");
const payCancel = document.getElementById("payCancel");

if (payCancel) {
  payCancel.addEventListener("click", () => {
    paymentModal.hidden = true;
  });
}

if (payCash) {
  payCash.addEventListener("click", () => {
    alert("✅ Order placed with CASH (demo)");
    setCart([]);
    paymentModal.hidden = true;
    render();
  });
}

if (payCard) {
  payCard.addEventListener("click", () => {
    alert("💳 Card payment (demo)\nRedirect to payment gateway...");
    setCart([]);
    paymentModal.hidden = true;
    render();
  });
}

