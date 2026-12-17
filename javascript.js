function getComputerChoice() {
    let randomZahl = Math.random();
    if (randomZahl < 0.34) {
        return "rock";
    } else if (randomZahl < 0.67) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice() {
    let answer = parseInt(prompt("Please enter Rock[1]/Paper[2]/Scissors[3]"));
    if (answer === 1) {
        return "rock";
    } else if (answer === 2) {
        return "paper";
    } else if (answer === 3) {
        return "scissors";
    } else {
        alert("Bitte gib eine gültige Zahl ein.")
    }
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        const menschlicheWahl = humanChoice.toLowerCase();

        if (menschlicheWahl === computerChoice) {
            console.log("Unentschieden! Niemand bekommt einen Punkt.");
        } else if (menschlicheWahl === "rock" && computerChoice === "scissors") {
            humanScore = humanScore + 1;
            console.log("Du gewinnst! Der Stein schlägt die Schere");
        } else if (menschlicheWahl === "paper" && computerChoice === "rock") {
            humanScore = humanScore + 1;
            console.log("Du gewinnst! Das Papier schlägt den Stein");
        } else if (menschlicheWahl === "scissors" && computerChoice === "paper") {
            humanScore = humanScore + 1;
            console.log("Du gewinnst! Die Schere schlägt das Papier");
        } else {
            computerScore = computerScore + 1;
            console.log("Du verlierst! " + computerChoice + " schlägt " + menschlicheWahl);
        }
    }

    for (let i = 0; i < 5; i = i + 1) {
        playRound(getHumanChoice(), getComputerChoice());
    }

    if (humanScore > computerScore) {
        alert("Du hast gewonnen!");
    } else if (humanScore < computerScore) {
        alert("Du hast verloren!");
    } else {
        alert("Das Spiel endet unentschieden!");
    }

}

