
const parkedVehicles = [];

let attempts = 0;

const vehicleInput = document.getElementById("vehicleNo");
const parkBtn = document.getElementById("parkBtn");
const msg = document.getElementById("msg");
const attemptsDisplay = document.getElementById("attempts");
const vehicleList = document.getElementById("vehicleList");

function validateVehicleNo(no) {
    if (no.length !== 10 || !no.startsWith("GJ")) {
        throw new Error("Invalid vehicle number");
    }

    return true;
}

function parkVehicle(no) {
    validateVehicleNo(no);

    if (parkedVehicles.length >= 5) {
        const err = new Error("Parking full");
        err.name = "ParkingFullError";
        throw err;
    }

    if (parkedVehicles.includes(no)) {
        const err = new Error("Vehicle is already parked");
        err.name = "DuplicateError";
        throw err;
    }

    parkedVehicles.push(no);

    return "Vehicle parked successfully";
}

function displayVehicles() {
    vehicleList.innerHTML = "";

    for (const vehicle of parkedVehicles) {
        const li = document.createElement("li");
        li.textContent = vehicle;
        vehicleList.appendChild(li);
    }
}

parkBtn.addEventListener("click", function () {
    const no = vehicleInput.value.trim();

    try {
        const result = parkVehicle(no);
        msg.textContent = result;
        displayVehicles();

    } catch (error) {
        if (error.name === "ParkingFullError") {
            msg.textContent = "Parking full. No slots available.";
        } else if (error.name === "DuplicateError") {
            msg.textContent = "This vehicle is already parked.";
        } else {
            msg.textContent = error.message;
        }

    } finally {
        vehicleInput.value = "";
        vehicleInput.focus();

        attempts++;
        attemptsDisplay.textContent = attempts;
    }
});
