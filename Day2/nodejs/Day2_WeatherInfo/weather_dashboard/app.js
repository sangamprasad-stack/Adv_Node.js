import fs from "fs/promises";
import { logInfo } from "./utils/logger.js";
import { fetchWeather } from "./services/weatherservice.js";

async function initDashboard() {
  try {
    logInfo("Reading user configuration...");
    const configData = await fs.readFile("./config.json", "utf-8");
    const config = JSON.parse(configData);

    logInfo(`Fetching weather data for ${config.preferredCities.join(", ")}...`);
    const weatherData = await fetchWeather(config.preferredCities);

    // Demonstrate event-loop ordering
    setImmediate(() => logInfo("setImmediate callback executed"));
    setTimeout(() => logInfo("setTimeout callback executed after 0ms"), 0);

    // Display weather info
    for (const city of config.preferredCities) {
      const { temp, condition } = weatherData[city];
      logInfo(`Weather in ${city}: ${temp}°C, ${condition}`);
    }

    // Schedule periodic refresh
    setInterval(async () => {
      logInfo("Scheduled weather refresh in 10 minutes");
      const updatedData = await fetchWeather(config.preferredCities);
      for (const city of config.preferredCities) {
        const { temp, condition } = updatedData[city];
        logInfo(`Weather in ${city}: ${temp}°C, ${condition}`);
      }
    }, 10 * 60 * 1000);

  } catch (err) {
    console.error("Error initializing dashboard:", err);
  }
}

initDashboard();