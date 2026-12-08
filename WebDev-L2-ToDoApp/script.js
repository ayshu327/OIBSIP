
    const taskInput = document.getElementById("taskInput");
    const addTaskBtn = document.getElementById("addTaskBtn");
    const taskList = document.getElementById("taskList");

    const totalTasks = document.getElementById("totalTasks");
    const completedTasks = document.getElementById("completedTasks");
    const pendingTasks = document.getElementById("pendingTasks");

    let tasks = JSON.parse(localStorage.getItem("todoTasks")) || [];

    addTaskBtn.addEventListener("click", addTask);
    taskInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            addTask();
        }
    });

    function addTask() {
        const taskText = taskInput.value.trim();

        if (taskText === "") {
            alert("Please enter a task!");
            return;
        }

        const task = {
            id: Date.now(),
            text: taskText,
            completed: false
        };

        tasks.push(task);

        taskInput.value = "";

        displayTasks();
    }

    function displayTasks() {
        taskList.innerHTML = "";
        if (tasks.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.textContent = "No tasks yet. Add your first task!";
    emptyMessage.classList.add("empty-message");
    taskList.appendChild(emptyMessage);
}

        tasks.forEach(task => {
            const li = document.createElement("li");

            const taskName = document.createElement("span");
            taskName.textContent = task.text;

            if (task.completed) {
                taskName.style.textDecoration = "line-through";
                taskName.style.color = "#888";
            }

            const completeBtn = document.createElement("button");
   completeBtn.textContent = "✓";
completeBtn.title = "Complete task";
    const editBtn = document.createElement("button");
    editBtn.textContent = "✎";
editBtn.title = "Edit task";

    editBtn.addEventListener("click", () => {
        const newTask = prompt("Edit your task:", task.text);

        if (newTask !== null && newTask.trim() !== "") {
            task.text = newTask.trim();
            displayTasks();
        }
    });
            const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "×";
deleteBtn.title = "Delete task";

    deleteBtn.addEventListener("click", () => {
        tasks = tasks.filter(t => t.id !== task.id);
        displayTasks();
    });

    completeBtn.addEventListener("click", () => {
        task.completed = !task.completed;
        displayTasks();
    });

    li.appendChild(taskName);
    li.appendChild(completeBtn);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
        });

        updateTaskCounts();
        localStorage.setItem("todoTasks", JSON.stringify(tasks));
    }

    function updateTaskCounts() {
        const total = tasks.length;
        const completed = tasks.filter(task => task.completed).length;
        const pending = total - completed;

        totalTasks.textContent = `Total: ${total}`;
        completedTasks.textContent = `Completed: ${completed}`;
        pendingTasks.textContent = `Pending: ${pending}`;
    }
    displayTasks();
