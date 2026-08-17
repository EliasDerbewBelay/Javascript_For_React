// const student = ["Ababa", "Selam", "Alemu", "Kebede"];

// console.log(student[3]);
// student[0] = "New Student";
// console.log(student[0]);

// student.push("Hana");
// console.log(student);
// student.pop();
// console.log(student);
// student.unshift("Daneil");
// console.log(student);
// student.shift();
// console.log(student);

// console.log(student.includes("Ababa"));
// console.log(student.includes("Selam"));

// console.log(student.indexOf("Selam"));

const students = [
  {
    id: 1,
    name: "Abel",
    age: 20,
    score: 85,
  },
  {
    id: 2,
    name: "Sara",
    age: 17,
    score: 92,
  },
  {
    id: 3,
    name: "John",
    age: 23,
    score: 65,
  },
  {
    id: 4,
    name: "David",
    age: 16,
    score: 70,
  },
  {
    id: 5,
    name: "Marta",
    age: 19,
    score: 95,
  },
];

const student = students.find((st, index, array) => {
  return st.score >= 90;
});

console.log(student);

const studentName = students.map((std, index, array) => {
  return `${index + 1}: ${std.age} `;
});

console.log(studentName);

const adults = students.filter((stud, index, array) => {
  return stud.age >= 18;
});

console.log(adults);

const totalScore = students.reduce((accumulator, stude) => {
  return accumulator + stude.score;
}, 0);

console.log(totalScore)


const person = {
    name: "Elias",
    age: 22,
    course: "Javascript"
}



const copyPerson = {
    ...person, age: 23
}

console.log(copyPerson)

console.log(person.name)
console.log(person.age)

console.log(person["course"])

person.city = "Addis Ababa"

console.log(person)

person.age = 23;
console.log(person)

// delete person.course

// console.log(person)

const keys = Object.keys(person)
console.log(keys)

const value = Object.values(person)
console.log(value)

const enteries = Object.entries(person)
console.log(enteries)


const { name, age, course, city } = person
console.log(name)
console.log(age)

const fruits = ["Apple", "Banana", "Orange"]

const [first, second, thrid] = fruits

console.log(first)
console.log(second)
console.log(thrid)

const fruit = ["Apple", "Banana", "Orange", "Mango"]

const [fr, sd,  ...remainingFriuts] = fruit

console.log(fr)
console.log(remainingFriuts)


