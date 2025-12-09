let userScore = 0;
let computerScore = 0;
let userChoice;
let choices = ["rock", "paper" , "scissors"];
let emojis = {"rock" : "👊", "paper" : "📃", "scissors" : "✂️"};
function game() {
 const computerChoice = choices [Math.floor(Math.random() * 3)]; //0-2
 let result = "";
 if(userChoice === computerChoice){
       result = `It's a tie! 🤝, "Try Again ❤️`;
 } 
 else if(userChoice === "rock" && computerChoice === "sciccors" ||
     userChoice === "paper" && computerChoice === "rock" ||
      userChoice === "scissors" && computerChoice === "paper"
 ) {
    result = `You win! 🎉 You choose ${emojis[userChoice]} and computer choose ${emojis[computerChoice]}`;
    userScore++;
 }
 else{
result = `Computer win! 🎉 Computer choose ${emojis[computerChoice]} and You choose ${emojis[userChoice]}`;
    computerScore++;
 }

 document.getElementById("result").innerHTML = result;
  document.getElementById("score").innerHTML = `Score : You - ${userScore}, computer - ${computerScore} `;
}