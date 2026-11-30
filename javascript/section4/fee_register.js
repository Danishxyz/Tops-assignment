
let fees = [1800, 2200, 1500, 2500, 1800, 3000, 1200, 2000];

let total = 0;

// for loop
for (let i = 0; i < fees.length; i++) {
    console.log("Student " + (i + 1) + ": ₹" + fees[i]);
    total += fees[i];
}

console.log("Total Fee: ₹" + total);

// while loop - Yearly Due Instalments
let due = 16000;
let instalment = 3000;

while (due > 0) {
    due = Math.max(due - instalment, 0);
    console.log("Remaining Due: ₹" + due);
}

// do...while loop - Payment Retry
let attempt = 1;
let successAttempt = 3;
let paymentSuccess = false;

do {
    if (attempt === successAttempt) {
        console.log("Attempt " + attempt + ": paid");
        paymentSuccess = true;
    } else {
        console.log("Attempt " + attempt + ": failed");
    }

    attempt++;

} while (paymentSuccess === false && attempt <= 5);

// for...of loop
console.log("Fees using for...of:");

let studentNumber = 1;

for (let fee of fees) {
    if (fee < 1500) {
        studentNumber++;
        continue;
    }

    console.log("Student " + studentNumber + ": ₹" + fee);
    studentNumber++;
}

// forEach method
console.log("Fees using forEach:");

fees.forEach(function(fee, index) {
    if (fee < 1500) {
        return;
    }

    console.log("Student " + (index + 1) + ": ₹" + fee);
});
