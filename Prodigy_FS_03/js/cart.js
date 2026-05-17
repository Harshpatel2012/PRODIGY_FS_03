/* Shopping cart – localStorage */
const CART_KEY = "localmart_cart";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function getCartCount() {
  return getCart().reduce(function (sum, item) {
    return sum + item.qty;
  }, 0);
}

function getCartSubtotal() {
  return getCart().reduce(function (sum, item) {
    var product = getProductById(item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

function addToCart(productId, qty) {
  qty = qty || 1;
  var product = getProductById(productId);
  if (!product) return;

  var cart = getCart();
  var existing = null;
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === productId) {
      existing = cart[i];
      break;
    }
  }

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty: qty });
  }

  saveCart(cart);
  updateCartUI();
  if (typeof showToast === "function") {
    showToast(product.name + " added to cart");
  }
}

function removeFromCart(productId) {
  saveCart(
    getCart().filter(function (item) {
      return item.id !== productId;
    })
  );
  updateCartUI();
}

function updateCartQty(productId, qty) {
  if (qty <= 0) {
    removeFromCart(productId);
    return;
  }

  var cart = getCart();
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === productId) {
      cart[i].qty = qty;
      break;
    }
  }
  saveCart(cart);
  updateCartUI();
}

function clearCart() {
  saveCart([]);
  updateCartUI();
}

function toggleCart() {
  var drawer = document.getElementById("cart-drawer");
  var overlay = document.getElementById("cart-overlay");
  if (!drawer || !overlay) return;

  var open = drawer.classList.toggle("open");
  overlay.classList.toggle("open", open);
  document.body.style.overflow = open ? "hidden" : "";
}

function updateCartUI() {
  var count = getCartCount();
  var countEl = document.getElementById("cart-count");
  var headerCountEl = document.getElementById("cart-header-count");

  if (countEl) countEl.textContent = count;
  if (headerCountEl) headerCountEl.textContent = "(" + count + ")";

  var cartItems = document.getElementById("cart-items");
  var cartEmpty = document.getElementById("cart-empty");
  var cartFooter = document.getElementById("cart-footer");
  var subtotalEl = document.getElementById("cart-subtotal");

  if (!cartItems) return;

  var cart = getCart();
  cartItems.querySelectorAll(".cart-item").forEach(function (el) {
    el.remove();
  });

  if (cart.length === 0) {
    if (cartEmpty) cartEmpty.style.display = "flex";
    if (cartFooter) cartFooter.style.display = "none";
    if (subtotalEl) subtotalEl.textContent = formatPrice(0);
    return;
  }

  if (cartEmpty) cartEmpty.style.display = "none";
  if (cartFooter) cartFooter.style.display = "block";
  if (subtotalEl) subtotalEl.textContent = formatPrice(getCartSubtotal());

  cart.forEach(function (item) {
    var product = getProductById(item.id);
    if (!product) return;

    var row = document.createElement("div");
    row.className = "cart-item";
    row.dataset.id = product.id;
    row.innerHTML =
      '<img src="' +
      product.image +
      '" alt="' +
      product.name +
      '" class="cart-item-img" />' +
      '<div class="cart-item-info">' +
      "<h4>" +
      product.name +
      "</h4>" +
      '<p class="cart-item-price">' +
      formatPrice(product.price) +
      "</p>" +
      '<div class="qty-controls">' +
      '<button type="button" onclick="updateCartQty(' +
      product.id +
      ", " +
      (item.qty - 1) +
      ')" aria-label="Decrease">−</button>' +
      "<span>" +
      item.qty +
      "</span>" +
      '<button type="button" onclick="updateCartQty(' +
      product.id +
      ", " +
      (item.qty + 1) +
      ')" aria-label="Increase">+</button>' +
      "</div>" +
      "</div>" +
      '<button type="button" class="cart-remove" onclick="removeFromCart(' +
      product.id +
      ')" aria-label="Remove">✕</button>';

    cartItems.appendChild(row);
  });
}
