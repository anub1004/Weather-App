let input = document.querySelector('#input');
let image = document.querySelector("#imageweather");
let temp = document.querySelector("#temp");
let city = document.querySelector(".city");
let humidity = document.querySelector("#humidity");
let wind = document.querySelector("#wind");
let search = document.querySelector("#search");
const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=`;
let apikey = `&appid=2d6a3b75f46705bbc9df1deb429287de&units=metric`;
let i = 0;
let card = document.querySelector(".card");
async function fetchdata() {
    let cityy = input.value;
    let res;
    try {
        res = await axios.get(`${apiurl}${cityy}${apikey}`);
    } catch (err) {
        alert("Invalid location or network error!");
        return;
    }
    card.style.display = "block";
    try {
        temp.innerHTML = `${res.data.main.temp} °C`;
        city.innerHTML = `${res.data.name}`;
        wind.innerHTML = `${res.data.wind.speed} Km/H`;
        humidity.innerHTML = `${res.data.main.humidity}%`;
    } catch (err) {
        alert("Error while updating weather data.");
    }

    let weather = res.data.weather[0].main;
    if (weather === "Clouds") {
        image.src = `cloud.png`;
    } else if (weather === "Rain") {
        image.src = `rain.png`;
    } else if (weather === "Clear") {
        image.src = `sun.png`;
    } else {
        image.src = `im.png`;
    }
}
search.addEventListener("click", fetchdata);



