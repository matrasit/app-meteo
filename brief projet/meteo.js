
// Lire le fichier conf.json

async function chargerConfiguration() {
    const reponse = await fetch("conf.json");   // On récupère le fichier conf.json
    const config = await reponse.json();        // On le transforme en objet JS
    return config;                              // On renvoie la config
}




// Appeler l’API météo OpenWeatherMap 

async function recupererMeteo(lat, lon, cleAPI) {
    // URL de l'API OpenWeatherMap
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${cleAPI}&units=metric&lang=fr`;

    const reponse = await fetch(url);   // On demande les données météo
    const meteo = await reponse.json(); // On transforme la réponse en objet
    
    return meteo;  // On renvoie les données
    
}



// Mettre les données météo dans le HTML

function afficherMeteo(meteo, nomVille) {

    // Afficher le nom de la ville
    document.getElementById("ville").textContent = nomVille;

    // Température
    document.getElementById("temp").textContent =
        Math.round(meteo.main.temp) + "°";

    // Description de la météo
    document.getElementById("desc").textContent =
        meteo.weather[0].description;

    // Icône météo fournie par OpenWeather
    document.getElementById("icon").src =
        `https://openweathermap.org/img/wn/${meteo.weather[0].icon}@2x.png`;

    // Humidité
    document.getElementById("humidity").textContent =
        "Humidité : " + meteo.main.humidity + "%";

    // Vent
    document.getElementById("wind").textContent =
        "Vent : " + meteo.wind.speed + " m/s";

    // Heure de mise à jour
    document.getElementById("updated-at").textContent =
        "Mis à jour : " + new Date().toLocaleTimeString("fr-FR");

    // Statut
    document.getElementById("status").textContent = "Données mises à jour ✅";
}




// Fonction principale = tout charger + afficher

async function demarrer() {
    try {
        document.getElementById("status").textContent = "Chargement...";

        // Étape 1 : lire configuration
        const conf = await chargerConfiguration();

        // Étape 2 : appeler l’API météo
        const meteo = await recupererMeteo(
            conf.city.lat,
            conf.city.lon,
            conf.api.apiKey
        );
        console.log(meteo);

        // Étape 3 : afficher dans la page
        afficherMeteo(meteo, conf.city.name);

        // Actualisation automatique
        setInterval(async () => {
            const meteo = await recupererMeteo(
                conf.city.lat,
                conf.city.lon,
                conf.api.apiKey
            );
            afficherMeteo(meteo, conf.city.name);
            
        }, conf.updateIntervalMs);

    } catch (erreur) {
        console.error(erreur);
        document.getElementById("status").textContent =
            "Erreur : " + erreur.message;
    }
}



// Démarrer tout quand la page est chargée

document.addEventListener("DOMContentLoaded", demarrer);
