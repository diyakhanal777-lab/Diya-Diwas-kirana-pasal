# PROJECT: Diya and Diwas Kirana Pasal – Online Grocery Shopping Website

## 1. Project Introduction

Create a complete and attractive online grocery shopping website for **Diya and Diwas Kirana Pasal**, located in Aarughat, Gorkha, Nepal.

This is a first-semester Software Engineering college project. The purpose is to demonstrate basic knowledge of HTML, CSS and JavaScript through a simple grocery shopping website.

I want the website to look modern, clean and professional, but the code must remain very simple and beginner-friendly.

**This is a student project, not a large commercial e-commerce platform.**

Do not make the project unnecessarily vast or complicated.

## 2. Technology Requirements

Use ONLY:

- HTML
- CSS
- JavaScript

Do not use:

- React
- Angular
- Vue
- Bootstrap
- Tailwind CSS
- Node.js
- External frameworks or complicated libraries.

Use basic HTML elements, simple CSS properties and fundamental JavaScript concepts.

### Coding style

The code should be suitable for a first-semester student.

Use:

- Basic HTML structure and tags.
- Simple CSS selectors and classes.
- Basic colours, margins, padding and borders.
- Flexbox and simple CSS Grid where needed.
- Simple JavaScript variables.
- Functions.
- If/else statements.
- Basic loops.
- Arrays and objects.
- DOM manipulation.
- Event listeners.
- localStorage for saving demonstration data in the browser.

Avoid:

- Advanced JavaScript concepts.
- Complex programming patterns.
- Unnecessarily complicated functions.
- Excessive nested conditions.
- Unnecessary files.
- Over-engineered code.

Write clear variable and function names.

Add simple comments to explain important parts of the code.

Do not compress the code to make it shorter. I want to understand what each section does.

## 3. Website Design and Theme

Create a modern grocery shopping website using this colour combination:

- Forest green as the primary colour.
- White as the main background.
- Light cream as the secondary background.
- Dark grey or black for text.
- Green buttons with white text.
- Subtle red or light green discount labels.

Design requirements:

- Clean and attractive layout.
- Simple navigation bar.
- Beautiful product cards.
- Consistent product images.
- Good spacing.
- Readable fonts.
- Simple hover effects.
- Minimal animations.
- Responsive design.

Do not make the website look like a complicated corporate dashboard.

Website name: Diya and Diwas Kirana Pasal.

Tagline: "Your Everyday Groceries, Just a Click Away!"

Display prices in Nepali Rupees (Rs.).

## 4. Public Customer Website

Create the normal shopping website that customers can access.

Customers should not need to register or log in.

### A. Navigation Bar

Include:

- Shop name/logo.
- Home.
- Products.
- About Us.
- Contact.
- Shopping Cart icon.

The cart icon should display the current number of items in the cart.

Make the navigation responsive for mobile devices.

**Important:** Do not show an admin login button or admin dashboard link anywhere on the public website.

### B. Homepage Hero Section

Create a welcoming homepage section.

Left side:

- Welcome to Diya and Diwas Kirana Pasal.
- Your Everyday Groceries, Just a Click Away!
- A short introduction.
- Shop Now button.

Right side:

- A photograph of my actual grocery shop.

Keep the shop photograph replaceable through an image file in the images folder.

### C. Grocery Categories

Display these nine categories:

1. Rice & Grains
2. Dal & Pulses
3. Oil & Ghee
4. Spices & Masala
5. Snacks & Biscuits
6. Noodles & Pasta
7. Tea, Coffee & Milk
8. Sugar & Salt
9. Household Essentials

Each category should have:

- A representative image.
- Category name.
- Clickable category card.

When a customer selects a category, display only the products from that category.

Do not include a vegetable category.

### D. Featured Products

Display around four to eight featured products on the homepage.

Each product card should show:

- Product image.
- Product name.
- Price.
- Unit.
- Stock availability.
- Discount label if applicable.
- Add to Cart button.
- View Details option.

