const contenedor = document.getElementById('contenedor-tarjetas');
const loading = document.getElementById('loading');
const errorMsg = document.getElementById('error-message');
const buscador = document.getElementById('buscador');
const infoMsg = document.getElementById('info-message');

async function buscarPersonajes(nombre = "") {
    try {
        loading.style.display = 'block';
        errorMsg.style.display = 'none'; 
        contenedor.innerHTML = "";
        infoMsg.innerText = "";

        const response = await fetch(`https://rickandmortyapi.com/api/character/?name=${nombre}`);

        if (response.status === 404) {
            errorMsg.innerText = "No se encontraron resultados para esa búsqueda.";
            errorMsg.style.display = 'block';
            return;
        }

        if (!response.ok) {
            throw new Error("Error en la conexión con la API");
        }

        const data = await response.json();
        
        contenedor.innerHTML = data.results.map(personaje => `
            <div class="card">
                <img src="${personaje.image}" alt="${personaje.name}">
                <h3>${personaje.name}</h3>
                <p>Especie: ${personaje.species}</p>
            </div>
        `).join('');

    } catch (error) {
        errorMsg.innerText = "Ocurrió un error: " + error.message;
        errorMsg.style.display = 'block';
    } finally {
        loading.style.display = 'none';
    }
}

buscador.addEventListener('input', (e) => {
    const termino = e.target.value.trim();

    if (termino.length < 3) {
        contenedor.innerHTML = "";
        if (termino.length > 0) {
            infoMsg.innerText = "Escribí al menos 3 caracteres para buscar.";
        }
        return;
    }

    buscarPersonajes(termino);
});

buscarPersonajes("");