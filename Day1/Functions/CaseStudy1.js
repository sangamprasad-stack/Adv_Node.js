// Closure-based greeting generator for department + company

function greetingGenerator(department, company) {
  // store department and company in closure
  return function (firstName, lastName, timeOfDay) {
    console.log(
      `Good ${timeOfDay}, ${firstName} ${lastName}! Welcome to the ${department} department at ${company}.`
    );
  };
}

// Demonstration: three employees in the same department
const marketingGreeting = greetingGenerator("Marketing", "TechCorp");

marketingGreeting("Alice", "Johnson", "morning");
marketingGreeting("Bob", "Smith", "afternoon");
marketingGreeting("Charlie", "Brown", "evening");