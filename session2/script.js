function greeting() {
  console.log("Hello world");
}

greeting();

//

function sum(a, b, c, d, e, f) {
  console.log(a + b + c);
  console.log(d + e + f);
}

sum(3, 6, 7, 10, 11, 10);
sum(1, 4, 5, 2, 2, 4);

function greeting(name) {
  console.log("Hello, " + name);
}

greeting("Abebe");
greeting("Kebede");

//

function mul(a, b) {
  return a * b;
}

const result = mul(4, 3);
console.log(result + 10);

//

function Intro(name = "User") {
  console.log("Hi, " + name);
}

Intro();
Intro("Elias");

//

const greetings = () => console.log("Hello world from arrow function");

greetings();

const introduction = (name) => console.log("Hello, " + name);
introduction("Sarah");

const add = (a, b) => console.log(a + b);
add(5, 10);

//
const calculater = (a, b) => a + b;
const total = calculater(4, 5);
console.log(total);

//

const users = () => ({ name: "Elias", age: 24, isStudent: true });
console.log(users())


// 

const username = "Elias"

function greet(){
   console.log(username)
}

greet()

// 

function greeet(){
    const message = "Hello world"
    console.log(message)
}

greeet()

if(true){
    const first_name = "Nexus"
}

// console.log(first_name)


const name = 'abebe'

function outer(){
    const age = 24

    function inner(){
        const isStudent = true;
        console.log(age)
        console.log(name)
    }

    inner()
}

outer()

const school = "      higHschool     "

const upperSchool = school.toLowerCase()


console.log(school.length)
console.log(upperSchool.trim().length)

const y = "hi"

const messages = `this is intro ${y}`

console.log(messages)

const price = 100, quantity=3
const totalPrice = `total: ${price * quantity}`
console.log(totalPrice)