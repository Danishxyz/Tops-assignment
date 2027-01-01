
import { validateForm, validateURL } from "./validate.js";
import { initializeTheme, toggleTheme } from "./theme.js";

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

    isDuplicate(resource, editingId = null) {
        return this.resources.some(item => {
            return (
                item.id !== editingId &&
                item.title.trim().toLowerCase() === resource.title.trim().toLowerCase() &&
                item.subject.trim().toLowerCase() === resource.subject.trim().toLowerCase()
            );
        });
    }

    add(resource) {
        if (this.isDuplicate(resource)) {
            return "Already on your shelf";
        }

        this.resources.push(resource);
        this.saveResources();

        return "";
    }

    update(resource) {
        if (this.isDuplicate(resource, resource.id)) {
            return "Already on your shelf";
        }

        this.resources = this.resources.map(item => {
            return item.id === resource.id ? resource : item;
        });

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
const submitButton = document.getElementById("submitButton");
const themeToggle = document.getElementById("themeToggle");

let editingId = null;

function readForm() {
    return {
        id: editingId === null ? Date.now() : editingId,
        title: document.getElementById("title").value.trim(),
        url: document.getElementById("url").value.trim(),
        subject: document.getElementById("subject").value
    };
}

function saveResources(resource) {
    if (editingId === null) {
        return store.add(resource);
    }

    return store.update(resource);
}

function renderResources() {
    shelf.innerHTML = "";

    const resources = store.getAll();

    resources.forEach(resource => {
        const card = document.createElement("div");
        card.className = "resource-card";

        const heading = document.createElement("h3");
        heading.textContent = resource.title;

        const badge = document.createElement("span");
        badge.className = "subject-badge";
        badge.textContent = resource.subject;

        const link = document.createElement("a");
        link.href = resource.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Open Resource";

        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.dataset.action = "edit";
        editButton.dataset.id = resource.id;
        editButton.textContent = "Edit";

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = resource.id;
        deleteButton.textContent = "Delete";

        card.append(heading, badge, link, editButton, deleteButton);
        shelf.appendChild(card);
    });
}

function editResource(id) {
    const resource = store.getAll().find(item => item.id === id);

    if (!resource) {
        return;
    }

    document.getElementById("title").value = resource.title;
    document.getElementById("url").value = resource.url;
    document.getElementById("subject").value = resource.subject;

    editingId = resource.id;
    submitButton.textContent = "Update";
    formError.textContent = "";

    document.getElementById("title").focus();
}

function deleteResource(id) {
    store.remove(id);

    if (editingId === id) {
        resourceForm.reset();
        editingId = null;
        submitButton.textContent = "Add Resource";
    }

    formError.textContent = "";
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

    const urlError = validateURL(data.url);

    if (urlError !== "") {
        formError.textContent = urlError;
        return;
    }

    const saveError = saveResources(data);

    if (saveError !== "") {
        formError.textContent = saveError;
        return;
    }

    resourceForm.reset();
    editingId = null;
    submitButton.textContent = "Add Resource";
    formError.textContent = "";

    renderResources();
});

shelf.addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button || !shelf.contains(button)) {
        return;
    }

    const id = Number(button.dataset.id);

    if (button.dataset.action === "edit") {
        editResource(id);
    }

    if (button.dataset.action === "delete") {
        deleteResource(id);
    }
});

themeToggle.addEventListener("click", toggleTheme);

initializeTheme();

if (store.loadError !== "") {
    formError.textContent = store.loadError;
}

renderResources();
