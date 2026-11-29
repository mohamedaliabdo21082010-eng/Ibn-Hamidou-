/* ============ DATA: MENU ============ */
const categories = [
  { id: "fish", name: "🐟 قسم الأسماك" },
  { id: "sharkawy", name: "⭐ قسم الشرقاوي" },
  { id: "sandwiches", name: "🥪 السندوتشات" },
  { id: "meals", name: "🍽️ الوجبات" },
  { id: "rice", name: "🍚 الرز" }
];

const products = [
  // قسم الأسماك
  { id: 1, cat: "fish", name: "سمك بلطي ني", price: 85, unit: "جنيه", desc: "طازج من البحر", img: "https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=600&q=80" },
  { id: 2, cat: "fish", name: "سمك بلطي مشوي ردة", price: 120, unit: "جنيه", desc: "مشوي على الفحم", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&q=80", badge: "مميز" },
  { id: 3, cat: "fish", name: "بلطي زيت وليمون / سنجاري / مقلي", price: 125, unit: "جنيه", desc: "اختيارك من 3 طرق", img: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=600&q=80" },
  { id: 4, cat: "fish", name: "سمك ماكريل ني", price: 230, unit: "جنيه", desc: "طازج عالي الجودة", img: "https://images.unsplash.com/photo-1611171711912-e3e3b7f1e6e8?w=600&q=80" },
  { id: 5, cat: "fish", name: "سمك ماكريل مشوي", price: 260, unit: "جنيه", desc: "مشوي بطريقة مميزة", img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80" },
  { id: 6, cat: "fish", name: "سمك مكرونة ني", price: 170, unit: "جنيه", desc: "طازج يومياً", img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80" },
  { id: 7, cat: "fish", name: "سمك مكرونة مقلي", price: 200, unit: "جنيه", desc: "مقلي مقرمش", img: "https://images.unsplash.com/photo-1580959375944-abd7e991f971?w=600&q=80" },
  { id: 8, cat: "fish", name: "سمك بوري ني", price: 190, unit: "جنيه", desc: "طازج من البحر", img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?w=600&q=80" },
  { id: 9, cat: "fish", name: "سمك بوري مشوي", price: 220, unit: "جنيه", desc: "مشوي على الفحم", img: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=600&q=80" },
  { id: 10, cat: "fish", name: "جمبري ني", price: 650, unit: "جنيه", desc: "جمبري طازج فاخر", img: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=600&q=80", badge: "فاخر" },
  { id: 11, cat: "fish", name: "جمبري مشوي / مقلي / طاجن", price: 700, unit: "جنيه", desc: "3 طرق تحضير", img: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=600&q=80", badge: "مميز" },

  // قسم الشرقاوي
  { id: 12, cat: "sharkawy", name: "كبدة بالردة - الكيلو", price: 460, unit: "جنيه", desc: "كبدة بالردة على الطريقة الشرقاوية", img: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=600&q=80", badge: "الأشهر" },
  { id: 13, cat: "sharkawy", name: "الفيليه مقلي أو مشوي - الكيلو", price: 460, unit: "جنيه", desc: "فيليه طازج بطريقتك", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&q=80" },

  // السندوتشات
  { id: 14, cat: "sandwiches", name: "سندوتش جمبري", price: 50, unit: "جنيه", desc: "يبدأ من 50 لـ 100 حسب الحجم", img: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=600&q=80" },
  { id: 15, cat: "sandwiches", name: "سندوتش كبدة", price: 30, unit: "جنيه", desc: "يبدأ من 30 لـ 50 حسب الحجم", img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80" },
  { id: 16, cat: "sandwiches", name: "سندوتش فيليه", price: 40, unit: "جنيه", desc: "يبدأ من 40 لـ 60 حسب الحجم", img: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=600&q=80" },

  // الوجبات
  { id: 17, cat: "meals", name: "وجبة كبدة", price: 100, unit: "جنيه", desc: "وجبة كاملة مع الرز والسلطة", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80" },
  { id: 18, cat: "meals", name: "وجبة فيليه", price: 100, unit: "جنيه", desc: "يبدأ من 100 لـ 120", img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80" },
  { id: 19, cat: "meals", name: "وجبة جمبري", price: 100, unit: "جنيه", desc: "يبدأ من 100 لـ 150", img: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=600&q=80", badge: "مميز" },

  // الرز
  { id: 20, cat: "rice", name: "رز صيادية", price: 25, unit: "جنيه", desc: "يبدأ من 25 لـ 40 حسب الحجم", img: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=600&q=80" }
];

/* ============ STATE ============ */
let cart = JSON.parse(localStorage.getItem("ihm_cart") || "[]");
let activeCat = "fish";

/* ============ INTRO ============ */
function createParticles() {
  const container = document.getElementById("particles");
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.left = Math.random() * 100 + "%";
    p.style.animationDuration = (5 + Math.random() * 10) + "s";
    p.style.animationDelay = (Math.random() * 5) + "s";
    p.style.width = p.style.height = (2 + Math.random() * 4) + "px";
    container.appendChild(p);
  }
}

function enterSite() {
  const intro = document.getElementById("intro");
  const app = document.getElementById("app");
  intro.classList.add("hide");
  setTimeout(() => {
    app.classList.add("show");
    document.body.style.overflow = "auto";
    renderMenu();
  }, 400);
}
document.body.style.overflow = "hidden";

/* ============ HEADER SCROLL ============ */
window.addEventListener("scroll", () => {
  const header = document.getElementById("header");
  if (window.scrollY > 50) header.classList.add("scrolled");
  else header.classList.remove("scrolled");
});

/* ============ TABS ============ */
function renderTabs() {
  const tabs = document.getElementById("tabs");
  tabs.innerHTML = categories.map(c =>
    `<button class="tab ${c.id === activeCat ? "active" : ""}" onclick="setCat('${c.id}')">${c.name}</button>`
  ).join("");
}

function setCat(id) {
  activeCat = id;
  renderTabs();
  renderMenu();
}

/* ============ MENU ============ */
function renderMenu() {
  renderTabs();
  const grid = document.getElementById("products");
  const list = products.filter(p => p.cat === activeCat);
  grid.innerHTML = list.map((p, i) => `
    <div class="card" style="animation-delay:${i * 0.05}s">
      <div class="card-img">
        ${p.badge ? `<span class="card-badge ${p.badge === "مميز" ? "" : "hot"}">${p.badge}</span>` : ""}
        <img src="${p.img}" alt="${p.name}" loading="lazy">
      </div>
      <div class="card-body">
        <h4>${p.name}</h4>
        <p class="desc">${p.desc}</p>
        <div class="card-footer">
          <div class="price">
            <span class="amount">${p.price}</span>
            <span class="unit">${p.unit}</span>
          </div>
          <button class="add-btn" onclick="addToCart(${p.id}, this)">
            <span>+</span> أضف للسلة
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

/* ============ CART ============ */
function saveCart() {
  localStorage.setItem("ihm_cart", JSON.stringify(cart));
}

function addToCart(id, btn) {
  const p = products.find(x => x.id === id);
  const existing = cart.find(x => x.id === id);
  if (existing) existing.qty++;
  else cart.push({ ...p, qty: 1 });
  saveCart();
  updateCartUI();
  btn.classList.add("added");
  btn.innerHTML = "✓ تمت الإضافة";
  setTimeout(() => {
    btn.classList.remove("added");
    btn.innerHTML = "<span>+</span> أضف للسلة";
  }, 1500);
  showToast("✅ تمت الإضافة للسلة");
}

function updateCartUI() {
  const count = cart.reduce((s, x) => s + x.qty, 0);
  document.getElementById("cartCount").textContent = count;
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
  document.getElementById("cartTotal").textContent = total + " جنيه";
  const items = document.getElementById("cartItems");
  if (cart.length === 0) {
    items.innerHTML = `<div class="cart-empty"><span class="emoji">🛒</span><p>السلة فاضية</p></div>`;
    document.getElementById("checkoutBtn").disabled = true;
    return;
  }
  document.getElementById("checkoutBtn").disabled = false;
  items.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="ci-img" src="${item.img}" alt="${item.name}">
      <div class="ci-info">
        <h5>${item.name}</h5>
        <div class="ci-price">${item.price} جنيه × ${item.qty} = ${item.price * item.qty} جنيه</div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="ci-remove" onclick="removeItem(${item.id})">✕</button>
    </div>
  `).join("");
}

function changeQty(id, delta) {
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
  saveCart();
  updateCartUI();
}

function removeItem(id) {
  cart = cart.filter(x => x.id !== id);
  saveCart();
  updateCartUI();
}

function openCart() {
  document.getElementById("overlay").classList.add("open");
  document.getElementById("cartPanel").classList.add("open");
  updateCartUI();
}

function closeCart() {
  document.getElementById("overlay").classList.remove("open");
  document.getElementById("cartPanel").classList.remove("open");
}

/* ============ CHECKOUT ============ */
function openCheckout() {
  if (cart.length === 0) return;
  closeCart();
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const summary = `
    <h4>ملخص الطلب</h4>
    ${cart.map(x => `<div class="os-row"><span>${x.name} × ${x.qty}</span><span>${x.price * x.qty} ج</span></div>`).join("")}
    <div class="os-total"><span>الإجمالي</span><span>${total} جنيه</span></div>
  `;
  document.getElementById("orderSummary").innerHTML = summary;
  document.getElementById("checkoutModal").classList.add("open");
}

function closeCheckout() {
  document.getElementById("checkoutModal").classList.remove("open");
}

function submitOrder(e) {
  e.preventDefault();
  const name = document.getElementById("fName").value.trim();
  const phone = document.getElementById("fPhone").value.trim();
  const address = document.getElementById("fAddress").value.trim();
  const building = document.getElementById("fBuilding").value.trim();
  const notes = document.getElementById("fNotes").value.trim();

  let hasError = false;
  ["fName", "fPhone", "fAddress"].forEach(id => {
    const el = document.getElementById(id);
    const field = el.closest(".field");
    if (!el.value.trim()) { field.classList.add("error"); hasError = true; }
    else field.classList.remove("error");
  });
  if (hasError) return;

  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);

  // بناء رسالة الطلب
  let msg = "🐟 *طلب جديد - ابن حميدو*\n\n";
  msg += "👤 الاسم: " + name + "\n";
  msg += "📱 الموبايل: " + phone + "\n";
  msg += "📍 العنوان: " + address + "\n";
  if (building) msg += "🏢 رقم العمارة: " + building + "\n";
  if (notes) msg += "📝 ملاحظات: " + notes + "\n\n";
  msg += "🛒 *الطلب:*\n";
  cart.forEach(x => { msg += `• ${x.name} × ${x.qty} = ${x.price * x.qty} ج\n`; });
  msg += "\n💰 *الإجمالي: " + total + " جنيه*";

  // إرسال واتساب (رقم المطعم)
  const phoneWa = "201028080442"; // الرقم بصيغة دولية
  const url = "https://wa.me/" + phoneWa + "?text=" + encodeURIComponent(msg);
  window.open(url, "_blank");

  showToast("✅ تم إرسال الطلب بنجاح!");
  cart = [];
  saveCart();
  updateCartUI();
  closeCheckout();
}

/* ============ TOAST ============ */
let toastTimer;
function showToast(msg, isError = false) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.toggle("error", isError);
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 3000);
}

/* ============ INIT ============ */
document.addEventListener("DOMContentLoaded", () => {
  createParticles();
  renderTabs();
  updateCartUI();
});
