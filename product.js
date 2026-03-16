// This file manages the product modal used on the collection page

let modalState = {
  products: [],
  addToCartCallback: null,
};

function setupProductModal(products, addToCartFn) {
  modalState.products = products;
  modalState.addToCartCallback = addToCartFn;

  const modal = document.getElementById("productModal");
  const backdrop = document.getElementById("modalBackdrop");
  const closeBtn = document.getElementById("modalClose");
  const addBtn = document.getElementById("modalAddToCart");

  if (!modal || !backdrop || !closeBtn || !addBtn) return;

  backdrop.addEventListener("click", closeProductModal);
  closeBtn.addEventListener("click", closeProductModal);

  addBtn.addEventListener("click", () => {
    const id = parseInt(addBtn.getAttribute("data-product-id"), 10);
    if (modalState.addToCartCallback && id) {
      modalState.addToCartCallback(id);
      closeProductModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProductModal();
  });
}

function openProductModal(productId) {
  const modal = document.getElementById("productModal");
  if (!modal) return;

  const product = modalState.products.find((p) => p.id === productId);
  if (!product) return;

  const img = document.getElementById("modalImage");
  const title = document.getElementById("modalTitle");
  const price = document.getElementById("modalPrice");
  const desc = document.getElementById("modalDescription");
  const cat = document.getElementById("modalCategory");
  const tag = document.getElementById("modalTagline");
  const addBtn = document.getElementById("modalAddToCart");

  img.src = product.image;
  img.alt = product.name;
  title.textContent = product.name;
  price.textContent = "$" + product.price;
  desc.textContent = product.description;
  cat.textContent = product.category;
  tag.textContent = product.tagline;
  addBtn.setAttribute("data-product-id", product.id);

  modal.setAttribute("aria-hidden", "false");
  modal.classList.add("modal-open");
}

function closeProductModal() {
  const modal = document.getElementById("productModal");
  if (!modal) return;
  modal.setAttribute("aria-hidden", "true");
  modal.classList.remove("modal-open");
}