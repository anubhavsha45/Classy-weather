import { useEffect, useState } from "react";
const KEY = "c999bc22590d4c16a29123113252911";
export default function App() {
  const [city, setcity] = useState("");

  return (
    <div className="app">
      <h1>CLASSY WEATHER APP</h1>
      <Input city={city} setcity={setcity} />
      {!city ? <h2>Enter the city name:</h2> : <h2>WEATHER FOR {city}</h2>}
      <Weather city={city} />
    </div>
  );
}
function Input({ city, setcity }) {
  return (
    <input
      type="text"
      value={city}
      onChange={(e) => setcity(e.target.value)}
    ></input>
  );
}
function Weather({ city }) {
  if (!city) return null;
  return (
    <div className="weather">
      <WeatherList city={city} />
    </div>
  );
}
function WeatherList({ city }) {
  const [answer, setannswer] = useState([]);
  const [loading, setloading] = useState(false);
  useEffect(
    function () {
      async function getData() {
        if (!city) {
          setannswer([]);
          setloading(false);
          return;
        }
        setloading(true);
        const res = await fetch(
          `https://api.weatherapi.com/v1/forecast.json?key=${KEY}&q=${city}&days=3&aqi=no`
        );

        const data = await res.json();
        console.log(data.forecast.forecastday);
        setannswer(data.forecast.forecastday);
        setloading(false);
      }
      getData();
    },
    [city]
  );
  return (
    <ul className="weather">
      {loading ? (
        <p>LOADING</p>
      ) : (
        answer.map((ans) => <WeatherDetail ans={ans} />)
      )}
    </ul>
  );
}
function WeatherDetail({ ans }) {
  const date = new Date(ans.date);
  const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
  const minTemp = ans.day.mintemp_c;
  const maxTemp = ans.day.maxtemp_c;
  return (
    <li className="day">
      <img src={ans.day.condition.icon} alt="img"></img>
      <span>{dayName}</span>
      <p>
        {minTemp}°C — {maxTemp}°C
      </p>
    </li>
  );
}
