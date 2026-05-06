var tasks = JSON.parse(localStorage.getItem("myTasks")) || [];
var currentFilter = "all";

function saveAndRender() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
    updateUI();
}

function addTask() {
    var input = document.getElementById("taskInput");
    if (input.value !== "") {
        tasks.push({ text: input.value, completed: false });
        input.value = "";
        saveAndRender();
    }
}

document.getElementById("addBtn").onclick = addTask;

document.getElementById("taskInput").onkeypress = function(event) {
    if (event.key === "Enter") {
        addTask();
    }
};

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveAndRender();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveAndRender();
}

function filterTasks(type) {
    currentFilter = type;
    updateUI();
}

function updateUI() {
    var list = document.getElementById("taskList");
    list.innerHTML = "";
    
    var totalCount = tasks.length;
    var completedCount = 0;

    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].completed) {
            completedCount++;
        }

        var show = false;
        if (currentFilter === "all") show = true;
        if (currentFilter === "completed" && tasks[i].completed) show = true;
        if (currentFilter === "pending" && !tasks[i].completed) show = true;

        if (show) {
            var statusClass = "";
            if (tasks[i].completed) {
                statusClass = "completed";
            }
            
            list.innerHTML += "<li class='" + statusClass + "'>" +
                "<span onclick='toggleTask(" + i + ")'>" + tasks[i].text + "</span>" +
                "<button class='delete-btn' onclick='deleteTask(" + i + ")'>Delete</button>" +
            "</li>";
        }
    }

    var pendingCount = totalCount - completedCount;
    var percentage = 0;
    
    if (totalCount > 0) {
        percentage = Math.round((completedCount / totalCount) * 100);
    }

    document.getElementById("totalCount").innerText = totalCount;
    document.getElementById("completedCount").innerText = completedCount;
    document.getElementById("pendingCount").innerText = pendingCount;
    document.getElementById("percentage").innerText = percentage;
}

updateUI();