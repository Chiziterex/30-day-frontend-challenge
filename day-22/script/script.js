const hobbies = ["reading", "football", "coding", "photography", "cooking"];
console.log("First hobby:", hobbies[0]);
console.log("Number of hobbies:", hobbies.length);

hobbies.push("music");
console.log("After push():", hobbies);

const removedHobby = hobbies.pop();
console.log("Removed with pop():", removedHobby);
console.log("After pop():", hobbies);

hobbies[1] = "chess";                       
console.log("After changing index 1:", hobbies);

for (let i = 1; i <= 10; i++) {
  console.log(i);
}

const tableNumber = 7;
for (let i = 1; i <= 12; i++) {
  console.log(`${tableNumber} x ${i} = ${tableNumber * i}`);
}

for (const hobby of hobbies) {
  console.log(`I enjoy ${hobby}`);
}

let countdown = 5;
while (countdown > 0) {
  console.log(countdown);
  countdown--;
}
console.log("Go!");

const scores = [12, 18, 25, 10, 15];
let total = 0;
for (const score of scores) {
  total += score;
}
console.log("Total score:", total);