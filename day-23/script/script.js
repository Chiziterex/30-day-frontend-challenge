function greet(name = "friend") {
  console.log(`Hello, ${name}!`);
}

greet("Chinecherem");
greet("Ada");
greet();

function add(a, b) {
  return a + b;
}

const sumResult = add(15, 25);
console.log("Sum:", sumResult);
console.log(add(10, -3));

const addWithArrow = (a, b) => a + b;
let sumWithArrowResult = addWithArrow(15, 25);
console.log("Sum (with arrow):", sumWithArrowResult);
console.log(addWithArrow(63, 10.2));

function calculateDiscount(price, percent) {
  return price - (price * percent) / 100;
}

const discountedPrice = calculateDiscount(5000, 10);
console.log("Discounted price:", discountedPrice);

function isAdult(age) {
  return age >= 18;
}
const visitorAge = 27;
if (isAdult(visitorAge)) {
  console.log("Access granted.");
} else {
  console.log("Access restricted.");
}

function scopeDemo() {
  const secretNote = "This variable is inside the function.";
  console.log(secretNote);
}
scopeDemo();

if (typeof secretNote === "undefined") {
  console.log("Confirmed: secretNote cannot be accessed outside scopeDemo.");
} else {
  console.log(secretNote);
}
console.log(secretNote);
