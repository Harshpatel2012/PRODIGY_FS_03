/* Products listing page – no filters/sort (mandatory features only) */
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

function getCategoryFromURL() {
  var params = new URLSearchParams(window.location.search);
  return params.get("cat");
}

function renderProducts() {
  var grid = document.getElementById("products-grid");
  var countEl = document.getElementById("results-count");
  var titleEl = document.getElementById("products-page-title");
  var breadcrumbEl = document.getElementById("breadcrumb-current");
  var noResults = document.getElementById("no-results");

  if (!grid) return;

  var cat = getCategoryFromURL();
  var list = PRODUCTS;

  if (cat) {
    list = PRODUCTS.filter(function (p) {
      return p.category === cat;
    });
    var category = CATEGORIES.find(function (c) {
      return c.id === cat;
    });
    var label = category ? category.name : cat;
    if (titleEl) titleEl.textContent = label;
    if (breadcrumbEl) breadcrumbEl.textContent = label;
    document.querySelectorAll(".cat-link").forEach(function (link) {
      link.classList.remove("active");
    });
    var activeLink = document.getElementById("cat-" + cat);
    if (activeLink) activeLink.classList.add("active");
  } else {
    if (titleEl) titleEl.textContent = "All Products";
    if (breadcrumbEl) breadcrumbEl.textContent = "All Products";
    var allLink = document.getElementById("cat-all");
    if (allLink) allLink.classList.add("active");
  }

  if (countEl) {
    countEl.textContent = list.length + " product" + (list.length === 1 ? "" : "s");
  }

  if (list.length === 0) {
    grid.innerHTML = "";
    if (noResults) noResults.style.display = "flex";
    return;
  }

  if (noResults) noResults.style.display = "none";
  grid.innerHTML = list.map(renderProductCard).join("");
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

document.addEventListener("DOMContentLoaded", function () {
  renderProducts();
  updateCartUI();
});
