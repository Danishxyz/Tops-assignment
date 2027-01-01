
const message = document.getElementById("message");
const taskList = document.getElementById("taskList");

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");

const allBtn = document.getElementById("allBtn");
const doneBtn = document.getElementById("doneBtn");
const pendingBtn = document.getElementById("pendingBtn");

const allCount = document.getElementById("allCount");
const doneCount = document.getElementById("doneCount");
const pendingCount = document.getElementById("pendingCount");

let tasks = [];

let currentFilter = "All";

const displayTasks = () => {

    taskList.innerHTML = "";

    let filteredTasks = [];

    for (let task of tasks) {

        if (
            currentFilter === "All" ||
            (currentFilter === "Done" && task.completed) ||
            (currentFilter === "Pending" && !task.completed)
        ) {

            filteredTasks.push(task);

        }

    }

    for (let task of filteredTasks) {

        const li = document.createElement("li");

        li.innerHTML = `
            ${task.title}
            -
            <strong class="${task.completed ? "done" : "pending"}">
                ${task.completed ? "Done" : "Pending"}
            </strong>
        `;

        taskList.appendChild(li);

    }

};

const updateCounts = () => {

    let done = 0;
    let pending = 0;

    for (let task of tasks) {

        if (task.completed) {
            done++;
        } else {
            pending++;
        }

    }

    allCount.innerText = tasks.length;
    doneCount.innerText = done;
    pendingCount.innerText = pending;

};

const updateDisplay = () => {

    updateCounts();

    displayTasks();

};

message.innerText = "Loading checklist...";

fetch("https://jsonplaceholder.typicode.com/todos?userId=3")

    .then(response => {

        if (!response.ok) {

            message.innerText = `Could not load checklist (status ${response.status})`;

            throw new Error("Request failed");

        }

        return response.json();

    })

    .then(data => {

        tasks = data.slice(0, 10);

        message.innerText = "Checklist loaded successfully";

        updateDisplay();

    })

    .catch(error => {

        console.log(error);

    });


taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const title = taskInput.value.trim();

    if (title === "") {
        return;
    }

    fetch("https://jsonplaceholder.typicode.com/todos", {

        method: "POST",

        headers: {
            "Content-Type": "application/json; charset=UTF-8"
        },

        body: JSON.stringify({

            title: title,

            completed: false,

            userId: 3

        })

    })

        .then(response => {

            if (!response.ok) {
                throw new Error(`Request failed: ${response.status}`);
            }

            return response.json();

        })

        .then(data => {

            tasks.push(data);

            message.innerText = `Saved with id ${data.id}`;

            taskInput.value = "";

            updateDisplay();

        })

        .catch(error => {

            message.innerText = "Could not save task";

            console.log(error);

        });

});


allBtn.addEventListener("click", () => {

    currentFilter = "All";

    displayTasks();

});


doneBtn.addEventListener("click", () => {

    currentFilter = "Done";

    displayTasks();

});


pendingBtn.addEventListener("click", () => {

    currentFilter = "Pending";

    displayTasks();

});
