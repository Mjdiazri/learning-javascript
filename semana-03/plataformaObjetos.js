let cursos = ["JavaScript desde cero", "Java Backend", "React práctico"];
for (let i = 0; i < cursos.length; i++) {
  console.log(cursos[i]);
}
cursos.push("Node.js intermedio");
console.log(cursos);
let eliminado = cursos.pop();
console.log("Se quitó: " + eliminado);
console.log(cursos);

let curso = ["Java Backend", 150000, 40, "Carlos"];
//Si se van a tener varios cursos es mejor usar un objeto:
curso = {
    nombre: "Java Backend", 
    precio: 150000,
    duracion:  40,
    instructor: "Carlos"
};

console.log(curso.nombre);
console.log(curso.precio);
console.log(curso.instructor);

cursos = [
  { nombre: "JavaScript desde cero", precio: 120000, instructor: "Ana" },
  { nombre: "Java Backend", precio: 150000, instructor: "Carlos" },
  { nombre: "React práctico", precio: 130000, instructor: "Lucía" }
];
console.log(cursos[0].nombre);
console.log(cursos[0]);
console.log(cursos[1].instructor);
for (let i = 0; i < cursos.length; i++) {
  console.log(cursos[i].nombre + " — " + cursos[i].instructor);
}