// Payment processing
async function processPayment(userId, cart) {
  return new Promise((resolve, reject) => {
    const success = true; // simulate payment success
    if (success) {
      resolve("TXN56892");
    } else {
      reject(new Error("Payment failed"));
    }
  });
}

module.exports = { processPayment };