Use sample grocery products such as rice, dal, oil, noodles, biscuits, tea, sugar and other everyday grocery items.

### E. Special Offers

Create a simple discount section.

Display only products with an active discount.

Show:

- Product image.
- Product name.
- Original price with a line through it.
- Discounted price.
- Discount percentage.

Calculate discounted prices using simple JavaScript.

Do not use coupon codes.

### F. About Us

Use this introduction:

"Welcome to Diya and Diwas Kirana Pasal, your local grocery store in Aarughat, Gorkha. We aim to make everyday grocery shopping simple and convenient by providing essential grocery products to our customers."

### G. Contact Us

Display:

- Shop name.
- Location: Aarughat, Gorkha, Nepal.
- Phone number.
- Opening hours.

Use clearly marked editable sample information where actual details have not been provided.

### H. Footer

Include:

- Shop name.
- Short description.
- Navigation links.
- Contact information.
- Copyright information.

## 5. Products Page

Create a separate products page.

Include:

- All Grocery Products heading.
- Search bar.
- Category filter.
- All Products option.
- Product cards.

Search should work using product names.

Category filtering should work using JavaScript.

Each product card should display:

- Image.
- Product name.
- Category.
- Price.
- Unit.
- Stock availability.
- Discount if available.
- Add to Cart.
- View Details.

For out-of-stock products:

- Display an Out of Stock label.
- Disable the Add to Cart button.

Support different product units:

- kg
- gram
- litre
- packet
- piece
- bottle
- dozen

Examples:

- Rice – Rs. 85/kg.
- Noodles – Rs. 20/packet.
- Oil – Rs. 250/litre.
- Biscuit – Rs. 30/packet.

These are sample prices and can be changed.

## 6. Product Details

When customers click View Details, display:

- Large product image.
- Product name.
- Category.
- Description.
- Price and unit.
- Discounted price if applicable.
- Stock availability.
- Quantity selection.
- Add to Cart button.

Keep the product details layout simple.

## 7. Shopping Cart

Create a working shopping cart using JavaScript.

When customers click Add to Cart:

- Add the selected product to the cart.
- Update the cart count.
- Display a small success message.

The cart page should display:

- Product image.
- Product name.
- Price.
- Quantity.
- Increase quantity button.
- Decrease quantity button.
- Remove button.
- Subtotal.

At the bottom show:

- Total amount.
- Continue Shopping button.
- Proceed to Checkout button.

Important:

- Prevent customers from adding more than the available stock.
- Automatically calculate totals.
- Apply discounts automatically.
- Save cart information in localStorage so it remains after refreshing the page.
- Allow quantity changes.

For products sold by weight, allow simple quantities such as 0.5 kg, 1 kg and 2 kg.

For packet and piece products, use whole numbers.

## 8. Checkout Page

Create a simple checkout form.

Customer information:

- Full name.
- Phone number.
- Delivery address.
- Optional delivery instructions.

Order summary:

- Product names.
- Quantities.
- Prices.
- Discounts.
- Total amount.

Payment methods to display:

- Cash on Delivery.
- eSewa.
- Khalti.
- Fonepay (optional).

For this student project, payment options should be demonstrational. Do not pretend that real online payments are being processed.

Cash on Delivery should work as the default demonstration payment option.

### Place Order

When the customer clicks Place Order:

1. Check that all required fields are filled.
2. Validate the phone number.
3. Display the order summary.
4. Save the demonstration order using localStorage.
5. Generate a simple order number.
6. Display an order confirmation.

Do not allow an empty order.

## 9. Order Confirmation

After placing an order, show:

**Order Placed Successfully!**

Thank you for shopping with Diya and Diwas Kirana Pasal.

Display:

- Order number.
- Customer name.
- Ordered products.
- Quantities.
- Total amount.
- Payment method.
- Order status: Pending.

Keep this page simple and attractive.

## 10. Separate Admin Side

