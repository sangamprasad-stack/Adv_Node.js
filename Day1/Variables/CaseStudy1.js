// CaseStudy1.js

// ----------------------
// Scenario 1: Checkout System using Boolean
// ----------------------
console.log("=== Scenario 1: Checkout System ===");

let hasItems = new Boolean(true);       // Cart has items
let isLoggedIn = new Boolean(false);    // User not logged in
let paymentValid = new Boolean(true);   // Payment validated

if (hasItems && isLoggedIn && paymentValid) {
    console.log("Checkout successful!");
} else {
    console.log("Checkout failed. Please check cart, login, or payment.");
}

// ----------------------
// Scenario 2: Billing System Discount Calculation
// ----------------------
console.log("\n=== Scenario 2: Billing System Discount ===");

let price = 120;       // Example price per item
let quantity = 6;      // Example quantity

if (!Number.isInteger(quantity)) {
    console.log("Quantity must be an integer.");
} else {
    let total = price * quantity;

    if (total > 500) {
        total = total - (total * 0.10); // Apply 10% discount
    }

    let finalAmount = total.toFixed(2); // Round to 2 decimal places
    console.log("Final amount: ₹" + finalAmount);
}

// ----------------------
// Scenario 3: Registration Form Validation
// ----------------------
console.log("\n=== Scenario 3: Registration Form Validation ===");

let fullName = "   john doe   ";
let email = "john.doe@example.com";

// Remove leading/trailing spaces
fullName = fullName.trim();

// Capitalize first letter of the name
fullName = fullName.charAt(0).toUpperCase() + fullName.slice(1);

// Validate email contains "@"
if (email.includes("@")) {
    let domain = email.split("@")[1]; // Extract domain
    console.log(`Hello ${fullName}, your email domain is ${domain}`);
} else {
    console.log("Invalid email address.");
}