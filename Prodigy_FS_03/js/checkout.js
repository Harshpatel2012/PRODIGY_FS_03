/* Checkout – complete purchase flow */
var deliveryFee = 29;
var selectedPayment = "upi";

function renderOrderSummary() {
  var container = document.getElementById("summary-items");
  var subtotalEl = document.getElementById("summary-subtotal");
  var deliveryEl = document.getElementById("summary-delivery");
  var totalEl = document.getElementById("summary-total");

  var cart = getCart();
  if (!container) return;

  if (cart.length === 0) {
    window.location.href = "products.html";
    return;
  }

  container.innerHTML = cart
    .map(function (item) {
      var product = getProductById(item.id);
      if (!product) return "";
      return (
        '<div class="summary-item">' +
        '<img src="' +
        product.image +
        '" alt="" />' +
        "<div>" +
        "<p>" +
        product.name +
        " × " +
        item.qty +
        "</p>" +
        "<strong>" +
        formatPrice(product.price * item.qty) +
        "</strong>" +
        "</div>" +
        "</div>"
      );
    })
    .join("");

  var subtotal = getCartSubtotal();
  var total = subtotal + deliveryFee;

  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (deliveryEl) deliveryEl.textContent = formatPrice(deliveryFee);
  if (totalEl) totalEl.textContent = formatPrice(total);
}

function proceedToPayment() {
  var form = document.getElementById("delivery-form");
  if (!form || !form.checkValidity()) {
    if (form) form.reportValidity();
    return;
  }

  document.getElementById("checkout-step-1").style.display = "none";
  document.getElementById("checkout-step-2").style.display = "block";
  document.getElementById("step-indicator-3").classList.add("active");
}

function backToDelivery() {
  document.getElementById("checkout-step-1").style.display = "block";
  document.getElementById("checkout-step-2").style.display = "none";
  document.getElementById("step-indicator-3").classList.remove("active");
}

function selectPayment(method) {
  selectedPayment = method;
  document.querySelectorAll(".payment-method").forEach(function (el) {
    el.classList.remove("selected");
  });
  var label = document.getElementById("pay-" + method + "-label");
  if (label) label.classList.add("selected");

  document.getElementById("upi-panel").style.display = method === "upi" ? "block" : "none";
  document.getElementById("card-panel").style.display = method === "card" ? "block" : "none";
}

function updateDeliveryType(type) {
  deliveryFee = type === "express" ? 49 : 29;
  document.querySelectorAll(".delivery-option").forEach(function (el) {
    el.classList.remove("selected");
  });
  var label = document.getElementById("delivery-" + type + "-label");
  if (label) label.classList.add("selected");
  renderOrderSummary();
}

function placeOrder() {
  var orderId = "LM-2026-" + Math.floor(1000 + Math.random() * 9000);
  document.getElementById("success-order-id").textContent = orderId;
  document.getElementById("checkout-step-2").style.display = "none";
  document.getElementById("checkout-step-3").style.display = "block";
  document.getElementById("step-indicator-4").classList.add("active");
  clearCart();
  showToast("Order placed successfully!");
}

function showToast(message) {
  var toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(function () {
    toast.classList.remove("show");
  }, 3000);
}

document.addEventListener("DOMContentLoaded", function () {
  renderOrderSummary();
});
