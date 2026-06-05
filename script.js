let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

const display = document.getElementById("display");
const lapList = document.getElementById("lapList");

function stopwatch(){

    seconds++;

    if(seconds == 60){
        seconds = 0;
        minutes++;
    }

    if(minutes == 60){
        minutes = 0;
        hours++;
    }

    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;

    display.innerText = `${h} : ${m} : ${s}`;
}

document.getElementById("startBtn").addEventListener("click", function(){

    if(timer !== null){
        clearInterval(timer);
    }

    timer = setInterval(stopwatch, 1000);
});

document.getElementById("pauseBtn").addEventListener("click", function(){

    clearInterval(timer);

});

document.getElementById("resetBtn").addEventListener("click", function(){

    clearInterval(timer);

    seconds = 0;
    minutes = 0;
    hours = 0;

    display.innerText = "00 : 00 : 00";

    lapList.innerHTML = "";

});

document.getElementById("lapBtn").addEventListener("click", function(){

    let li = document.createElement("li");

    li.innerText = display.innerText;

    lapList.appendChild(li);

});