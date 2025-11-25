document.addEventListener('DOMContentLoaded', function() {
    const todoForm = document.querySelector(".todo-form");
    const todoInput = document.querySelector(".todo-input");
    const todoSubmit = document.querySelector(".todo-button");
    const todoList = document.querySelector(".todo-list");
    let editMode = false;
    let editItem = null;


    todoForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const task = todoInput.value;

        if(task !== ""){
            if(editMode){
                editItem.firstChild.textContent = task;
                todoSubmit.innerText = "Add Task";
                editMode = false;
                editItem = null;
                todoInput.value = "";
            } else {
            // addTask
            addTask(task);
            todoInput.value = "";
            }
        } else {
            alert("Please enter a task");
        }
        
    })

    todoList.addEventListener("click", function (e) {
        const target = e.target;

        if(target.tagName === "BUTTON"){
            const todoItem = target.parentElement;
            if(target.innerText === "Delete"){
                todoList.removeChild(todoItem)
            } else if(target.innerText === "Edit") {
                editMode = true;
                editItem = todoItem;
                todoInput.value = todoItem.firstChild.textContent;
                todoInput.focus();
                todoSubmit.innerText = "Edit Task";
            }
        }
    })

    function addTask(task) {
        const todoItem = document.createElement("li");
        const editButton = document.createElement("button");
        const deleteButton = document.createElement("button");

        todoItem.innerText = task;
        editButton.innerText = "Edit";
        deleteButton.innerText = "Delete";

        todoItem.appendChild(editButton);
        todoItem.appendChild(deleteButton);
        todoList.appendChild(todoItem);
    }
})