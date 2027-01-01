
const guestForm = document.getElementById("guestForm");
const guestName = document.getElementById("guestName");
const seats = document.getElementById("seats");
const guestList = document.getElementById("guestList");
const eventLog = document.getElementById("eventLog");
const clearLog = document.getElementById("clearLog");
const counts = document.getElementById("counts");

guestForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = guestName.value.trim();
    const seatCount = seats.value;

    if (!name) {
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${name} - ${seatCount} seat(s)</span>
        <button type="button" class="status-btn" data-status="Maybe">Maybe</button>
        <button type="button" class="remove-btn">X</button>
    `;

    guestList.appendChild(li);

    guestForm.reset();

    updateCounts();
});

document.body.addEventListener("click", function () {
    const line = document.createElement("p");
    line.textContent = "capture: body";
    eventLog.appendChild(line);
}, true);

guestList.addEventListener("click", function (event) {
    const bubbleLine = document.createElement("p");
    bubbleLine.textContent = "bubble: list";
    eventLog.appendChild(bubbleLine);

    if (event.target.classList.contains("remove-btn")) {
        event.target.closest("li").remove();
        updateCounts();
    }

    if (event.target.classList.contains("status-btn")) {
        const button = event.target;

        if (button.dataset.status === "Maybe") {
            button.dataset.status = "Going";
            button.textContent = "Going";
        } else {
            button.dataset.status = "Maybe";
            button.textContent = "Maybe";
        }

        updateCounts();
    }
});

function updateCounts() {
    let going = 0;
    let maybe = 0;

    const statusButtons = guestList.querySelectorAll(".status-btn");

    statusButtons.forEach(button => {
        if (button.dataset.status === "Going") {
            going++;
        } else {
            maybe++;
        }
    });

    counts.textContent = `Going: ${going} | Maybe: ${maybe}`;
}

clearLog.addEventListener("click", function () {
    eventLog.innerHTML = "";
});
