/**
 * ==============================================================================
 * JavaScript For React - Session 01: Fundamentals & Control Flow
 * ==============================================================================
 * Instructor Resource & Student Guide
 * 
 * Topics Covered:
 *   1. Variable Declarations (`let`, `const`, and why we avoid `var`)
 *   2. Data Types & the `typeof` Operator
 *   3. Type Conversion vs. Type Coercion
 *   4. Comparison Operators (Strict `===` vs. Loose `==`)
 *   5. Logical Operators & Short-Circuit Evaluation (`&&`, `||`, `!`, `??`)
 *   6. Truthy and Falsy Values (and the React JSX gotcha)
 *   7. Decision Making (`if / else if / else` & `switch`)
 *   8. The Ternary Operator (`? :`) — Essential for React JSX
 *   9. Loops (`for`, `while`, `for...of`)
 *  10. Student Practice Challenges
 * ==============================================================================
 */

// ==============================================================================
// 1. VARIABLE DECLARATIONS: let vs. const
// ==============================================================================
console.group("1. Variable Declarations (let vs const)");

/**
 * Best Practice in Modern JS & React:
 * - Default to `const`. Use `const` for any value that should not be reassigned.
 * - Use `let` only when you know the value will be reassigned (e.g., counters, loop iterators).
 * - Avoid `var` (it is function-scoped, hoisted in confusing ways, and creates bugs).
 */

const studentName = "Elias"; // Cannot be reassigned
let currentScore = 85;       // Can be reassigned later

console.log("Initial Student Name (const):", studentName);
console.log("Initial Score (let):", currentScore);

currentScore = 95; // Valid reassignment with let
console.log("Updated Score (let):", currentScore);

// studentName = "Abebe"; // ❌ TypeError: Assignment to constant variable.

console.groupEnd();


// ==============================================================================
// 2. DATA TYPES & THE typeof OPERATOR
// ==============================================================================
console.group("2. Data Types & typeof");

/**
 * JavaScript has 7 Primitive Types + 1 Reference Type (Object):
 * 1. string    - Textual data: "hello", 'world', `template`
 * 2. number    - Integers & floats: 42, 3.14, NaN, Infinity
 * 3. boolean   - Logical values: true or false
 * 4. undefined - A variable that has been declared but not assigned a value
 * 5. null      - Intentional absence of any object value
 * 6. bigint    - Large integers beyond 2^53 - 1: 9007199254740991n
 * 7. symbol    - Unique, immutable identifier: Symbol("id")
 * 8. object    - Complex data collections (Objects, Arrays, Functions, Dates)
 */

const username = "Elias";
const age = 24;
const isStudent = true;
let unassignedVar; // undefined by default
const emptyValue = null;
const uniqueId = Symbol("id");
const bigNumber = 9007199254740991n;
const userProfile = { name: "Elias", role: "Instructor" }; // Object
const grades = [90, 85, 98]; // Array (which is also a type of object!)

console.log("typeof username:", typeof username);         // "string"
console.log("typeof age:", typeof age);                   // "number"
console.log("typeof isStudent:", typeof isStudent);       // "boolean"
console.log("typeof unassignedVar:", typeof unassignedVar); // "undefined"
console.log("typeof emptyValue:", typeof emptyValue);     // "object" ⚠️ Known JS historical quirk!
console.log("typeof uniqueId:", typeof uniqueId);         // "symbol"
console.log("typeof bigNumber:", typeof bigNumber);       // "bigint"
console.log("typeof userProfile:", typeof userProfile);   // "object"
console.log("typeof grades:", typeof grades);             // "object" (Use Array.isArray(grades) to check for arrays)
console.log("Array.isArray(grades):", Array.isArray(grades)); // true

console.groupEnd();


// ==============================================================================
// 3. TYPE CONVERSION (EXPLICIT) VS. TYPE COERCION (IMPLICIT)
// ==============================================================================
console.group("3. Type Conversion vs Type Coercion");

// A. Explicit Conversion (Casting) — You deliberately convert types:
const strNumber = "24";
const convertedNum = Number(strNumber);     // 24 (number)
const convertedStr = String(100);          // "100" (string)
const convertedBool = Boolean(1);          // true (boolean)

console.log("Explicit Number('24'):", convertedNum, typeof convertedNum);
console.log("Explicit String(100):", convertedStr, typeof convertedStr);
console.log("Explicit Boolean(1):", convertedBool, typeof convertedBool);

