const cells = document.getElementsByClassName("cell")
let player = "O"

let isActive =  true;

function restart(){
    window.location = "index.html"
}


function playerclick(idx){
    if(!isActive){
        alert("Game is over! Click Restart.")  
    return;
    }
    if(cells[idx].innerHTML!="") 
        return;
    cells[idx].innerHTML = player;
    checkWinner()
    if(isActive && checkDraw()) return;
    if(!isActive){ 
         document.getElementById("Turn").innerHTML = "🏆"+player+ "Won the Match";
        return;
    }
    if(player=="O") player="X"
    else player="O"
    document.getElementById("Turn").innerHTML="Turn: "+player    
}

function checkDraw() {
    for (let i = 0; i < cells.length; i++) {
        if (cells[i].innerHTML == "")
            return false;
    }

    isActive = false;
    document.getElementById("Turn").innerHTML = "🤝 Match Draw!";
    alert("Match Draw!\nPress Restart to play again.");
    return true;
}


function checkWinner(){
         if(player==cells[0].innerHTML && player==cells[1].innerHTML && player==cells[2].innerHTML) 
           {
             isActive=false;
             celebrate();
            alert(player+"won the match!\nPress Restart to play again.") 
            return;
           } 
    else if(player==cells[3].innerHTML && player==cells[4].innerHTML && player==cells[5].innerHTML) {
             isActive=false;
             celebrate();
            alert(player+"won the match!\nPress Restart to play again.") 
            return;
           } 
    else if(player==cells[6].innerHTML && player==cells[7].innerHTML && player==cells[8].innerHTML) {
             isActive=false;
             celebrate();
            alert(player+"won the match!\nPress Restart to play again.") 
            return;
           } 
    else if(player==cells[0].innerHTML && player==cells[3].innerHTML && player==cells[6].innerHTML) {
             isActive=false;
             celebrate();
            alert(player+"won the match!\nPress Restart to play again.") 
            return;
           } 
    else if(player==cells[1].innerHTML && player==cells[4].innerHTML && player==cells[7].innerHTML) {
             isActive=false;
             celebrate();
            alert(player+"won the match!\nPress Restart to play again.") 
            return;
           } 
    else if(player==cells[2].innerHTML && player==cells[5].innerHTML && player==cells[8].innerHTML) {
             isActive=false;
             celebrate();
            alert(player+"won the match!\nPress Restart to play again.") 
            return;
           } 
    else if(player==cells[0].innerHTML && player==cells[4].innerHTML && player==cells[8].innerHTML) {
             isActive=false;
             celebrate();
            alert(player+"won the match!\nPress Restart to play again.") 
            return;
           } 
    else if(player==cells[2].innerHTML && player==cells[5].innerHTML && player==cells[6].innerHTML) {
             isActive=false;
             celebrate();
            alert(player+"won the match!\nPress Restart to play again.") 
            return;
           } 
}

function celebrate() {
    confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 }
    });
}