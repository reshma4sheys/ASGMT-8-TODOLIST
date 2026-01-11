let inputtask = document.getElementById("inputtask");
let taskbtn = document.getElementById("taskbtn");
let taskList = document.getElementById("taskList");

taskbtn.addEventListener("click", addTask);

function addTask() {
    let text = inputtask.value;

    if (text === "") {
        alert("Please enter a task");
        return;
    }
    let li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `
    <span>${text}</span>
    <div class="btn-group">
    <button class="btn btn-warning btn-sm me-2 " onclick="editTask(this)">Edit</button>
    <button class="btn btn-success btn-sm me-2 " onclick="toggleTask(this)">Done</button>
    <button class="btn btn-danger btn-sm " onclick="deleteTask(this)">Delete</button>
      </div>`;

    taskList.appendChild(li);
    inputtask.value = "";
}

function deleteTask(button) {
    let li = button.parentElement.parentElement;
    li.remove();
}


function toggleTask(button) {
    let li = button.parentElement.parentElement;
    let span = li.querySelector("span");
    span.classList.toggle("completed");

}

function editTask(button)
{
   let li = button.parentElement.parentElement;
    let span = li.querySelector("span");
    
    inputtask.value = span.innerText;
    li.remove()
}

