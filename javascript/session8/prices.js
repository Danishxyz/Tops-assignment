
// Array of 6 grocery items
let items = [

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


// Get HTML elements
const priceList = document.getElementById("priceList");

const addBtn = document.getElementById("addBtn");

const removeBtn = document.getElementById("removeBtn");

const removeName = document.getElementById("removeName");

const deleteBtn = document.getElementById("deleteBtn");

const message = document.getElementById("message");

const stockForm = document.getElementById("stockForm");

const itemName = document.getElementById("itemName");

const shelfQuantity = document.getElementById("shelfQuantity");


// Function to display items
function displayItems() {

    // Clear previous cards
    priceList.innerHTML = "";

    // Check empty array
    if (items.length === 0) {
        priceList.innerHTML = "<p>No items left</p>";
        return;
    }

    // for...of loop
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

        // Show Low stock tag if shelf stock is below 5
        if (item.stock.shelf < 5) {

            let tag = document.createElement("span");

            tag.className = "low-stock";

            tag.innerText = "Low stock";

            card.appendChild(tag);

        }

        priceList.appendChild(card);

    }

}


// Display initial items
displayItems();


// Add Item using push()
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

    displayItems();

});


// Remove Last using pop()
removeBtn.addEventListener("click", function () {

    if (items.length === 0) {

        message.innerText = "No items left";

    }
    else {

        items.pop();

        message.innerText = "Last item removed";

    }

    displayItems();

});


// Delete Item using splice()
deleteBtn.addEventListener("click", function () {

    let searchName = removeName.value.trim();

    let index = -1;

    // Find matching item's index using loop
    for (let i = 0; i < items.length; i++) {

        if (items[i].name.toLowerCase() === searchName.toLowerCase()) {

            index = i;

            break;

        }

    }

    if (index !== -1) {

        items.splice(index, 1);

        message.innerText = "Item deleted successfully";

    }
    else {

        message.innerText = "Item not found";

    }

    removeName.value = "";

    displayItems();

});


// Update Stock Form
stockForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let searchName = itemName.value.trim();

    let quantity = Number(shelfQuantity.value);

    let found = false;

    // Find item and update shelf stock
    for (let item of items) {

        if (item.name.toLowerCase() === searchName.toLowerCase()) {

            // Update stock using dot notation
            item.stock.shelf = quantity;

            found = true;

            break;

        }

    }

    if (found) {

        message.innerText = "Stock updated successfully";

    }
    else {

        message.innerText = "Item not found";

    }

    stockForm.reset();

    displayItems();

});
