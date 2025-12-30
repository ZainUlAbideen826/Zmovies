const STORAGE_KEY = "bookmarkedMovies";

// Get all bookmarks
export function getBookmarks() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

// Check if movie is bookmarked
export function isBookmarked(movieId) {
  const bookmarks = getBookmarks();
  return bookmarks.some(movie => movie.id === movieId);
}

// Add movie
export function addBookmark(movie) {
  const bookmarks = getBookmarks();
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([...bookmarks, movie])
  );
}

// Remove movie
export function removeBookmark(movieId) {
  const bookmarks = getBookmarks().filter(
    movie => movie.id !== movieId
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
}
