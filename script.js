function getComputerChoice() {
    let ran = Math.random();
    if (ran<0.33){
        return "Rock";
    }
    else if (ran >=0.33 && ran <0.66) {
        return "Paper";
    }
    else {
        return "Scissor";
    }
}

let humanScore = 0 
let computerScore = 0 
let maxRound = 0

function playRound(humanChoice, computerChoice) {
   let text = humanChoice.slice(0,1).toUpperCase() + humanChoice.slice(1).toLowerCase();
   if(maxRound === 5 && humanScore > computerScore){
    Div.textContent = "Gameover | You won | " + "Human Score : " + humanScore + " | Computer Score : " + computerScore ;
   }
   else if (maxRound === 5 && humanScore < computerScore){
    Div.textContent = "Gameover | You lost | " + "Human Score : " + humanScore + " | Computer Score : " + computerScore ;
   }
   else if (maxRound === 5 && humanScore === computerScore){
    Div.textContent = "Gameover | Draw | " + "Human Score : " + humanScore + " | Computer Score : " + computerScore ;
   }

   else if (text === "Rock"  && computerChoice === "Rock" ){
    maxRound++;
    Div.textContent = "Its a draw | " + "Human score : " + humanScore + " Computer score : " + computerScore
   }
   else if (text === "Rock" && computerChoice === "Scissor"){
    humanScore++ ;
    maxRound++;
    Div.textContent = "You won | " + "Human score : " + humanScore + " Computer score : " + computerScore

   }
   else if (text === "Rock" && computerChoice === "Paper"){
    computerScore++;
    maxRound++;
    Div.textContent = "You lost | " + "Human score : " + humanScore + " Computer score : " + computerScore

   }
   else if (text === "Scissor" && computerChoice === "Scissor"){
    maxRound++;
    Div.textContent = "Its a draw | " + "Human score : " + humanScore + " Computer score : " + computerScore

    }
   else if (text === "Scissor" && computerChoice === "Paper"){
    humanScore++;
     maxRound++;
    Div.textContent = "You won | " + "Human score : " + humanScore + " Computer score : " + computerScore

   }
    else if (text === "Scissor" && computerChoice === "Rock"){
     computerScore++;
     maxRound++;
     Div.textContent = "You lost | " + "Human score : " + humanScore + " Computer score : " + computerScore

    }
    else if (text === "Paper" && computerChoice === "Paper"){
     Div.textContent = "Its a draw | " + "Human score : " + humanScore + " Computer score : " + computerScore
     maxRound++;

    }
    else if (text === "Paper" && computerChoice === "Rock"){
     humanScore++;
     maxRound++;
     Div.textContent = "You won | " + "Human score : " + humanScore + " Computer score : " + computerScore

    }
    else if (text === "Paper" && computerChoice === "Scissor"){
     computerScore++;
     maxRound++;
     Div.textContent = "You lost | " + "Human score : " + humanScore + " Computer score : " + computerScore     
}}
let item;
const Rock = document.querySelector(".rock")
const Paper = document.querySelector(".paper")
const Scissor = document.querySelector(".scissor")
const Div = document.querySelector(".div")


Rock.addEventListener("click" , () => playRound("Rock" , getComputerChoice()));
Paper.addEventListener("click" , () => playRound("Paper" , getComputerChoice()));
Scissor.addEventListener("click" , () => playRound("Scissor" , getComputerChoice()));






