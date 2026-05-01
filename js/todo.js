const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const lista = document.getElementById('lista-tareas');
const contador = document.getElementById('contador');

let tareasPendientes = 0;

function actualizarContador() {
    contador.innerText = tareasPendientes;
}

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const textoTarea = input.value.trim();

    if (textoTarea === "") {
        alert("Por favor, escribí una tarea.");
        return;
    }

    const li = document.createElement('li');
    li.classList.add('tarea-item');
    
    li.innerHTML = `
        <span class="texto">${textoTarea}</span>
        <button class="btn-eliminar">Eliminar</button>
    `;

    li.querySelector('.texto').addEventListener('click', function() {
        this.classList.toggle('completada');
        
        if (this.classList.contains('completada')) {
            tareasPendientes--;
        } else {
            tareasPendientes++;
        }
        actualizarContador();
    });

    li.querySelector('.btn-eliminar').addEventListener('click', () => {
        if (!li.querySelector('.texto').classList.contains('completada')) {
            tareasPendientes--;
        }
        li.remove(); 
        actualizarContador();
    });

    lista.appendChild(li);
    input.value = "";
    tareasPendientes++;
    actualizarContador();
});