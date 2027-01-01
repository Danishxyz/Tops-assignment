
function calcNetFee(months, monthlyFee, discountPercent) {
    let totalFee = months * monthlyFee;
    let discount = totalFee * discountPercent / 100;

    return totalFee - discount;
}

const lateFee = function (days) {
    if (days <= 5) {
        return days * 50;
    } else {
        return (5 * 50) + ((days - 5) * 100);
    }
};


const formatRupees = amount => {
    return "₹" + amount.toLocaleString("en-IN");
};

function buildReceipt(name, months, monthlyFee, discountPercent, lateDays) {

    let netFee = calcNetFee(months, monthlyFee, discountPercent);

    let late = lateFee(lateDays);

    let total = netFee + late;

    return name + " | Fee " + formatRupees(netFee) +
           " | Late " + formatRupees(late) +
           " | Total " + formatRupees(total);
}

console.log("Net Fee Tests:");
console.log(calcNetFee(6, 1800, 10));
console.log(calcNetFee(3, 2200, 0));

console.log("\nLate Fee Tests:");
console.log(lateFee(3));
console.log(lateFee(5));
console.log(lateFee(8));

console.log("\nRupees Format Tests:");
console.log(formatRupees(950));
console.log(formatRupees(9720));
console.log(formatRupees(125000));

console.log("\nStudent Receipts:");
console.log(buildReceipt("Aarav", 6, 1800, 10, 3));
console.log(buildReceipt("Rahul", 3, 2200, 0, 0));
console.log(buildReceipt("Priya", 6, 2500, 5, 8));
