//PARTE 1 - LOS DATOS DEL CLIENTE
const nombreCliente = "Lettie Harter"; 
let ciudadCliente = "Kingsbury";
let clientePrime = true;
console.log("\n***********************************************************************");
console.log(`Hola ${nombreCliente} , tu pedido sera enviado a ${ciudadCliente}`);
console.log("*************************************************************************");

//Que tipo de dato representa algo que solo puede ser verdadero o falso? Un booleano
//Que variables cambiaran durante el programa y cuales no? El nombre de un cliente no cambia, mientras que la ciudad y la membresia si. 

//PARTE 2 - LOS PRODUCTOS DEL PEDIDO
let pedido = ["Tarro de miel", "Sombrero de flores", "Vestido verde", "Libro de hechizos"];
console.log(`\n\nEstos son los productos que enviaremos: ${pedido}`);
console.log(`El primer producto en llegar sera: ${pedido[0]}`);
console.log("----------------------------")

pedido.push("Cupcakes pack");
console.log(`\n\nHemos agregado el nuevo producto a tu lista de pedido: ${pedido}`);
console.log("----------------------------");

pedido.pop();
console.log(`\n\nHemos retirado el producto, esta es tu nueva lista: ${pedido} `);
console.log("----------------------------");

console.log(`\n\nTotal productos: ${pedido.length}`);
console.log("----------------------------");

//Cuando tienes una lista ordenadas de cosas que estructura usas? Un arreglo

//PARTE 3 - PEDIDO COMPLETO COMO FICHA
let pedidoCompleto = {"cliente":{nombreCliente}, 
                    "ciudad": {ciudadCliente},
                    "productos": {pedido},
                    "estadoPedido": "En preparacion"};
console.log("\n\n-----------------------------------------------------------------------------------------------");
console.log(`Datos Pedido: \n Destinatario: ${pedidoCompleto.cliente.nombreCliente} \n Ciudad destinatario: ${pedidoCompleto.ciudad.ciudadCliente} \n Items pedido: ${pedidoCompleto.productos.pedido} \n Estado del pedido: ${pedidoCompleto.estadoPedido}`);
console.log("---------------------------------------------------------------------------------------------------");

console.log(`\n\nNombre del cliente: ${pedidoCompleto.cliente.nombreCliente}\n\n`)

pedidoCompleto.estadoPedido = "En camino";
console.log("---------------------------------------------------------------------------------------------------");
console.log(`Datos Pedido: \n Destinatario: ${pedidoCompleto.cliente.nombreCliente} \n Ciudad destinatario ${pedidoCompleto.ciudad.ciudadCliente} \n Items pedido: ${pedidoCompleto.productos.pedido} \n Estado del pedido: ${pedidoCompleto.estadoPedido}`);
console.log("---------------------------------------------------------------------------------------------------");

//Cuando una cosas tiene varias caracteristicas que estructura usar? Objeto o diccionario
//Como accedes a una caracteristica por su nombre? Se debe poner la variable+ punto+ nombre de la llave 
//Como cambias el valor de una caracteristica? Se pone nombre de la variable + .  + caracteristica y se asigna nuevo valor
//RETO
console.log(`\n\n Primer producto pedido: ${pedidoCompleto.productos.pedido[0]}\n\n`);

//PARTE 4 - COBRO
let preciosProductos = {"miel": 17500,"sombrero": 56800,"vestido": 98000,"libro": 32500 };
let subtotal = preciosProductos.miel + preciosProductos.sombrero + preciosProductos.vestido + preciosProductos.libro;
console.log(subtotal);
let valorDomicilio = 9900;
const tip = 0.10;
let totalPedido = subtotal + valorDomicilio;
console.log(totalPedido);

console.log("\n\n***********************************************************************");
console.log(`RECIBO FINAL: \n\n Destinatario: ${pedidoCompleto.cliente.nombreCliente} \n Ciudad destinatario ${pedidoCompleto.ciudad.ciudadCliente} \n\n Items pedido:\n ${pedidoCompleto.productos.pedido[0]} : ${preciosProductos.miel} \n ${pedidoCompleto.productos.pedido[1]} : ${preciosProductos.sombrero} \n ${pedidoCompleto.productos.pedido[2]} : ${preciosProductos.vestido} \n ${pedidoCompleto.productos.pedido[3]} : ${preciosProductos.libro} \n\n Subtotal: ${subtotal}\n Valor domicilio: ${valorDomicilio} \n Total a pagar: ${totalPedido}`);
console.log("***********************************************************************\n\n");

//Trampa adicional
let subPedido = "20000";
let domi = 3500;
console.log("Total trampa adicional: ", subPedido + domi);

//Por que imprime 200003500? Por que al tener un string une las dos variables 20000(subpedido) y 3500(domicilio)
//Por que la propina es const y no let? Por que el valor sugerido de propina es fijo y no cambia. Por ley se sugiere el 10%
//Que tipo de dato tenia el subtotal y cual se necesitaba? Tenia un tipo string y se necesitaba un numb.


let subPedido1 = 20000;
let domi1 = 3500;
console.log("Total trampa adicional modificado: ", subPedido1 + domi1);











