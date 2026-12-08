// Starter data is used the first time the project opens in a browser.
const categories = [
  { id: "rice", name: "Rice & Grains" },
  { id: "dal", name: "Dal & Pulses" },
  { id: "oil", name: "Oil & Ghee" },
  { id: "spices", name: "Spices & Masala" },
  { id: "snacks", name: "Snacks & Biscuits" },
  { id: "noodles", name: "Noodles & Pasta" },
  { id: "tea", name: "Tea, Coffee & Milk" },
  { id: "sugar", name: "Sugar & Salt" },
  { id: "household", name: "Household Essentials" }
];

const sampleProducts = [
  { id: "1", name: "Long-Grain Rice", category: "rice", price: 85, unit: "kg", stock: 30, discount: 10, featured: true, description: "Long-grain white rice for dal bhat and everyday meals." },
  { id: "2", name: "Red Masoor Dal", category: "dal", price: 160, unit: "kg", stock: 14, discount: 0, featured: true, description: "Split red lentils that cook quickly for dal, soups and stews." },
  { id: "3", name: "Sunflower Oil", category: "oil", price: 250, unit: "litre", stock: 12, discount: 8, featured: true, description: "A mild cooking oil for sautéing, frying and everyday meals." },
  { id: "4", name: "Tea Biscuits", category: "snacks", price: 30, unit: "packet", stock: 18, discount: 0, featured: true, description: "Crisp round biscuits to enjoy with a cup of tea." },
  { id: "5", name: "Instant Noodles", category: "noodles", price: 20, unit: "packet", stock: 20, discount: 5, featured: false, description: "Quick-cooking noodles with a packet of seasoning." },
  { id: "6", name: "Black Tea", category: "tea", price: 110, unit: "packet", stock: 10, discount: 0, featured: false, description: "Loose black tea for a strong cup of chiya." },
  { id: "7", name: "White Sugar", category: "sugar", price: 105, unit: "kg", stock: 14, discount: 0, featured: false, description: "Granulated sugar for tea, desserts and baking." },
  { id: "8", name: "Garam Masala", category: "spices", price: 2, unit: "gram", stock: 250, discount: 0, featured: false, description: "A fragrant ground spice blend for curries and vegetables." },
  { id: "9", name: "Laundry Soap Bar", category: "household", price: 45, unit: "piece", stock: 0, discount: 0, featured: false, description: "A bar of soap for hand-washing clothes." }
];

const storageKey = "diyaDiwasKirana";
const sampleShop = {
  phone: "98XXXXXXXX (sample)",
  hours: "7:00 AM–7:00 PM daily (sample)",
  description: "Your local grocery shop for pantry staples and household essentials in Aarughat, Gorkha."
};

// Read fresh data before changing it so navigation and separate tabs use the same values.
function readStore() {
  const saved = localStorage.getItem(storageKey);
  if (saved) {
    return JSON.parse(saved);
  }
  return { products: sampleProducts, cart: [], orders: [], reviews: [], shop: sampleShop, nextOrder: 1 };
}

function saveStore(store) {
  localStorage.setItem(storageKey, JSON.stringify(store));
}

// Products, categories and cart items all have an id.
function findById(list, id) {
  for (const item of list) {
    if (item.id === id) {
      return item;
    }
  }
  return null;
}

function getCategory(id) {
  return findById(categories, id);
}

function findOrder(orders, number) {
  for (const order of orders) {
    if (order.number === number) {
      return order;
    }
  }
  return null;
}

