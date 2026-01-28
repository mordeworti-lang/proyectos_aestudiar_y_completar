"use strict";

const form = document.getElementById("formulario");
const input = document.getElementById("inputTexto");
const lista = document.getElementById("lista");

let estado = JSON.parse(localStorage.getItem("items")) || [];

function guardarEstado() {
  localStorage.setItem("items", JSON.stringify(estado));
}


function render() {
  lista.innerHTML = "";

  estado.forEach((item, index) => {
    const li = document.createElement("li");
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

    lista.appendChild(li);
  });
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const valor = input.value.trim();
  if (!valor) return;

  estado.push(valor);
  guardarEstado();
  render();

  input.value = "";
});

lista.addEventListener("click", function (e) {
  if (e.target.matches("button")) {
    const index = e.target.dataset.index;

    estado.splice(index, 1);
    guardarEstado();
    render();
  }
});

render();
