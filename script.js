let taskCount = 0;

function addTask() {

    const taskInput = document.getElementById("taskInput");
    const priority = document.getElementById("priority").value;
    const dueDate = document.getElementById("dueDate").value;

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <strong>${taskText}</strong><br>
        Priority: ${priority}<br>
        Due Date: ${dueDate}
    `;

    li.onclick = function () {
        li.classList.toggle("completed");
    };

    const buttonDiv = document.createElement("div");
    buttonDiv.className = "task-buttons";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.onclick = function (event) {
        event.stopPropagation();
        li.remove();
        updateTaskCount();
    };

    buttonDiv.appendChild(deleteBtn);

    li.appendChild(buttonDiv);

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
    updateTaskCount();
}

function updateTaskCount() {

    const totalTasks =
        document.querySelectorAll("#taskList li").length;

    document.getElementById("taskCount").textContent =
        totalTasks;
}

function clearTasks() {

    document.getElementById("taskList").innerHTML = "";

    updateTaskCount();
}