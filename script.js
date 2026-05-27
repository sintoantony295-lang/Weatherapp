
console.log("script loaded")

const searchBtn = document.getElementById("searchBtn")
const cityInput = document.getElementById("cityInput")
const weatherCard = document.getElementById("weatherCard")
const errorMsg = document.getElementById("errorMsg")

async function getWeather() {
  console.log("button clicked")
  const city = cityInput.value
  const apiKey ="37c64d33784dd363192483b331f75ade"

  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    const data = await response.json()

    // if city not found
    if (data.cod === "404") {
      weatherCard.style.display = "none"
      errorMsg.style.display = "block"
      return
    }

    // hide error, show card
    errorMsg.style.display = "none"
    weatherCard.style.display = "block"

    document.getElementById("cityName").innerText = data.name
    document.getElementById("temperature").innerText = data.main.temp + "°C"
    document.getElementById("description").innerText = data.weather[0].description
    document.getElementById("humidity").innerText = data.main.humidity + "%"
    document.getElementById("wind").innerText = data.wind.speed + " km/h"
    document.getElementById("feelsLike").innerText = data.main.feels_like + "°C"

  } catch (error) {
    errorMsg.style.display = "block"
    weatherCard.style.display = "none"
  }
}

searchBtn.addEventListener("click", getWeather)



