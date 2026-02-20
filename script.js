const apiKey = "add991cf71a9f97b21ab7cb322aec2c0";

async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const errorMsg = document.getElementById("errorMsg");
    const weatherInfo = document.getElementById("weatherInfo");

    if (!city) {
        errorMsg.textContent = "Please enter a city name!";
        weatherInfo.style.display = "none";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {
            throw new Error(data.message);
        }

        document.getElementById("cityName").textContent = data.name;
        document.getElementById("temperature").textContent = `${data.main.temp}°C`;
        document.getElementById("description").textContent = data.weather[0].description;
        document.getElementById("humidity").textContent = `${data.main.humidity}%`;
        document.getElementById("wind").textContent = `${data.wind.speed} km/h`;

        const iconCode = data.weather[0].icon;
        document.getElementById("weatherIcon").src =
            `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        weatherInfo.style.display = "block";
        errorMsg.textContent = "";

    } catch (error) {
        console.error("Error:", error);
        errorMsg.textContent = error.message || "City not found or API error!";
        weatherInfo.style.display = "none";
    }
}
