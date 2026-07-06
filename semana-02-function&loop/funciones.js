function precioDescuento(precio){
    //let precioFinal = precio - (precio *0.20);
    //return precioFinal;
    return precio - (precio *0.20);
};

function elaborarEtiqueta(nombre, precio){
    let valor = precioDescuento(precio);
    return nombre + " cuenta $ "+ valor;

};
console.log(elaborarEtiqueta("Toalla", 45000));

//bloque de codigo que realiza una accion y que se puede repetir
//Uso de return