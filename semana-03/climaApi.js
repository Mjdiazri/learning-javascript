//Se corre en consola para obtener el json
//curl "https://api.open-meteo.com/v1/forecast?latitude=4.6&longitude=-74.1&current=temperature_2m"

//fetch actua como curl en consola/ No trae datos por que no espera

const respuesta = fetch("https://api.open-meteo.com/v1/forecast?latitude=4.6&longitude=-74.1&current=temperature_2m");
console.log(respuesta);


//Se debe crear promesa con async y wait para que espere respuesta de la API
async function obtenerClima() {
    const respuesta = await fetch("https://api.open-meteo.com/v1/forecast?latitude=4.6&longitude=-74.1&current=temperature_2m");
    const datos = await respuesta.json();
    console.log(respuesta);
    console.log(datos)
    console.log(`Temperatura actual: ${datos.current.temperature_2m}`);
    
}

obtenerClima();

//ASYNC: funcion que saber esperar |||| AWAIT: eL primer await espera respuesta del servidor, el segundo espera que los datos se pasen a json para que puedan ser leidos    