// Escape text before inserting saved customer or admin input into HTML.
function escapeText(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

function productImage(product, lazy) {
  const fallback = "images/" + product.category + ".jpg";
  const source = product.image || fallback;
  let loading = "";
  if (lazy) {
    loading = ' loading="lazy"';
  }
  return '<img src="' + escapeText(source) + '" data-fallback="' + fallback +
    '" alt="' + escapeText(product.name) + '"' + loading + '>';
}

// If an edited image path fails, use the category picture.
document.addEventListener("error", function (event) {
  const image = event.target;
  if (image.tagName === "IMG" && image.dataset.fallback) {
    const fallback = image.dataset.fallback;
    delete image.dataset.fallback;
    if (image.getAttribute("src") !== fallback) {
      image.src = fallback;
    }
  }
}, true);

function money(amount) {
  return "Rs. " + amount.toLocaleString("en-NP", { maximumFractionDigits: 2 });
}

function roundMoney(amount) {
  return Math.round(amount * 100) / 100;
}

function salePrice(product) {
  return roundMoney(product.price * (100 - product.discount) / 100);
}

function priceLabel(product) {
  let price = "<p class='price'>";
  if (product.discount > 0) {
    price += "<del>" + money(product.price) + "</del> ";
  }
  return price + money(salePrice(product)) + " <small>/ " + product.unit + "</small></p>";
}

function quantityStep(unit) {
  if (unit === "kg" || unit === "litre") {
    return 0.5;
  }
  return 1;
}

function validQuantity(quantity, unit) {
  return quantity > 0 && Number.isInteger(quantity / quantityStep(unit));
}

function stockLabel(product) {
  if (product.stock === 0) {
    return '<p class="stock unavailable">Out of Stock</p>';
  }
  return '<p class="stock">In Stock · ' + product.stock + " " + product.unit + " available</p>";
}

// Match cart rows to the latest products and trim unavailable quantities.
function reconcileCart(store) {
  let changed = false;
  const availableCart = [];
  for (const item of store.cart) {
    const product = findById(store.products, item.id);
    if (!product || product.stock === 0 || !validQuantity(item.quantity, product.unit)) {
      changed = true;
    } else {
      const quantity = Math.min(item.quantity, product.stock);
      if (quantity !== item.quantity) {
        changed = true;
      }
      availableCart.push({ id: item.id, quantity: quantity });
    }
  }
  store.cart = availableCart;
  return changed;
}

function cartLines(store) {
  const lines = [];
  for (const item of store.cart) {
    const product = findById(store.products, item.id);
    const unitPrice = salePrice(product);
    const subtotal = roundMoney(item.quantity * unitPrice);
    const line = {
      id: product.id,
      name: product.name,
      unit: product.unit,
      quantity: item.quantity,
      price: product.price,
      discount: product.discount,
      unitPrice: unitPrice,
      subtotal: subtotal
    };
    lines.push(line);
  }
  return lines;
}

function orderTotal(lines) {
  let total = 0;
  for (const line of lines) {
    total += line.subtotal;
  }
  return roundMoney(total);
}

function updateCartCount(store) {
  const badge = document.querySelector(".cart-count");
  if (!badge) {
    return;
  }
  let count = 0;
  for (const item of store.cart) {
    count += item.quantity;
  }
  badge.textContent = count;
  badge.parentElement.setAttribute("aria-label", "Shopping cart, " + count + " items");
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.textContent = "";
  }, 3500);
}

function addToCart(id, quantity) {
  const store = readStore();
  reconcileCart(store);
  const product = findById(store.products, id);
  if (!product || !validQuantity(quantity, product.unit)) {
    showToast("Choose a valid quantity and try again.");
    return;
  }

  const item = findById(store.cart, id);
  let currentQuantity = 0;
  if (item) {
    currentQuantity = item.quantity;
  }

  if (currentQuantity + quantity > product.stock) {
    showToast("Only " + product.stock + " " + product.unit + " in stock. Your cart already has " + currentQuantity + ".");
    return;
  }

  if (item) {
    item.quantity += quantity;
  } else {
    store.cart.push({ id: id, quantity: quantity });
  }
  saveStore(store);
  updateCartCount(store);
  showToast(product.name + " added to your cart.");
}

// The public pages share a header and footer so navigation is the same everywhere.
const header = document.getElementById("store-header");
if (header) {
  const store = readStore();
  reconcileCart(store);
  const shop = store.shop;
  const basket = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10h18l-2 9H5zM7 10l4-6m6 6-4-6m-4 9 1 3m5-3-1 3"/></svg>';
  const cartIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4h3l3 11h10l3-8H6"/><circle cx="9" cy="19" r="1"/><circle cx="17" cy="19" r="1"/></svg>';
  const links = '<a href="index.html">Home</a><a href="products.html">Products</a>' +
    '<a href="index.html#about">About Us</a><a href="index.html#contact">Contact</a>';

  header.innerHTML = '<div class="container header-row"><a class="brand" href="index.html">' +
    '<span class="brand-mark">' + basket + '</span><span>Diya and Diwas<br>Kirana Pasal</span></a>' +
    '<nav class="site-nav" aria-label="Main navigation">' + links + '</nav>' +
    '<a class="cart-link" href="cart.html">' + cartIcon + '<span class="cart-text">Cart</span><span class="cart-count">0</span></a></div>';

  document.getElementById("store-footer").innerHTML =
    '<div class="container"><div class="footer-grid"><div><h2>Diya and Diwas Kirana Pasal</h2><p>' +
    escapeText(shop.description) + '</p></div><nav aria-label="Footer navigation"><h3>Quick Links</h3>' +
    links + '</nav><div><h3>Contact</h3><p>Aarughat, Gorkha, Nepal<br>' + escapeText(shop.phone) +
    '<br>' + escapeText(shop.hours) + '</p></div></div><p class="copyright">© ' +
    new Date().getFullYear() + ' Diya and Diwas Kirana Pasal. College demonstration project.</p></div>';

  for (const field of document.querySelectorAll("[data-phone]")) {
    field.textContent = shop.phone;
  }
  for (const field of document.querySelectorAll("[data-hours]")) {
    field.textContent = shop.hours;
  }
  const page = location.pathname.split("/").pop() || "index.html";
  for (const link of header.querySelectorAll(".site-nav a")) {
    if (link.getAttribute("href") === page) {
      link.setAttribute("aria-current", "page");
    }
  }
  updateCartCount(store);
}

// Refresh saved values if the browser restores an older copy of this page.
window.addEventListener("pageshow", function (event) {
  if (event.persisted) {
    location.reload();
  }
});

