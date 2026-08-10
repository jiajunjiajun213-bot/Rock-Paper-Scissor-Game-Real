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
function getHumanChoice() {
   let choice = prompt("Rock , Paper or Scissor ?");
   return choice;
}
let humanScore = 0 
let computerScore = 0 

function playRound(humanChoice, computerChoice) {
   let text = humanChoice.slice(0,1).toUpperCase() + humanChoice.slice(1).toLowerCase();
   if (text === "Rock"  && computerChoice === "Rock" ){
    return "it's a draw";
   }
   else if (text === "Rock" && computerChoice === "Scissor"){
    humanScore++ ;
    return "You won";
   }
   else if (text === "Rock" && computerChoice === "Paper"){
    computerScore++;
    return "You lost";
   }
   else if (text === "Scissor" && computerChoice === "Scissor"){
    return "Its a draw";
    }
   else if (text === "Scissor" && computerChoice === "Paper"){
    humanScore++;
    return "You won";
   }
    else if (text === "Scissor" && computerChoice === "Rock"){
     computerScore++;
     return "You lost";
    }
    else if (text === "Paper" && computerChoice === "Paper"){
     return "Its a draw";
    }
    else if (text === "Paper" && computerChoice === "Rock"){
     humanScore++;
     return "You won";
    }
    else if (text === "Paper" && computerChoice === "Scissor"){
     computerScore++;
     return "You lost";
    }
}
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();
const humanSelectionTwo = getHumanChoice();
const computerSelectionTwo = getComputerChoice();
const humanSelectionThree = getHumanChoice();
const computerSelectionThree = getComputerChoice();
const humanSelectionFour = getHumanChoice();
const computerSelectionFour = getComputerChoice();
const humanSelectionFive = getHumanChoice();
const computerSelectionFive = getComputerChoice();




function playGameOne(){
    let roundOne = playRound(humanSelection , computerSelection);
     return roundOne + " Human'score = " + humanScore + " Computer's score = "+ computerScore ;
}
function playGameTwo(){
    let roundTwo = playRound(humanSelectionTwo , computerSelectionTwo);
     return roundTwo + " Human'score = " + humanScore + " Computer's score = "+ computerScore ;
}
function playGameThree(){
    let roundThree = playRound(humanSelectionThree , computerSelectionThree);
     return roundThree + " Human'score = " + humanScore + " Computer's score = "+ computerScore ;
}
function playGameFour(){
    let roundFour = playRound(humanSelectionFour , computerSelectionFour);
     return roundFour + " Human'score = " + humanScore + " Computer's score = "+ computerScore ;
}
function playGameFive(){
    let roundFive = playRound(humanSelectionFive , computerSelectionFive);
     return roundFive + " Human'score = " + humanScore + " Computer's score = "+ computerScore ;
}
function theWinner(){
    if (humanScore > computerScore){
        return "You won Human's total score = " + humanScore + " Computer's total score = "+ computerScore ;
    }
    else if(humanScore === computerScore){
         return "You draw Human's total score = " + humanScore + " Computer's total score = "+ computerScore ;
    }
    else{
       return "You lost Human's total score = " + humanScore + " Computer's total score = "+ computerScore ;
    }
    }
console.log(playGameOne());
console.log(playGameTwo());
console.log(playGameThree());
console.log(playGameFour());
console.log(playGameFive());
console.log(theWinner())