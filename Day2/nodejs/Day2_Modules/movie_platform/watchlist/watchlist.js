let watchlist = ["Inception", "Interstellar"]; // initial data

export function addToWatchlist(movie) {
  watchlist.push(movie);
  return watchlist;
}

export function getWatchlist() {
  return watchlist;
}