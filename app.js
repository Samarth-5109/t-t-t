const gridRows= document.querySelectorAll(".row")
const gridCol=document.querySelectorAll(".col")
const msgDisplay=document.querySelector(".message")

let currPlayer="x";
let arr= new Array(9);
arr.fill(null);


// function checkWinner(){
//     if(
//     (arr[0]!==null && arr[0]==arr[1] &&[1]==arr[2]) || 
//     (arr[3]!==null && arr[3]==arr[4] &&[4]==arr[5])||
//     (arr[6]!==null && arr[6]==arr[7] &&[7]==arr[8])||
//     (arr[0]!==null && arr[0]==arr[3] &&[3]==arr[6])||
//     (arr[1]!==null && arr[1]==arr[4] &&[4]==arr[7])||
//     (arr[2]!==null && arr[2]==arr[5] &&[5]==arr[8])||
//     (arr[0]!==null && arr[0]==arr[4] &&[4]==arr[8])||
//     (arr[2]!==null && arr[2]==arr[4] &&[4]==arr[6])){
//         msgDisplay.innerText = `Winner is ${arr[4] === arr[0] || arr[4] === arr[2] ? arr[4] : currPlayer}`;
//         disableBoard();
//     }
// }
function checkWinner() {
  if (
    (arr[0] !== null && arr[0] === arr[1] && arr[1] === arr[2]) ||
    (arr[3] !== null && arr[3] === arr[4] && arr[4] === arr[5]) ||
    (arr[6] !== null && arr[6] === arr[7] && arr[7] === arr[8]) ||
    (arr[0] !== null && arr[0] === arr[3] && arr[3] === arr[6]) ||
    (arr[1] !== null && arr[1] === arr[4] && arr[4] === arr[7]) ||
    (arr[2] !== null && arr[2] === arr[5] && arr[5] === arr[8]) ||
    (arr[0] !== null && arr[0] === arr[4] && arr[4] === arr[8]) ||
    (arr[2] !== null && arr[2] === arr[4] && arr[4] === arr[6])
  ) {
    msgDisplay.innerText = `Winner is ${currPlayer}`;
    disableBoard();
    return;
  }

  if(!arr.some((e)=>e===null)){
    msgDisplay.innerText="draw"
    disableBoard();
    return
  }
}

for(c of gridCol){
    c.addEventListener("click", function(el){
        let id= Number(el.target.id)

        if (arr[id] !== null) return; // prevents overwrite

        let playerSymbol= currPlayer;


        arr [id]= playerSymbol;
        el.target.innerText= playerSymbol;
        checkWinner();
        currPlayer= currPlayer==="x"?"0":"x";

        console.log(`${currPlayer}`)
    })
     
}

function disableBoard(){
    for(let c of gridCol){
        c.style.pointerEvents="none";
    }
}