const cartContainer = document.getElementById("cart");

function renderCart(message) {
  const store = readStore();
  if (reconcileCart(store)) {
    saveStore(store);
    message = "Your cart was updated to match current stock.";
  }
  updateCartCount(store);

  let rows = "";
  const lines = cartLines(store);
  for (const line of lines) {
    const product = findById(store.products, line.id);
    const step = quantityStep(line.unit);
    let minusDisabled = "";
    let plusDisabled = "";
    if (line.quantity <= step) {
      minusDisabled = " disabled";
    }
    if (line.quantity + step > product.stock) {
      plusDisabled = " disabled";
    }
    rows += '<article class="cart-row">' + productImage(product, true) +
      '<div><h3><a href="product-details.html?id=' + line.id + '">' + escapeText(line.name) +
      '</a></h3>' + priceLabel(product) + '</div><div class="quantity-buttons" data-row="' + line.id + '">' +
      '<button class="button secondary" type="button" data-action="minus" aria-label="Decrease ' +
      escapeText(line.name) + ' quantity"' + minusDisabled + '>−</button>' +
      '<span>' + line.quantity + ' ' + line.unit + '</span>' +
      '<button class="button secondary" type="button" data-action="plus" aria-label="Increase ' +
      escapeText(line.name) + ' quantity"' + plusDisabled + '>+</button>' +
      '<button class="text-button" type="button" data-action="remove" aria-label="Remove ' +
      escapeText(line.name) + '">Remove</button></div><strong>' + money(line.subtotal) + '</strong></article>';
  }

  cartContainer.innerHTML = '<p class="form-message" role="status">' + (message || "") + '</p>';
  if (lines.length === 0) {
    cartContainer.innerHTML += '<p class="empty">Your cart is empty.</p><a class="button" href="products.html">Continue Shopping</a>';
    return;
  }
  cartContainer.innerHTML += rows + '<div class="cart-total"><p class="summary-total">Total ' +
    money(orderTotal(lines)) + '</p><div class="actions"><a class="button secondary" href="products.html">' +
    'Continue Shopping</a><a class="button" href="checkout.html">Proceed to Checkout</a></div></div>';
}

cartContainer.addEventListener("click", function (event) {
  const button = event.target.closest("[data-action]");
  if (!button) {
    return;
  }

  const store = readStore();
  const changed = reconcileCart(store);
  const id = button.parentElement.dataset.row;
  const action = button.dataset.action;
  const item = findById(store.cart, id);
  if (!item || changed) {
    renderCart();
    return;
  }

  const product = findById(store.products, id);
  const step = quantityStep(product.unit);
  let message = "Quantity updated.";
  if (action === "remove") {
    store.cart.splice(store.cart.indexOf(item), 1);
    message = "Product removed.";
  } else if (action === "plus" && item.quantity + step <= product.stock) {
    item.quantity += step;
  } else if (action === "minus" && item.quantity > step) {
    item.quantity -= step;
  } else {
    renderCart("Quantity is already at the available limit.");
    return;
  }

  saveStore(store);
  renderCart(message);
  const row = cartContainer.querySelector('[data-row="' + id + '"]');
  if (row) {
    const sameButton = row.querySelector('[data-action="' + action + '"]');
    if (!sameButton.disabled) {
      sameButton.focus();
    } else {
      row.querySelector('[data-action="remove"]').focus();
    }
  } else {
    cartContainer.querySelector("a").focus();
  }
});

renderCart();
