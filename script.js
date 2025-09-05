const cells = document.querySelectorAll(".cell");
const restrt = document.querySelector("#rbtn");
let text = document.querySelector("#text");
 
let win =[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,4,8],
    [2,4,6],
    [0,3,6],
    [1,4,7],
    [2,5,8],
];

let player ="X";
let options = ["","","","","","","","",""];
let running = false ;


strt();

function strt(){
    text.textContent = `${player}'s turn`;
    cells.forEach(cell=> cell.addEventListener("click",conclick));
    restrt.addEventListener("click",rbttn)
    running = true ;  
     
}
function conclick(){
   const  index = this.getAttribute("index");
   if(options[index] != "" || !running){
    return;
   }
   update(this,index);
   winner();

}
function update(cell ,index){
    options[index] = player ;
    cell.textContent = player ;
  
    
}
function playr(){
    player = (player == "X") ? "O":"X" ;
    text.textContent = `${player}'s turn`;
    
}

function winner(){
    let round = false ;
  
    for(let i = 0 ; i<win.length ; i++){
       const condition = win[i];
       const cella = options[condition[0]];
       const cellb = options[condition[1]];
       const cellc = options[condition[2]];
       if(cella == "" || cellb == "" || cellc == ""){
        continue ;
       }
       if(cella == cellb && cellb == cellc){
        round = true ;
        break ;
       }
    }
    if(round){
        text.textContent = `${player} win!`;
        running = false ;
    }
    else if(!options.includes("")){
        text.textContent = ` Draw!`;
        running = false ;
    }
    else{
        playr()
    }
}
function rbttn(){
    player = "X";
    options = ["","","","","","","","",""] ;
    text.textContent = `${player}'s turn`
    cells.forEach(cell=> cell.textContent = "");
    running = true ;
}