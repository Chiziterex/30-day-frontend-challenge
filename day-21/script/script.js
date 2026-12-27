// Arithmetic shortcuts (+= and ++)
let points = 10;
points += 5;
points++;

console.log("Total points:", points);


// Comparison operators
const count = 18;

console.log("count > 10:", count > 10);
console.log("count < 10:", count < 10);
console.log("count >= 18:", count >= 18);
console.log("count <= 17:", count <= 17);
console.log("count === 18:", count === 18);
console.log("count !== 18:", count !== 18);


// Voting checker
let age = Number(prompt("Enter your age:"));

if (age >= 18) {
  console.log( `${age} : You can vote`);
} else {
  console.log( `${age} : You cannot vote`);
}


// Grade program
let score = Number(prompt("Enter your score:"));

if (score >= 70 && score <= 100) {
  console.log( `${score} : Grade A`);
} else if (score >= 60 && score <=69) {
  console.log(`${score} : Grade B`);
} else if (score >= 50 && score <= 59) {
  console.log(`${score} : Grade C`);
} else if (score >= 45 && score <= 49) {
  console.log(`${score} : Grade D`);
} else if (score >= 40 && score <= 44) {
  console.log(`${score} : Grade E`);
} else if (score >= 0 && score <= 39) {
  console.log(`${score} : Grade F`);
} else {
  console.log("Invalid score.");
}


// Logical operators
const username = "ada";
const password = "secret";
const isUserLoggedIn = username === "ada" && password === "secret";
console.log("Login status (&&):", isUserLoggedIn);

const day = "Sunday";
const isWeekend = day === "Saturday" || day === "Sunday";
console.log("Is weekend (||):", isWeekend);

const isLocked = false;
console.log( "Flipped version using (!)", !isLocked);