Create a separate admin section that can be accessed using a direct URL such as:

/admin.html

Do not show any admin link on the public customer website.

The admin section should be simple and easy to understand.

### A. Admin Login

Create an admin login page with:

- Shop name.
- Admin Login heading.
- Username.
- Password.
- Login button.

Use simple demonstration credentials and explain them in the README file.

This login is only for demonstrating the project, not for securing a real online business.

### B. Admin Dashboard

After login, show a simple dashboard with four cards:

- Total Products.
- Total Orders.
- Discounted Products.
- Customer Reviews.

Below the cards, display recent orders.

Do not add complicated charts or analytics.

### C. Manage Products

Allow the admin to:

- View all products.
- Add new products.
- Edit existing products.
- Delete products.
- Change product prices.
- Update stock quantities.
- Mark products as out of stock.
- Select featured products.

The Add Product form should contain:

- Product name.
- Category.
- Price.
- Unit.
- Stock quantity.
- Description.
- Image.
- Discount percentage.
- Featured product option.

Save product information using localStorage.

The public website should read the same saved product info

…
9:39 PM
Built Diya and Diwas Kirana Pasal, a complete local grocery shopping demo using plain HTML, CSS, and JavaScript.

Download the complete project ZIP · Read the setup guide

Extract the ZIP, open the project folder in VS Code, and launch index.html with Live Server. Open /admin.html at the same local address and sign in with admin and kirana123.

Verified in Chrome at desktop and mobile widths. The checks covered search and category filters, stock limits, half-kilogram quantities, discounted totals, checkout validation, saved orders and reviews, and admin changes appearing on the storefront in the same browser.

The homepage uses a labeled, generated storefront image. Replace images/shop.jpg with your actual shop photo. The sample phone number and opening hours can be edited in Admin → Shop Information.



9:51 PM

adminad

Diya-and-Diwas-Kirana-Pasal
README.md
Diya and Diwas Kirana Pasal
Diya and Diwas Kirana Pasal is a first-semester Software Engineering project for a grocery shop in Aarughat, Gorkha, Nepal. It shows how a customer can browse groceries, add items to a cart, and place a demonstration order. A separate admin area lets a student demonstrate how a shop could manage its products and orders.

Project purpose
The project demonstrates basic web development through one complete shopping example. It uses HTML for page structure, CSS for styling and responsive layouts, and JavaScript for interaction. The JavaScript uses functions, arrays, objects, loops, event listeners, and browser storage. The website needs no package installation, build command, or database.

Customer website
The homepage shows nine grocery categories, featured products, special offers, shop information, and contact details.
Customers can shop without an account. They can search by product name and combine the search with a category filter.
Product details show the description, stock, unit, price, and quantity selector. The catalogue uses Nepali rupees and supports kg, gram, litre, packet, piece, bottle, and dozen.
Quantities for kg and litre increase in steps of 0.5. The other units use whole numbers.
The cart saves items after a refresh. Customers can change quantities or remove products. The cart checks stock and uses the current discounted price automatically.
Checkout requires a name, mobile number, and delivery address. Delivery instructions are optional. The form accepts a 10-digit Nepali mobile number starting with 9, with an optional +977 prefix.
Cash on Delivery is selected by default. eSewa and Khalti are demonstration choices. The form saves the selected method with the order and collects no money or payment details.
The confirmation page shows an order number, line items, payment choice, total, and status. A customer may leave one rating and comment per order.
Admin website
Open admin.html from the same local website address. It takes you to the login page when you are signed out.

