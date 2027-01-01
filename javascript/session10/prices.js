
const defaultItems = [
    {
        name: "Toor Dal",
        unit: "1 kg",
        price: 165,
        stock: {
            shelf: 3,
            godown: 20
        }
    },
    {
        name: "Rice",
        unit: "1 kg",
        price: 60,
        stock: {
            shelf: 15,
            godown: 50
        }
    },
    {
        name: "Wheat Flour",
        unit: "1 kg",
        price: 45,
        stock: {
            shelf: 2,
            godown: 30
        }
    },
    {
        name: "Sugar",
        unit: "1 kg",
        price: 50,
        stock: {
            shelf: 12,
            godown: 40
        }
    },
    {
        name: "Salt",
        unit: "1 kg",
        price: 25,
        stock: {
            shelf: 10,
            godown: 25
        }
    },
    {
        name: "Tea Powder",
        unit: "250 g",
        price: 120,
        stock: {
            shelf: 8,
            godown: 15
        }
    }
];

const savedItems = localStorage.getItem("kiranaItems");

let items = savedItems === null
    ? defaultItems.map(item => ({
        ...item,
        stock: { ...item.stock }
    }))
    : JSON.parse(savedItems);

const priceList = document.getElementById("priceList");
const addBtn = document.getElementById("addBtn");
const removeBtn = document.getElementById("removeBtn");
const resetBtn = document.getElementById("resetBtn");
const removeName = document.getElementById("removeName");
const deleteBtn = document.getElementById("deleteBtn");
const message = document.getElementById("message");
const stockForm = document.getElementById("stockForm");
const itemName = document.getElementById("itemName");
const shelfQuantity = document.getElementById("shelfQuantity");
const jsonView = document.getElementById("jsonView");
const priceForm = document.getElementById("priceForm");
const priceItemName = document.getElementById("priceItemName");
const newPrice = document.getElementById("newPrice");
const basketTotalDisplay = document.getElementById("basketTotal");

const buildCard = ({ name, unit, price, stock }) => {

    const card = document.createElement("div");

    card.className = "card";

    card.innerHTML = `
        <h3>${name}</h3>
        <p>Unit: ${unit}</p>
        <p>Price: ₹${price}</p>
        <p>Shelf Stock: ${stock.shelf}</p>
        <p>Godown Stock: ${stock.godown}</p>
        ${stock.shelf < 5 ? '<span class="low-stock">Low stock</span>' : ''}
    `;

    return card;
};

const displayItems = () => {

    priceList.innerHTML = "";

    if (items.length === 0) {
        priceList.innerHTML = "<p>No items left</p>";
    }

    for (let item of items) {
        const card = buildCard(item);
        priceList.appendChild(card);
    }

    jsonView.textContent = JSON.stringify(items, null, 2);

    basketTotalDisplay.innerText = `Basket total: ₹${basketTotal(...items.slice(0, 3).map(item => item.price))}`;
};

const saveItems = () => {
    localStorage.setItem("kiranaItems", JSON.stringify(items));
};

const updateDisplay = () => {
    saveItems();
    displayItems();
};

const addItem = (name, price, unit = "1 kg", shelf = 10) => {

    const newItem = {
        name,
        unit,
        price,
        stock: {
            shelf,
            godown: 20
        }
    };

    items = [...items, newItem];

    updateDisplay();
};

const updatePrice = (name, newPrice) => {

    let updatedItems = [];

    for (let item of items) {

        if (item.name.toLowerCase() === name.toLowerCase()) {

            updatedItems.push({
                ...item,
                price: newPrice
            });

        } else {

            updatedItems.push(item);

        }

    }

    items = updatedItems;

    updateDisplay();
};

const basketTotal = (...prices) => {
    return prices.reduce((total, price) => total + price, 0);
};

displayItems();

if (!items.some(item => item.name === "Sugar" && item.price === 48)) {
    addItem("Sugar", 48);
}

if (!items.some(item => item.name === "Atta" && item.price === 420)) {
    addItem("Atta", 420, "5 kg", 3);
}

updatePrice("Toor Dal", 170);

addBtn.addEventListener("click", () => {

    addItem("Sunflower Oil", 155, "1 L", 10);

    message.innerText = "Item added successfully";

});

removeBtn.addEventListener("click", () => {

    if (items.length === 0) {

        message.innerText = "No items left";

    } else {

        items = items.slice(0, -1);

        message.innerText = "Last item removed";

        updateDisplay();

    }

});

deleteBtn.addEventListener("click", () => {

    const searchName = removeName.value.trim();

    const index = items.findIndex(item =>
        item.name.toLowerCase() === searchName.toLowerCase()
    );

    if (index !== -1) {

        items = items.filter((item, i) => i !== index);

        message.innerText = "Item deleted successfully";

        updateDisplay();

    } else {

        message.innerText = "Item not found";

    }

    removeName.value = "";

});

stockForm.addEventListener("submit", event => {

    event.preventDefault();

    const searchName = itemName.value.trim();

    const quantity = Number(shelfQuantity.value);

    let found = false;

    items = items.map(item => {

        if (item.name.toLowerCase() === searchName.toLowerCase()) {

            found = true;

            return {
                ...item,
                stock: {
                    ...item.stock,
                    shelf: quantity
                }
            };

        }

        return item;

    });

    if (found) {

        message.innerText = "Stock updated successfully";

        updateDisplay();

    } else {

        message.innerText = "Item not found";

    }

    stockForm.reset();

});

priceForm.addEventListener("submit", event => {

    event.preventDefault();

    const searchName = priceItemName.value.trim();

    const price = Number(newPrice.value);

    const exists = items.some(item =>
        item.name.toLowerCase() === searchName.toLowerCase()
    );

    if (exists) {

        updatePrice(searchName, price);

        message.innerText = "Price updated successfully";

    } else {

        message.innerText = "Item not found";

    }

    priceForm.reset();

});

resetBtn.addEventListener("click", () => {

    localStorage.removeItem("kiranaItems");

    items = defaultItems.map(item => ({
        ...item,
        stock: { ...item.stock }
    }));

    message.innerText = "Prices reset to default items";

    displayItems();

});
