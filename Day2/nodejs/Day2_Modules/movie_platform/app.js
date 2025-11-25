import { login } from "./auth/auth.js";
import { getCatalog } from "./catalog/movies.js";
import { getWatchlist, addToWatchlist } from "./watchlist/watchlist.js";
import { logInfo } from "./utils/logger.js";

function initApp() {
  logInfo("App initialized successfully");
  logInfo(login(202));
  logInfo(`Movie catalog loaded: ${JSON.stringify(getCatalog())}`);
  logInfo(`Watchlist loaded: ${JSON.stringify(getWatchlist())}`);
}

// Step 3 code goes here → inside event handlers
async function loadRecommendations() {
  logInfo("User clicked 'Recommended' → loading recommendation engine dynamically");
  const { getRecommendations } = await import("./recommendations/recommend.js");
  logInfo(`Recommended movies: ${JSON.stringify(getRecommendations())}`);

  // Simulate user adding "Dune"
  addToWatchlist("Dune");
  logInfo(`User added "Dune" to watchlist`);
  logInfo(`Updated watchlist: ${JSON.stringify(getWatchlist())}`);

}

// Simulated user flow
initApp();
loadRecommendations();   // triggered when user clicks "Recommended"