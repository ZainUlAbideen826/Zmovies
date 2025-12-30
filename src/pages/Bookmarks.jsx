import React, { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { decrement } from '../redux/WatchlistSlice'
import { removeBookmark, getBookmarks } from '../functions/bookmarks'
import { Navbar } from '../components/index'
import { Footer } from '../components/index'
import { Link } from 'react-router-dom'

function Bookmarks() {

  const dispatch = useDispatch()
  const [bookmarks, setBookmarks] = useState([])

  // Load bookmarks from localStorage
  useEffect(() => {
    setBookmarks(getBookmarks())
  }, [])

  const handleRemove = (id) => {
    removeBookmark(id)
    dispatch(decrement())
    setBookmarks(getBookmarks()) // update state after removal
  }

  if (bookmarks.length === 0) {
    return (
      <>
        <Navbar />
        <div className='text-white font-Roboto text-center mt-20'>
          <h1 className='text-2xl mb-4'>Your Watchlist is Empty</h1>
          <p>Add some movies to your watchlist to see them here.</p>
        </div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <div className='text-white font-Roboto mx-10 mt-10'>
        <h1 className='text-3xl mb-6'>Your Watchlist</h1>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
          {bookmarks.map(movie => (

            <div key={movie.id} className='bg-black rounded-xl overflow-hidden shadow-lg hover:bg-neutral-900   hover:scale-105 hover:shadow-2xl transform transition duration-300 ease-in-out'>
              <Link to={`/movie/${movie.id}`}>
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className='w-full h-60 object-cover'
                />
              </Link>
              <div className='p-4'>
                <Link to={`/movie/${movie.id}`}>
                  <h2 className='text-lg font-bold mb-1'>{movie.title} ({movie.year})</h2>
                  <p className='text-gray-400 text-sm mb-1'>{movie.runtime}</p>
                  <p className='text-gray-400 text-sm mb-2'>{movie.genres.join(', ')}</p>
                  <p className='text-gray-300 text-sm mb-3'>{movie.overview.length > 100 ? movie.overview.slice(0, 100) + "..." : movie.overview}</p>
                </Link>
                <button
                  onClick={() => handleRemove(movie.id)}
                  className='w-full flex items-center justify-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg text-sm'
                >
                  <img src="/assets/svgs/delete.svg" className='h-7' alt="" />
                  Remove
                </button>
              </div>
            </div>

          ))}
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Bookmarks
