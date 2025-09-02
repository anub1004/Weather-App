let input = document.querySelector('#input');
let image = document.querySelector("#imageweather");
let temp = document.querySelector("#temp");
let city = document.querySelector(".city");
let humidity = document.querySelector("#humidity");
let wind = document.querySelector("#wind");
let search = document.querySelector("#search");
const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=`;
let apikey = `&appid=2d6a3b75f46705bbc9df1deb429287de&units=metric`;
let i=0;
async function fetchdata() {
    let cityy = input.value;
    if (!cityy) {
        cityy = `Ujjain`;
        i++;
    }
      if(i>1 && !input.value){
        alert("Enter location");
    }
    try{
    let res = await axios.get(`${apiurl}${cityy}${apikey}`);}
    catch(err){
        alert(err);
    }
    try{
    temp.innerHTML = `${res.data.main.temp} °C`;
    city.innerHTML = `${res.data.name}`;
    wind.innerHTML = `${res.data.wind.speed}Km/H`;
    humidity.innerHTML = `${res.data.main.humidity}%`;}
    catch(err){
        alert("error");
    }
    if (res.data.weather[0].main == "Clouds") {
        image.src = `cloud.png`;
    }
    else if (res.data.weather[0].main == "Rain") {
        image.src = `Rain.png`;
    }
    else if (res.data.weather[0].main == "Sun") {
        image.src = `sun.png`;
    }
    else if (res.data.weather[0].main == "Clear") {
        image.src = `im.png`;
    }
}
search.addEventListener("click", fetchdata),()=>{
    if(!input.value){
        alert("Enter location");
    }
};
fetchdata();