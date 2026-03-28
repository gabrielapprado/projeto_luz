let lampada= document.getElementById("lampada");


function ligar(){
    lampada.setAttribute("src","img/luzLigada.gif");
}

function apagar(){
    lampada.setAttribute("src","img/luzDesligada.gif");
}

function sumir(){
    //lampada.hidden=true;
    lampada.style.display="none"
}

function aparecer(){
    lampada.style.display="block";
    //lampada.hidden=false;
}

function piscar(){
    if(lampada.getAttribute("src")=="img/luzDesligada.gif"){
        ligar();
    }else if(lampada.getAttribute("src")=="img/luzLigada.gif"){
        apagar();
    }
}

function piscarAutomatico(){
   intervalopiscar = setInterval(piscar, 500)
}

function pararPiscar(){
    clearInterval(intervalopiscar);
}
function ligarPorTempo(){ //função para ligar a lampada por um determinado intervalo e depois apagar automaticamente
        ligar();

    setTimeout(function() {
        apagar();
        }, 5000);
}