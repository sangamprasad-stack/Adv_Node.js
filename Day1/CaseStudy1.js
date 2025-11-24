// --------------------
// CUSTOM ERRORS
// --------------------
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}
// --------------------
// USER CLASS
// --------------------
class User {
    constructor(name, email) {
        if (!name || !email) {
            throw new ValidationError("Name and Email are required");
        }
        this.name = name;
        this.email = email;
        this.createdAt = new Date();
    }
}
// --------------------
// SUBSCRIPTION CLASS
// --------------------
class Subscription {
    static company = "TechFlow Inc"; // Static property
    constructor(user, price, features = []) {
        if (!(user instanceof User)) {
            throw new ValidationError("Invalid user object");
        }
        price = Number(price); // type coercion
        if (isNaN(price) || price <= 0) {
            throw new ValidationError("Price must be a valid positive number");
        }
        this.user = user;
        this.price = price;
        this.features = [...features]; // Spread operator to clone array
    }
    calculateMonthlyBill() {
        return this.price;
    }
}
// --------------------
// PREMIUM SUBSCRIPTION (INHERITANCE)
// --------------------
class PremiumSubscription extends Subscription {
    constructor(user, price, features = [], bonusFeatures = []) {
        super(user, price, features);
        this.bonusFeatures = [...bonusFeatures];
    }
    calculateMonthlyBill() {
        return this.price + 500; // premium fee
    }
}
// ----------------------------
// CLOSURE: DISCOUNT ENGINE
// ----------------------------
function discountEngine(discountPercent) {
    return function (price) {
        return price - (price * discountPercent) / 100;
    };
}
// ----------------------------
// BILLING ENGINE WITH TIMERS
// ----------------------------
function startBilling(subscription) {
    let count = 0;
    const apply10Percent = discountEngine(10);
    const timer = setInterval(() => {
        count++;
        let original = subscription.calculateMonthlyBill();
        let afterDiscount = apply10Percent(original);
        console.log(`----- BILL #${count} -----`);
        console.log("User:", subscription.user.name);
        console.log("Subscription:", Subscription.company);
        console.log("Original Bill:", original);
        console.log("After Discount:", afterDiscount);
        console.log("-------------------------");
        if (count === 3) {
            clearInterval(timer); // Stop after 3 cycles
        }
    }, 1000);
    return timer;
}
// ----------------------------
// EXECUTION (SCENARIO)
// ----------------------------
try {
    const user = new User("Bhuvana", "bhuvana@example.com");
    const premium = new PremiumSubscription(
        user,
        "1500",                   // String → number conversion
        ["Analytics", "Dashboard"],
        ["Priority Support", "AI Reports"]
    );
    startBilling(premium);
} catch (error) {
    if (error instanceof ValidationError) {
        console.error("Validation failed:", error.message);
    } else {
        console.error("Unexpected error:", error);
    }
}