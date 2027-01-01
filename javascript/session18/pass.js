
const rates = {
    1: { price: 400 },
    2: { price: 550 },
    3: { price: 700 }
};

const zoneInput = document.getElementById("zone");
const daysInput = document.getElementById("days");
const studentInput = document.getElementById("student");
const result = document.getElementById("result");
const passForm = document.getElementById("passForm");

console.table([
    { zone: 1, monthlyRate: 400 },
    { zone: 2, monthlyRate: 550 },
    { zone: 3, monthlyRate: 700 }
]);

passForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const zone = Number(zoneInput.value);
    const days = Number(daysInput.value);
    const isStudent = studentInput.checked;

    console.log("Selected Zone:", zone);
    console.log("Travel Days:", days);
    console.log("Student:", isStudent);

    if (![1, 2, 3].includes(zone)) {
        console.error("Invalid zone:", zone);
        result.textContent = "Invalid zone";
        return;
    }

    if (days < 1 || !Number.isInteger(days)) {
        result.textContent = "Please enter valid travel days.";
        return;
    }

    if (days < 10) {
        console.warn("Daily tickets may be cheaper");
    }

    const rate = rates[zone].price;

    const discount = isStudent ? rate * 0.25 : 0;

    const finalPrice = rate - discount;

    console.log("Monthly Rate:", rate);
    console.log("Discount:", discount);
    console.log("Final Price:", finalPrice);

    result.textContent = `Bus Pass Price: ₹${finalPrice.toFixed(2)}`;
});
