/**
 * ==============================================================================
 * JavaScript For React - Session 02: Functions, Scope & Arrow Functions
 * ==============================================================================
 * Instructor Resource & Student Guide
 * 
 * Topics Covered:
 *   1. Function Declarations vs. Function Expressions
 *   2. Function Parameters, Default Values & Return Statements
 *   3. Arrow Functions (ES6) - Syntax variations & Implicit Returns
 *   4. Returning Object Literals in Arrow Functions: `() => ({})`
 *   5. Variable Scope (Global, Function/Local, Block Scope)
 *   6. Lexical Scoping & Introduction to Closures (The mental model for React Hooks)
 *   7. Useful Modern String Methods (`trim`, `toLowerCase`, `includes`, etc.)
 *   8. Template Literals & String Interpolation
 *   9. Student Practice Challenges
 * ==============================================================================
 */

// ==============================================================================
// 1. FUNCTION DECLARATIONS VS. FUNCTION EXPRESSIONS
// ==============================================================================
console.group("1. Function Declarations vs Expressions");

/**
 * A. Function Declaration:
 * - Can be invoked BEFORE its definition due to JavaScript hoisting.
 * - Standard syntax: function functionName(params) { ... }
 */
function greetUser(name) {
  return `Hello, ${name}! Welcome to the course.`;
}

console.log("Function Declaration Output:", greetUser("Abebe"));

/**
 * B. Function Expression:
 * - Assigns an anonymous or named function to a variable.
 * - Not hoisted before its declaration.
 */
const multiply = function (a, b) {
  return a * b;
};

console.log("Function Expression Output (4 * 3):", multiply(4, 3));

console.groupEnd();


// ==============================================================================
// 2. PARAMETERS, DEFAULT PARAMETERS & RETURN VALUES
// ==============================================================================
console.group("2. Parameters, Defaults & Returns");

/**
 * Default Parameters (ES6):
 * If an argument is omitted or is `undefined`, the default value is used.
 */
function createGreeting(userName = "Guest", role = "Viewer") {
  return `Welcome, ${userName}! Your assigned role is: ${role}.`;
}

console.log("Default Params (no args):", createGreeting());
console.log("Default Params (custom args):", createGreeting("Elias", "Instructor"));

/**
 * Pure Functions:
 * Given the same inputs, a pure function always returns the exact same output
 * and produces no side effects.
 * 💡 React components should be pure functions with respect to their props!
 */
function calculateTotal(price, taxRate = 0.15) {
  return price + price * taxRate;
}

console.log("Calculate Total ($100 with 15% tax):", calculateTotal(100));

console.groupEnd();


// ==============================================================================
// 3. ARROW FUNCTIONS (ES6) — SYNTAX VARIATIONS & IMPLICIT RETURNS
// ==============================================================================
console.group("3. Arrow Functions Deep Dive");

/**
 * Arrow functions offer a shorter syntax and lexical `this` binding.
 * In modern React, 95%+ of functions and components are written as arrow functions.
 */

// Variation A: Standard Arrow Function with Block Body:
const logMessage = (msg) => {
  console.log("Log:", msg);
};
logMessage("Arrow function with block body executed.");

// Variation B: Single Parameter (Parentheses optional):
const doubleNumber = (n) => n * 2;
console.log("Single param implicit return (double 8):", doubleNumber(8));

// Variation C: Multiple Parameters with Implicit Return:
// (When there are no curly braces, the expression is returned automatically!)
const addNumbers = (a, b) => a + b;
console.log("Implicit return add (5 + 10):", addNumbers(5, 10));

// Variation D: Zero Parameters (Empty parentheses required):
const getTimestamp = () => new Date().toLocaleTimeString();
console.log("Zero params timestamp:", getTimestamp());

console.groupEnd();


// ==============================================================================
// 4. RETURNING OBJECT LITERALS IN ARROW FUNCTIONS
// ==============================================================================
console.group("4. Returning Object Literals in Arrow Functions");

/**
 * ⚠️ CRITICAL REACT PATTERN:
 * In JavaScript, curly braces `{}` immediately after `=>` signify a FUNCTION BODY,
 * not an object literal!
 * 
 * To return an object literal implicitly, WRAP IT IN PARENTHESES `({ ... })`:
 */

// ❌ Incorrect: JS interprets this as an empty function block with syntax errors or undefined:
// const createUserWrong = (name, age) => { name: name, age: age }; // Returns undefined!

// ✅ Correct: Wrap object in parentheses:
const createUser = (name, age, role = "Student") => ({
  name,
  age,
  role,
  createdAt: new Date().toISOString().split("T")[0],
});

console.log("User Object Created via Arrow Function:", createUser("Elias", 24, "Instructor"));

/**
 * 💡 React Connection:
 * When updating object state in React:
 * setUser(prevUser => ({ ...prevUser, age: prevUser.age + 1 }));
 */

console.groupEnd();


// ==============================================================================
// 5. VARIABLE SCOPE (GLOBAL, FUNCTION, BLOCK SCOPE)
// ==============================================================================
console.group("5. Variable Scope");

// A. Global Scope: Accessible everywhere in the file
const globalAppName = "React Mastery Course";

