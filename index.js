let screen=document.getElementsByClassName('cell');
let exp='o';
let c=0;
let attempt=false;

function play(ind){
    if(attempt){
        return;
    }
    if(screen[ind].innerHTML==""){
        c++;
        screen[ind].innerHTML=exp;
        if(exp=='o'){
            screen[ind].style.color="orange";
            exp='x';
        }
        else{
            screen[ind].style.color="lightgreen";
            exp='o';
        }
        document.getElementsByClassName('turn')[0].innerHTML="Turn:"+exp.toUpperCase();
        winner();
    }
    if(c==9 && !attempt){//draw
        document.getElementsByClassName('winner')[0].innerHTML="Winner is:Draw";
        attempt=true;
    }
}

function winner(){
    let b=[];
    for(let i=0;i<9;i++){
        b.push(screen[i].innerHTML);
    }
    let lines=[
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];
    for(let i=0;i<lines.length;i++){
        let a=lines[i][0];
        let m=lines[i][1];
        let n=lines[i][2];
        if(b[a]!="" && b[a]==b[m] && b[a]==b[n]){
            document.getElementsByClassName('winner')[0].innerHTML="Winner is:"+b[a].toUpperCase();
            attempt=true;
        }
    }
}

function reset(){
    location.reload();
}