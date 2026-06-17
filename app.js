let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

//to track turn of players
let turn0 = true; //playerx , playerO
let count = 0; //To Track Draw
const winPatterns =[
    [0, 1, 2],
    [3, 4, 5],
    [6, 7 , 8],
    [2, 4, 6],
    [0, 4, 8],
    [0 , 3, 6],
    [1, 4 , 7],
    [2, 5 , 8],
];

boxes.forEach((box)=>{
    box.addEventListener("click", ()=>{
        console.log("box was clicked");
        if(turn0===true){
            box.innerText="O";
            turn0= false;
        }else{
            box.innerText="X";
            turn0=true;
        }
        box.disabled=true; // we cannot change the value of box
        count++;
        let isWinner = checkWinner();

        if (count === 9 && !isWinner) {
           gameDraw();
        }
        
        

    });

    
});

const resetGame = ()=>{
    count=0;
    turn0=true;
    enableBoxes();
    msgContainer.classList.add("hide");
}
const gameDraw = () => {
  msg.innerText = `Game was a Draw.`;
  msgContainer.classList.remove("hide");
  disableBoxes();
}
const disableBoxes =()=>{
    for(let box of boxes){
        box.disabled= true;
    }
}

const enableBoxes =()=>{
    for(let box of boxes){
        box.disabled= false;
        box.innerText="";
    }
}
const showWinner = (winner)=>{
    msg.innerText = `Congratulations Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();

}
const checkWinner = ()=>{
    for(let pattern of winPatterns){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
    
        if(pos1Val !="" && pos2Val !="" && pos3Val !=""){
        if(pos1Val === pos2Val && pos2Val === pos3Val){
            console.log("winner" , pos1Val);
            showWinner(pos1Val);
        }
        }
    }

};

newGameBtn.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);