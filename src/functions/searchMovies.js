export async function searchMovies(query) {
  if (!query) return [];

  const res = await fetch(
    `https://api.themoviedb.org/3/search/movie?query=${query}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
    }
  );

  const data = await res.json();
  return data.results.slice(0, 6).map(movie => ({
    id: movie.id,
    title: movie.title,
    poster: movie.poster_path
      ? `https://image.tmdb.org/t/p/w92${movie.poster_path}`
      : "public/assets/images/missingPoster.jpeg",
  }));
}
