
const CART_KEY = "purreCart";

const cartItemsContainer = document.getElementById("cartItems");
const emptyCart = document.getElementById("emptyCart");
const itemCount = document.getElementById("itemCount");

const subtotalElement = document.getElementById("subtotal");
const shippingElement = document.getElementById("shipping");
const totalElement = document.getElementById("total");

const checkoutButton = document.getElementById("checkoutButton");

let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];

// SAVE CART
function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));

  const totalQuantity = cart.reduce(
    (sum, product) => sum + product.quantity,
    0
  );

  localStorage.setItem("purreCartCount", totalQuantity);

  document.querySelectorAll("#cartCount").forEach(element => {
    element.textContent = totalQuantity;
  });
}

// FORMAT PRICE
function formatPrice(amount) {
  return "₱" + amount.toFixed(2);
}

// DISPLAY CART
function renderCart() {
  cartItemsContainer.innerHTML = "";

  const totalQuantity = cart.reduce(
    (sum, product) => sum + product.quantity,
    0
  );

  itemCount.textContent =
    `${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`;

  emptyCart.hidden = cart.length > 0;
  cartItemsContainer.hidden = cart.length === 0;

  let subtotal = 0;

  cart.forEach((product, index) => {
    const itemTotal = product.price * product.quantity;
    subtotal += itemTotal;

    const item = document.createElement("article");
    item.className = "cart-item";

    // PRODUCT IMAGE
    const imageBox = document.createElement("div");
    imageBox.className = "cart-item-image";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;

    imageBox.appendChild(image);

    // PRODUCT INFORMATION
    const info = document.createElement("div");
    info.className = "cart-item-info";

    const type = document.createElement("div");
    type.className = "item-type";
    type.textContent = "PURRÉ PRODUCT";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "item-price";
    price.textContent = formatPrice(product.price) + " each";

    // QUANTITY CONTROLS
    const controls = document.createElement("div");
    controls.className = "cart-item-controls";

    const quantityControl = document.createElement("div");
    quantityControl.className = "quantity-control";

    const decreaseButton = document.createElement("button");
    decreaseButton.type = "button";
    decreaseButton.textContent = "−";
    decreaseButton.setAttribute("aria-label", "Decrease quantity");

    const quantity = document.createElement("span");
    quantity.textContent = product.quantity;

    const increaseButton = document.createElement("button");
    increaseButton.type = "button";
    increaseButton.textContent = "+";
    increaseButton.setAttribute("aria-label", "Increase quantity");

    decreaseButton.addEventListener("click", () => {
      changeQuantity(index, -1);
    });

    increaseButton.addEventListener("click", () => {
      changeQuantity(index, 1);
    });

    quantityControl.append(
      decreaseButton,
      quantity,
      increaseButton
    );

    // REMOVE PRODUCT
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-button";
    removeButton.textContent = "Remove";

    removeButton.addEventListener("click", () => {
      removeProduct(index);
    });

    controls.append(quantityControl, removeButton);

    info.append(type, name, price, controls);

    // ITEM TOTAL
    const itemTotalElement = document.createElement("strong");
    itemTotalElement.className = "cart-item-total";
    itemTotalElement.textContent = formatPrice(itemTotal);

    item.append(imageBox, info, itemTotalElement);

    cartItemsContainer.appendChild(item);
  });

  // ORDER TOTAL
  const shipping = 0;
  const total = subtotal + shipping;

  subtotalElement.textContent = formatPrice(subtotal);
  shippingElement.textContent = formatPrice(shipping);
  totalElement.textContent = formatPrice(total);

  // CHECKOUT BUTTON
  checkoutButton.disabled = cart.length === 0;

  saveCart();
}

// CHANGE QUANTITY
function changeQuantity(index, amount) {
  if (!cart[index]) return;

  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  renderCart();
}

// REMOVE PRODUCT
function removeProduct(index) {
  cart.splice(index, 1);
  renderCart();
}

// GO TO CHECKOUT
checkoutButton.addEventListener("click", () => {
  if (cart.length === 0) {
    return;
  }

  window.location.href = "./checkout.html";
});

// INITIAL DISPLAY
renderCart();
