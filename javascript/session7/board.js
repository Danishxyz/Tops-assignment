
const newNotice = document.getElementById("newNotice");
const noticeList = document.getElementById("noticeList");
const noticeCount = document.getElementById("noticeCount");
const charCount = document.getElementById("charCount");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const category = document.getElementById("category");

function addNotice() {

    let noticeText = newNotice.value.trim();

    if (noticeText === "") {
        alert("Write a notice first");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = noticeText;

    if (category.value === "Maintenance") {
        li.style.borderLeft = "5px solid orange";
    }
    else if (category.value === "Event") {
        li.style.borderLeft = "5px solid green";
    }
    else if (category.value === "Security") {
        li.style.borderLeft = "5px solid red";
    }

    li.style.padding = "10px";
    li.style.margin = "10px";

    noticeList.appendChild(li);

    noticeCount.innerHTML = noticeList.children.length;

    newNotice.value = "";
    charCount.innerHTML = "0";
}

addBtn.addEventListener("click", addNotice);

category.onchange = function () {
    console.log("Selected Category:", category.value);
};

newNotice.addEventListener("keyup", function (event) {

    if (event.key === "Enter") {
        addNotice();
    }
    else {
        charCount.innerHTML = event.target.value.length;
    }
});

clearBtn.onclick = function () {
    noticeList.innerHTML = "";
    noticeCount.innerHTML = "0";
    charCount.innerHTML = "0";
    newNotice.value = "";
};
