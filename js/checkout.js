
const CART_KEY = "purreCart";

const checkoutItems = document.getElementById("checkoutItems");
const subtotalElement = document.getElementById("subtotal");
const shippingElement = document.getElementById("shipping");
const totalElement = document.getElementById("total");
const checkoutForm = document.getElementById("checkoutForm");

const successOverlay = document.getElementById("successOverlay");
const orderReference = document.getElementById("orderReference");

const shippingFee = 0;

let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];

function formatPrice(amount) {
  return "₱" + amount.toFixed(2);
}

// DISPLAY ORDER ITEMS
function renderCheckout() {
  checkoutItems.innerHTML = "";

  if (cart.length === 0) {
    checkoutItems.innerHTML = `
      <p class="empty-message">
        Your cart is empty. Please add products before checkout.
      </p>
    `;

    subtotalElement.textContent = formatPrice(0);
    shippingElement.textContent = "FREE";
    totalElement.textContent = formatPrice(0);

    checkoutForm.querySelector("button[type='submit']").disabled = true;
    checkoutForm.querySelector("button[type='submit']").textContent =
      "Your Cart Is Empty";

    return;
  }

  checkoutForm.querySelector("button[type='submit']").disabled = false;
  checkoutForm.querySelector("button[type='submit']").textContent =
    "Place Order →";

  let subtotal = 0;

  cart.forEach(product => {
    const quantity = Number(product.quantity) || 0;
    const price = Number(product.price) || 0;
    const itemTotal = price * quantity;

    subtotal += itemTotal;

    const item = document.createElement("div");
    item.className = "checkout-item";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    image.onerror = () => {
      image.style.visibility = "hidden";
    };

    const info = document.createElement("div");
    info.className = "checkout-item-info";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const quantityText = document.createElement("p");
    quantityText.textContent = `Qty: ${quantity}`;

    info.append(name, quantityText);

    const priceText = document.createElement("strong");
    priceText.className = "checkout-item-price";
    priceText.textContent = formatPrice(itemTotal);

    item.append(image, info, priceText);
    checkoutItems.appendChild(item);
  });

  const total = subtotal + shippingFee;

  subtotalElement.textContent = formatPrice(subtotal);
  shippingElement.textContent =
    shippingFee === 0 ? "FREE" : formatPrice(shippingFee);
  totalElement.textContent = formatPrice(total);
}

// PLACE ORDER
checkoutForm.addEventListener("submit", function(event) {
  event.preventDefault();

  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  if (!checkoutForm.reportValidity()) {
    return;
  }

  const formData = new FormData(checkoutForm);

  const order = {
    orderId: "PUR-" + Date.now(),
    customer: {
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      city: formData.get("city"),
      province: formData.get("province"),
      postalCode: formData.get("postalCode"),
      notes: formData.get("notes")
    },
    payment: formData.get("payment"),
    items: cart,
    subtotal: cart.reduce(
      (sum, product) =>
        sum + Number(product.price) * Number(product.quantity),
      0
    ),
    shipping: shippingFee,
    total: cart.reduce(
      (sum, product) =>
        sum + Number(product.price) * Number(product.quantity),
      0
    ) + shippingFee,
    orderDate: new Date().toISOString()
  };

  // SAVE DEMO ORDER
  const previousOrders =
    JSON.parse(localStorage.getItem("purreOrders")) || [];

  previousOrders.push(order);

  localStorage.setItem(
    "purreOrders",
    JSON.stringify(previousOrders)
  );

  // CLEAR CART AFTER ORDER
  localStorage.removeItem(CART_KEY);
  localStorage.setItem("purreCartCount", "0");

  cart = [];

  // SHOW SUCCESS
  orderReference.textContent = order.orderId;
  successOverlay.classList.add("show");

  checkoutForm.reset();
  renderCheckout();
});

// INITIAL DISPLAY
renderCheckout();
