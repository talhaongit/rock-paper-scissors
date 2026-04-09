let win = 0;
let loss = 0;
let draw = 0;

function play(user) {
    let options = ["rock", "paper", "scissors"];
    let comp = options[Math.floor(Math.random() * 3)];

    document.getElementById("user").innerText = "You: " + user;
    document.getElementById("computer").innerText = "Computer: " + comp;

    if (user === comp) {
        draw++;
        document.getElementById("winner").innerText = "Draw";
    }
    else if (
        (user === "rock" && comp === "scissors") ||
        (user === "paper" && comp === "rock") ||
        (user === "scissors" && comp === "paper")
    ) {
        win++;
        document.getElementById("winner").innerText = "You Win";
    } else {
        loss++;
        document.getElementById("winner").innerText = "You Lose";
    }

    document.getElementById("win").innerText = win;
    document.getElementById("loss").innerText = loss;
    document.getElementById("draw").innerText = draw;
}