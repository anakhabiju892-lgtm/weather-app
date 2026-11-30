function displayWeather(data) {

    weatherCard.classList.remove("hidden");

    document.getElementById("cityName").textContent =
        data.city;

    document.getElementById("temperature").textContent =
        data.temp + "°C";

    document.getElementById("description").textContent =
        data.description;

    document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${data.icon}@2x.png`;
}