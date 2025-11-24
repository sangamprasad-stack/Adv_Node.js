// CaseStudy3.js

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
// Employee Class
// ----------------------
class Employee {
    constructor(name, baseSalary) {
        if (!name || baseSalary === undefined) {
            throw new ValidationError("Name and base salary must be provided.");
        }

        baseSalary = Number(baseSalary); // type conversion
        if (isNaN(baseSalary) || baseSalary <= 0) {
            throw new ValidationError("Base salary must be a valid positive number.");
        }

        this.name = name;
        this.baseSalary = baseSalary;
    }

    calculateSalary() {
        return this.baseSalary;
    }
}

// ----------------------
// Manager Class (Inheritance)
// ----------------------
class Manager extends Employee {
    constructor(name, baseSalary, ...allowances) {
        super(name, baseSalary);

        // Spread operator for allowances
        this.allowances = allowances.map(a => {
            a = Number(a);
            if (isNaN(a) || a < 0) {
                throw new ValidationError("Invalid allowance value.");
            }
            return a;
        });
    }

    // Override calculateSalary
    calculateSalary() {
        return this.baseSalary + this.allowances.reduce((sum, a) => sum + a, 0);
    }
}

// ----------------------
// Payroll Class
// ----------------------
class Payroll {
    static companyName = "TechCorp Pvt Ltd";

    constructor(employee) {
        if (!(employee instanceof Employee)) {
            throw new ValidationError("Payroll must be initialized with an Employee.");
        }
        this.employee = employee;
    }

    generateSalarySummary(totalSalary, bonusApplied) {
        console.log("\n=== Salary Statement ===");
        console.log(`Company: ${Payroll.companyName}`);
        console.log(`Employee: ${this.employee.name}`);
        console.log(`Base Salary: ₹${this.employee.baseSalary.toFixed(2)}`);

        if (this.employee instanceof Manager) {
            console.log(`Allowances: ₹${this.employee.allowances.reduce((sum, a) => sum + a, 0).toFixed(2)}`);
        }

        console.log(`Bonus Applied: ₹${bonusApplied.toFixed(2)}`);
        console.log(`Total Salary: ₹${totalSalary.toFixed(2)}`);
    }
}

// ----------------------
// Closure for Bonus
// ----------------------
function bonusClosure(bonusPercent) {
    return function (salary) {
        return salary * (bonusPercent / 100);
    };
}

// ----------------------
// Execution Flow
// ----------------------
try {
    // Create employees
    const emp1 = new Employee("Alice", 40000);
    const mgr1 = new Manager("Bob", 60000, 10000, 5000, 8000); // allowances: housing, travel, performance

    // Create payrolls
    const payrollEmp = new Payroll(emp1);
    const payrollMgr = new Payroll(mgr1);

    // Bonus closure (10%)
    const calculateBonus = bonusClosure(10);

    let month = 1;

    // Simulate monthly salary disbursement using setInterval
    const interval = setInterval(() => {
        console.log(`\n--- Month ${month} Salary Disbursement ---`);

        // Employee salary
        let empSalary = emp1.calculateSalary();
        let empBonus = calculateBonus(empSalary);
        payrollEmp.generateSalarySummary(empSalary + empBonus, empBonus);

        // Manager salary
        let mgrSalary = mgr1.calculateSalary();
        let mgrBonus = calculateBonus(mgrSalary);
        payrollMgr.generateSalarySummary(mgrSalary + mgrBonus, mgrBonus);

        month++;
        if (month > 3) { // simulate 3 months then stop
            clearInterval(interval);
        }
    }, 2000); // every 2 seconds = 1 month

} catch (error) {
    if (error instanceof ValidationError) {
        console.error("Validation Error:", error.message);
    } else {
        console.error("Unexpected Error:", error.message);
    }
}