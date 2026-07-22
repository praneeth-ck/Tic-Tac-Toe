let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector(".reset-btn");
let newGame=document.querySelector("#new-btn");
let msg=document.querySelector("#msg");
let movedown = document.getElementById('move-down')
let msgContainer=document.querySelector(".msg-container");


let turnO=true; //playerO if true, playerX if false.

let winPattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];




const checkWinner = () => {
    for (let pattern of winPattern) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                showWinner(pos1Val);
                return true; // Winner found
            }
        }
    }
    return false; // No winner
};

const showDraw = () => {
    msg.innerText = "It's a Draw!";
    msg.style.color = "white";

    movedown.innerText = "Scroll down to view";
    msgContainer.classList.remove("hide");
    resetbtn.classList.add("hide");

    disablebox();
};

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("button was clicked.");
        if(turnO){
            box.innerText="O";
            box.style.color='yellow'
            turnO=false;
        }else{
            box.innerText="X";
            box.style.color='red'
            turnO=true;
        }
        box.disabled=true;
        const winnerFound = checkWinner();

if (!winnerFound) {
    let filled = [...boxes].every(box => box.innerText !== "");

    if (filled) {
        showDraw();
    }
}
    });
});


const disablebox=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}

const enablebox=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}

const resetGame=()=>{
    resetbtn.classList.remove("hide")
    turnO=true;
    enablebox();
    msgContainer.classList.add("hide");
}
// if (!checkWinner()){
//     let filled=[...boxes].every(box=>box.innerText!=="");
//     if (filled){
//         console.log("tie");
//     }
// }
const showWinner=(winner)=>{
    // document.body.style.scrollBehavior="smooth";
    msg.innerText=`Congratulations! Winnner ${winner}`;
    if(winner === 'O'){
        msg.style.color='yellow'
    }else{
        msg.style.color='red'
    }
    
    movedown.innerText ='Scroll down to view'
    msgContainer.classList.remove("hide") 
    resetbtn.classList.add("hide") 
    disablebox();
}


resetbtn.addEventListener("click",resetGame);
newGame.addEventListener("click",resetGame);



//main.html
let back=document.querySelector(".back");
let pvp=document.querySelector(".pvp");



back.addEventListener("click",()=>{
    console.dir("navigated to main page");
    window.location.href="index.html";
});


