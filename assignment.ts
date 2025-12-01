let price: number = 499.99;
console.log("Q1 - Price:", price);

let num1: number = 10;
let num2: number = 25;
let sumOfTwo: number = num1 + num2;
console.log("Q2 - Sum of two numbers:", sumOfTwo);

let someNumber: number = 17;
if (someNumber % 2 === 0) {
  console.log("Q3 -", someNumber, "is Even");
} else {
  console.log("Q3 -", someNumber, "is Odd");
}

let username: string = "Nidhi Pandey";
console.log("Q4 - Username:", username);

let lowerCaseStr: string = "hello";
let upperCaseStr: string = lowerCaseStr.toUpperCase();
console.log("Q5 - Uppercase string:", upperCaseStr);

let myName: string = "Nidhi";
let myAge: number = 20;
let introMessage: string = `Hello, my name is ${myName} and I am ${myAge} years old.`;
console.log("Q6 - Template literal message:", introMessage);

let isLoggedIn: boolean = false;
console.log("Q7 - isLoggedIn (initial):", isLoggedIn);
isLoggedIn = !isLoggedIn;
console.log("Q7 - isLoggedIn (toggled):", isLoggedIn);

let age: number = 20;
let isAdult: boolean = age >= 18;
if (isAdult) {
  console.log("Q8 - User is an adult");
} else {
  console.log("Q8 - User is not an adult");
}

let password: string = "mypassword123";
let isStrongPassword: boolean = password.length > 8;
if (isStrongPassword) {
  console.log("Q9 - Password is strong");
} else {
  console.log("Q9 - Password is weak");
}

type User = {
  name: string;
  age: number;
  isActive: boolean;
};

let user: User = {
  name: "Nidhi Pandey",
  age: 20,
  isActive: true
};

console.log("Q10 - User object:", user);

type Product = {
  name: string;
  price: number;
  inStock: boolean;
};

let product: Product = {
  name: "Laptop",
  price: 55000,
  inStock: true
};

console.log("Q11 - Product price:", product.price);

type UserWithEmail = {
  name: string;
  age: number;
  isActive: boolean;
  email?: string;
};

let userWithEmail: UserWithEmail = {
  name: "Nidhi Pandey",
  age: 20,
  isActive: true
};

userWithEmail.email = "nidhi.pandey@example.com";

console.log("Q12 - User with email:", userWithEmail);

function addNumbers(a: number, b: number): number {
  return a + b;
}
console.log("Q13 - Sum (function):", addNumbers(5, 7));

function getFullName(firstName: string, lastName: string): string {
  return `${firstName} ${lastName}`;
}
console.log("Q14 - Full name:", getFullName("Nidhi", "Pandey"));

function findLargest(numbers: number[]): number {
  if (numbers.length === 0) {
    throw new Error("Array is empty");
  }

  let largest: number = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
      largest = numbers[i];
    }
  }
  return largest;
}

let numArray: number[] = [10, 45, 3, 99, 23];
console.log("Q15 - Largest number:", findLargest(numArray));

let fruits: string[] = ["Apple", "Banana", "Mango"];
console.log("Q16 - Fruits (each item):");
for (let fruit of fruits) {
  console.log(fruit);
}

fruits.push("Orange");
console.log("Q17 - Updated fruits array:", fruits);

let numbersList: number[] = [5, 12, 7, 30, 18];
let maxNumber: number = findLargest(numbersList);
console.log("Q18 - Maximum number in array:", maxNumber);