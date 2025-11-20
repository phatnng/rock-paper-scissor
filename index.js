function getComputerChoice(){
    let computerChoice = Math.floor(Math.random() * 3)
    switch(computerChoice){
        case 0:
            computerChoice = "rock"
            break
        case 1:
            computerChoice = "paper"
            break
        case 2:
            computerChoice = "scissors"
            break
        default:
            console.log('Error creating random number less than 3');
    }
    return computerChoice
}

function getHumanChoice(){
    let humanChoice = prompt("Please choose : Rock, Paper, or Scissors")
    return humanChoice
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice){
    let human = humanChoice.toLowerCase();

    // validate until it's correct
    while (human !== "rock" && human !== "paper" && human !== "scissors") {
        humanChoice = prompt("Invalid choice. Enter rock, paper, or scissors:");
        human = humanChoice.toLowerCase();
    }

    if(human === computerChoice){
        console.log("Tie!")
        alert("Tie!")
    }
    else if(
        (human === "rock" && computerChoice === "scissors") ||
        (human === "paper" && computerChoice === "rock") ||
        (human === "scissors" && computerChoice === "paper")
    ){
        console.log("You Win!")
        alert("You win!")
        humanScore++
    }
    else{
        console.log("You Lose!")
        alert("You lose!")
        computerScore++
    }
}

function playGame(){
    for(let i = 0; i < 5; i++){
        playRound(getHumanChoice(), getComputerChoice())
    }
    console.log(`Final Score:\nYou: ${humanScore}\nComputer: ${computerScore}`)
    alert(`Final Score:\nYou: ${humanScore}\nComputer: ${computerScore}`)
}

playGame()