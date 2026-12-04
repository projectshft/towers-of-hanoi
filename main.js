///Tower of Hanoi Game
// Tiffany Ngozi

//LAYOUT

//an array of 3 arrays
board = [
  [5, 4, 3, 2, 1], 
  [],
  [],
];

//MAPPING THE BOARD
var newBoard = board.map(function (peg) {
  return peg.slice();
});

//organizing the board
var theNewBoard = { 
  pegs: "------" + newBoard[0] + "\n------" + newBoard[1] + "\n------" +  newBoard[2]
  
}

// Welcome Message
console.log(
  "Welcome to the Tower of Hanoi Game!" +
    "\n" +
    "\n" +
    "Try and get all of the discs in descending order on another peg. Here is your starting board: " +
    "\n" +
    "\n" +
    theNewBoard.pegs +
    "\n" +
    "\n" +
    "Good luck!",
);





function moveDisc(pegFrom, pegTo) {

  if (pegFrom === 1) {
    firstPeg = newBoard[0];
    starterPeg(firstPeg);

  } else if (pegFrom === 2) {
    firstPeg = newBoard[1];
    starterPeg(firstPeg);

  } else if (pegFrom == 3) {
    firstPeg = newBoard[2];
    starterPeg(firstPeg);

  } else {
    console.log("Please choose the first peg number from 1 to 3");
    return;
  }

  //assigns the second inputed peg number to its callback placeholder. Calling the callback function after.
  if (pegTo === 1) {
    secondPeg = newBoard[0];
    endPeg(secondPeg);

  } else if (pegTo === 2) {
    secondPeg = newBoard[1];
    endPeg(secondPeg);

  } else if (pegTo === 3) {
    secondPeg = newBoard[2];
    endPeg(secondPeg);
  }
  else {
    console.log("Please choose a second peg number from 1 to 3");
    return;
  }
}





function starterPeg(firstPeg) {

  topDisc1 = firstPeg[firstPeg.length - 1]; //assigned Top Disc

  //conditions:
  
  //if the topDisc is empty, nothing can be pushed.
  if (topDisc1 === undefined) {
    console.log("Aw man, this peg has no discs. Pick a different peg! Your board is still: " + updateBoard());
    return;
  }
}




function endPeg(secondPeg) {

  //assigned top disc of the 2nd peg
  topDisc2 = secondPeg[secondPeg.length - 1]; 

  //conditions:

  //if the topDisc is undefined, you can push the first peg's top disc to this peg.
  if (topDisc2 === undefined) {
    firstPeg.pop();
    secondPeg.push(topDisc1);

    console.log("That move was successful! board is now: " + updateBoard());
  } 
  
  //if 1st disc < 2nd disc,  its good for a move
  else if (topDisc1 < topDisc2) {
    firstPeg.pop();
    secondPeg.push(topDisc1);
    console.log("That move was successful, board is now: " + updateBoard());

  }
  else if (firstPeg === secondPeg){
    console.log("You can't stay on the same peg, silly! Board is still: " + updateBoard())
  }
  else if (topDisc1 > topDisc2){
    console.log("You cannot move a larger disc on top of a smaller one, board is still: " + updateBoard() );
   return;
  }

}




function updateBoard() {
  //updates the console board with latest values
  return "\n\n------" + newBoard[0] + "\n------" + newBoard[1] + "\n------" + newBoard[2];
}


function checkWinner(){
 if (newBoard[1] == '5,4,3,2,1' || newBoard[2] == '5,4,3,2,1'){
  alert('Congratulations, you completed the Tower of Hanoi!')
  
  console.log('Congratulations, you completed the Tower of Hanoi!' +
    "\n" +
    "\n" +
    "Try and get all of the discs in descending order on another peg. Here is your starting board: " +
    "\n" +
    "\n" +
    theNewBoard.pegs)
    
    // resets board
    newBoard[0].push(5,4,3,2,1)
    newBoard[1].splice(0,5)
    newBoard[2].splice(0,5)
      
    }
}

// Ready to Play? Make Your Move:  

// moveDisc(1, 2);
// moveDisc(1, 3)
// moveDisc(2,3)
// moveDisc(1,2)
// moveDisc(3,2)
// moveDisc(2,1)
// moveDisc(2,3)
// moveDisc(3,2)
// moveDisc(1,3)
// moveDisc(3,2)
// moveDisc(1,3)
// moveDisc(2,3)
// moveDisc(2,1)
// moveDisc(3,1)
// moveDisc(2,3)
// moveDisc(1,2)
// moveDisc(1,3)
// moveDisc(2,2)
// moveDisc(2,3)
// moveDisc(1,2)
// moveDisc(1,2)
// moveDisc(3,2)
// moveDisc(3,1)
// moveDisc(2,1)
// moveDisc(3,2)
// moveDisc(1,3)
// moveDisc(3,2)
// moveDisc(2,1)
// moveDisc(2,3)
// moveDisc(1,3)
// moveDisc(1,2)
// moveDisc(3,2)
// moveDisc(3,1)
// moveDisc(2,3)
// moveDisc(2,1)
// moveDisc(3,1)
// moveDisc(3,2)
// moveDisc(1,2)
// moveDisc(1,3)
// moveDisc(2,3)
// moveDisc(1,2)
// moveDisc(3,1)
// moveDisc(2,2)
// moveDisc(3,2)
// moveDisc(1,2)  //last move to win/ 


checkWinner();








//notes for Rony: I couldnt figure out why endPeg() has access to the firstpeg parameter in starterPeg(), meanwhile the starterPeg() cant access the secondPeg parameter