import React from 'react'
import HorizontalSlider from './HorizontalSlider'
import { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import { getMovies } from '../functions/Getmovies'

function MovieList({ header, query, customclass }) {
  const [moviesList, setMoviesList] = useState([])
  const [slug, setSlug] = useState("");

  useEffect(() => {
    async function fetchdata() {
      const movies = await getMovies(query)
      setMoviesList(movies)
    }
    fetchdata();
  }, [query]);

  useEffect(() => {
    const makeSlug = header
      ?.toLowerCase()
      .replace(/[^a-z0-9 ]/g, "")   // remove special chars
      .replace(/\s+/g, "-");        // replace spaces with dash

    setSlug(makeSlug);
  }, [header]);
  
  return (
    <div className='font-Roboto w-9/10'>
      <div className='flex justify-between items-baseline'>
        <div className='text-white mt-14 text-3xl'>
          <b>{header}</b>
        </div>

        <Link to={`/category/${slug}`}>
          <div className={`text-gray-400 mt-14 ${customclass} align-bottom text-sm`}>
            See More
          </div>
        </Link>
      </div>

      <div className="border-gray-600 border-t h-2 mt-1.5"></div>
      <HorizontalSlider width="w-full">
        {moviesList.map((movie, index) => (
          <Link key={movie.id} to={`/movie/${movie.id}`}>
            <div className='mx-2'>
              <div className='h-60 w-40 mt-4 object-cover rounded-sm transition duration-300 hover:scale-105 hover:border-2 hover:border-white' style={{
                backgroundSize: "cover",
                backgroundPosition: "fit", backgroundImage: `url('${movie.poster}')`
              }}></div>
              <div className={`mr-25 pt-1.5 text-gray-300 text-sm w-full`}><b>{movie.title}</b></div>
            </div>
          </Link>
        ))}
      </HorizontalSlider>

    </div >
  )
}

export default MovieList