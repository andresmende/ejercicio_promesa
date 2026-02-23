const clima = async () => {
    const url1 = "https://api.open-meteo.com/v1/forecast?latitude=4.5339&longitude=-75.6811&hourly=temperature_2m,relative_humidity_2m";
    const url2 = "https://wttr.in/armenia?format=j1";
    const url3 = "https://www.7timer.info/bin/api.pl?product=civillight&lon=-75.68&lat=4.53&output=json";

    try {
        const ganadora = await Promise.race([fetch(url1).then(res =>res.json()),fetch(url2).then(res =>res.json()),fetch(url3).then(res =>res.json())])

        let temperatura;

        if (ganadora.hourly) { 
            temperatura = `${ganadora.hourly.temperature_2m[0]}°C (Open-Meteo)`;
        } else if (ganadora.current_condition) { 
            temperatura = `${ganadora.current_condition[0].temp_C}°C (Wttr.in)`;
        } else if (ganadora.dataseries) { 
            temperatura = `${ganadora.dataseries[0].temp2m.max}°C (7Timer - Max)`;
        }

        console.log("Temperatura actual:", temperatura);
        
    } catch (error) {
        console.log("Error la primera en terminar fallo", error);
        
    }

}




clima();