
export function validateForm(data) {
    const title = data.title.trim();
    const subject = data.subject.trim();

    if (title.length === 0) {
        return "Title is required";
    }

    if (title.length < 3) {
        return "Title must be at least 3 characters";
    }

    if (title.length > 60) {
        return "Title cannot exceed 60 characters";
    }

    if (subject === "") {
        return "Please choose a subject";
    }

    return "";
}

export function validateURL(value) {
    let url;

    try {
        url = new URL(value);
    } catch (error) {
        return "Enter a valid URL";
    }

    if (url.protocol !== "http:" && url.protocol !== "https:") {
        return "Only http or https links are allowed";
    }

    return "";
}
