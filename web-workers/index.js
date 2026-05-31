const worker = new Worker("worker.js");
const calculateBtn = document.querySelector("#calculate-btn");
const changeBgBtn = document.querySelector("#change-bg-btn");

calculateBtn.addEventListener("click", () => {
    // console.log("calculate");
    // //what happens here is this huge computation blocks the main thread, leading to block the change of bg happen
    // (FROZEN UI)
    // solution??? -> web workers
    // let sum = 0;
    // for (let i = 0; i < 1000000000; i++) {
    //     sum += i;
    // }
    // console.log(sum);

    worker.postMessage("sum");
});

worker.onmessage = function (message) {
    alert(`your total sum is ${message.data}`);
};

changeBgBtn.addEventListener("click", () => {
    // console.log("change-bg");
    if (document.body.style.background !== "red") {
        document.body.style.background = "red";
    } else {
        document.body.style.background = "white";
    }
    console.log("bg changed");
});

// use npx serve . to use web worker
