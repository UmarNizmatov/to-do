let sound = document.querySelector("#sound");
let form = document.querySelector("#form2");
let input = document.querySelector("#text");
let listContainer = document.querySelector(".todolist");
let clikded = false;
let todolist = JSON.parse(localStorage.getItem("todolist")) || [];
function createTODO(todo) {
  let todoItem = document.createElement("div");
  todoItem.className = "list";
  todoItem.dataset.id = todo.id;

  todoItem.innerHTML = `
   <input type="text" class="text2"/>
    <div class="buttons"><button class="delete">Delete</button>
    <button class="edit"><i class="fa-solid fa-pencil"></i>Edit</button></div>
    <p class="time"></p>
  `;
  listContainer.appendChild(todoItem);
  todoItem.querySelector(".text2").value = todo.text;
  todoItem.querySelector(".text2").setAttribute("disabled", "true");
  todoItem.querySelector(".time").textContent = todo.changed
    ? "Изменено в " + todo.time
    : todo.time;
}
todolist.forEach(createTODO);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  sound.currentTime = 0;
  sound.play();
  if (!input.value.trim()) {
    alert("Пожалуйста введите текст");
    return;
  }

  let todo = {
    id: Date.now(),
    text: input.value.trim(),
    time: new Date().toLocaleTimeString(),
    changed: false,
  };
  todolist.push(todo);
  localStorage.setItem("todolist", JSON.stringify(todolist));
  createTODO(todo);
  input.value = "";
});
listContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete")) {
    let item = e.target.closest(".list");
    let id = Number(item.dataset.id);
    todolist = todolist.filter((todo) => todo.id !== id);
    localStorage.setItem("todolist", JSON.stringify(todolist));
    item.remove();
  } else if (e.target.classList.contains("edit") && !clikded) {
    let item = e.target.closest(".list");
    let id = Number(item.dataset.id);
    let todo = todolist.map((todo) => {
      if (todo.id === id) {
        item.querySelector(".text2").removeAttribute("disabled");
      }
      return todo;
    });
    localStorage.setItem("todolist", JSON.stringify(todo));
    clikded = true;
  } else if (e.target.classList.contains("edit") && clikded) {
    let item = e.target.closest(".list");
    let id = Number(item.dataset.id);
    let input = item.querySelector(".text2");
    let vremya = item.querySelector(".time");
    input.setAttribute("disabled", "true");
    let now = new Date().toLocaleTimeString();

    todolist = todolist.map((todo) => {
      if (todo.id === id) {
        todo.text = input.value;
        todo.time = now;
        todo.changed = true;
      }
      return todo;
    });
    vremya.textContent = "Изменено в " + now;
    localStorage.setItem("todolist", JSON.stringify(todolist));
    clikded = false;
  }
});
// listContainer.style.maxHeight = `${window.innerHeight}px`;
// console.log(window.innerHeight)