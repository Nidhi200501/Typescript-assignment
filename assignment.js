var price = 499.99;
console.log("Q1 - Price:", price);
var num1 = 10;
var num2 = 25;
var sumOfTwo = num1 + num2;
console.log("Q2 - Sum of two numbers:", sumOfTwo);
var someNumber = 17;
if (someNumber % 2 === 0) {
    console.log("Q3 -", someNumber, "is Even");
}
else {
    console.log("Q3 -", someNumber, "is Odd");
}
var username = "Nidhi Pandey";
console.log("Q4 - Username:", username);
var lowerCaseStr = "hello";
var upperCaseStr = lowerCaseStr.toUpperCase();
console.log("Q5 - Uppercase string:", upperCaseStr);
var myName = "Nidhi";
var myAge = 20;
var introMessage = "Hello, my name is ".concat(myName, " and I am ").concat(myAge, " years old.");
console.log("Q6 - Template literal message:", introMessage);
var isLoggedIn = false;
console.log("Q7 - isLoggedIn (initial):", isLoggedIn);
isLoggedIn = !isLoggedIn;
console.log("Q7 - isLoggedIn (toggled):", isLoggedIn);
var age = 20;
var isAdult = age >= 18;
if (isAdult) {
    console.log("Q8 - User is an adult");
}
else {
    console.log("Q8 - User is not an adult");
}
var password = "mypassword123";
var isStrongPassword = password.length > 8;
if (isStrongPassword) {
    console.log("Q9 - Password is strong");
}
else {
    console.log("Q9 - Password is weak");
}
var user = {
    name: "Nidhi Pandey",
    age: 20,
    isActive: true
};
console.log("Q10 - User object:", user);
var product = {
    name: "Laptop",
    price: 55000,
    inStock: true
};
console.log("Q11 - Product price:", product.price);
var userWithEmail = {
    name: "Nidhi Pandey",
    age: 20,
    isActive: true
};
userWithEmail.email = "nidhi.pandey@example.com";
console.log("Q12 - User with email:", userWithEmail);
function addNumbers(a, b) {
    return a + b;
}
console.log("Q13 - Sum (function):", addNumbers(5, 7));
function getFullName(firstName, lastName) {
    return "".concat(firstName, " ").concat(lastName);
}
console.log("Q14 - Full name:", getFullName("Nidhi", "Pandey"));
function findLargest(numbers) {
    if (numbers.length === 0) {
        throw new Error("Array is empty");
    }
    var largest = numbers[0];
    for (var i = 1; i < numbers.length; i++) {
        if (numbers[i] > largest) {
            largest = numbers[i];
        }
    }
    return largest;
}
var numArray = [10, 45, 3, 99, 23];
console.log("Q15 - Largest number:", findLargest(numArray));
var fruits = ["Apple", "Banana", "Mango"];
console.log("Q16 - Fruits (each item):");
for (var _i = 0, fruits_1 = fruits; _i < fruits_1.length; _i++) {
    var fruit = fruits_1[_i];
    console.log(fruit);
}
fruits.push("Orange");
console.log("Q17 - Updated fruits array:", fruits);
var numbersList = [5, 12, 7, 30, 18];
var maxNumber = findLargest(numbersList);
console.log("Q18 - Maximum number in array:", maxNumber);
