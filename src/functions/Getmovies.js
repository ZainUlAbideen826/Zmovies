import getId from "./getId";
import convertRuntime from "./convertRuntime"

const movieDetails = {
  title: null,
  overview: null,
  runtime: null,
  year: null,
  company: null,
  genre_list: [],
  backdrop: null
}

export async function getMovieOfTheDay(id) {
  const res = await fetch(`https://api.themoviedb.org/3/movie/${id}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
    })
  const data = await res.json();

  movieDetails.title = data.title
  movieDetails.overview = data.overview
  movieDetails.company = data.production_companies[0].name
  movieDetails.year = data.release_date.slice(0, 4)
  movieDetails.runtime = convertRuntime(data.runtime)
  movieDetails.genre_list = [];
  data.genres.forEach(genre => {
    movieDetails.genre_list.push(genre.name)
  })
  movieDetails.backdrop = data.backdrop_path;
  return movieDetails;
}

export async function getMovies(query) {
  const movies = []
  const res = await fetch(query,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
    })
  const data = await res.json();
  data.results.forEach((result) => {
    const movieBox = {
      poster: "https://image.tmdb.org/t/p/w780" + result.poster_path,
      title: result.title,
      id: result.id
    }
    movies.push(movieBox)
  })
  return movies;
}

export async function getCast(id) {
  const cast = []
  const res = await fetch(`https://api.themoviedb.org/3/movie/${id}/credits`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
    })
  const data = await res.json();
  data.cast.slice(0, 15).forEach((result) => {
    const castData = {
      id: result.id,
      character: result.character,
      name: result.name,
      picture: "https://image.tmdb.org/t/p/w780" + result.profile_path
    }
    cast.push(castData)
  })
  return cast
}

export async function getTrailer(id) {
  const res = await fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
    })
  const data = await res.json();
  let trailer = data.results.find(
    video => (video.name === "Official Trailer" || video.name === "Trailer" || video.name === "Final Trailer") && video.site === "YouTube"
  );
  if (!trailer) {
    trailer = data.results.find(video => video.site === "YouTube");
  }
  const link = `https://www.youtube.com/watch?v=${trailer.key}`;
  return link
}
