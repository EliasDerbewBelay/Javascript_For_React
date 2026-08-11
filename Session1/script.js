const name = "Elias";
// const age = "24"
const isStudent = true;
const school = console.log(typeof name);
// console.log(typeof(age))
console.log(typeof isStudent);
console.log(typeof school);

// const ageBol = Boolean(age)
console.log(typeof ageBol);

// const ageNum = Number(age);
console.log(typeof ageNum);

// type coercion

let a = "24";
let b = 10;

console.log("24" + 10);
console.log(a - b);

// Comparison Operater

// console.log(10 == "10")
// console.log(10 !== "10")
// console.log(1000 >= 100)

// logical operators

console.log("Logical Operaters");

let age = 18;
const hasId = true;

console.log(age > 18 && hasId);
console.log(age > 18 || hasId);
console.log(!hasId);

// Decision Making

console.log("---- Decision Making -----");

let temp = 35;

if (temp > 40) {
  console.log("Very Hot");
} else if (temp > 30) {
  console.log("Hot");
} else if (temp > 9) {
  console.log("warm");
} else {
  console.log("not registered");
}

let role = "guest";

switch (role) {
  case "admin":
    console.log("Admin Access");
    break;
  case "user":
    console.log("User Access");
    break;
  case "editor":
    console.log("editor access");
    break;
  default:
    console.log("Role Is Not Assigned");
}

console.log("---- Loop -----");

for (let i = 0; i < 5; i++) {
  console.log(i);
}

let x = 0;

while (x < 30) {
  console.log("Hello");
  x++;
}

console.log("---- Truthy and Falsy Value -----");

if (true) {
  console.log("this is the truthy value");
} else {
  console.log("the if statement is falsey value");
}

console.log("---- ? -----");

let status;
let y = 20;

if (y > 18) {
  status = "Adult";
} else {
  status = "Minor";
}

// console.log(status)

status = y > 18 ? "Adult" : "Minor";

console.log(status);
