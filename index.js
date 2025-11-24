const button=document.getElementById("search-button");
const input=document.getElementById("city-input");
const cityName=document.getElementById("city-name");
const cityTime=document.getElementById("city-time");
const cityTemp=document.getElementById("city-temp");

async function getData(cityName){
  const promise = await  fetch(
        `https://api.weatherapi.com/v1/current.json?key=55d043b1361b402a94e61931243011&q=${cityName}&aqi=yes`
    );
    return await promise.json()
}
button.addEventListener("click", async ()=>{
    const value = input.value;
    const result = await getData(value);
    cityName.innerText=`City-Name,Region-Country : ${result.location.name},${result.location.region}-${result.location.country}`
    cityTime.innerText=`Date & Current Local Time : ${result.location.localtime}`
    cityTemp.innerText=`Current-Temperature : ${result.current.temp_c}°C`;
});




//http://api.weatherapi.com/v1/current.json?key=55d043b1361b402a94e61931243011&q=${}&aqi=yes°C