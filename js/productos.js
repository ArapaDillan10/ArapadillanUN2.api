const productos = [
    { id: 1, nombre: "Maquina Profesional", precio: 85000, categoria: "Herramientas", enStock: true },
    { id: 2, nombre: "Peines intermedios", precio: 6500, categoria: "Insumos", enStock: true },
    { id: 3, nombre: "Pomada Mate", precio: 18000, categoria: "Insumos", enStock: false },
    { id: 4, nombre: "Tijera de Corte", precio: 11000, categoria: "Herramientas", enStock: true },
    { id: 5, nombre: "After Shave", precio: 10000, categoria: "Insumos", enStock: true },
    { id: 6, nombre: "Capa de Barbero", precio: 9000, categoria: "Insumos", enStock: false },
    { id: 7, nombre: "Porta navaja", precio: 4500, categoria: "Herramientas", enStock: true },
    { id: 8, nombre: "Rollo de cuellitos x5un.", precio: 13000, categoria: "Insumos", enStock: true },
];

const contenedor = document.getElementById("contenedor-productos");
const inputNombre = document.getElementById("busqueda"); 
const selectCat = document.getElementById("categoria");   
const rangePrecio = document.getElementById("precio-max"); 
const valorPrecio = document.getElementById("precio-valor"); 
const checkStock = document.getElementById("stock-only");  

function mostrarProductos(lista) {
    contenedor.innerHTML = lista.map(p => `
        <div class="card">
            <h3>${p.nombre}</h3>
            <p>Categoría: ${p.categoria}</p>
            <p>Precio: <strong>$${p.precio}</strong></p>
            <p>${p.enStock ? 'Disponible' : 'Sin Stock'}</p>
        </div>
    `).join('');
}

function filtrar() {
    const texto = inputNombre.value.toLowerCase();
    const categoria = selectCat.value;
    const precioMax = parseInt(rangePrecio.value);
    const soloStock = checkStock.checked;

    valorPrecio.innerText = precioMax;

    const productosFiltrados = productos.filter(p => {
        const coincideNombre = p.nombre.toLowerCase().includes(texto);
        const coincideCat = categoria === "todos" || p.categoria === categoria;
        const coincidePrecio = p.precio <= precioMax;
        const coincideStock = !soloStock || p.enStock;

        return coincideNombre && coincideCat && coincidePrecio && coincideStock;
    });

    mostrarProductos(productosFiltrados);
}

inputNombre.addEventListener('input', filtrar);
selectCat.addEventListener('change', filtrar);
rangePrecio.addEventListener('input', filtrar);
checkStock.addEventListener('change', filtrar);

// Carga inicial
mostrarProductos(productos);