
export function formatRupees(amount) {
    return amount.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    });
}

export function sumAmounts(amounts) {
    return amounts.reduce((total, amount) => total + amount, 0);
}
