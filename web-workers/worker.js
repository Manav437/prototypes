self.onmessage = function (message) {
    if (message.data === "sum") {
        let sum = 0;
        for (let i = 0; i < 1000000000; i++) {
            sum += i;
        }
        // console.log(sum);

        self.postMessage(sum);
    }
};
