
const status = document.getElementById("status");
const button = document.getElementById("orderBtn");

let tokenNumber = 42;

status.innerText = "Preparing your Masala Dosa...";

console.log("Order placed");

setTimeout(function () {
    status.innerText = "Token 42: Masala Dosa is ready";
}, 2000);


function prepareStage(stageName, callback) {

    setTimeout(function () {

        status.innerText = stageName;

        callback();

    }, 1000);

}


const wait = (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms));
};


const runPromiseOrder = () => {

    status.innerText = "Cooking...";

    wait(1000)
        .then(() => {
            status.innerText = "Packing...";
            return wait(1000);
        })
        .then(() => {
            status.innerText = "Ready";
        });

};


async function runOrder() {

    button.disabled = true;

    tokenNumber++;

    status.innerText = `Token ${tokenNumber}: Cooking...`;

    await wait(1000);

    status.innerText = `Token ${tokenNumber}: Packing...`;

    await wait(1000);

    status.innerText = `Token ${tokenNumber}: Ready`;

    await wait(1000);

    status.innerText = `Token ${tokenNumber}: Masala Dosa is ready`;

    button.disabled = false;

}


button.addEventListener("click", runOrder);
