// Ejercicio 1

console.log("\nEjercicio 1\n")
for(let i = 1; i <=100; i++){    
    if (i % 3 === 0 && i % 5 === 0){
        console.log("FizzBuzz");
    } else if (i % 3 === 0){
        console.log("Fizz");
    } else if (i % 5 === 0){
        console.log ("Buzz");
    } else {
        console.log(i);
    }
    
}

//Ejercicio 2
console.log("\nEjercicio 2\n")
for (let i = 1; i<=10; i++){
    let resultado = 7*i;    
    console.log("7 x", i, "=", resultado);
}

//Ejercicio 3
console.log("\nEjercicio 3\n")
for(let i=1; i<=20; i++){
    if(i % 2 === 0){
        console.log("Pedido", i,": Persona A" )
    } else {
        console.log("Pedido", i,": Persona B")
    }
}

//Ejercicio 4
console.log("\nEjercicio 4\n")

let ventas= [120000, 95000, 150000, 80000, 200000];
let acumulador = 0;

for(let i = 0; i < ventas.length; i++){
    acumulador += ventas[i];

}

let promedio = acumulador/ventas.length;
console.log("Promedio de ventas: ", promedio);


//Ejercicio 5
console.log("\nEjercicio 5\n");
let nuevasVentas= [120000, 95000, 150000, 80000, 200000];
let mayor=0;
for (let i = 0;  i< nuevasVentas.length; i++){
    if(nuevasVentas[i]> mayor){
        mayor = nuevasVentas[i]
    } else {
        mayor = mayor;
    }  
}
 console.log("Mayor ventas: ", mayor); 