// B. Implicit Coercion — JavaScript converts types automatically behind the scenes:
// The '+' operator with a string triggers STRING CONCATENATION:
console.log('"24" + 10 =', "24" + 10); // "2410" (string)

// The '-', '*', '/' operators trigger NUMERIC CONVERSION:
console.log('"24" - 10 =', "24" - 10); // 14 (number)
console.log('"6" * "3" =', "6" * "3"); // 18 (number)

console.groupEnd();


// ==============================================================================
// 4. COMPARISON OPERATORS (STRICT vs. LOOSE)
// ==============================================================================
console.group("4. Comparison Operators");

/**
 * ⚠️ CRITICAL RULE FOR REACT DEVELOPERS:
 * Always use Strict Equality (===) and Strict Inequality (!==).
 * Strict equality compares BOTH the value AND the data type without coercion.
 * Loose equality (==) coerces types, leading to dangerous and unexpected bugs.
 */

const num = 10;
const str = "10";

// Loose equality (==) coerces string to number:
console.log('10 == "10":', num == str);   // true (Loose - Avoid!)

// Strict equality (===) checks value AND type:
console.log('10 === "10":', num === str); // false (Strict - Recommended!)

// Strict inequality (!==):
console.log('10 !== "10":', num !== str); // true (Types are different)

// Relational operators:
console.log("1000 >= 100:", 1000 >= 100); // true
console.log("5 < 3:", 5 < 3);             // false

console.groupEnd();


// ==============================================================================
// 5. LOGICAL OPERATORS & SHORT-CIRCUIT EVALUATION
// ==============================================================================
console.group("5. Logical Operators & Short-Circuiting");

/**
 * 1. Logical AND (&&): Returns true ONLY IF all operands are true.
 *    Short-circuit: Evaluates left to right. Stops at the first FALSY value and returns it.
 * 2. Logical OR (||): Returns true IF AT LEAST ONE operand is true.
 *    Short-circuit: Evaluates left to right. Stops at the first TRUTHY value and returns it.
 * 3. Logical NOT (!): Inverts boolean truthiness.
 * 4. Nullish Coalescing (??): Returns the right-hand side only if left is null or undefined.
 */

const userAge = 20;
const hasIdCard = true;
const isVip = false;

// Standard Boolean Logic:
console.log("userAge >= 18 && hasIdCard:", userAge >= 18 && hasIdCard); // true
console.log("isVip || hasIdCard:", isVip || hasIdCard);                 // true
console.log("!hasIdCard:", !hasIdCard);                                 // false

// Short-Circuit Behavior in Practice (Commonly used in React):
// AND (&&) returns the first falsy value or the last truthy value:
const isLoggedIn = true;
const welcomeMessage = isLoggedIn && "Welcome back, Elias!";
console.log("Short-circuit && result:", welcomeMessage); // "Welcome back, Elias!"

// OR (||) fallback value:
const userDisplayName = "" || "Anonymous Guest";
console.log("Short-circuit || fallback:", userDisplayName); // "Anonymous Guest"

// Nullish Coalescing (??) — treats 0 and "" as VALID values (unlike ||):
const zeroScore = 0;
console.log("|| with 0:", zeroScore || 100);   // 100 (0 is falsy, so it incorrectly fell back!)
console.log("?? with 0:", zeroScore ?? 100);   // 0 (0 is not null/undefined, so it preserved 0!)

console.groupEnd();


// ==============================================================================
// 6. TRUTHY AND FALSY VALUES (AND THE REACT JSX GOTCHA)
// ==============================================================================
console.group("6. Truthy & Falsy Values");

/**
 * In JavaScript, there are only 8 FALSY values:
 *   1. false
 *   2. 0 (and -0)
 *   3. 0n (BigInt zero)
 *   4. "" (empty string)
 *   5. null
 *   6. undefined
 *   7. NaN (Not a Number)
 *   8. document.all (browser quirk)
 * 
 * EVERYTHING ELSE is TRUTHY (including [], {}, "0", "false", -1, and functions).
 */

const falsyExamples = [false, 0, "", null, undefined, NaN];
falsyExamples.forEach((val) => {
  console.log(`Value [${val}] is falsy -> Boolean(${val}) is:`, Boolean(val));
});

