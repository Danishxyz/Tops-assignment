
document.getElementById("boardTitle").innerHTML =
    "<span>Green Valley Residency</span>";

document.getElementById("boardDate").innerHTML =
    "Updated: 12 Nov";

let urgentNotice = document.querySelector("li.urgent");

urgentNotice.style.color = "red";
urgentNotice.style.fontWeight = "bold";
urgentNotice.style.backgroundColor = "lightyellow";

let text = document.getElementById("newNotice").value;
let noticeList = document.getElementById("noticeList");
noticeList.innerHTML += "<li>" + text + "</li>";

let count = 3;
count = count + 1;
document.getElementById("noticeCount").innerHTML =
    "Total notices: " + count;

if (count > 3) {
    document.getElementById("boardTitle").style.color = "red";
}
