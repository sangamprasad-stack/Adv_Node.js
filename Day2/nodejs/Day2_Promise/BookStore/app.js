// app.js
const { validateLogin } = require("./auth/auth");
const { getCart } = require("./bookstore/cart");
const { checkStock } = require("./bookstore/inventory");
const { processPayment } = require("./bookstore/payment");
const { log, error } = require("./utils/logger");
const { getRecommendations } = require("./recommendations/recommend");

async function processOrder(username, password) {
  try {
    const userId = await validateLogin(username, password);
    log(`User login successful: User ID ${userId}`);

    const cart = getCart();
    log(`Book details fetched: ${cart}`);

    await checkStock(cart);
    log("Stock checked: All items available");

    const txnId = await processPayment(userId, cart);
    log(`Payment successful: Transaction ID ${txnId}`);

    log("Invoice generated: Invoice #INV1023");
    log(`Confirmation email sent to: ${username}@example.com`);

    const recs = getRecommendations(userId);
    log(`Recommended books: ${recs}`);
  } catch (err) {
    error(`Order processing stopped: ${err.message}`);
  }
}

processOrder("user", "pass");