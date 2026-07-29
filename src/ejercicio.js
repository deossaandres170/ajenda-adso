const nombre = "Andrés Betancur Deossa";
const ficha = "3412768";
const notas = [3.3, 3.1, 2.0];
let promedio = (notas[0] + notas[1] + notas[2]) / 3;

console.log(`=================================================
programa en JavaScript registro de calificaciones
=================================================
Aprendiz: ${nombre}
Ficha: ${ficha}
Notas: ${notas}
Promedio: ${promedio.toFixed(2)}
Estado: ${promedio >= 3.5 ? "Aprobado" : "No Aprobado"}`);  

