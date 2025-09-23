const addTask = document.getElementById("add-task");
const taskContainer = document.getElementById("task-container");
const inputTask = document.getElementById("input-task");

addTask.addEventListener("click", function () {
  let task = document.createElement("div");
  task.classList.add("task");

  let li = document.createElement("li");
  li.classList.add("li");
  li.innerText = inputTask.value;
  task.appendChild(li);

  var checkButton = document.createElement("button");
  checkButton.innerHTML = `<i class="fa-solid fa-check"></i>`;
  checkButton.classList.add("checkTask");
  task.appendChild(checkButton);

  var deleteButton = document.createElement("button");
  deleteButton.innerHTML = `<i class="fa-solid fa-trash"></i>`;
  deleteButton.classList.add("deleteTask");
  task.appendChild(deleteButton);

  deleteButton.addEventListener("click", function () {
    task.remove();
  });

  checkButton.addEventListener("click", function () {
    li.style.textDecoration = "line-through";
  });

  if (inputTask.value === "") {
    alert("Please enter a task");
  } else {
    taskContainer.appendChild(task);
  }
  inputTask.value = "";
});

// deleteButton.addEventListener("click", function (e) {
//   let target = e.target;
//   target.parentElement.parentElement.remove();
// });
