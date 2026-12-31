
const CART_KEY = "purreCart";

const cartCount = document.getElementById("cartCount");
const cartButton = document.getElementById("cartButton");
const toast = document.getElementById("toast");

let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
let toastTimer;

// ================================
// UPDATE CART COUNT
// ================================

function updateCartCount() {
  const totalQuantity = cart.reduce(
    (sum, product) => sum + product.quantity,
    0
  );

  document.querySelectorAll("#cartCount").forEach(element => {
    element.textContent = totalQuantity;
  });

  localStorage.setItem("purreCartCount", totalQuantity);
}

// ================================
// SAVE CART
// ================================

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

// ================================
// ADD PRODUCT TO CART
// ================================

document.querySelectorAll(".add-button").forEach(button => {
  button.addEventListener("click", () => {

    const productCard = button.closest(".product-card");

    const name = productCard.querySelector("h3").textContent.trim();

    const priceText = productCard.querySelector(
      ".product-bottom strong"
    ).textContent;

    const price = Number(
      priceText.replace(/[₱,]/g, "")
    );

    const image = productCard.querySelector(
      ".product-image img"
    ).getAttribute("src");

    const existingProduct = cart.find(
      product => product.name === name
    );

    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      cart.push({
        name: name,
        price: price,
        image: image,
        quantity: 1
      });
    }

    saveCart();

    // ADD TO CART TOAST
    if (toast) {
      toast.textContent = `${name} added to cart ♡`;
      toast.classList.add("show");

      clearTimeout(toastTimer);

      toastTimer = setTimeout(() => {
        toast.classList.remove("show");
      }, 2000);
    }
  });
});

// ================================
// FILTER PRODUCTS
// ================================

const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

function filterProducts(category) {

  filterButtons.forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.filter === category
    );
  });

  productCards.forEach(card => {
    const matches =
      category === "all" ||
      card.dataset.category === category;

    card.classList.toggle("hidden", !matches);
  });
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterProducts(button.dataset.filter);
  });
});

// ================================
// CATEGORY CARD CLICK
// ================================

document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {

    filterProducts(card.dataset.category);

    document.getElementById("products").scrollIntoView({
      behavior: "smooth"
    });
  });
});

// ================================
// MOBILE MENU
// ================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// ================================
// CART BUTTON
// ================================

if (cartButton) {
  cartButton.addEventListener("click", () => {
    window.location.href = "./cart.html";
  });
}

// INITIAL CART COUNT
updateCartCount();