function demonstrateScope() {
  // B. Function / Local Scope: Accessible only within this function
  const functionScopedVar = "I live only inside demonstrateScope()";
  console.log("Inside function -> Global:", globalAppName);
  console.log("Inside function -> Local:", functionScopedVar);

  if (true) {
    // C. Block Scope: `let` and `const` declared inside { ... } cannot leak out!
    const blockScopedConst = "I am trapped inside this IF block!";
    let blockScopedLet = "Me too!";
    console.log("Inside block ->", blockScopedConst, blockScopedLet);
  }

  // console.log(blockScopedConst); // ❌ ReferenceError: blockScopedConst is not defined
}

demonstrateScope();

console.groupEnd();


// ==============================================================================
// 6. LEXICAL SCOPE & CLOSURES (HOW REACT HOOKS WORK)
// ==============================================================================
console.group("6. Lexical Scoping & Closures");

/**
 * Lexical Scope:
 * An inner function has access to variables defined in its outer (parent) scope.
 * 
 * Closure:
 * A function that "remembers" its lexical environment even when executed
 * outside of that original lexical environment.
 */

function outerFunction() {
  const outerVariable = "Hello from Outer Scope!";

  function innerFunction() {
    const innerVariable = "Hello from Inner Scope!";
    console.log("Inner function accessing outer var:", outerVariable);
    console.log("Inner function accessing its own var:", innerVariable);
  }

  return innerFunction;
}

const myClosure = outerFunction();
myClosure(); // innerFunction executes here, yet still retains access to outerVariable!

// Practical Closure Example: A State Counter (Conceptual foundation for React's useState)
function createCounter(initialValue = 0) {
  let count = initialValue; // Private state variable enclosed in closure

  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count,
  };
}

const counter1 = createCounter(10);
console.log("Counter initial value:", counter1.getCount()); // 10
console.log("Counter after increment:", counter1.increment()); // 11
console.log("Counter after increment again:", counter1.increment()); // 12
console.log("Counter after decrement:", counter1.decrement()); // 11

console.groupEnd();


// ==============================================================================
// 7. MODERN STRING METHODS
// ==============================================================================
console.group("7. Modern String Methods");

const rawInput = "   learn Javascript For React   ";

// Clean and normalize strings:
const trimmedInput = rawInput.trim();
const lowerCased = trimmedInput.toLowerCase();
const upperCased = trimmedInput.toUpperCase();

console.log("Original String:", `"${rawInput}"`);
console.log("Trimmed String (.trim()):", `"${trimmedInput}"`);
console.log("Lowercased (.toLowerCase()):", lowerCased);
console.log("Uppercased (.toUpperCase()):", upperCased);

// Searching and Checking strings:
console.log("Includes 'React' (.includes()):", lowerCased.includes("react")); // true
console.log("Starts with 'learn' (.startsWith()):", lowerCased.startsWith("learn")); // true
console.log("Ends with 'react' (.endsWith()):", lowerCased.endsWith("react")); // true

// Splitting strings into arrays (Very common when transforming data):
const words = trimmedInput.split(" ");
console.log("Split into words array (.split()):", words);

console.groupEnd();


// ==============================================================================
// 8. TEMPLATE LITERALS & STRING INTERPOLATION
// ==============================================================================
console.group("8. Template Literals");

/**
 * Template Literals use backticks (``) instead of quotes (' or ").
 * Features:
 *   1. String interpolation with ${expression}
 *   2. Multi-line strings without \n concatenation
 *   3. Dynamic styling and class names in React JSX
 */

const product = "MacBook Pro";
const unitPrice = 1999;
const quantity = 2;

// Embedding mathematical expressions directly:
const invoiceSummary = `Invoice:
- Item: ${product}
- Unit Price: $${unitPrice.toLocaleString()}
- Quantity: ${quantity}
- Subtotal: $${(unitPrice * quantity).toLocaleString()}
- Status: ${quantity > 0 ? "In Stock & Ready to Ship" : "Backordered"}`;

console.log(invoiceSummary);

// React Pattern: Dynamic CSS Class Names
const isActive = true;
const hasError = false;
const dynamicClassName = `btn ${isActive ? "btn-active" : "btn-disabled"} ${hasError ? "btn-danger" : ""}`.trim();
console.log("Dynamic Class Name Result:", dynamicClassName);

console.groupEnd();


// ==============================================================================
// 9. STUDENT PRACTICE CHALLENGES
// ==============================================================================
console.group("9. Student Practice Challenges");

/**
 * Challenge 1:
 * Write an arrow function `formatCard(title, price, isDiscounted)` using implicit return
 * that returns an object: `{ title: string, price: number, finalPrice: number }`.
 * If isDiscounted is true, give 20% off.
 */
const formatCard = (title, price, isDiscounted = false) => ({
  title,
  price,
  finalPrice: isDiscounted ? price * 0.8 : price,
});

console.log("Challenge 1 Result:", formatCard("React Pro Course", 100, true));

/**
 * Challenge 2:
 * Create an arrow function `generateSlug(title)` that trims whitespace,
 * converts to lowercase, and replaces spaces with hyphens.
 * Example: "  Mastering React Hooks  " -> "mastering-react-hooks"
 */
const generateSlug = (title) => title.trim().toLowerCase().split(" ").join("-");
console.log("Challenge 2 Result (Slug):", generateSlug("  Mastering React Hooks  "));

console.groupEnd();