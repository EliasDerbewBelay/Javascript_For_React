/**
 * ==============================================================================
 * JavaScript For React - Session 03: Modern Arrays, Objects & ES6+
 * ==============================================================================
 * Instructor Resource & Student Guide
 * 
 * Topics Covered:
 *   1. Array Fundamentals & Non-Mutating vs Mutating Operations
 *   2. Array Immutability in React (The Cardinal Rule of State)
 *   3. Higher-Order Array Methods (.map, .filter, .find, .reduce, .some, .every)
 *   4. Object Operations, Computed Properties & Static Methods (keys, values, entries)
 *   5. The Spread Operator (`...`) for Arrays & Objects
 *   6. Destructuring Assignment (Object & Array Destructuring)
 *   7. The Rest Operator (`...rest`)
 *   8. Student Practice Challenges
 * ==============================================================================
 */

// ==============================================================================
// 1. ARRAY FUNDAMENTALS & ESSENTIAL LOOKUPS
// ==============================================================================
console.group("1. Array Fundamentals & Lookups");

const techStack = ["JavaScript", "TypeScript", "React", "Next.js", "Node.js"];

console.log("Array length:", techStack.length);
console.log("Access first element [0]:", techStack[0]);
console.log("Access last element [at(-1)]:", techStack.at(-1));

// Checking membership:
console.log("Includes 'React' (.includes()):", techStack.includes("React")); // true
console.log("Includes 'Python' (.includes()):", techStack.includes("Python")); // false

// Finding index:
console.log("Index of 'TypeScript' (.indexOf()):", techStack.indexOf("TypeScript")); // 1
console.log("Index of 'Ruby' (not found returns -1):", techStack.indexOf("Ruby"));   // -1

console.groupEnd();


// ==============================================================================
// 2. ARRAY IMMUTABILITY IN REACT (MUTATING VS NON-MUTATING)
// ==============================================================================
console.group("2. Array Immutability in React");

/**
 * ⚠️ THE GOLDEN RULE OF REACT STATE:
 * Never mutate state directly in React!
 * 
 * ❌ MUTATING METHODS (Modify the original array in place - Avoid in React State!):
 *    - .push(), .pop(), .shift(), .unshift(), .splice(), .sort(), .reverse()
 * 
 * ✅ IMMUTABLE METHODS (Return a NEW array without touching the original):
 *    - .map(), .filter(), .slice(), .concat(), and the Spread Operator [...]
 */

const originalList = ["HTML", "CSS", "JS"];

// Adding an item IMMUTABLY using Spread:
const listWithItem = [...originalList, "React"];
console.log("Original List (unchanged):", originalList);
console.log("New List with added item:", listWithItem);

// Removing an item IMMUTABLY using .filter():
const listWithoutCSS = listWithItem.filter((item) => item !== "CSS");
console.log("New List without 'CSS':", listWithoutCSS);

console.groupEnd();


// ==============================================================================
// 3. HIGHER-ORDER ARRAY METHODS (.map, .filter, .find, .reduce)
// ==============================================================================
console.group("3. Higher-Order Array Methods");

// Sample dataset of students (typical API-like response):
const students = [
  { id: 1, name: "Abel", age: 20, score: 85, isEnrolled: true },
  { id: 2, name: "Sara", age: 17, score: 92, isEnrolled: true },
  { id: 3, name: "John", age: 23, score: 65, isEnrolled: false },
  { id: 4, name: "David", age: 16, score: 70, isEnrolled: true },
  { id: 5, name: "Marta", age: 19, score: 95, isEnrolled: true },
];

/**
 * A. Array.prototype.map()
 * Transforms every element in an array and returns a NEW array of the exact same length.
 * 💡 React Connection: Used 100% of the time to render lists in JSX!
 */
const studentCards = students.map((student) => {
  return `${student.name} (Age: ${student.age}) - Score: ${student.score}%`;
});
console.log("Transformed Student Cards (.map):", studentCards);

/**
 * B. Array.prototype.filter()
 * Returns a NEW array containing only elements that satisfy the predicate callback (return true).
 * 💡 React Connection: Used for searching, tab filtering, and deleting items from state!
 */
