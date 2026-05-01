//A 
const calcularPromedio = (notas) => {
    if (notas.length === 0) return 0;
    const sumaTotal = notas.reduce((acumulador, nota) => acumulador + nota, 0);
    return sumaTotal / notas.length;
};

// B
const filtrarAprobados = (alumnos) => {
    return alumnos.filter(alumno => alumno.nota >= 6);
};

// C
const formatearAlumnos = (alumnos) => {
    return alumnos.map(alumno => `Nombre: ${alumno.nombre} - Nota: ${alumno.nota}`);
};

// D
const buscarAlumno = (alumnos, nombre) => {
    return alumnos.find(alumno => alumno.nombre === nombre);
};

// PRUEBAS

const listaAlumnos = [
    { nombre: "Dillan", nota: 9 },
    { nombre: "Ana", nota: 5 },
    { nombre: "Jose", nota: 7 },
    { nombre: "Lucas", nota: 4 }
];

const misNotas = [9, 5, 7, 4];

console.log("Promedio de notas:", calcularPromedio(misNotas));
console.log("Alumnos aprobados:", filtrarAprobados(listaAlumnos));
console.log("Lista formateada:", formatearAlumnos(listaAlumnos));
console.log("Búsqueda de 'Alumno':", buscarAlumno(listaAlumnos, "Dillan"));


// 2

