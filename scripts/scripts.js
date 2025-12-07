function newTask() {
  const tasks = document.getElementById("tasks");
  const taskNew = document.getElementById("newTask");
  const addTask = document.getElementById("addTask");
  
  if (taskNew.value.trim() === "") return;
  
  const list = document.createElement("li");
  list.textContent = taskNew.value;
  tasks.appendChild(list);

  taskNew.value = "";
  taskNew.focus;
}