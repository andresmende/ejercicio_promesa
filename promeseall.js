// lo que hace es esperar a que se cumplan todas las promesas a que todas sean aceptadas o espera el primer rechazo

let promese1 = Promise.resolve("hola");
let promese2 = Promise.resolve({pais:"peru", sexo: "masculino"});
let promise3 = 10; // los valores normales pueden usarse con comise.all 

// pasamos los diferentes valores que son promesas 
promise.all([promese1, promese2, promise3])