const truthyExamples = ["Hello", 42, [], {}, "0", "false", -1];
truthyExamples.forEach((val) => {
  console.log(`Value [${JSON.stringify(val) || val}] is truthy -> Boolean is:`, Boolean(val));
});

/**
 * ⚠️ REACT GOTCHA NOTE:
 * In React JSX: {unreadCount && <Badge count={unreadCount} />}
 * If unreadCount is 0, React will render the number `0` onto the screen instead of hiding the badge!
 * Fix: Use a boolean check: {unreadCount > 0 && <Badge count={unreadCount} />}
 */

console.groupEnd();


// ==============================================================================
// 7. DECISION MAKING: if/else & switch
// ==============================================================================
console.group("7. Decision Making (if / else & switch)");

// A. if / else if / else
const temperature = 28;

if (temperature > 35) {
  console.log("Weather Status: Very Hot 🔥");
} else if (temperature > 25) {
  console.log("Weather Status: Warm & Pleasant ☀️");
} else if (temperature > 10) {
  console.log("Weather Status: Cool 🌤️");
} else {
  console.log("Weather Status: Cold ❄️");
}

// B. switch statement (ideal for fixed enum-like state or action types in Redux/useReducer)
const userRole = "editor";

switch (userRole) {
  case "admin":
    console.log("Permission: Full access to modify and delete resources.");
    break;
  case "editor":
    console.log("Permission: Access to create and edit content.");
    break;
  case "viewer":
    console.log("Permission: Read-only access.");
    break;
  default:
    console.log("Permission: Guest access / No role assigned.");
}

console.groupEnd();


// ==============================================================================
// 8. THE TERNARY OPERATOR (? :) — CRITICAL FOR REACT JSX
// ==============================================================================
console.group("8. Ternary Operator");

/**
 * Syntax: condition ? expressionIfTrue : expressionIfFalse
 * 
 * Why it matters in React:
 * Inside React JSX, standard `if/else` statements are not expressions and cannot be embedded.
 * The ternary operator IS an expression, making it the primary tool for inline conditional rendering.
 */

const personAge = 20;

// Traditional if/else:
let statusText;
if (personAge >= 18) {
  statusText = "Adult";
} else {
  statusText = "Minor";
}

// Clean Ternary Expression:
const statusWithTernary = personAge >= 18 ? "Adult" : "Minor";

console.log("Status using Ternary:", statusWithTernary);

// Nested Ternary (Use sparingly for readability):
const score = 88;
const grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : "F";
console.log(`Grade for score ${score}:`, grade);

console.groupEnd();


// ==============================================================================
// 9. LOOPS: for, while, and for...of
// ==============================================================================
console.group("9. Loops (for, while, for...of)");

// A. Classic for loop:
console.log("--- Classic for loop (0 to 4) ---");
for (let i = 0; i < 5; i++) {
  console.log(`Iteration index: ${i}`);
}

// B. while loop:
console.log("--- while loop ---");
let counter = 1;
while (counter <= 3) {
  console.log(`Counter value: ${counter}`);
  counter++;
}

// C. Modern for...of loop (ideal for iterating arrays):
console.log("--- modern for...of loop ---");
const frameworks = ["React", "Vue", "Angular", "Next.js"];
for (const framework of frameworks) {
  console.log(`Framework: ${framework}`);
}

/**
 * 💡 React Note: In React JSX, instead of writing manual `for` loops,
 * we almost always use modern array methods like `.map()`, which we cover in Session 3!
 */

console.groupEnd();


// ==============================================================================
// 10. STUDENT PRACTICE CHALLENGES
// ==============================================================================
console.group("10. Student Practice Challenges");

/**
 * Challenge 1:
 * Create a variable `userTheme` set to null. Create another variable `effectiveTheme`
 * that falls back to "dark" if `userTheme` is null or undefined using the Nullish Coalescing Operator (??).
 */
const userTheme = null;
const effectiveTheme = userTheme ?? "dark";
console.log("Challenge 1 Result (Effective Theme):", effectiveTheme);

/**
 * Challenge 2:
 * Write a ternary expression that checks a boolean `isLoggedIn`.
 * If true, return "Welcome back, User!", otherwise return "Please log in to continue.".
 */
const isUserLoggedIn = true;
const authStatus = isUserLoggedIn ? "Welcome back, User!" : "Please log in to continue.";
console.log("Challenge 2 Result (Auth Status):", authStatus);

console.groupEnd();
