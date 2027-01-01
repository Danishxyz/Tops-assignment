
class ResourceStore {
    constructor() {
        this.resources = this.loadResources();
    }

    loadResources() {
        const data = localStorage.getItem("resourceShelfData");

        return data ? JSON.parse(data) : [];
    }

    saveResources() {
        localStorage.setItem(
            "resourceShelfData",
            JSON.stringify(this.resources)
        );
    }

    add(resource) {
        this.resources.push(resource);
        this.saveResources();
    }

    remove(id) {
        this.resources = this.resources.filter(
            resource => resource.id !== id
        );

        this.saveResources();
    }

    getAll() {
        return this.resources;
    }
}

const store = new ResourceStore();

const resourceForm = document.getElementById("resourceForm");
const shelf = document.getElementById("shelf");

function readForm() {
    console.log("readForm");

    const title = document.getElementById("title").value.trim();
    const url = document.getElementById("url").value.trim();
    const subject = document.getElementById("subject").value;

    return {
        id: Date.now(),
        title: title,
        url: url,
        subject: subject
    };
}

function saveResources(resource) {
    console.log("saveResources");

    store.add(resource);
}

function renderResources() {
    console.log("renderResources");

    const resources = store.getAll();

    const cards = resources.map(resource => {
        return `
            <div class="resource-card">
                <h3>${resource.title}</h3>

                <span class="subject-badge">
                    ${resource.subject}
                </span>

                <a href="${resource.url}" target="_blank" rel="noopener noreferrer">
                    Open Resource
                </a>

                <button
                    class="delete-btn"
                    data-id="${resource.id}"
                    type="button"
                >
                    Delete
                </button>
            </div>
        `;
    });

    shelf.innerHTML = cards.join("");
}

function deleteResource(id) {
    console.log("deleteResource");

    store.remove(id);
    renderResources();
}

resourceForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const resource = readForm();

    saveResources(resource);

    renderResources();

    resourceForm.reset();
});

shelf.addEventListener("click", function (event) {
    if (event.target.classList.contains("delete-btn")) {
        const id = Number(event.target.dataset.id);

        deleteResource(id);
    }
});

renderResources();
