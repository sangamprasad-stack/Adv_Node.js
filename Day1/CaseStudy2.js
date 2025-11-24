// CaseStudy2.js

// ----------------------
// Custom Error Class
// ----------------------
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}

// ----------------------
// FoodItem Class
// ----------------------
class FoodItem {
    constructor(name, price, category = "Regular") {
        if (!name || price === undefined) {
            throw new ValidationError("Name and price must be provided.");
        }
        // Type conversion and validation
        price = Number(price);
        if (isNaN(price) || price <= 0) {
            throw new ValidationError("Price must be a valid positive number.");
        }

        this.name = name;
        this.price = price;
        this.category = category;
    }

    getTotalPrice() {
        return this.price;
    }
}

// ----------------------
// PremiumFoodItem Class (Inheritance)
// ----------------------
class PremiumFoodItem extends FoodItem {
    constructor(name, price, category, extraFee) {
        super(name, price, category);
        this.extraFee = Number(extraFee) || 0;
    }

    getTotalPrice() {
        return this.price + this.extraFee;
    }
}

// ----------------------
// Cart Class
// ----------------------
class Cart {
    constructor() {
        this.items = [];
    }

    // Add multiple items using spread operator
    addItems(...items) {
        items.forEach(item => {
            if (!(item instanceof FoodItem)) {
                throw new ValidationError("Invalid item added to cart.");
            }
            this.items.push(item);
        });
    }

    // Arrow function for calculation
    calculateTotal = () => {
        return this.items.reduce((sum, item) => sum + item.getTotalPrice(), 0);
    };

    // Print detailed bill
    printBill(originalTotal, discountedTotal) {
        console.log("\n=== Final Bill ===");
        console.log("Items:");
        this.items.forEach(item => console.log(`- ${item.name}`));
        console.log(`Original Total: ₹${originalTotal.toFixed(2)}`);
        console.log(`Discounted Total: ₹${discountedTotal.toFixed(2)}`);
    }
}

// ----------------------
// Closure for Discount
// ----------------------
function discountClosure(discountPercent) {
    return function(total) {
        return total - (total * discountPercent / 100);
    };
}

// ----------------------
// Execution Flow
// ----------------------
try {
    // Create food items
    const burger = new FoodItem("Burger", 150, "Fast Food");
    const pizza = new PremiumFoodItem("Pizza", 300, "Fast Food", 50);
    const fries = new FoodItem("Fries", 100);

    // Create cart and add items
    const cart = new Cart();
    cart.addItems(burger, pizza, fries);

    // Calculate total
    const originalTotal = cart.calculateTotal();

    // Apply discount using closure
    const applyDiscount = discountClosure(10); // 10% discount
    const discountedTotal = applyDiscount(originalTotal);

    // Simulate preparation time using setTimeout
    console.log("Preparing your order... Please wait.\n");
    setTimeout(() => {
        cart.printBill(originalTotal, discountedTotal);
    }, 3000);

} catch (error) {
    if (error instanceof ValidationError) {
        console.error("Validation Error:", error.message);
    } else {
        console.error("Unexpected Error:", error.message);
    }
}