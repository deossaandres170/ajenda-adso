console.log("=====================")
console.log("SISTEMA DE NOTAS SENA")
console.log("=====================")

const nombre = "Juan ";
const ficha = "3412768";
const notas = [4.0, 4.5, 3.8];
console.log  (`Aprendiz: ${nombre}`);
console.log(`Ficha: ${ficha}`);
console.log(`Notas: ${notas}`);
console.log("=====================")
const promedio = (notas[0] + notas[1] + notas[2]) / 3;
console.log(`promedio: ${promedio.toFixed(2)}`);
console.log(`Estado: ${promedio >= 3 ? "Aprobado" : "No Aprobado"}`);

