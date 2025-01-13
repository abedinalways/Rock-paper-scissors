let userScore = 0;
let comScore = 0;
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
let userScoreShow=document.querySelector("#user-score")
let ComScoreShow = document.querySelector("#com-score")
// Generates a random computer choice
const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const ranIdx = Math.floor(Math.random() * options.length);
  return options[ranIdx]
}
// Function for draw case
const drawGame = () => {
  msg.innerText = "Game is Draw!! Play Again";
  msg.style.backgroundColor = '#012162';
}
// Function to display the winner
const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScoreShow.innerText = userScore;
    msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor="green"
  }
  else {
    comScore++;
    ComScoreShow.innerText = comScore;
    msg.innerText = `You Lose! ${compChoice} beats Your ${userChoice}`;
    msg.style.backgroundColor = 'red';
  }
}
// Main game logic to determine the outcome
const playGame = (userChoice) => {
  // console.log("user choice =", userChoice);
  const compChoice = genCompChoice();
  // console.log("computer choice =", compChoice);
  if (userChoice == compChoice) {
    drawGame();
  }
  else {
    let userWin = true;
    // Determine if the user wins or loses
    if (userChoice == 'rock') {
      userWin = compChoice == 'paper' ? false : true;
    } else if (userChoice == 'paper') {
      userWin = compChoice == 'scissors' ? false : true;
    } else {
      userWin = compChoice == 'rock' ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }

}
// Event listeners for user's choice
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});