const input = document.getElementById("taskInput");
const btn = document.getElementById("addTaskBtn");
const list = document.getElementById("taskList");

btn.addEventListener("click", () => {
  const texto = input.value.trim();

  if (texto === "") {
    alert("Digite uma tarefa");
    return;
  }

  const li = document.createElement("li");
  li.classList.add("task-item");

  const span = document.createElement("span");
  span.textContent = texto;

  const concluir = document.createElement("button");
  concluir.textContent = "OK";

  concluir.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  li.appendChild(span);
  li.appendChild(concluir);
  list.appendChild(li);

  input.value = "";
});