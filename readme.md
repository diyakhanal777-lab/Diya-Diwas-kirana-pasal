# Diya and Diwas Kirana Pasal

## Project Description

I made this website as a first-semester Software Engineering project for Diya and Diwas Kirana Pasal, a grocery shop in Aarughat, Gorkha, Nepal. The site lets customers browse groceries, check prices in Nepali rupees, and place a demo order. It also has an admin dashboard for managing the shop's products and orders.

## Features

### Customer Website

- Browse nine grocery categories, featured products, and special offers.
- Search for a product by name or filter the list by category.
- Open a product to see its photo, description, price, and availability.
- Add items to the cart, change quantities, or remove items. The cart checks stock and calculates discounts and totals automatically.
- Place a demo order without creating a customer account. The confirmation page shows the order number, total, payment choice, and status.
- Leave a rating and comment after placing an order.

### Admin Dashboard

- View recent orders and counts for products, orders, discounts, and reviews.
- Add, edit, or delete products. Set prices, stock quantities, discounts, and featured products.
- View orders and change their status to Pending, Confirmed, Delivered, or Cancelled.
- Read or delete customer reviews.
- Update the footer phone number, opening hours, and shop description.

The site works on desktop and mobile screens. Products, carts, orders, reviews, and shop settings are saved in the browser. Payment choices are for demonstration only. The site does not collect payments.

## Technologies Used

| Technology or tool | How it is used |
| --- | --- |
| HTML | Builds the pages, forms, and buttons |
| CSS | Styles the site and adjusts the layout for smaller screens |
| JavaScript | Handles searches, cart calculations, checkout, and admin actions |
| Browser storage | Keeps demo data using `localStorage` and tracks the admin login using `sessionStorage` |
| VS Code and Live Server | Opens and runs the project locally |

## Project Structure

```text
my_shop/
  index.html             Homepage, categories, offers, and contact details
  products.html          Grocery list with search and filters
  product-details.html   Details and quantity selection for one product
  cart.html              Shopping cart
  checkout.html          Delivery form and order summary
  order-success.html     Order confirmation and review form
  admin-login.html       Admin sign-in page
  admin.html             Admin dashboard
  style.css              Styles for all pages
  script.js              Shared shop data, prices, navigation, and storage
  products.js            Product listings, search, and filters
  cart.js                Cart actions and totals
  checkout.js            Checkout, order confirmation, and reviews
  admin.js               Admin login and management actions
  images/                Shop and product photos
  README.md              Project guide
```

## How to Use the Website

### As a Customer

1. Select **Shop Now** or choose a category from the homepage.
2. Open **View Details** for a product, choose a quantity, and add it to your cart.
3. Open the cart to check the items and total, then select **Proceed to Checkout**.
4. Enter a name, mobile number, and delivery address. For a demonstration, use fictional details and a sample mobile number such as `9800000000`.
5. Choose Cash on Delivery, eSewa, or Khalti and select **Place Order**. Keep the order number shown on the confirmation page. You can also submit a review there.

### As an Admin

Open `admin.html` and sign in with the demo username `admin` and password `kirana123`. Use **Products** to make catalogue changes, **Discounts** to manage offers, and **Orders** to check or update a demo order. **Reviews** shows customer feedback, and **Shop Information** lets you edit the shop details used by the site. Refresh the customer page to see saved product and shop updates.

## Author

Diya  
First-semester Software Engineering student
this is the overal thing about my website
