console.log("Hello, JavaScript!");

const firstName = "Ada";
let age = 19;
const isStudent = true;


console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent); 


const intro = `Hi, I'm ${firstName}, I am ${age} years old, and student status is ${isStudent}.`;
console.log(intro);


const currentYear = 2026;
const birthYear = currentYear - age;
const totalSnacks = 14;
const peopleCount = 4;

console.log("Birth year estimate:", birthYear);
console.log("Addition (+):", age + 5);
console.log("Subtraction (-):", currentYear - birthYear);
console.log("Multiplication (*):", age * 2);
console.log("Division (/):", totalSnacks / peopleCount);
console.log("Remainder (%):", totalSnacks % peopleCount);

age = age + 1;
console.log("Updated age:", age);
