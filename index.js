function getComputerChoice(){
    let computerChoice = Math.floor(Math.random() * 3)
    switch(computerChoice){
        case 0:
            computerChoice = "Rock"
            break
        case 1:
            computerChoice = "Paper"
            break
        case 2:
            computerChoice = "Scissor"
            break
        default:
            console.log('Error creating random number less than 3');
    }
    return computerChoice
}

function getHumanChoice(){
    let humanChoice = prompt("Please choose : Rock, Paper, or Scissor")
    return humanChoice
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice){
    
}