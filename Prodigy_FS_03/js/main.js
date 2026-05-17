/* Home page */
function renderProductCard(product) {
  return (
    '<article class="product-card" data-id="' +
    product.id +
    '">' +
    '<div class="product-image-wrap">' +
    '<img src="' +
    product.image +
    '" alt="' +
    product.name +
    '" class="product-image" loading="lazy" />' +
    "</div>" +
    '<div class="product-body">' +
    '<span class="product-category">' +
    product.category +
    "</span>" +
    "<h3>" +
    product.name +
    "</h3>" +
    '<p class="product-desc">' +
    product.description +
    "</p>" +
    '<div class="product-footer">' +
    '<span class="product-price">' +
    formatPrice(product.price) +
    "</span>" +
    '<button type="button" class="btn btn-primary btn-sm" onclick="addToCart(' +
    product.id +
    ')">Add to Cart</button>' +
    "</div>" +
    "</div>" +
    "</article>"
  );
}

function renderCategories() {
  var grid = document.getElementById("categories-grid");
  if (!grid) return;

  grid.innerHTML = CATEGORIES.map(function (cat) {
    return (
      '<a href="products.html?cat=' +
      cat.id +
      '" class="category-card">' +
      '<span class="category-emoji">' +
      cat.emoji +
      "</span>" +
      "<h3>" +
      cat.name +
      "</h3>" +
      "</a>"
    );
  }).join("");
}

function renderFeaturedProducts() {
  var grid = document.getElementById("featured-products-grid");
  if (!grid) return;

  var featured = PRODUCTS.filter(function (p) {
    return p.featured;
  }).slice(0, 4);

  grid.innerHTML = featured.map(renderProductCard).join("");
}

function renderNewArrivals() {
  var grid = document.getElementById("new-arrivals-grid");
  if (!grid) return;

  var items = PRODUCTS.slice().reverse().slice(0, 4);
  grid.innerHTML = items.map(renderProductCard).join("");
}

function showToast(message) {
  var toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2800);
}

function toggleMobileMenu() {
  var nav = document.getElementById("mobile-nav");
  var toggle = document.getElementById("menu-toggle");
  if (!nav || !toggle) return;
  var open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open ? "true" : "false");
}

function initScrollTop() {
  var btn = document.getElementById("scroll-top");
  if (!btn) return;
  window.addEventListener("scroll", function () {
    btn.classList.toggle("visible", window.scrollY > 400);
  });
}

function initHeaderScroll() {
  var header = document.getElementById("main-header");
  if (!header) return;
  window.addEventListener("scroll", function () {
    header.classList.toggle("scrolled", window.scrollY > 20);
  });
}

function handleNewsletter(event) {
  event.preventDefault();
  var email = document.getElementById("newsletter-email");
  if (email && email.value) {
    showToast("Thanks for subscribing!");
    email.value = "";
  }
}

function handleSearch(event) {
  event.preventDefault();
  var input = document.getElementById("search-input");
  if (input && input.value.trim()) {
    window.location.href =
      "products.html?search=" + encodeURIComponent(input.value.trim());
  }
}

function initFlashTimer() {
  var hoursEl = document.getElementById("t-hours");
  var minsEl = document.getElementById("t-mins");
  var secsEl = document.getElementById("t-secs");
  if (!hoursEl || !minsEl || !secsEl) return;

  var end = new Date();
  end.setHours(23, 59, 59, 999);

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function tick() {
    var diff = end - new Date();
    if (diff <= 0) {
      hoursEl.textContent = "00";
      minsEl.textContent = "00";
      secsEl.textContent = "00";
      return;
    }
    var h = Math.floor(diff / 3600000);
    var m = Math.floor((diff % 3600000) / 60000);
    var s = Math.floor((diff % 60000) / 1000);
    hoursEl.textContent = pad(h);
    minsEl.textContent = pad(m);
    secsEl.textContent = pad(s);
  }

  tick();
  setInterval(tick, 1000);
}

document.addEventListener("DOMContentLoaded", function () {
  renderCategories();
  renderFeaturedProducts();
  renderNewArrivals();
  updateCartUI();
  initScrollTop();
  initHeaderScroll();
  initFlashTimer();
});
