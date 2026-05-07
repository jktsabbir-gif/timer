let time = 1500; // default 25 min (in seconds)
let timer;
let running = false;

function updateDisplay() {
    let hours = Math.floor(time / 3600);
    let minutes = Math.floor((time % 3600) / 60);
    let seconds = time % 60;

    let displayText = "";

    // যদি ১ ঘণ্টার বেশি হয় তাহলে hh:mm:ss দেখাবে
    if (hours > 0) {
        displayText =
            `${hours}:${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    } else {
        // নাহলে mm:ss
        displayText =
            `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    }

    document.getElementById("display").innerText = displayText;
}

function startTimer() {
    // আগে থেকেই রানিং থাকলে আর নতুন interval চালাবে না
    if (running) return;

    // শুধু নতুন করে শুরু হলে input থেকে time নিবে
    if (time <= 0 || time === 1500) {
        let inputMin = document.getElementById("minutes").value;

        if (inputMin) {
            time = inputMin * 60;
        }
    }

    running = true;

    timer = setInterval(() => {
        if (time > 0) {
            time--;
            updateDisplay();
        } else {
            clearInterval(timer);
            alert("⏰ Time's up!");
            running = false;
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    running = false;
}

function resetTimer() {
    clearInterval(timer);

    let inputMin = document.getElementById("minutes").value;

    // reset দিলে input অনুযায়ী reset হবে
    if (inputMin) {
        time = inputMin * 60;
    } else {
        time = 1500;
    }

    running = false;
    updateDisplay();
}

updateDisplay();