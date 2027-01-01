
class ResourceStore {
    constructor() {
        this.resources = [];
        this.loadError = "";

        this.loadResources();
    }

    loadResources() {
        const savedData = localStorage.getItem("resourceShelfData");

        if (savedData === null) {
            this.resources = [];
            return;
        }

        try {
            const parsedData = JSON.parse(savedData);

            if (Array.isArray(parsedData)) {
                this.resources = parsedData;
            } else {
                this.resources = [];
            }
        } catch (error) {
            if (error instanceof SyntaxError) {
                this.loadError = "Saved data was damaged; starting fresh";
            }

            this.resources = [];
            localStorage.setItem("resourceShelfData", JSON.stringify([]));
        }
    }

    saveResources() {
        localStorage.setItem(
            "resourceShelfData",
            JSON.stringify(this.resources)
        );
    }

    add(resource) {
        const duplicate = this.resources.some(item => {
            return (
                item.title.trim().toLowerCase() === resource.title.trim().toLowerCase() &&
                item.subject.trim().toLowerCase() === resource.subject.trim().toLowerCase()
            );
        });

        if (duplicate) {
            return "Already on your shelf";
        }

        this.resources.push(resource);
        this.saveResources();

        return "";
    }

    remove(id) {
        this.resources = this.resources.filter(resource => resource.id !== id);
        this.saveResources();
    }

    getAll() {
        return this.resources;
    }
}

const store = new ResourceStore();

const resourceForm = document.getElementById("resourceForm");
const shelf = document.getElementById("shelf");
const formError = document.getElementById("formError");

function readForm() {
    return {
        id: Date.now(),
        title: document.getElementById("title").value.trim(),
        url: document.getElementById("url").value.trim(),
        subject: document.getElementById("subject").value
    };
}

function saveResources(resource) {
    return store.add(resource);
}

function renderResources() {
    const resources = store.getAll();

    shelf.innerHTML = resources.map(resource => `
        <div class="resource-card">
            <h3>${resource.title}</h3>
            <span class="subject-badge">${resource.subject}</span>
            <a href="${resource.url}" target="_blank" rel="noopener noreferrer">
                Open Resource
            </a>
            <button class="delete-btn" data-id="${resource.id}">
                Delete
            </button>
        </div>
    `).join("");
}

function deleteResource(id) {
    store.remove(id);
    renderResources();
}

resourceForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const data = readForm();

    const validationError = validateForm(data);

    if (validationError !== "") {
        formError.textContent = validationError;
        return;
    }

    const duplicateError = saveResources(data);

    if (duplicateError !== "") {
        formError.textContent = duplicateError;
        return;
    }

    formError.textContent = "";
    resourceForm.reset();

    renderResources();
});

shelf.addEventListener("click", function(event) {
    if (event.target.classList.contains("delete-btn")) {
        const id = Number(event.target.dataset.id);
        deleteResource(id);
    }
});

if (store.loadError !== "") {
    formError.textContent = store.loadError;
}

renderResources();
