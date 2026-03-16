// Simple contact form handler + shared header bits for contact page

function getCart() {
  const raw = localStorage.getItem("nostra_cart");
  return raw ? JSON.parse(raw) : [];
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

function setupNavToggle() {
  const toggle = document.getElementById("navToggle");
  const nav = document.querySelector(".nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    nav.classList.toggle("nav-open");
  });
}

function setYear() {
  const yearSpan = document.getElementById("year");
  if (!yearSpan) return;
  yearSpan.textContent = new Date().getFullYear();
}

function setupContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
      status.textContent = "Please fill in all fields.";
      status.className = "form-status error";
      return;
    }

    if (!email.includes("@")) {
      status.textContent = "Please enter a valid email address.";
      status.className = "form-status error";
      return;
    }

    // Simulate sending
    status.textContent = "Sending...";
    status.className = "form-status";

    setTimeout(() => {
      status.textContent = "Thanks for reaching out! We’ll get back to you soon.";
      status.className = "form-status success";
      form.reset();
    }, 800);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  setupNavToggle();
  setYear();
  setupContactForm();
});