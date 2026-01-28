"use strict";

const inputTarea = document.getElementById("inputTarea");
const btnAgregar = document.getElementById("btnAgregar");
const btnEliminar = document.getElementById("btnEliminar");
const btnVer = document.getElementById("btnVer");
const listaTareas = document.getElementById("listaTareas")

let listaTareasArray = JSON.parse(localStorage.getItem("listaTareas")) || [];
function guardarEstado(){
    localStorage.setItem("listaTareas", JSON.stringify(listaTareasArray));
}

let estado = JSON.parse(localStorage.getItem("contador"))||
    {contador: 0
}

function render(){
    listaTareas.innerHTML = "";

    listaTareasArray.forEach((tarea,index) =>{
        const li =document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between";

        li.innerHTML = `
            <span class="${tarea.completada ? 'text-decoration-line-through' : ''}">
                ${tarea.texto}
            </span>

            <div>
                <button class="btn btn-danger btn-sm eliminar" data-index="${index}">
                    Eliminar
                </button>

                <button class="btn btn-primary btn-sm editar" data-index="${index}">
                    Editar
                </button>

                <button class="btn btn-success btn-sm completar" data-index="${index}">
                    Completar
                </button>
            </div>
        `;

        listaTareas.appendChild(li);
    })
}


btnAgregar.addEventListener("submit", (e) => {
    e.preventDefault();
    
})

render()