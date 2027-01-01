
const rates = {
    1: { price: 400 },
    2: { price: 550 },
    3: { price: 700 }
};

function getRate(zone) {
    if (!rates[zone]) {
        return 0;
    }

    return rates[zone].price;
}

function applyDiscount(zone) {
    const rate = getRate(zone);
    const discount = rate * 0.25;

    return rate - discount;
}

function calculate(zone) {
    const finalPrice = applyDiscount(zone);

    console.log("Final Bus Pass Price:", finalPrice);
}

calculate(5);
