// This login is only for demonstrating the admin workflow.
const loginForm = document.getElementById("login-form");
const adminSessionKey = "diyaDiwasAdmin";

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const fields = loginForm.elements;
    if (fields.username.value.trim() === "admin" && fields.password.value === "kirana123") {
      sessionStorage.setItem(adminSessionKey, "yes");
      location.href = "admin.html";
    } else {
      document.getElementById("login-message").textContent = "The username or password is incorrect.";
    }
  });
} else if (sessionStorage.getItem(adminSessionKey) !== "yes") {
  location.replace("admin-login.html");
} else {
  openAdmin();
}

function openAdmin() {
  const main = document.getElementById("main");
  const productForm = document.getElementById("product-form");
  const shopForm = document.getElementById("shop-form");
  const productList = document.getElementById("product-list");
  const discounts = document.getElementById("discount-list");
  const orderList = document.getElementById("order-list");
  const reviewList = document.getElementById("review-list");
  const message = document.getElementById("admin-message");
  const orderStatuses = ["Pending", "Confirmed", "Delivered", "Cancelled"];
  let editingId = "";

  for (const category of categories) {
    productForm.elements.category.add(new Option(category.name, category.id));
  }

  function tell(text, isError) {
    message.textContent = text;
    message.classList.toggle("error", Boolean(isError));
  }

  function renderDashboard(store) {
    let discounted = 0;
    for (const product of store.products) {
      if (product.discount > 0) {
        discounted += 1;
      }
    }
    const stats = [
      { label: "Total Products", count: store.products.length },
      { label: "Total Orders", count: store.orders.length },
      { label: "Discounted Products", count: discounted },
      { label: "Customer Reviews", count: store.reviews.length }
    ];
    let cards = "";
    for (const stat of stats) {
      cards += '<div class="stat">' + stat.label + '<strong>' + stat.count + '</strong></div>';
    }
    document.getElementById("stats").innerHTML = cards;

    let recent = "";
    for (const order of store.orders.slice(-5).reverse()) {
      recent += '<tr><td>' + order.number + '</td><td>' + escapeText(order.customer) + '</td><td>' +
        money(order.total) + '</td><td>' + order.status + '</td></tr>';
    }
    const recentOrders = document.getElementById("recent-orders");
    if (recent === "") {
      recentOrders.innerHTML = '<p class="empty">No orders have been placed yet.</p>';
      return;
    }
    recentOrders.innerHTML =
      '<div class="table-wrap" tabindex="0" aria-label="Recent orders table"><table><thead><tr>' +
      '<th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead><tbody>' + recent +
      '</tbody></table></div>';
  }

  function renderProducts(store) {
    let rows = "";
    for (const product of store.products) {
      let mark = "";
      let featured = "No";
      if (product.stock > 0) {
        mark = '<button class="text-button" type="button" data-product-action="stock">Mark Out of Stock</button>';
      }
      if (product.featured) {
        featured = "Yes";
      }
      rows += '<tr data-product="' + product.id + '"><td><strong>' + escapeText(product.name) + '</strong><br><small>' +
        escapeText(getCategory(product.category).name) + '</small></td><td>' + priceLabel(product) + '</td><td>' +
        stockLabel(product) + '</td><td>' + featured +
        '</td><td><div class="actions"><button class="button secondary" type="button" data-product-action="edit">Edit</button>' +
        mark + '<button class="text-button" type="button" data-product-action="delete">Delete</button></div></td></tr>';
    }
    if (rows === "") {
      productList.innerHTML = '<p class="empty">No products. Use Add Product to create one.</p>';
      return;
    }
    productList.innerHTML =
      '<div class="table-wrap" tabindex="0" aria-label="Products table"><table><thead><tr>' +
      '<th>Product</th><th>Price</th><th>Stock</th><th>Featured</th><th>Actions</th></tr></thead><tbody>' +
      rows + '</tbody></table></div>';
  }

  function renderDiscounts(store) {
    let forms = "";
    for (const product of store.products) {
      let removeDisabled = "";
      if (product.discount === 0) {
        removeDisabled = " disabled";
      }
      forms += '<form class="discount-row" data-product="' + product.id + '"><div><h3>' + escapeText(product.name) +
        '</h3>' + priceLabel(product) + '</div><label>Discount (%)<input name="discount" type="number" min="0" max="100" step="1" required value="' +
        product.discount + '"></label><div class="actions"><button class="button" type="submit">Save Discount</button>' +
        '<button class="button secondary" type="button" data-remove-discount' + removeDisabled +
        '>Remove Discount</button></div></form>';
    }
    discounts.innerHTML = forms || '<p class="empty">Add a product before applying a discount.</p>';
  }

  function renderOrders(store) {
    let cards = "";
    for (const order of store.orders.slice().reverse()) {
      let items = "";
      for (const line of order.lines) {
        items += '<li>' + escapeText(line.name) + ' · ' + line.quantity + ' ' + line.unit + '</li>';
      }
      let options = "";
      for (const status of orderStatuses) {
        let selected = "";
        if (status === order.status) {
          selected = " selected";
        }
        options += '<option' + selected + '>' + status + '</option>';
      }
      let instructions = "";
      if (order.instructions) {
        instructions = '<p>Delivery instructions: ' + escapeText(order.instructions) + '</p>';
      }
      cards += '<article class="panel"><h2>Order ' + order.number + '</h2><p><strong>' +
        escapeText(order.customer) + '</strong><br>' + escapeText(order.phone) + '<br>' +
        escapeText(order.address) + '</p>' +
        instructions +
        '<ul>' + items + '</ul><p><strong>Total</strong> ' + money(order.total) + '<br><strong>Payment</strong> ' +
        escapeText(order.payment) + '</p><label>Order status<select data-order="' + order.number + '">' +
        options + '</select></label></article>';
    }
    orderList.innerHTML = cards || '<p class="empty">No orders have been placed yet.</p>';
  }

  function renderReviews(store) {
    let cards = "";
    for (const review of store.reviews.slice().reverse()) {
      cards += '<article class="panel"><h3>' + escapeText(review.customer) + '</h3><p>' +
        review.rating + ' of 5 stars · Order ' + review.order + '</p><p>' + escapeText(review.comment) +
        '</p><button class="text-button" type="button" data-review="' + review.order + '">Delete Review</button></article>';
    }
    reviewList.innerHTML = cards || '<p class="empty">No reviews have been submitted yet.</p>';
  }

  function showAdminView() {
    const navLinks = main.querySelectorAll(".admin-nav a");
    let page = "#dashboard";
    for (const link of navLinks) {
      if (link.hash === location.hash) {
        page = link.hash;
      }
    }
    for (const view of main.querySelectorAll(".admin-view")) {
      view.hidden = "#" + view.id !== page;
    }
    for (const link of navLinks) {
      if (link.hash === page) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    }
    tell("");
    renderAdmin();
  }

  function renderAdmin() {
    const store = readStore();
    renderDashboard(store);
    renderProducts(store);
    renderDiscounts(store);
    renderOrders(store);
    renderReviews(store);
    shopForm.elements.phone.value = store.shop.phone;
    shopForm.elements.hours.value = store.shop.hours;
    shopForm.elements.description.value = store.shop.description;
  }

  function showProductForm(product) {
    const fields = productForm.elements;
    productForm.reset();
    editingId = "";
    let title = "Add Product";
    if (product) {
      title = "Edit Product";
      editingId = product.id;
      fields.productName.value = product.name;
      fields.category.value = product.category;
      fields.price.value = product.price;
      fields.unit.value = product.unit;
      fields.stock.value = product.stock;
      fields.description.value = product.description;
      fields.image.value = product.image || "";
      fields.discount.value = product.discount;
      fields.featured.checked = product.featured;
    }
    fields.stock.step = quantityStep(fields.unit.value);
    document.getElementById("product-form-title").textContent = title;
    productForm.hidden = false;
    fields.productName.focus();
  }

  document.getElementById("new-product").addEventListener("click", function () {
    tell("");
    showProductForm();
  });
  document.getElementById("cancel-product").addEventListener("click", function () {
    productForm.hidden = true;
    tell("");
    document.getElementById("new-product").focus();
  });
  productForm.elements.unit.addEventListener("change", function () {
    productForm.elements.stock.step = quantityStep(productForm.elements.unit.value);
  });

  productForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const fields = productForm.elements;
    const store = readStore();
    const name = fields.productName.value.trim();
    const description = fields.description.value.trim();
    const image = fields.image.value.trim();
    const stock = Number(fields.stock.value);

    if (!name || !description) {
      tell("Enter a product name and description.", true);
      return;
    }
    if (image && !/^(images\/[^<>]+|https?:\/\/[^\s]+)$/i.test(image)) {
      tell("Use an image path starting with images/ or an HTTP or HTTPS image URL.", true);
      fields.image.focus();
      return;
    }

    const product = {
      id: editingId || "p" + Date.now(),
      name: name, category: fields.category.value, price: Number(fields.price.value),
      unit: fields.unit.value, stock: stock, description: description, image: image,
      discount: Number(fields.discount.value), featured: fields.featured.checked
    };
    if (editingId) {
      const currentProduct = findById(store.products, editingId);
      if (!currentProduct) {
        tell("This product was deleted. Open the Add Product form to create a new one.", true);
        return;
      }
      if (currentProduct.unit !== product.unit) {
        // Remove the old cart quantity when the unit of sale changes.
        const cartItem = findById(store.cart, editingId);
        if (cartItem) {
          store.cart.splice(store.cart.indexOf(cartItem), 1);
        }
      }
      store.products[store.products.indexOf(currentProduct)] = product;
    } else {
      store.products.push(product);
    }
    saveStore(store);
    productForm.hidden = true;
    renderAdmin();
    if (editingId) {
      tell("Product updated.");
    } else {
      tell("Product added.");
    }
    document.getElementById("new-product").focus();
  });

  // Read the clicked button's action and the product ID from its table row.
  productList.addEventListener("click", function (event) {
    const button = event.target.closest("[data-product-action]");
    if (!button) {
      return;
    }
    const store = readStore();
    const product = findById(store.products, button.closest("[data-product]").dataset.product);
    if (!product) {
      renderAdmin();
      tell("This product was already removed.", true);
      return;
    }
    const action = button.dataset.productAction;
    if (action === "edit") {
      tell("");
      showProductForm(product);
      return;
    }
    if (action === "stock") {
      product.stock = 0;
      tell(product.name + " marked out of stock.");
    } else if (window.confirm("Delete " + product.name + "?")) {
      store.products.splice(store.products.indexOf(product), 1);
      if (editingId === product.id) {
        productForm.hidden = true;
      }
      tell("Product deleted.");
    } else {
      return;
    }
    saveStore(store);
    renderAdmin();
  });

  function changeDiscount(id, percent) {
    const store = readStore();
    const product = findById(store.products, id);
    if (!product) {
      renderAdmin();
      tell("This product was already removed.", true);
      return;
    }
    product.discount = percent;
    saveStore(store);
    renderAdmin();
    if (percent > 0) {
      tell("Discount saved. New price " + money(salePrice(product)) + " per " + product.unit + ".");
    } else {
      tell("Discount removed.");
    }
  }

  discounts.addEventListener("submit", function (event) {
    event.preventDefault();
    changeDiscount(event.target.dataset.product, Number(event.target.elements.discount.value));
  });
  discounts.addEventListener("click", function (event) {
    const button = event.target.closest("[data-remove-discount]");
    if (button) {
      changeDiscount(button.form.dataset.product, 0);
    }
  });

  orderList.addEventListener("change", function (event) {
    const select = event.target;
    if (!select.dataset.order) {
      return;
    }
    const store = readStore();
    const order = findOrder(store.orders, select.dataset.order);
    if (order && orderStatuses.includes(select.value)) {
      order.status = select.value;
      saveStore(store);
      renderDashboard(store);
      tell(order.number + " updated to " + order.status + ".");
    }
  });

  reviewList.addEventListener("click", function (event) {
    const button = event.target.closest("[data-review]");
    if (!button || !window.confirm("Delete this review?")) {
      return;
    }
    const store = readStore();
    const remainingReviews = [];
    for (const review of store.reviews) {
      if (review.order !== button.dataset.review) {
        remainingReviews.push(review);
      }
    }
    store.reviews = remainingReviews;
    saveStore(store);
    renderAdmin();
    tell("Review deleted.");
  });

  shopForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const fields = shopForm.elements;
    const shop = {
      phone: fields.phone.value.trim(),
      hours: fields.hours.value.trim(),
      description: fields.description.value.trim()
    };
    if (!shop.phone || !shop.hours || !shop.description) {
      tell("Fill in all three shop information fields.", true);
      return;
    }
    const store = readStore();
    store.shop = shop;
    saveStore(store);
    tell("Shop information saved.");
  });

  document.getElementById("logout").addEventListener("click", function () {
    sessionStorage.removeItem(adminSessionKey);
    location.href = "admin-login.html";
  });

  window.addEventListener("hashchange", showAdminView);
  main.hidden = false;
  showAdminView();
}
