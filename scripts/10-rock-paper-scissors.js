let score = JSON.parse(localStorage.getItem('score')) || 
{
  Wins:0,
  Losses:0,
  Ties:0
};
/*
if(!score) // score===null
{
score = {
  Wins:0,
  Losses:0,
  Ties:0
};
}*/

updateScoreElement();

function playGame(playerMove)
{
  const computerMove=pickComputerMove();

  let result = '';
  if(playerMove === 'scissors')
  {
    if(computerMove === 'rock')
    {
      result = 'You lose.';
    }
    else if(computerMove === 'paper')
    {
      result = 'You win.';
    }
    else if(computerMove === 'scissors')
    {
      result = 'Tie.';
    }
  }
  else if(playerMove === 'paper')
  {
    if(computerMove === 'rock')
    {
      result = 'You win.';
    }
    else if(computerMove === 'paper')
    {
      result = 'Tie.';
    }
    else if(computerMove === 'scissors')
    {
      result = 'You lose.';
    }
  }
  else if(playerMove === 'rock')
  {
    if(computerMove === 'rock')
    {
      result = 'Tie.';
    }
    else if(computerMove === 'paper')
    {
      result = 'You lose.';
    }
    else if(computerMove === 'scissors')
    {
      result = 'You win.';
    }
  }

  if(result==='You win.')
  {
    score.Wins += 1;
  }
  else if(result==='You lose.')
  {
    score.Losses += 1;
  }
  else if(result==='Tie.')
  {
    score.Ties += 1;
  }


  localStorage.setItem('score',JSON.stringify(score));

  updateScoreElement();


document.querySelector('.js-result').
innerHTML = result;

document.querySelector('.js-moves')
.innerHTML = ` You 
<img class = "move-icon" src="images/${playerMove}-emoji.png">
<img class = "move-icon" src="images/${computerMove}-emoji.png">
Computer`;


//         alert(`You picked ${playerMove}. Computer picked ${computerMove}. ${result}
// Wins : ${score.Wins}, Losses: ${score.Losses}, Ties: ${score.Ties}`);

}


function updateScoreElement()
{
  document.querySelector('.js-score')
  .innerHTML = `Wins : ${score.Wins}, 
  Losses: ${score.Losses}, Ties: ${score.Ties}`;

}

function pickComputerMove()
{
    const randomNumber = Math.random(); // create random numbers between 0 and 1(0<=number<1) and also local varible

    let computerMove = '';

    if(randomNumber>=0 && randomNumber<1/3)
    {
      computerMove = 'rock';
    }
    else if(randomNumber>=1/3 && randomNumber<2/3)
    {
      computerMove = 'paper';
    }
    else if(randomNumber>=2/3 && randomNumber<1)
    {
      computerMove = 'scissors';
    }
    //console.log(computerMove);

    return computerMove;
}