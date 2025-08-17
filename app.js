let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
// function to generate computer choice
const genCompChoice = () => {
    //rock , paper , scissor
    const options = ["rock", "paper", "scissor"];
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx];
}
// accessing message box
const msgBox = document.querySelector("#msg");

// acessing userscore and compscore for updation in scoreboard.
const userscorePara = document.querySelector("#user-score");
const compscorePara = document.querySelector("#comp-score");
//draw function
const drawGame = () => {
    msgBox.innerText= "Game was draw. Play again."
    msgBox.style.backgroundColor = "#081b31";
}


const showWinner = (userWin, userChoice, compChoice) => {
     if (userWin === true){
        userScore++;
        userscorePara.innerText = userScore;
        msgBox.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;
        msgBox.style.backgroundColor = "green";
     }
     else{
        compScore++;
        compscorePara.innerText = compScore;
        // to display message in message box
         msgBox.innerText = `You Lost. ${compChoice} beats your ${userChoice}`;
         msgBox.style.backgroundColor = "red";
     }
}



const playGame= (userChoice) => {
    //console.log("user choice =", userChoice);
    // now create a function to generate computer choice above.

    const compChoice = genCompChoice();
    //console.log("comp choice =", compChoice);

    // now giving condition that who wins whether user or computer

    if(userChoice === compChoice) {
        // draw game
        drawGame(); 
    }
    else{
        let userWin = true;
        if(userChoice === "rock"){
            // computer choice :- paper, scissor;
            userWin = compChoice === "paper" ? false : true;
        }
        else if(userChoice === "paper") {
              // comp choice : rock, scissor
              userWin = compChoice === "scissor" ? false : true;
        }else {
            // rock, paper
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }



};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        //  console.log("chooice was clicked", userChoice);
        playGame (userChoice);
    });
});