const adultStudents = students.filter((student) => student.age >= 18);
console.log("Adult Students (age >= 18) (.filter):", adultStudents);

// Practical React Pattern: Deleting an item by ID:
const removeStudentId = 3;
const updatedStudents = students.filter((student) => student.id !== removeStudentId);
console.log(`Students after removing ID ${removeStudentId}:`, updatedStudents);

/**
 * C. Array.prototype.find() & findIndex()
 * Returns the FIRST element (or its index) that matches the condition.
 */
const topStudent = students.find((student) => student.score >= 90);
console.log("First Student with Score >= 90 (.find):", topStudent);

const martaIndex = students.findIndex((student) => student.name === "Marta");
console.log("Index of Marta (.findIndex):", martaIndex);

/**
 * D. Array.prototype.reduce()
 * Accumulates array elements down to a single value (number, object, or array).
 * Syntax: array.reduce((accumulator, currentItem) => { ... }, initialValue)
 */
const totalClassScore = students.reduce((accumulator, student) => {
  return accumulator + student.score;
}, 0);

const averageScore = totalClassScore / students.length;
console.log("Total Score of Class (.reduce):", totalClassScore);
console.log("Class Average Score:", averageScore.toFixed(2));

/**
 * E. Array.prototype.some() and Array.prototype.every()
 */
const hasFailingStudents = students.some((s) => s.score < 70);
const allAreEnrolled = students.every((s) => s.isEnrolled);
console.log("Are there any failing students? (.some):", hasFailingStudents); // true
console.log("Are all students currently enrolled? (.every):", allAreEnrolled); // false

console.groupEnd();


// ==============================================================================
// 4. OBJECT OPERATIONS, COMPUTED PROPERTIES & STATIC METHODS
// ==============================================================================
console.group("4. Object Operations & Methods");

const developer = {
  id: 101,
  name: "Elias",
  role: "Frontend Engineer",
  experienceYears: 4,
  country: "Ethiopia",
  skills: ["React", "TypeScript", "Node.js"],
};

// Accessing properties:
console.log("Dot notation (developer.name):", developer.name);
console.log("Bracket notation (developer['role']):", developer["role"]);

// Computed / Dynamic Property Keys:
// 💡 React Connection: Standard pattern for handling multiple form inputs dynamically:
const fieldName = "email";
const fieldValue = "elias@example.com";

const formState = {
  ...developer,
  [fieldName]: fieldValue, // Dynamic computed property key
};
console.log("Object with Computed Key:", formState);

// Object Static Helper Methods:
console.log("Object.keys():", Object.keys(developer));
console.log("Object.values():", Object.values(developer));
console.log("Object.entries():", Object.entries(developer));

console.groupEnd();


// ==============================================================================
// 5. THE SPREAD OPERATOR (...) FOR OBJECTS & ARRAYS
// ==============================================================================
console.group("5. Spread Operator (...) for Objects & Arrays");

/**
 * The Spread Operator creates shallow copies and merges data structures.
 * 
 * 💡 React Connection:
 * When updating object state: setUser(prev => ({ ...prev, age: prev.age + 1 }))
 */

// A. Spreading Arrays:
const frontendTools = ["React", "Vite", "TailwindCSS"];
const backendTools = ["Node.js", "Express", "PostgreSQL"];
const fullStackStack = [...frontendTools, ...backendTools, "Docker"];
console.log("Combined Stack via Array Spread:", fullStackStack);

// B. Spreading Objects (Immutable State Update):
const userProfile = {
  username: "elias_coder",
  theme: "dark",
  notifications: true,
};

// Updating theme while preserving other fields:
const updatedProfile = {
  ...userProfile,
  theme: "system", // Overwrites 'theme' from userProfile
  lastLogin: "2026-08-25",
};

console.log("Original Profile:", userProfile);
console.log("Updated Profile (Immutable Copy):", updatedProfile);

console.groupEnd();


// ==============================================================================
// 6. DESTRUCTURING ASSIGNMENT (OBJECTS & ARRAYS)
// ==============================================================================
console.group("6. Destructuring Assignment");

