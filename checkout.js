// The same order summary is used on checkout and on the confirmation page.
function summaryList(lines, total) {
  let html = '<ul class="summary-list">';
  for (const line of lines) {
    html += '<li><span>' + escapeText(line.name) + '<br><small>' +
      line.quantity + ' ' + line.unit + ' × ' + money(line.unitPrice);
    if (line.discount > 0) {
      html += ' · ' + line.discount + '% off (was ' + money(line.price) + '/' + line.unit + ')';
    }
    html += '</small></span><strong>' + money(line.subtotal) + '</strong></li>';
  }
  return html + '</ul><p class="summary-total">Total ' + money(total) + '</p>';
}

const checkoutForm = document.getElementById("checkout-form");
if (checkoutForm) {
  const checkout = document.getElementById("checkout");
  const summary = document.getElementById("order-summary");
  const message = document.getElementById("checkout-message");
  const initialStore = readStore();
  const adjusted = reconcileCart(initialStore);
  if (adjusted) {
    saveStore(initialStore);
    message.textContent = "Your cart was updated to match current stock. Check the summary before placing your order.";
  }
  let shownLines = cartLines(initialStore);

  function showCheckoutSummary() {
    if (shownLines.length === 0) {
      checkout.classList.remove("checkout-grid");
      checkout.innerHTML = '<p class="empty">Your cart is empty. Add a product before checking out.</p>' +
        '<a class="button" href="products.html">Continue Shopping</a>';
      return;
    }
    summary.innerHTML = '<h2>Order Summary</h2>' + summaryList(shownLines, orderTotal(shownLines)) +
      '<a href="cart.html">Back to cart</a>';
  }

  showCheckoutSummary();

  checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const fields = checkoutForm.elements;
    const customer = fields.customer.value.trim();
    const phone = fields.phone.value.trim().replace(/[\s-]/g, "");
    const address = fields.address.value.trim();
    message.classList.add("error");

    if (!customer || !phone || !address) {
      message.textContent = "Enter your full name, phone number and delivery address.";
      return;
    }
    // A mobile number has ten digits and starts with 9 after the country code.
    let mobileNumber = phone;
    if (mobileNumber.startsWith("+977")) {
      mobileNumber = mobileNumber.slice(4);
    }
    if (mobileNumber.length !== 10 || !mobileNumber.startsWith("9") || /[^0-9]/.test(mobileNumber)) {
      message.textContent = "Enter a 10-digit Nepali mobile number starting with 9. You can include +977.";
      fields.phone.focus();
      return;
    }

    const store = readStore();
    const cartChanged = reconcileCart(store);
    const lines = cartLines(store);
    if (cartChanged || JSON.stringify(lines) !== JSON.stringify(shownLines)) {
      if (cartChanged) {
        saveStore(store);
      }
      shownLines = lines;
      showCheckoutSummary();
      updateCartCount(store);
      message.textContent = "Your cart changed. Check the updated summary, then place your order again.";
      return;
    }
    if (lines.length === 0) {
      return;
    }

    const order = {
      number: "DD-" + String(store.nextOrder).padStart(4, "0"),
      customer: customer,
      phone: phone,
      address: address,
      instructions: fields.instructions.value.trim(),
      payment: fields.payment.value,
      lines: lines,
      total: orderTotal(lines),
      status: "Pending",
      reviewed: false
    };

    // Save the order, reduced stock and cleared cart together.
    for (const line of lines) {
      const product = findById(store.products, line.id);
      product.stock -= line.quantity;
    }
    store.orders.push(order);
    store.nextOrder += 1;
    store.cart = [];
    saveStore(store);
    location.href = "order-success.html?order=" + order.number;
  });
}

const confirmation = document.getElementById("confirmation");
if (confirmation) {
  const number = new URLSearchParams(location.search).get("order");
  const order = findOrder(readStore().orders, number);
  const reviewForm = document.getElementById("review-form");
  const reviewMessage = document.getElementById("review-message");

  if (!order) {
    confirmation.innerHTML = '<h1>Order Confirmation</h1><p class="empty">This order was not found in this browser.</p>' +
      '<a class="button" href="products.html">Continue Shopping</a>';
  } else {
    confirmation.innerHTML = '<div class="confirmation-heading"><h1>Order Placed Successfully!</h1>' +
      '<p>Thank you for shopping with Diya and Diwas Kirana Pasal.</p></div>' +
      '<div class="panel"><h2>Order ' + order.number + '</h2><p><strong>Customer</strong> ' +
      escapeText(order.customer) + '<br><strong>Payment method</strong> ' + escapeText(order.payment) +
      '<br><strong>Order status</strong> ' + escapeText(order.status) + '</p>' +
      summaryList(order.lines, order.total) + '<a class="button" href="products.html">Continue Shopping</a></div>';
    reviewForm.hidden = order.reviewed;
    if (order.reviewed) {
      reviewMessage.textContent = "A review has already been submitted for this order.";
    }

    reviewForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const fields = reviewForm.elements;
      const comment = fields.comment.value.trim();
      if (!comment) {
        reviewMessage.textContent = "Please enter a comment.";
        return;
      }

      const store = readStore();
      const savedOrder = findOrder(store.orders, number);
      if (!savedOrder || savedOrder.reviewed) {
        reviewForm.hidden = true;
        reviewMessage.textContent = "This order is no longer available for review.";
        return;
      }
      store.reviews.push({ order: number, customer: savedOrder.customer, rating: Number(fields.rating.value), comment: comment });
      savedOrder.reviewed = true;
      saveStore(store);
      reviewForm.hidden = true;
      reviewMessage.textContent = "Thank you for your review.";
    });
  }
}
