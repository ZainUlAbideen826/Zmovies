import React, { useState } from 'react'
import { useParams } from "react-router-dom";
import { useEffect } from 'react';
import { getMovieOfTheDay } from '../functions/Getmovies';
import { getCast } from '../functions/Getmovies';
import { Navbar } from '../components/index'
import HorizontalSlider from '../components/HorizontalSlider';
import { Footer } from '../components/index';
import {MovieList} from '../components/index';
import BookmarkBtn from '../components/BookmarkBtn';
import TrailerBtn from '../components/TrailerBtn';

function MovieDetails() {
  const { id } = useParams();
  const [movieDetails, setmovieDetails] = useState({})
  const [cast, setCast] = useState([])

  useEffect(() => {
    async function fetchdata() {
      const data_1 = await getMovieOfTheDay(id)
      setmovieDetails(data_1)
      const data_2 = await getCast(id);
      setCast(data_2)
    }
    fetchdata();
  }, [id])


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
            px-5 pt-20 pb-10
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
          </div>

          {/* Buttons Section */}
          <div
            className="
              flex flex-col gap-6
              mt-8
            "
          >
            {/* Primary Buttons */}
            <div
              className="
                flex flex-col
                sm:flex-row
                gap-4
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
                  Watch Now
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

            {/* Secondary Buttons */}
            <div
              className="
                flex flex-wrap
                justify-center sm:justify-start
                gap-4
              "
            >
              <button
                className="
                  flex items-center justify-center gap-2
                  bg-black/70 hover:bg-black/90
                  border border-gray-700
                  px-6 py-3 rounded-xl
                  transition
                "
              >
                <img className="w-6" src="/assets/svgs/download.svg" alt="" />
                <span>Download</span>
              </button>

              <button
                className="
                  flex items-center justify-center gap-2
                  bg-black/70 hover:bg-black/90
                  border border-gray-700
                  px-6 py-3 rounded-xl
                  transition
                "
              >
                <img className="w-6" src="/assets/svgs/share.svg" alt="" />
                <span>Share</span>
              </button>

              <button
                className="
                  flex items-center justify-center gap-2
                  bg-black/70 hover:bg-black/90
                  border border-gray-700
                  px-6 py-3 rounded-xl
                  transition
                "
              >
                <img className="w-6" src="/assets/svgs/like.svg" alt="" />
                <span>Like</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Story Line and Cast Section */}
      <div
        className="
          text-white font-Roboto
          px-5 py-10
          max-w-7xl mx-auto
        "
      >
        {/* Story Line */}
        <div className="mb-8">
          <h2 className="text-xl sm:text-2xl font-bold mb-4">
            Story Line
          </h2>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            {movieDetails.overview}
          </p>
        </div>

        {/* Top Cast */}
        <div>
          <h2 className="text-xl sm:text-2xl font-bold mb-4">
            Top Cast
          </h2>

          <HorizontalSlider>
            {cast.map((member) => (
              <div
                key={member.id}
                className="
                  flex items-center gap-3
                  mr-6 sm:mr-8
                  shrink-0
                "
              >
                <div
                  className="
                    w-12 h-12 sm:w-14 sm:h-14
                    rounded-full bg-cover bg-center
                  "
                  style={{
                    backgroundImage: `url(${member.picture})`
                  }}
                ></div>

                <div className="min-w-0">
                  <div className="text-sm sm:text-base truncate">
                    {member.name}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-400 truncate">
                    {member.character}
                  </div>
                </div>
              </div>
            ))}
          </HorizontalSlider>
        </div>
      </div>

      {/* Similar Movies */}
      <div className='flex items-center justify-center shrink-0'>
        <MovieList
          header="Similar Movies"
          query={`https://api.themoviedb.org/3/movie/${id}/similar?language=en-US&page=1`}
          customclass="hidden"
        />
      </div>

      <Footer />
    </>
  )
}

export default MovieDetails