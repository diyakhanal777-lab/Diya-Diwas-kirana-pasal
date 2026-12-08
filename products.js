const products = readStore().products;

function discountLabel(product) {
  if (product.discount > 0) {
    return '<span class="discount">' + product.discount + '% off</span>';
  }
  return "";
}

function productCard(product) {
  const category = getCategory(product.category);
  let disabled = "";
  if (product.stock === 0) {
    disabled = " disabled";
  }
  const badge = discountLabel(product);
  return '<article class="product-card">' + productImage(product, true) + badge +
    '<div class="product-copy"><p class="product-category">' + escapeText(category.name) +
    '</p><h3>' + escapeText(product.name) + '</h3>' + priceLabel(product) + stockLabel(product) +
    '<div class="product-actions"><button class="button" type="button" data-add="' + product.id +
    '"' + disabled + '>Add to Cart</button><a href="product-details.html?id=' + product.id +
    '">View Details</a></div></div></article>';
}

function showProducts(container, list, emptyMessage) {
  if (list.length === 0) {
    container.innerHTML = '<p class="empty">' + emptyMessage + '</p>';
    return;
  }
  let cards = "";
  for (const product of list) {
    cards += productCard(product);
  }
  container.innerHTML = cards;

  // Each button stores its product ID in the HTML data-add attribute.
  const buttons = container.querySelectorAll("[data-add]");
  for (const button of buttons) {
    button.addEventListener("click", addCardProduct);
  }
}

function addCardProduct(event) {
  const id = event.currentTarget.dataset.add;
  const product = findById(readStore().products, id);
  if (!product) {
    showToast("This product is no longer available.");
    return;
  }
  const quantity = Math.min(1, product.stock);
  addToCart(id, quantity);
}

// Homepage category links select the matching filter on the products page.
const categoryCards = document.getElementById("categories");
if (categoryCards) {
  let categoryLinks = "";
  for (const category of categories) {
    categoryLinks += '<a class="category-card" href="products.html?category=' + category.id +
      '"><img src="images/' + category.id + '.jpg" alt=""><span>' + escapeText(category.name) + '</span></a>';
  }

  categoryCards.innerHTML = categoryLinks;

  const featured = [];
  const offers = [];
  for (const product of products) {
    if (product.featured && featured.length < 8) {
      featured.push(product);
    }
    if (product.discount > 0) {
      offers.push(product);
    }
  }
  showProducts(document.getElementById("featured"), featured, "No featured products at the moment.");
  showProducts(document.getElementById("offers"), offers, "No special offers at the moment.");
}

const params = new URLSearchParams(location.search);
const search = document.getElementById("search");
const categoryFilter = document.getElementById("category");

function filterProducts() {
  const query = search.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const matching = [];

  // Add the product only when both filters match.
  for (const product of products) {
    const nameMatches = product.name.toLowerCase().includes(query);
    const categoryMatches = category === "" || product.category === category;
    if (nameMatches && categoryMatches) {
      matching.push(product);
    }
  }

  let resultLabel = matching.length + " products";
  if (matching.length === 1) {
    resultLabel = "1 product";
  }
  document.getElementById("results").textContent = resultLabel;
  showProducts(document.getElementById("products"), matching, "No matching products. Try another name or category.");
}

if (search) {
  for (const category of categories) {
    categoryFilter.add(new Option(category.name, category.id));
  }
  if (getCategory(params.get("category"))) {
    categoryFilter.value = params.get("category");
  }
  search.addEventListener("input", filterProducts);
  categoryFilter.addEventListener("change", filterProducts);
  filterProducts();
}

const details = document.getElementById("product-details");
if (details) {
  const product = findById(products, params.get("id"));
  if (!product) {
    details.innerHTML = '<h1>Product Unavailable</h1><p>This product could not be found.</p>';
  } else {
    let controls = '<button class="button" type="button" disabled>Add to Cart</button>';
    if (product.stock > 0) {
      const step = quantityStep(product.unit);
      controls = '<form id="detail-form"><label class="detail-quantity">Quantity (' + product.unit +
        ')<input name="quantity" type="number" required min="' + step + '" step="' + step +
        '" max="' + product.stock + '" value="' + Math.min(1, product.stock) +
        '"></label><button class="button" type="submit">Add to Cart</button></form>';
    }
    details.innerHTML = '<div class="detail-grid">' + productImage(product, false) + '<div><p class="eyebrow">' +
      escapeText(getCategory(product.category).name) + '</p><h1>' + escapeText(product.name) +
      '</h1><p>' + escapeText(product.description) + '</p>' +
      discountLabel(product) +
      priceLabel(product) + stockLabel(product) + '<div class="actions">' + controls + '</div></div></div>';

    const form = document.getElementById("detail-form");
    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        addToCart(product.id, Number(form.elements.quantity.value));
      });
    }
  }
}
