
class Book {
    constructor(title, author, copies) {
        this.title = title;
        this.author = author;
        this.copies = copies;
    }

    summary() {
        return `${this.title} by ${this.author} (${this.copies} copies)`;
    }
}

class Library {
    constructor(name) {
        this.name = name;
        this.books = [];
        this.issued = [];
    }

    addBook(book) {
        this.books.push(book);
    }

    findByTitle(title) {
        return this.books.find(book => book.title === title);
    }

    issueBook(title, memberName) {
        const book = this.findByTitle(title);

        if (!book || book.copies === 0) {
            return "No copies left";
        }

        book.copies--;

        this.issued.push({
            title: title,
            memberName: memberName
        });

        return `Issued to ${memberName}`;
    }
}

const book1 = new Book("The Silent Forest", "Aarav Mehta", 2);
const book2 = new Book("Beyond the Stars", "Riya Sharma", 3);
const book3 = new Book("The Lost Kingdom", "Kabir Patel", 1);
const book4 = new Book("Wings of Freedom", "Neha Shah", 4);
const book5 = new Book("Mystery of Time", "Arjun Desai", 2);

const books = [book1, book2, book3, book4, book5];

books.forEach(book => {
    console.log(book.summary());
});

const library = new Library("City Central Library");

books.forEach(book => {
    library.addBook(book);
});

console.log("Library:", library.name);

console.log("Existing book:", library.findByTitle("The Silent Forest"));
console.log("Missing book:", library.findByTitle("Unknown Book"));

console.log(library.issueBook("The Silent Forest", "Kavya"));
console.log(library.issueBook("The Silent Forest", "Rohan"));
console.log(library.issueBook("The Silent Forest", "Isha"));

const bookSelect = document.getElementById("bookSelect");
const memberInput = document.getElementById("memberName");
const issueBtn = document.getElementById("issueBtn");
const message = document.getElementById("message");
const bookTable = document.getElementById("bookTable");

function loadBookOptions() {
    library.books.forEach(book => {
        const option = document.createElement("option");

        option.value = book.title;
        option.textContent = book.title;

        bookSelect.appendChild(option);
    });
}

function displayBooks() {
    bookTable.innerHTML = "";

    library.books.forEach(book => {
        const row = document.createElement("tr");

        const titleCell = document.createElement("td");
        const copiesCell = document.createElement("td");

        titleCell.textContent = book.title;
        copiesCell.textContent = book.copies;

        row.appendChild(titleCell);
        row.appendChild(copiesCell);

        bookTable.appendChild(row);
    });
}

issueBtn.addEventListener("click", function () {
    const title = bookSelect.value;
    const memberName = memberInput.value.trim();

    if (!title || !memberName) {
        message.textContent = "Please select a book and enter member name.";
        return;
    }

    const result = library.issueBook(title, memberName);

    message.textContent = result;

    displayBooks();

    memberInput.value = "";
    memberInput.focus();
});

loadBookOptions();
displayBooks();
