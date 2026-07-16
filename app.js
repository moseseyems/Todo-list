const Weekdays = [
  "Happy SUNDAY!",
  "Happy MONDAY!",
  "Happy TUESDAY!",
  "Happy WEDNESDAY!",
  "Happy THURSDAY!",
  "Happy FRIDAY!",
  "Happy SATURDAY!",
];
const today = new Date();

let day = Weekdays[today.getDay()];

const greetingElement = document.getElementById("greeting");
if (greetingElement !== null) {
  greetingElement.innerHTML = day;
} 

const form = document.getElementById("todoForm");

function logSubmit(event) {
  event.preventDefault();
  console.log("Form submitted!");

  const description = document.getElementById("description").value;
  console.log("Description:", description);

  const complete = document.getElementById("complete").checked;
  console.log("Complete:", complete);

  const todos = JSON.parse(localStorage.getItem("todos")) || [];
  const newId = todos.length > 0 ? Math.max(...todos.map(todo => todo.id)) + 1 : 1;
  console.log("New ID:", newId);

  console.log(todos);

  const todo = {
    id: newId,
    description,
    complete,
    createdDate: new Date().toISOString(),
    modifiedDate: new Date().toISOString(),
  };
  console.log(todo);

  todos.push(todo);

  localStorage.setItem("todos", JSON.stringify(todos));
  window.location.href = "index.html";

  console.log(localStorage.getItem("todos"));

}

function displayTodo(todo){
  const tableBody = document.getElementById("tableBody");
  console.log(tableBody);

  const tableRow = document.createElement("tr");
  console.log(tableRow);
  const actionCell = document.createElement("td");
  console.log(actionCell);
  const idCell = document.createElement("td");
  console.log(idCell);
  const descriptionCell = document.createElement("td");
  console.log(descriptionCell);
  const completeCell = document.createElement("td");
  console.log(completeCell);
  const createdDateCell = document.createElement("td");
  console.log(createdDateCell);
  const modifiedDateCell = document.createElement("td");
  console.log(modifiedDateCell);

  const editButton = document.createElement("button");
  editButton.innerHTML = "Edit";
  editButton.classList.add("edit-button");
  actionCell.appendChild(editButton);
  editButton.addEventListener("click", function() {
    console.log("Edit clicked:", todo.id);
    window.location.href = "edit-todo.html?id=" + todo.id;
  });

  const deleteButton = document.createElement("button");
  deleteButton.innerHTML = "Delete";
  deleteButton.classList.add("delete-button");
  actionCell.appendChild(deleteButton);
  deleteButton.addEventListener("click", function() {
    console.log("Delete clicked:", todo.id);
  const todos = JSON.parse(localStorage.getItem("todos")) || [];
  const index = todos.findIndex(function(item) {
    return item.id === todo.id;
  });
  if (index !== -1) {
    todos.splice(index, 1);
    localStorage.setItem("todos", JSON.stringify(todos));
    tableRow.remove();
  }
  });

  const formattedId = String(todo.id).padStart(3, "0");
  const nodeId = document.createTextNode(formattedId);
  idCell.appendChild(nodeId);
  const nodeDescription = document.createTextNode(todo.description);
  descriptionCell.appendChild(nodeDescription);
  const nodeComplete = document.createTextNode(todo.complete);
  completeCell.appendChild(nodeComplete);
  const nodeCreatedDate = document.createTextNode(todo.createdDate);
  createdDateCell.appendChild(nodeCreatedDate);
  const nodeModifiedDate = document.createTextNode(todo.modifiedDate);
  modifiedDateCell.appendChild(nodeModifiedDate);
  tableRow.appendChild(actionCell);
  tableRow.appendChild(idCell);
  tableRow.appendChild(descriptionCell);
  tableRow.appendChild(completeCell);
  tableRow.appendChild(createdDateCell);
  tableRow.appendChild(modifiedDateCell);
  tableBody.appendChild(tableRow);

}

const tableBody = document.getElementById("tableBody");

if (tableBody !== null) {
  const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
  for (const todo of savedTodos) {
    displayTodo(todo);
  }
}

const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
console.log(savedTodos);

if (form !== null) {
  form.addEventListener("submit", logSubmit);
};

const editTodoForm = document.getElementById("editTodoForm");

if (editTodoForm !== null) {
  const parameters = new URLSearchParams(window.location.search);
  const todoId = Number(parameters.get("id"));
  const todos = JSON.parse(localStorage.getItem("todos")) || [];
  const todoToEdit = todos.find(function(todo) {
    return todo.id === todoId;
  });

  if (todoToEdit !== undefined) {
    const descriptionInput = document.getElementById("editDescription");
    const completeInput = document.getElementById("editComplete"); 

    descriptionInput.value = todoToEdit.description;
    completeInput.checked = todoToEdit.complete;

    editTodoForm.addEventListener("submit", function(event) {
      event.preventDefault();
      console.log("Edit form submitted!");

      todoToEdit.description = descriptionInput.value;
      todoToEdit.complete = completeInput.checked;
      todoToEdit.modifiedDate = new Date().toISOString();

      localStorage.setItem("todos", JSON.stringify(todos));
      window.location.href = "index.html";
    });
  } else {
    console.log("Todo not found for editing.");
  }
} 