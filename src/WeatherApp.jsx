import SearchBox from "./SearchBox";
import InfoBox from "./infoBox";
import { useState } from "react";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState({
    city: "Hyderabad",
    feelsLike: "30.64",
    temp: "28.00",
    tempMin: "26.00",
    tempMax: "30.00",
    humidity: "74",
    weather: "mist",
  });


  let updateInfo = (newInfo)=>{
    setWeatherInfo(newInfo);
    console.log("Updated weather info");
    console.log(weatherInfo);
  }
  return (
    <div style={{ textAlign: "center" }}>
      <h2>Weather App by Delta</h2>
      <SearchBox updateInfo={updateInfo} />
      <InfoBox info={weatherInfo} />
    </div>
  );
}
