// Simulate fetching weather data from a fake API
export async function fetchWeather(cities) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const fakeData = {
        "New York": { temp: 25, condition: "Sunny" },
        "London": { temp: 18, condition: "Cloudy" },
        "Tokyo": { temp: 30, condition: "Rain" }
      };
      resolve(fakeData);
    }, 1000); // simulate network delay
  });
}