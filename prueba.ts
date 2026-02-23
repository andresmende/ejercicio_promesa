import axios from 'axios';

const LAT = 4.53;
const LON = -75.68;

// 1. Definimos la estructura de nuestras fuentes
interface time {
    id: string;
    url: string;
    extractor: (data: any) => number;
    headers?: object;
}

// 2. Lista de fuentes (Aquí puedes agregar 10 más si quieres y el código no crece)
const fuentes: time[] = [
    {
        id: 'Open-Meteo',
        url: `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current_weather=true`,
        extractor: (data) => data.current_weather.temperature
    },
    {
        id: 'WTTR.in',
        url: `https://wttr.in/Armenia,Colombia?format=j1`,
        extractor: (data) => data.current_condition[0].temp_C
    },
    {
        id: 'Met.no',
        url: `https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${LAT}&lon=${LON}`,
        headers: { 'User-Agent': 'MiAppClima/1.0' },
        extractor: (data) => data.properties.timeseries[0].data.instant.details.air_temperature
    }
];

// 3. Convertimos los objetos en Promesas de Axios
const promesasClima = fuentes.map(fuente => 
    axios.get(fuente.url, { headers: fuente.headers })
        .then(res => `✅ [${fuente.id}] Armenia: ${fuente.extractor(res.data)}°C`)
);

// 4. Ejecutamos la carrera
console.log("🏎️  Iniciando carrera de APIs...");

Promise.race(promesasClima)
    .then(ganadora => {
        console.log("-----------------------------------------");
        console.log("🏆 RESULTADO MÁS RÁPIDO:");
        console.log(ganadora);
        console.log("-----------------------------------------");
    })
    .catch(error => console.error("❌ La primera fuente en responder dio error:", error.message));