import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovies } from "../functions/Getmovies";
import { Navbar, Footer } from "../components";

export default function CategoryPage() {
  const { slug } = useParams();
  const [moviesList, setMoviesList] = useState([]);
  const [page, setPage] = useState(1);

  const queryMap = {
    "trending-movies":
      "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
    "top-rated-movies":
      "https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1",
    "90s-classics":
      "https://api.themoviedb.org/3/discover/movie?primary_release_date.gte=1990-01-01&primary_release_date.lte=1999-12-31",
    "action-movies":
      "https://api.themoviedb.org/3/discover/movie?with_genres=28",
    "comedy-movies":
      "https://api.themoviedb.org/3/discover/movie?with_genres=35",
    "horror-movies":
      "https://api.themoviedb.org/3/discover/movie?with_genres=27",
    "romance-movies":
      "https://api.themoviedb.org/3/discover/movie?with_genres=10749",
    "upcoming-movies":
      "https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1",
  };

  const query = queryMap[slug];

  useEffect(() => {
    async function fetchData() {
      if (!query) return;

      // Dynamically change the page in the query string
      const url = query.includes("page=")
        ? query.replace(/page=\d+/, `page=${page}`)
        : `${query}&page=${page}`;

      const movies = await getMovies(url);
      setMoviesList(movies);
    }

    fetchData();
  }, [query, page]);

  if (!query) {
    return (
      <div className="text-white mx-20 mt-10 font-Roboto">
        <h1 className="text-3xl">Category not found</h1>
      </div>
    );
  }

  return (
<>
  <Navbar />

  <div className="
    text-white font-Roboto
    max-w-7xl mx-auto
    px-5 sm:px-8
    mt-8
  ">
    {/* Title */}
    <h1 className="
      text-2xl sm:text-3xl md:text-4xl
      font-bold capitalize
      mb-6
    ">
      {slug.replace(/-/g, " ")} — Page {page}
    </h1>

    {/* Movies Grid */}
    <div className="
      grid
      grid-cols-2
      sm:grid-cols-3
      md:grid-cols-4
      lg:grid-cols-5
      xl:grid-cols-6
      gap-5 sm:gap-6
    ">
      {moviesList.map((movie) => (
        <Link key={movie.id} to={`/movie/${movie.id}`}>
          <div className="
            transition
            hover:scale-105
            hover:shadow-lg
          ">
            <img
              className="rounded-md w-full"
              src={movie.poster}
              alt={movie.title}
            />
            <p className="
              mt-2
              text-xs sm:text-sm
              text-gray-300
              line-clamp-2
            ">
              <b>{movie.title}</b>
            </p>
          </div>
        </Link>
      ))}
    </div>

    {/* Pagination */}
    <div className="
      flex justify-center items-center
      gap-4 sm:gap-6
      my-12
    ">
      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
        className="
          px-4 sm:px-5
          py-2
          bg-black rounded
          text-sm sm:text-base
          disabled:opacity-40
          hover:bg-neutral-800
          transition
        "
      >
        Previous
      </button>

      <button
        onClick={() => setPage(page + 1)}
        className="
          px-4 sm:px-5
          py-2
          bg-black rounded
          text-sm sm:text-base
          hover:bg-neutral-800
          transition
        "
      >
        Next
      </button>
    </div>
  </div>

  <Footer />
</>

  );
}
