let months = 6;
let monthlyFee = 1800;
let lateDays = 4;

let totalFee = months * monthlyFee;
let discount = totalFee * 10 / 100;
let lateFee = lateDays * 50;
let netPayable = totalFee - discount + lateFee;

console.log("Total Fee:", totalFee);
console.log("Sibling Discount:", discount);
console.log("Late Fee:", lateFee);
console.log("Net Payable:", netPayable);

let attendancePercent = 80;
let feePaid = true;
let hasPermission = false;

let canWriteTest =
    (attendancePercent >= 75 && feePaid === true) || hasPermission;

console.log("Student 1:", canWriteTest);

attendancePercent = 70;
feePaid = false;
hasPermission = true;

canWriteTest =
    (attendancePercent >= 75 && feePaid === true) || hasPermission;

console.log("Student 2:", canWriteTest);

attendancePercent = 60;
feePaid = true;
hasPermission = false;

canWriteTest =
    (attendancePercent >= 75 && feePaid === true) || hasPermission;

console.log("Student 3:", canWriteTest);

let feeAmount = 1200;
let feeBand;
let paymentStatus;

if (feeAmount < 1500) {
    feeBand = "Basic";
}
else if (feeAmount <= 2500) {
    feeBand = "Standard";
} 
else {
    feeBand = "Premium";
}

paymentStatus = feePaid ? "Paid" : "Due";
console.log("Fee:", feeAmount, "| Band:", feeBand, "| Status:", paymentStatus);

feeAmount = 1800;
feePaid = false;

if (feeAmount < 1500) {
    feeBand = "Basic";
} else if (feeAmount <= 2500) {
    feeBand = "Standard";
} else {
    feeBand = "Premium";
}

paymentStatus = feePaid ? "Paid" : "Due";
console.log("Fee:", feeAmount, "| Band:", feeBand, "| Status:", paymentStatus);

feeAmount = 2500;
feePaid = true;

if (feeAmount < 1500) {
    feeBand = "Basic";
} else if (feeAmount <= 2500) {
    feeBand = "Standard";
} else {
    feeBand = "Premium";
}

paymentStatus = feePaid ? "Paid" : "Due";
console.log("Fee:", feeAmount, "| Band:", feeBand, "| Status:", paymentStatus);

feeAmount = 3000;
feePaid = false;

if (feeAmount < 1500) {
    feeBand = "Basic";
} else if (feeAmount <= 2500) {
    feeBand = "Standard";
} else {
    feeBand = "Premium";
}

paymentStatus = feePaid ? "Paid" : "Due";
console.log("Fee:", feeAmount, "| Band:", feeBand, "| Status:", paymentStatus);


console.log("0:", (0) ? "truthy" : "falsy");
console.log('"":', ("") ? "truthy" : "falsy");
console.log('"0":', ("0") ? "truthy" : "falsy");
console.log("null:", (null) ? "truthy" : "falsy");
console.log("undefined:", (undefined) ? "truthy" : "falsy");
console.log("NaN:", (NaN) ? "truthy" : "falsy");
console.log("[]:", ([]) ? "truthy" : "falsy");
console.log('"Aarav":', ("Aarav") ? "truthy" : "falsy");