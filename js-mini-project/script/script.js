const billForm = document.querySelector("#bill-form");
const billAmountInput = document.querySelector("#bill-amount");
const tipPercentInput = document.querySelector("#tip-percent");
const peopleCountInput = document.querySelector("#people-count");
const clearBillBtn = document.querySelector("#clear-bill-btn");
const billResult = document.querySelector("#bill-result");

const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const clearTasksBtn = document.querySelector("#clear-tasks-btn");
const taskStatus = document.querySelector("#task-status");
const taskList = document.querySelector("#task-list");
const taskSummary = document.querySelector("#task-summary");

let tasks = [];

function setStatus(element, text, type) {
  element.textContent = text;
  element.className = type ? `status ${type}` : "status";
}

function calculateSplit(amount, tipPercent, people) {
  const tipAmount = (amount * tipPercent) / 100;
  const total = amount + tipAmount;
  const perPerson = total / people;
  return { tipAmount, total, perPerson };
}

function handleBillSubmit(event) {
  event.preventDefault();

  const rawAmount = billAmountInput.value.trim();
  const rawTip = tipPercentInput.value.trim();
  const rawPeople = peopleCountInput.value.trim();

  if (rawAmount === "" || rawTip === "" || rawPeople === "") {
    setStatus(
      billResult,
      "Please fill in bill amount, tip %, and people count.",
      "error",
    );
    return;
  }

  const amount = Number(rawAmount);
  const tipPercent = Number(rawTip);
  const people = Number(rawPeople);

  if (Number.isNaN(amount) || amount <= 0) {
    setStatus(
      billResult,
      "Bill amount must be greater than 0 (no negative or empty bills).",
      "error",
    );
    return;
  }

  if (Number.isNaN(tipPercent) || tipPercent < 0) {
    setStatus(billResult, "Tip percentage cannot be negative.", "error");
    return;
  }

  if (!Number.isInteger(people) || people < 1) {
    setStatus(
      billResult,
      "Number of people must be a whole number of at least 1.",
      "error",
    );
    return;
  }

  const split = calculateSplit(amount, tipPercent, people);
  setStatus(
    billResult,
    `Total: ${split.total.toFixed(2)} (Tip: ${split.tipAmount.toFixed(2)}) — ${split.perPerson.toFixed(2)} each.`,
    "success",
  );
}

// for the checklist

function renderTasks() {
  taskList.textContent = "";
  let doneCount = 0;

  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    if (task.done) {
      doneCount++;
    }

    const li = document.createElement("li");
    li.className = task.done ? "task-item done" : "task-item";

    const label = document.createElement("span");
    label.textContent = task.text;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.textContent = task.done ? "Undo" : "Done";
    toggleBtn.addEventListener("click", () => {
      tasks[i].done = !tasks[i].done;
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "secondary";
    deleteBtn.textContent = "Remove";
    deleteBtn.addEventListener("click", () => {
      tasks.splice(i, 1);
      renderTasks();
    });

    actions.append(toggleBtn, deleteBtn);
    li.append(label, actions);
    taskList.append(li);
  }

  taskSummary.textContent = `${tasks.length} task(s), ${doneCount} completed`;
}

function handleTaskSubmit(event) {
  event.preventDefault();
  const text = taskInput.value.trim();

  if (text === "") {
    setStatus(taskStatus, "Please type a task before adding.", "error");
    return;
  }

  tasks.push({ text, done: false });
  taskInput.value = "";
  setStatus(taskStatus, "Task added.", "success");
  renderTasks();
}

function clearCompletedTasks() {
  const remaining = [];
  for (const task of tasks) {
    if (!task.done) {
      remaining.push(task);
    }
  }
  tasks = remaining;
  setStatus(taskStatus, "Cleared completed tasks.", "");
  renderTasks();
}

function clearBillForm() {
  billForm.reset();
  setStatus(billResult, "", "");
}

billForm.addEventListener("submit", handleBillSubmit);
clearBillBtn.addEventListener("click", clearBillForm);
taskForm.addEventListener("submit", handleTaskSubmit);
clearTasksBtn.addEventListener("click", clearCompletedTasks);

renderTasks();
