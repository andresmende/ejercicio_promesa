// con setTimeout  lo que conseguimos es tener un pequeño retardo a lo que queremos que devuelva

const data = [{
    titulo : "cien",
    año: 2026
},
{
    titulo : "gaviota",
    año: 2026
},
{
    titulo : "el poder",
    año: 2026
}];

function getData(){
    // aqui se imprime directamente con un callback
    setTimeout( () => {
        console.log(data);
    }, 200)
}

getData();

// si tuviera un return devolveria undefined porque esta ejecutando directamente del deita y no recibe respuesta hasta despues de 
// 2 segundos esa es la sincronia 
// function getData(){
    
//     setTimeout( () => {
//         return data;
//     }, 200)
// }

// console.log(getData());

// se resulve con promesas vamos a modificar getdate utilizando la promesa para que cuando el codigo este listo se pueda 
// resolver, si a ocurrido un error lo pueda rechazar y asi podemos llamar a esa funcion getdate de otra manera y podemos
// manejar los dos estados el de resuelto y el que no se resuelve 


//resolve se utiliza cuando se quiera resolver la promesa
// reject si queremos hacer un rechazo a esa llamada

function getData2 (){
    return new Promise ((resolve, reject) =>{
        if(getData2.length === 0){
            reject(new Error("data is empty"))
        }
        setTimeout( () => {
        resolve(data)
    }, 200)
    });
}

// se llama getData(); pero se le pueden concatenar 2 funciones 
// .then().catch()
// .then cuando se resuelve las promesas
// .catch si tenemos algun error 

getData2()
    .then((response) => console.log(response)) // recibimos el objeto de datos 
    .catch((error) => console.log(error));

    // con async await 
    // await es una palabra recerbada que solo se puede utilizar dentro de una funcion o un bloque que tenga la palabra 
    // recervada async 
    // estos remplazan el .then y el .catch

    async function nuevaData (){
        const book = await getData2();
        console.log(book);

    }

    nuevaData();