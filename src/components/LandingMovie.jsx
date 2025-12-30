import React from 'react'
import { useState, useEffect } from 'react';
import { Navbar } from './index'
import { getMovieOfTheDay } from '../functions/Getmovies'
import fetchNetflixMovies from '../functions/comp'
import getId from '../functions/getId';
import BookmarkBtn from './BookmarkBtn';
import TrailerBtn from './TrailerBtn';

function LandingMovie() {

    const [movieDetails, setmovieDetails] = useState({})
    const [id, setId] = useState();
    useEffect(() => {
        async function fetchdata() {
            const identity = await getId();
            setId(identity)
            const data = await getMovieOfTheDay(identity);
            setmovieDetails(data);
        }
        fetchdata();
    }, []);

return (
  <>
    <div
      className="
        
        bg-cover bg-center
      "
      style={{
        backgroundImage: `
          linear-gradient(
            rgba(0,0,0,0.7),
            rgba(0,0,0,1)
          ),
          url('https://image.tmdb.org/t/p/original${movieDetails.backdrop}')
        `
      }}
    >
      <Navbar />

      <div
        className="
          text-white font-Roboto
          px-5 pt-20 pb-24
          max-w-7xl mx-auto
        "
      >
        <div
          className="
            max-w-2xl
            sm:text-left
          "
        >
          {/* Company */}
          {movieDetails.company && (
            <div
              className="
                inline-block mb-4
                bg-black/70
                text-gray-400 text-xs sm:text-sm
                px-4 py-1 rounded-full
                border border-gray-700
              "
            >
              {movieDetails.company}
            </div>
          )}

          {/* Title */}
          <h1
            className="
              text-3xl
              sm:text-4xl
              md:text-5xl
              font-bold mb-4
            "
          >
            {movieDetails.title}
          </h1>

          {/* Meta info */}
          <ul
            className="
              flex flex-wrap
              sm:justify-start
              gap-x-3 gap-y-1
              text-gray-400 text-sm mb-4
            "
          >
            {movieDetails.runtime && <li>{movieDetails.runtime}</li>}
            {movieDetails.year && <li>• {movieDetails.year}</li>}

            {movieDetails.genre_list?.map((genre, index) => (
              <li key={index}>• {genre}</li>
            ))}
          </ul>

          {/* Overview */}
          <p
            className="
              text-gray-300
              text-sm sm:text-base
              mb-6
              leading-relaxed
            "
          >
            {movieDetails.overview}
          </p>

          {/* Buttons */}
          <div
            className="
              flex flex-col
              sm:flex-row
              gap-4
              justify-center sm:justify-start
            "
          >
            <button
              className="
                flex items-center justify-center gap-2
                bg-green-600 hover:bg-green-500
                px-6 py-3 rounded-xl
                transition
                
              "
            >
              <img
                className="w-7"
                src="/assets/svgs/play01.svg"
                alt=""
              />
              <span className="font-semibold">
                Play Now
              </span>
            </button>

            <TrailerBtn id={id} />

            <BookmarkBtn
              movie={{
                id,
                title: movieDetails.title,
                overview: movieDetails.overview,
                poster: `https://image.tmdb.org/t/p/w780${movieDetails.backdrop}`,
                runtime: movieDetails.runtime,
                genres: movieDetails.genre_list,
                year: movieDetails.year
              }}
            />
          </div>
        </div>
      </div>
    </div>
  </>
)

}

export default LandingMovie