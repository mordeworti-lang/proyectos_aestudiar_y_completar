"use strict";

const contador = document.getElementById("contador");
const btnSumar = document.getElementById("btnSumar");
const btnRestar = document.getElementById("btnRestar");
const btnReset = document.getElementById("btnReset");




let estado = JSON.parse(localStorage.getItem("contador"))||
    {contador: 0
}

let interval = null;

function reducer(estadoactual, action){
    switch(action.type){
        case "INCREMENTAR":
            return{...estadoactual, contador: estadoactual.contador + 1}
        case "DECREMENTAR":
            return{...estadoactual, contador: estadoactual.contador - 1}
        case "RESET":
            return{...estadoactual,contador: 0}
        default:
            return estadoactual;
    }

}


function renderContador() {
    contador.textContent = estado.contador;
    localStorage.setItem("contador", JSON.stringify(estado));
}

function dispatch(action){
    estado = reducer(estado, action);
    renderContador();
}

function iniciarIntervalo(tipo){
    if(interval !== null) return;

    interval = setInterval(() =>{
        dispatch({type: tipo});
    }, 100);
}

function deterneIntervalo(){
    clearInterval(interval); 
    interval = null;
}

btnSumar.addEventListener("click",()=>{
    dispatch({type: "INCREMENTAR"});
});

btnSumar.addEventListener("mousedown", () => {iniciarIntervalo("INCREMENTAR")});
btnSumar.addEventListener("mouseup", ()=>{deterneIntervalo()});
btnSumar.addEventListener("mouseleave",()=>{deterneIntervalo()});


btnRestar.addEventListener("click",()=>{
    dispatch({type: "DECREMENTAR"});
})

btnRestar.addEventListener("mousedown", () => {iniciarIntervalo("DECREMENTAR")});
btnRestar.addEventListener("mouseup", () => {deterneIntervalo()});
btnRestar.addEventListener("mouseleave", () => {deterneIntervalo()});




btnReset.addEventListener("click", () => {
    dispatch({type: "RESET"});
});

renderContador();

selectorColor.addEventListener("change",(Event) =>{
    cajaColor.classList.remove();
    cajaColor.classList.add(Event.target.value);
})

/*
const   change = document.getElementById("change")
const con = document.getElementById("container").value;
change.addEventListener(`click`, (e) =>{

    con.innerHTML=`
    <p>hola primor</p>
    `;

});
*/
