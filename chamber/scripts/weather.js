// Weather for Ile-Ife, Nigeria from OpenWeatherMap (free current and 5 day / 3 hour data)
const query = "lat=7.48&lon=4.56&units=metric&appid=0b6a4ce50940c4bf98a4396c8b43c0fa";
const currentUrl = `https://api.openweathermap.org/data/2.5/weather?${query}`;
const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?${query}`;

const currentContainer = document.querySelector("#current-weather");
const forecastList = document.querySelector("#forecast");

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(await response.text());
  }
  return response.json();
}

function createElement(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function displayCurrent(data) {
  const event = data.weather[0];

  const icon = document.createElement("img");
  icon.setAttribute("src", `https://openweathermap.org/img/wn/${event.icon}@2x.png`);
  icon.setAttribute("alt", ""); // the description is written next to it
  icon.setAttribute("width", "100");
  icon.setAttribute("height", "100");

  const details = createElement("div");
  details.append(
    createElement("p", `${Math.round(data.main.temp)}°C`, "temperature"),
    createElement("p", event.description, "description"),
    createElement("p", `Humidity: ${data.main.humidity}%`)
  );

  currentContainer.replaceChildren(icon, details);
}

// Shift a UTC time (in seconds) to the city's local time, then keep the date part.
function localDate(seconds, offset) {
  return new Date((seconds + offset) * 1000).toISOString().slice(0, 10);
}

// The forecast lists 3 hour steps, so find the highest temperature for each day.
function dailyHighs(data) {
  const offset = data.city.timezone;
  const today = localDate(Math.floor(Date.now() / 1000), offset);
  const highs = new Map();

  data.list.forEach((step) => {
    const date = localDate(step.dt, offset);
    if (date > today) {
      highs.set(date, Math.max(highs.get(date) ?? -Infinity, step.main.temp_max));
    }
  });

  return [...highs].slice(0, 3);
}

function displayForecast(data) {
  const items = dailyHighs(data).map(([date, high]) => {
    const day = new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" });
    const item = createElement("li");
    item.append(createElement("span", day), createElement("strong", `${Math.round(high)}°C`));
    return item;
  });

  forecastList.replaceChildren(...items);
}

async function showCurrent() {
  try {
    displayCurrent(await fetchJson(currentUrl));
  } catch (error) {
    console.error(error);
    currentContainer.replaceChildren(createElement("p", "Current weather is unavailable right now."));
  }
}

async function showForecast() {
  try {
    displayForecast(await fetchJson(forecastUrl));
  } catch (error) {
    console.error(error);
    forecastList.replaceChildren(createElement("li", "The forecast is unavailable right now."));
  }
}

showCurrent();
showForecast();
