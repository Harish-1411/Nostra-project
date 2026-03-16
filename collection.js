// Product data (must match IDs in product.js)
const COLLECTION_PRODUCTS = [
  {
    id: 1,
    name: "Essential Oversized Tee",
    price: 29,
    category: "men",
    image: "image/product-tee-men.jpg",
    tagline: "Soft cotton, relaxed fit.",
    description:
      "A premium cotton tee with a relaxed fit, perfect for everyday layering.",
  },
  {
    id: 2,
    name: "Everyday Mom Jeans",
    price: 59,
    category: "women",
    image: "image/product-jeans-women.jpg",
    tagline: "High-waist, vintage wash.",
    description:
      "Flattering high-rise jeans with a classic mom fit and soft stretch.",
  },
  {
    id: 3,
    name: "Minimal Leather Backpack",
    price: 89,
    category: "accessories",
    image: "image/product-backpack.jpg",
    tagline: "Carry it all in style.",
    description:
      "Streamlined leather backpack with padded straps and laptop sleeve.",
  },
  {
    id: 4,
    name: "Relaxed Hoodie",
    price: 49,
    category: "men",
    image: "image/product-hoodie.jpg",
    tagline: "Cozy and versatile.",
    description: "Mid-weight fleece hoodie with a relaxed, unisex fit.",
  },
  {
    id: 5,
    name: "Ribbed Tank Top",
    price: 25,
    category: "women",
    image: "image/product-tank-women.jpg",
    tagline: "Layer-ready essential.",
    description:
      "Soft ribbed tank ideal for layering or wearing on its own.",
  },
  {
    id: 6,
    name: "Canvas Tote Bag",
    price: 19,
    category: "accessories",
    image: "image/product-tote.jpg",
    tagline: "Everyday carry-all.",
    description:
      "Durable canvas tote with inner pocket and reinforced straps.",
  },
  {
    id: 7,
    name: "Men's Fashion Outfit",
    price: 99,
    category: "men",
    image: "image/product-men-outfit.jpg",
    tagline: "Wear the confidence.",
    description:
      "Durable canvas tote with inner pocket and reinforced straps.",
  },
  {
    id: 8,
    name: "Women Earrings",
    price: 26 ,
    category: "accessories",
    image: "image/product-women.jpg",
    tagline: "Your perfect finishing touch.",
    description:
      "Durable canvas tote with inner pocket and reinforced straps.",
  },
];

// Cart helpers (same as script.js, can be shared by duplicating)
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

// Filters
let currentSearch = "";
let currentCategory = "all";
let currentSort = "featured";

function filterProducts() {
  let products = [...COLLECTION_PRODUCTS];

  if (currentSearch) {
    const q = currentSearch.toLowerCase();
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  if (currentCategory !== "all") {
    products = products.filter((p) => p.category === currentCategory);
  }

  if (currentSort === "price-asc") {
    products.sort((a, b) => a.price - b.price);
  } else if (currentSort === "price-desc") {
    products.sort((a, b) => b.price - a.price);
  }

  return products;
}

function renderCollection() {
  const grid = document.getElementById("collectionGrid");
  if (!grid) return;
  const products = filterProducts();

  if (!products.length) {
    grid.innerHTML =
      '<p class="empty-state">No products match your filters. Try adjusting them.</p>';
    return;
  }

  grid.innerHTML = products
    .map(
      (p) => `
      <article class="product-card" data-product-id="${p.id}">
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
          <div class="product-actions">
            <button class="btn btn-small btn-outline js-view-details" data-product-id="${p.id}">
              View details
            </button>
            <button class="btn btn-small btn-primary js-add-to-cart" data-product-id="${p.id}">
              Add to cart
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

// Event setup
function setupFilters() {
  const searchInput = document.getElementById("searchInput");
  const categorySelect = document.getElementById("categorySelect");
  const sortSelect = document.getElementById("sortSelect");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentSearch = e.target.value;
      renderCollection();
    });
  }

  if (categorySelect) {
    categorySelect.addEventListener("change", (e) => {
      currentCategory = e.target.value;
      renderCollection();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      currentSort = e.target.value;
      renderCollection();
    });
  }
}

function addToCart(productId) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }
  setCart(cart);
  updateCartBadge();
  alert("Added to cart!");
}

// Delegate product actions
function setupProductActions() {
  const grid = document.getElementById("collectionGrid");
  if (!grid) return;

  grid.addEventListener("click", (e) => {
    const target = e.target;
    if (target.classList.contains("js-view-details")) {
      const id = parseInt(target.getAttribute("data-product-id"), 10);
      openProductModal(id);
    }
    if (target.classList.contains("js-add-to-cart")) {
      const id = parseInt(target.getAttribute("data-product-id"), 10);
      addToCart(id);
    }
  });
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

// Footer year
function setYear() {
  const yearSpan = document.getElementById("year");
  if (!yearSpan) return;
  yearSpan.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  setupNavToggle();
  setupFilters();
  renderCollection();
  setupProductActions();
  setupProductModal(COLLECTION_PRODUCTS, addToCart); // from product.js
  setYear();
});