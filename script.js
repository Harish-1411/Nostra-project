// Shared products (same IDs as in collection.js/product.js)
const PRODUCTS = [
  {
    id: 1,
    name: "Essential Oversized Tee",
    price: 29,
    category: "men",
    image: "image/product-tee-men.jpg",
    tagline: "Soft cotton, relaxed fit.",
  },
  {
    id: 2,
    name: "Everyday Mom Jeans",
    price: 59,
    category: "women",
    image: "image/product-jeans-women.jpg",
    tagline: "High-waist, vintage wash.",
  },
  {
    id: 3,
    name: "Minimal Leather Backpack",
    price: 89,
    category: "accessories",
    image: "image/product-backpack.jpg",
    tagline: "Carry it all in style.",
  },
  {
    id: 4,
    name: "Relaxed Hoodie",
    price: 49,
    category: "men",
    image: "image/product-hoodie.jpg",
    tagline: "Cozy and versatile.",
  },
];

// Cart helpers (localStorage)
function getCart() {
  const raw = localStorage.getItem("nostra_cart");
  return raw ? JSON.parse(raw) : [];
}

function setCart(cart) {
  localStorage.setItem("nostra_cart", JSON.stringify(cart));
}

function getCartCount() {
  const cart = getCart();
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function updateCartBadge() {
  const badge = document.getElementById("cartCount");
  if (!badge) return;
  badge.textContent = getCartCount();
}

// Nav toggle
function setupNavToggle() {
  const toggle = document.getElementById("navToggle");
  const nav = document.querySelector(".nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    nav.classList.toggle("nav-open");
  });
}

// Featured products
function renderFeatured() {
  const container = document.getElementById("featuredProducts");
  if (!container) return;

  const featured = PRODUCTS.slice(0, 3);
  container.innerHTML = featured
    .map(
      (p) => `
      <article class="product-card">
        <div class="product-image">
          <img src="${p.image}" alt="${p.name}" />
        </div>
        <div class="product-body">
          <h3>${p.name}</h3>
          <p class="product-tagline">${p.tagline}</p>
          <div class="product-meta">
            <span class="product-price">$${p.price}</span>
            <span class="product-category">${p.category}</span>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

// Newsletter
function setupNewsletter() {
  const form = document.getElementById("newsletterForm");
  const emailInput = document.getElementById("newsletterEmail");
  if (!form || !emailInput) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    if (!email || !email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }
    alert("Thank you for subscribing, " + email + "!");
    form.reset();
  });
}

// Footer year
function setYear() {
  const yearSpan = document.getElementById("year");
  if (!yearSpan) return;
  yearSpan.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  setupNavToggle();
  renderFeatured();
  setupNewsletter();
  setYear();
});