Field	Demo value
Username	admin
Password	kirana123
The dashboard counts products, orders, products with discounts, and reviews. It also shows recent orders.
Products lets you add, edit, and delete items. You can change prices and stock, mark items out of stock, and select featured products. The homepage shows up to eight featured products.
Discounts lets you set or remove a percentage. The current discounted price is calculated automatically. For example, a 10% discount on Rs. 85 gives Rs. 76.50 per kg.
Orders shows the customer contact details, delivery information, products, amount, and payment choice. You can change the order status to Pending, Confirmed, Delivered, or Cancelled.
Reviews shows customer ratings and comments and lets you delete them.
Shop Information lets you edit the phone, opening hours, and short description. The phone and opening hours come with editable sample values. The short description appears in the footer.
Folder structure
Diya-and-Diwas-Kirana-Pasal/
  index.html                Homepage
  products.html             Searchable grocery catalogue
  product-details.html      Details and quantity selection
  cart.html                 Cart and totals
  checkout.html             Delivery form and order summary
  order-success.html        Order confirmation and review form
  admin-login.html          Admin sign-in
  admin.html                Dashboard and management pages
  css/
    style.css               Shared styles and mobile layouts
    admin.css               Admin-specific styles
  js/
    script.js               Sample data, browser storage, prices and shared navigation
    products.js             Categories, catalogue, search and details
    cart.js                 Cart quantity and removal controls
    checkout.js             Checkout, confirmation and reviews
    admin.js                Demo login and admin features
  images/                   Storefront and grocery JPG files
  README.md                 Project guide
Run the project in VS Code
Extract the project ZIP if you downloaded it.
In VS Code, choose File > Open Folder and select the folder containing index.html.
Open Extensions, search for Live Server by Ritwick Dey, and install it if needed. Live Server only serves the files for preview. The website itself uses plain HTML, CSS, and JavaScript.
Right-click index.html in the Explorer and choose Open with Live Server.
Keep the same hostname and port for all pages. For example, if the browser opens http://127.0.0.1:5500/index.html, open http://127.0.0.1:5500/admin.html for the admin demo.
A local HTTP address gives every page access to the same browser storage. Opening individual files by double-clicking can lead to different storage behavior in different browsers.

Try the customer and admin flows
Open the homepage and choose Rice & Grains, or open Products and search for rice.
Open the rice details, enter 0.5 kg, and add it to the cart. At the starter price and discount, the subtotal for 0.5 kg is Rs. 38.25.
Open the cart and try the quantity buttons. Continue to checkout. Use fictional delivery details and a sample mobile number such as 9800000000.
Place the order and check that the confirmation shows the correct amount and Pending status. Submit a review.
Sign in at admin.html in the same browser profile and at the same local address. Find the order and review, then change the order status.
In Products, edit an item's price or stock. Refresh the customer catalogue to see the update. Use Shop Information to replace the sample contact details.
Replace the sample shop photo
The homepage uses images/shop.jpg. Replace it with a JPG of your actual shop using the same filename. In index.html, update the image's alternative text and remove the Sample storefront photo caption. The current storefront and grocery photographs are generated sample imagery. On an admin product form, you can enter a project-relative image path such as images/rice.jpg or a direct image URL. Leaving the field blank uses the category image.

How browser storage works
script.js reads and writes a single localStorage record named diyaDiwasKirana. It contains the products, cart, orders, reviews, shop information, and the next order number. On a fresh browser profile, the sample catalogue is used. Both sides read the same record when using the same browser profile and site address.

When an order is placed, checkout saves the order, deducts stock, and clears the cart in one update. A saved order keeps its original prices and quantities if a product changes later. Changing an order status only updates the status. To restore the sample catalogue and clear demo orders, remove the diyaDiwasKirana localStorage entry in your browser's developer tools, then reload.

The demo login uses sessionStorage. Logging out clears the login flag. Use the same tab to move from the admin login to the dashboard.

Project limitations
This is a local college demonstration. The browser holds all records, so they stay on that browser profile and site address. Use fictional customer information. The demo login can be inspected in the source code and provides no real security. The website has no real payment processing, delivery service, customer accounts, or server database.

Conclusion
The project shows how simple HTML, CSS, and JavaScript can work together to build a responsive grocery catalogue, cart, checkout, and admin demonstration.

Filter files