/**
 * Destructuring allows unpacking values from arrays or properties from objects
 * into distinct, readable variables.
 */

// A. Object Destructuring (Essential for React Component Props):
const course = {
  title: "JavaScript for React",
  durationWeeks: 6,
  instructor: "Elias",
  isPublished: true,
};

// Basic destructuring:
const { title, instructor } = course;
console.log(`Course Title: ${title}, Instructor: ${instructor}`);

// Destructuring with Renaming (Aliasing) and Default Values:
const { durationWeeks: weeks, rating = 4.9, level = "All Levels" } = course;
console.log(`Duration: ${weeks} weeks, Rating: ${rating}, Level: ${level}`);

// React Pattern: Unpacking Props directly in function signature:
function renderCourseBadge({ title, isPublished }) {
  return `Badge: [${title}] - ${isPublished ? "Active" : "Draft"}`;
}
console.log(renderCourseBadge(course));

// B. Array Destructuring (Essential for React Hooks like useState):
const rgbColors = [255, 128, 0];
const [red, green, blue] = rgbColors;
console.log(`RGB: red=${red}, green=${green}, blue=${blue}`);

// Skipping elements:
const fruits = ["Apple", "Banana", "Orange", "Mango"];
const [firstFruit, , thirdFruit] = fruits; // Skips 'Banana'
console.log("Skipping elements in Array destructuring:", firstFruit, thirdFruit);

// How React's useState is built on Array Destructuring:
function mockUseState(initialValue) {
  let state = initialValue;
  const setState = (newValue) => {
    state = newValue;
    console.log("State updated to:", state);
  };
  return [state, setState];
}

const [count, setCount] = mockUseState(0);
console.log("Initial count from mockUseState:", count);

console.groupEnd();


// ==============================================================================
// 7. THE REST OPERATOR (...rest)
// ==============================================================================
console.group("7. The Rest Operator (...rest)");

/**
 * While SPREAD expands elements, REST collects multiple elements into a single array/object.
 */

// A. Rest in Array Destructuring:
const [topLeader, runnerUp, ...otherParticipants] = [
  "Alice",
  "Bob",
  "Charlie",
  "Diana",
  "Evan",
];
console.log("Top Leader:", topLeader);
console.log("Runner Up:", runnerUp);
console.log("Other Participants (gathered with ...rest):", otherParticipants);

// B. Rest in Object Destructuring:
// (Extracting sensitive info and gathering remaining props)
const userRecord = {
  id: "USR-99",
  passwordHash: "secret_hash_123",
  email: "student@nexus.edu",
  fullName: "Sara Connor",
  role: "Student",
};

const { passwordHash, ...safeUserData } = userRecord;
console.log("Safe User Data (stripped passwordHash):", safeUserData);

// C. Rest in Function Parameters:
function sumAllNumbers(...numbers) {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log("Sum All Numbers (1, 2, 3, 4, 5):", sumAllNumbers(1, 2, 3, 4, 5));

console.groupEnd();


// ==============================================================================
// 8. STUDENT PRACTICE CHALLENGES
// ==============================================================================
console.group("8. Student Practice Challenges");

/**
 * Challenge 1:
 * Given an array of products, use `.filter()` and `.map()` to return the names
 * of products that are currently in stock, formatted in uppercase.
 */
const products = [
  { id: 1, name: "Wireless Mouse", inStock: true },
  { id: 2, name: "Mechanical Keyboard", inStock: false },
  { id: 3, name: "4K Monitor", inStock: true },
];

const availableProductNames = products
  .filter((p) => p.inStock)
  .map((p) => p.name.toUpperCase());

console.log("Challenge 1 Result (Available Products):", availableProductNames);

/**
 * Challenge 2:
 * Write an immutable function `updateUserCity(user, newCity)` that returns a new user
 * object with the updated city using the object spread operator.
 */
const sampleUser = { id: 1, name: "Elias", city: "Hawassa" };
const updateUserCity = (user, newCity) => ({ ...user, city: newCity });
console.log("Challenge 2 Result:", updateUserCity(sampleUser, "Addis Ababa"));

console.groupEnd();
