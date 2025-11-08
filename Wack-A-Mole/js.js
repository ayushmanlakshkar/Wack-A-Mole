let lost = document.getElementsByClassName("lost")
let message = document.getElementsByClassName("status")
let score = document.getElementById("score")
let start = document.getElementById("start")
let wrong = new Audio("sounds/wrong.mp3")
let haar = new Audio("sounds/lost.mp3")
let show = new Audio("sounds/moleshow.mp3")
wrong.playbackRate = 4
show.playbackRate = 2.5
let pappu
let intervalId

check = (data) => {
    if (data.innerHTML != "") {
        score.innerHTML = Number(score.innerHTML) + 100
    } else {
        for (let i = 0; i < lost.length; i++) {
            if (lost[i].innerHTML != 'X') {
                lost[i].innerHTML = 'X'
                wrong.play()
                break
            }
        }
    }
}

let game = () => {
    for (let i = 0; i < hole.length; i++) {
        hole[i].addEventListener('click', () => check(hole[i]))
    }

    score.innerHTML = "0"
    pappu = setInterval(() => {
        let x = Math.floor(Math.random() * 9)
        hole[x].innerHTML = "<img src='images/whack.jpg'  width= 90px height=90px >"
        show.play()

        setTimeout(() => {
            hole[x].innerHTML = ""
        }, 1500);

    }, 2000);
}

start.onclick = () => {
    if (intervalId) {
        clearInterval(intervalId)
    }
    game()
    intervalId = setInterval(game, 2000)
}