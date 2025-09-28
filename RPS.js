let humanScore = 0;
let computerScore = 0;

function getComputerChoice()
{
    let randNum = Math.floor((Math.random() * 3));

    if(randNum === 0)
    {
        return "Rock";
    }
    else if (randNum === 1)
    {
        return "Paper";
    }
    else if (randNum === 2)
    {
        return "Scissors";
    }
}

function getHumanChoice()
{
    let playerChoice = prompt("Enter Rock, Paper or Scissors");
    return playerChoice.toLowerCase();

}

function playRound(humanChoice, computerChoice) {
    if (computerChoice === "Rock") {
        if (humanChoice === "paper") {
            console.log("You win, Paper beats Rock");
            humanScore += 1;
        } else if (humanChoice === "scissors") {
            computerScore += 1;
            console.log("You lose, Rock beats Scissors");
        } else {
            console.log("Tie");
        }
    } else if (computerChoice === "Paper") {
        if (humanChoice === "scissors") {
            console.log("You win, Scissors beat Paper");
            humanScore += 1;
        } else if (humanChoice === "rock") {
            console.log("You lose, Paper beats Rock");
            computerScore += 1;
        } else{
            console.log("Tie");
        }
    } else if (computerChoice === "Scissors") {
        if (humanChoice === "rock") {
            console.log("You win, Rock beats Scissors");
            humanScore += 1;
        } else if (humanChoice === "paper") {
            console.log("You lose, Scissors beat Paper");
            computerScore += 1;
        } else{
            console.log("Tie");
        }
    }
    console.log("Computer score " + computerScore);
    console.log("Human score " + humanScore);
}

function playGame() {
    for (let i = 0; i < 5; ++i){
        const computerChoice = getComputerChoice();
        const humanChoice = getHumanChoice();
        playRound(humanChoice,computerChoice);
    }
}

playGame();