import  React, { useState } from 'react'
import './Weather.css'

import searchIcon from '../assets/search-interface-symbol.png'
import storm from '../assets/storm.png'
import humidity from '../assets/humidity.png'
import sunny from '../assets/sun.png'
import rainny from '../assets/rainy.png'
import cloudy from '../assets/cloudy.png'
import wind from '../assets/windy.png' 

 
const Weather = () => {
   const [city, setCityName] = useState("");
   const [weatherData, setWeatherData] = useState(null);
   const [loading, setLoading] = useState(false);
   const [code,setCode] = useState(null);
   const [weatherIcon, setWeatherIcon] = useState(storm); 

   function getIconForDescription(desc) {
     switch (desc) {
       case "Cloudy":
         return cloudy;
       case "Rainy":
         return rainny;
       case "Sunny":
       default:
         return sunny;
     }
   }

const simpleWeatherMapping = {
  0: "Sunny",   
  1: "Sunny",   
  2: "Cloudy",  
  3: "Cloudy",  
  45: "Cloudy", 
  48: "Cloudy", 
  51: "Rainy",  
  53: "Rainy",
  55: "Rainy",
  61: "Rainy",  
  63: "Rainy",
  65: "Rainy",
  80: "Rainy",  
  81: "Rainy",
  82: "Rainy",
  95: "Rainy",
  99: "Rainy",
};
function inputed(e) {
  setCityName(e.target.value);
}
  
async function handleSearch(e) {
  e.preventDefault(); 

  if (!city) return;

  try {
    setLoading(true);
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
    );
    const geoData = await geoResponse.json();

    if (!geoData.results) {
      alert("City not found");
      setLoading(false);
      return;
    }

    const { latitude, longitude } = geoData.results[0];

    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,relativehumidity_2m,windspeed_10m,weathercode`
    );

    const data = await weatherResponse.json();

    setWeatherData(data);

    const codeValue = data?.hourly?.weathercode?.[0] ?? null;
    setCode(codeValue);
    const description = simpleWeatherMapping[codeValue] || "Sunny";
    setWeatherIcon(getIconForDescription(description));

            setLoading(false);

  } catch (error) {
    console.error("Error:", error);
            setLoading(false);

  }
}



  const descriptionText = simpleWeatherMapping[code] || 'Sunny';

  return (
    <div className='weather'>
        <div className='search-bar'>
           <form onSubmit={handleSearch}>
           <input onChange={inputed} type="text" placeholder='Search for a city' />
           
           <button type="submit">
            <img className='search-iconsize'  src={searchIcon} alt="Search Icon" />
           </button>
           </form>
        </div>
         {loading && <p>Loading...</p>}
         {weatherData && (
          <div>
        <img className="weather-icon" src={weatherIcon} alt="Weather Icon" />
        <p className='temperature'>
          {weatherData.hourly.temperature_2m[0]}°C
            </p>
           <p className='location'>
            {city}
           </p >
           <p className='description'>{descriptionText}</p>
           <div className='weather-data'>
            <div className='col'>
              <img src={humidity} alt="Humidity Icon" />
              <span className='a'>Humidity</span>
              <p>{weatherData.hourly.relativehumidity_2m[0]}%</p>
             
                </div>
              <div className='col'>
              <img className="wind-icon" src={wind} alt="Wind Icon" />
               <span className='b'>Wind Speed</span>
              <p>{weatherData.hourly.windspeed_10m[0]} km/h</p>
             
            </div></div></div>)}
    
    </div>
  )
}

export default Weather;