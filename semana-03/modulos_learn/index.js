import Usuario from "./usuarios.js"; //Version actual ES module
const Usuario = require("./usuarios.js").default; //Forma antigua commonJS module
const Producto = require("./producto.js");
const {formatearPrecio, validarEmail} = require("./funciones.js").default;

let u1 = new Usuario("Ana", "ana@email.com");
let p1 = new Producto("Teclado", 250000);

console.log(u1.saludo());
console.log(formatearPrecio(p1.calcularTotal()));





