/* LocalMart – product catalog */
const PRODUCTS = [
  {
    id: 1,
    name: "Fresh Organic Tomatoes",
    description: "Locally grown vine-ripened tomatoes, perfect for salads and cooking. 1 kg pack.",
    price: 45,
    category: "groceries",
    image: "images/products/product-1.jpg",
    featured: true,
  },
  {
    id: 2,
    name: "Farm Fresh Milk",
    description: "Pure full-cream milk from neighborhood dairy farms. 1 liter tetra pack.",
    price: 62,
    category: "groceries",
    image: "images/products/product-2.jpg",
    featured: true,
  },
  {
    id: 3,
    name: "Whole Wheat Bread",
    description: "Soft, freshly baked whole wheat loaf. No preservatives added.",
    price: 38,
    category: "groceries",
    image: "images/products/product-3.jpg",
    featured: false,
  },
  {
    id: 4,
    name: "Wireless Earbuds",
    description: "Bluetooth 5.3 earbuds with 24-hour battery case and clear mic for calls.",
    price: 1299,
    category: "electronics",
    image: "images/products/product-4.jpg",
    featured: true,
  },
  {
    id: 5,
    name: "USB-C Fast Charger",
    description: "20W PD charger compatible with phones and tablets. Compact travel design.",
    price: 499,
    category: "electronics",
    image: "images/products/product-5.jpg",
    featured: false,
  },
  {
    id: 6,
    name: "LED Desk Lamp",
    description: "Adjustable brightness desk lamp with warm and cool light modes.",
    price: 849,
    category: "electronics",
    image: "images/products/product-6.jpg",
    featured: true,
  },
  {
    id: 7,
    name: "Cotton Crew T-Shirt",
    description: "Breathable 100% cotton tee in classic fit. Machine washable.",
    price: 399,
    category: "clothing",
    image: "images/products/product-7.jpg",
    featured: true,
  },
  {
    id: 8,
    name: "Denim Jeans",
    description: "Comfort stretch denim with regular fit. Durable everyday wear.",
    price: 899,
    category: "clothing",
    image: "images/products/product-8.jpg",
    featured: false,
  },
  {
    id: 9,
    name: "Ceramic Coffee Mug Set",
    description: "Set of 2 handcrafted mugs, microwave and dishwasher safe.",
    price: 349,
    category: "home",
    image: "images/products/product-9.jpg",
    featured: false,
  },
  {
    id: 10,
    name: "Scented Candle",
    description: "Lavender soy wax candle, 40-hour burn time. Relaxing home fragrance.",
    price: 299,
    category: "home",
    image: "images/products/product-10.jpg",
    featured: true,
  },
  {
    id: 11,
    name: "Yoga Mat",
    description: "Non-slip 6mm exercise mat with carrying strap. Easy to clean.",
    price: 599,
    category: "sports",
    image: "images/products/product-11.jpg",
    featured: false,
  },
  {
    id: 12,
    name: "Stainless Water Bottle",
    description: "750ml insulated bottle keeps drinks cold 12h or hot 8h.",
    price: 449,
    category: "sports",
    image: "images/products/product-12.jpg",
    featured: true,
  },
];

const CATEGORIES = [
  { id: "groceries", name: "Groceries", emoji: "🥦" },
  { id: "electronics", name: "Electronics", emoji: "📱" },
  { id: "clothing", name: "Clothing", emoji: "👕" },
  { id: "home", name: "Home & Living", emoji: "🏠" },
  { id: "sports", name: "Sports", emoji: "⚽" },
];

function formatPrice(amount) {
  return "₹" + amount.toFixed(2);
}

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === Number(id));
}
