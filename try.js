const baseUrl = "https://api.openweathermap.org/data/2.5/weather";
const apiKey = "f3b7d07290580aa2ff2cff5776817790";

async function checkWhether() {
    const response = await fetch(baseUrl + `&appid=${apiKey}`);
    var data = await response.json();
    console.log(data);
}
checkWhether();