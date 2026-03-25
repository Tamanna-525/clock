
let demo = document.getElementById("demo")
function switchLight() {
    var element = document.getElementById("myTriangle");
    element.classList.toggle("off");


    if (demo.style.display === "none") {
        demo.style.display = "block";
        element.style.display = "block";
    }
    else {
        demo.style.display = "none"
        element.style.display = "none"
    }
}
let hours = document.getElementById("hours")
let minutes = document.getElementById("minutes")
let seconds = document.getElementById("seconds")


function timeUpdate() {
    let time = new Date();
    // console.log(time.getSeconds())

    let h = time.getHours();
    let m = time.getMinutes();
    let s = time.getSeconds();

    if (h > 12) {
        hours.innerText = h - 12
    }
    hours.innerText = h
    minutes.innerText = m
    seconds.innerText = s

    console.log(h, m, s)
}

setInterval(() => {
    timeUpdate()
}, 1000)