const petici = async () => {
    const inicio = 10;
    const final = 98;

    const url = Array.from({length: final - inicio + 1},(_, i) => `https://jsonplaceholder.typicode.com/posts/${ i + inicio}`)

    try {
        const promesas = url.map( url => fetch(url).then(res => res.json()))
        const resultado = await Promise.all(promesas);
        console.log("todas las llamadas", resultado);
        
    } catch (error) {
        console.error("al menos una fallo", error);
            }
}
petici();