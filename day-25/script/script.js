let count = 0;
const countDisplay = document.querySelector("#count-display");
const addButton = document.querySelector("#add-btn");
const subtractButton = document.querySelector("#subtract-btn");
const resetButton = document.querySelector("#reset-btn");

function addOne() {
  count++;
  countDisplay.textContent = count;
}

function subtractOne() {
  count--;
  countDisplay.textContent = count;
}

function resetCount() {
  count = 0;
  countDisplay.textContent = count;
}

addButton.addEventListener("click", addOne);
subtractButton.addEventListener("click", subtractOne);
resetButton.addEventListener("click", resetCount);

const liveNameInput = document.querySelector("#live-name");
const livePreview = document.querySelector("#live-preview");

liveNameInput.addEventListener("input", () => {
  const typedName = liveNameInput.value.trim();
  livePreview.textContent = typedName
    ? `Hello, ${typedName}!`
    : "Hello, friend!";
});

const form = document.querySelector("#signup-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const message = document.querySelector("#message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();

  if (name === "" || !email.includes("@")) {
    message.textContent = "Please enter your name and a valid email.";
    message.className = "error";
  } else {
    message.textContent = `Thanks, ${name}! You are signed up.`;
    message.className = "success";
    form.reset();
  }
});
