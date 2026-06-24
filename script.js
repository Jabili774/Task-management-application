function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span onclick="toggleTask(this)">${task}</span>
        <div>
            <button onclick="this.parentElement.parentElement.remove()">Delete</button>
        </div>
    `;

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}

function toggleTask(task) {
    task.style.textDecoration =
        task.style.textDecoration === "line-through"
            ? "none"
            : "line-through";
}