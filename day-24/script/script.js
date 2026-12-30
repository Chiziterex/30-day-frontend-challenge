
const heading = document.querySelector("h1");
const list = document.querySelector("ul");
const image = document.querySelector("img");

heading.textContent = "Hello from JavaScript";


heading.style.color = "teal";
heading.classList.add("highlight");
heading.classList.toggle("highlight");
heading.classList.remove("highlight");

image.src = "./images/sponge.png";
image.setAttribute("alt", "Chef Spongebob Squarepants");

const item = document.createElement("li");
item.textContent = "A new list item";
list.append(item);

const moods = [
  {
    title: "Calm Morning Mood",
    color: "lightblue"
  },
  {
    title: "Energetic Build Mood",
    color: "orange"
  },
  {
    title: "Happy Mood",
    color: "lightgreen"
  }
];

let moodIndex = 0;

function changeMood() {
  heading.textContent = moods[moodIndex].title;
  document.body.style.backgroundColor = moods[moodIndex].color;

  moodIndex++;

  if (moodIndex === moods.length) {
    moodIndex = 0;
  }
}

changeMood();