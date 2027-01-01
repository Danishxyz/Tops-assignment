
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

let savedItems = localStorage.getItem("kiranaItems");

let items = savedItems === null
    ? defaultItems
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

function saveItems() {
    localStorage.setItem("kiranaItems", JSON.stringify(items));
}

function displayItems() {

    priceList.innerHTML = "";

    if (items.length === 0) {
        priceList.innerHTML = "<p>No items left</p>";
    }

    for (let item of items) {

        let card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <h3>${item.name}</h3>
            <p>Unit: ${item.unit}</p>
            <p>Price: ₹${item.price}</p>
            <p>Shelf Stock: ${item.stock.shelf}</p>
            <p>Godown Stock: ${item.stock.godown}</p>
        `;

        if (item.stock.shelf < 5) {

            let tag = document.createElement("span");

            tag.className = "low-stock";

            tag.innerText = "Low stock";

            card.appendChild(tag);

        }

        priceList.appendChild(card);

    }

    jsonView.textContent = JSON.stringify(items, null, 2);

}

function updateDisplay() {
    saveItems();
    displayItems();
}

displayItems();

addBtn.addEventListener("click", function () {

    let newItem = {
        name: "Sunflower Oil",
        unit: "1 L",
        price: 155,
        stock: {
            shelf: 10,
            godown: 25
        }
    };

    items.push(newItem);

    message.innerText = "Item added successfully";

    updateDisplay();

});

removeBtn.addEventListener("click", function () {

    if (items.length === 0) {

        message.innerText = "No items left";

    } else {

        items.pop();

        message.innerText = "Last item removed";

        updateDisplay();

    }

});

deleteBtn.addEventListener("click", function () {

    let searchName = removeName.value.trim();

    let index = -1;

    for (let i = 0; i < items.length; i++) {

        if (items[i].name.toLowerCase() === searchName.toLowerCase()) {

            index = i;

            break;

        }

    }

    if (index !== -1) {

        items.splice(index, 1);

        message.innerText = "Item deleted successfully";

        updateDisplay();

    } else {

        message.innerText = "Item not found";

    }

    removeName.value = "";

});

stockForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let searchName = itemName.value.trim();

    let quantity = Number(shelfQuantity.value);

    let found = false;

    for (let item of items) {

        if (item.name.toLowerCase() === searchName.toLowerCase()) {

            item.stock.shelf = quantity;

            found = true;

            break;

        }

    }

    if (found) {

        message.innerText = "Stock updated successfully";

        updateDisplay();

    } else {

        message.innerText = "Item not found";

    }

    stockForm.reset();

});

resetBtn.addEventListener("click", function () {

    localStorage.removeItem("kiranaItems");

    items = JSON.parse(JSON.stringify(defaultItems));

    message.innerText = "Prices reset to default items";

    displayItems();

});
