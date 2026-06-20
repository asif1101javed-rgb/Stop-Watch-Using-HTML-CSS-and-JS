var timer = document.getElementById("timer");
var startbtn = document.getElementById("startbtn");
let second = 0;
let interval = null;
function start() {
    // startbtn.disabled=true;
    startbtn.style.display="none"
    interval = setInterval(function () {
        ++second
        updateDisplay()

    }, 1000)

}

function stopfunc(){
    clearInterval(interval);
    interval=null
    startbtn.style.display="inline"
}
function reset(){
    clearInterval(interval);
    interval=null
    second= 0;
    startbtn.style.display="inline"
    timer.innerText="00:00:00"
}

function updateDisplay() {
    var hours = String(Math.floor(second / 3600)).padStart(2, "0");
    var mint = String(Math.floor((second % 3600) / 60)).padStart(2, "0");
    var sec = String(Math.floor(second % 60)).padStart(2, "0");

    console.log(`${hours}:${mint}:${sec}`);
    timer.innerText = hours + ":" + mint + ":" + sec

}