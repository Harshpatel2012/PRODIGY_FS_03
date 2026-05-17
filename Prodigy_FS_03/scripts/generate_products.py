import os

products = [
    (1, "Tomatoes", "#e74c3c", "#c0392b", "\U0001F345"),
    (2, "Milk", "#ecf0f1", "#bdc3c7", "\U0001F95B"),
    (3, "Bread", "#f39c12", "#d68910", "\U0001F35E"),
    (4, "Earbuds", "#2c3e50", "#1a252f", "\U0001F3A7"),
    (5, "Charger", "#3498db", "#2980b9", "\U0001F50C"),
    (6, "Lamp", "#f1c40f", "#d4ac0d", "\U0001F4A1"),
    (7, "T-Shirt", "#9b59b6", "#7d3c98", "\U0001F455"),
    (8, "Jeans", "#2980b9", "#1f618d", "\U0001F456"),
    (9, "Mugs", "#e67e22", "#ca6f1e", "\u2615"),
    (10, "Candle", "#fd79a8", "#e84393", "\U0001F56F"),
    (11, "Yoga Mat", "#00b894", "#009874", "\U0001F9D8"),
    (12, "Bottle", "#636e72", "#2d3436", "\U0001F376"),
]

os.makedirs("images/products", exist_ok=True)

for pid, name, c1, c2, emoji in products:
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:{c1}"/>
      <stop offset="100%" style="stop-color:{c2}"/>
    </linearGradient>
  </defs>
  <rect width="400" height="400" fill="url(#bg)" rx="24"/>
  <circle cx="200" cy="160" r="90" fill="rgba(255,255,255,0.2)"/>
  <text x="200" y="190" font-size="100" text-anchor="middle" dominant-baseline="middle">{emoji}</text>
  <text x="200" y="320" font-family="Arial,sans-serif" font-size="28" font-weight="bold" fill="white" text-anchor="middle">{name}</text>
  <text x="200" y="355" font-family="Arial,sans-serif" font-size="16" fill="rgba(255,255,255,0.85)" text-anchor="middle">LocalMart</text>
</svg>"""
    path = f"images/products/product-{pid}.svg"
    with open(path, "w", encoding="utf-8") as f:
        f.write(svg)
    print("Wrote", path)

print("Done:", len(products), "images")
