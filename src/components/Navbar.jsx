import React from 'react'
import { Link } from "react-router-dom";
import { searchMovies } from "../functions/searchMovies"
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';


function Navbar() {

  const [showSearch, setShowSearch] = useState(false)
  const [query, setQuery] = useState("")
  const [results, setResults] = useState([])
  const [showSidebar, setShowSidebar] = useState(false)

  const count = useSelector(state => state.watchlistCount.count)

  useEffect(() => {
    const delay = setTimeout(async () => {
      if (query.trim()) {
        const data = await searchMovies(query)
        setResults(data)
      } else {
        setResults([])
      }
    }, 300)

    return () => clearTimeout(delay)
  }, [query])


  return (
    <>
      <div className='relative flex items-center justify-around font-Roboto py-3'>
        <div className='flex items-end gap-2'>
          <img className='w-10' src="/assets/svgs/Logo2.svg" alt="" />
          <div className='text-white'><b>ZMovies</b></div>
        </div>
        <div className='text-white items-center'>
          <ul className='hidden items-center gap-15 desktop:flex'>
            <Link to={`/`}><li>Home</li></Link>
            <Link to={`/`}><li className='cursor-pointer' onClick={() => window.scrollBy({ top: 680, left: 0, behavior: "smooth" })}>Discover</li></Link>
            <Link to={`/about-us`}><li>About Us</li></Link>
          </ul>
        </div>
        <div className='flex items-center gap-7'>
          <div className='relative'>
            <img
              className='w-7 cursor-pointer'
              src="/assets/svgs/search.svg"
              alt=""
              onClick={() => setShowSearch(!showSearch)}
            />

            <div
              className={`
                        fixed desktop:absolute 
                        top-14 desktop:top-0 
                        right-4 desktop:right-9
                        left-4 desktop:left-auto
                        bg-black rounded-md
                        transform transition-all duration-300 ease-out
                        z-50
                        ${showSearch
                  ? "opacity-100 translate-y-0 desktop:w-72 desktop:translate-x-0"
                  : "opacity-0 -translate-y-2 desktop:translate-x-full pointer-events-none"}`}>

              {/* Input */}
              <div className="h-10 overflow-hidden">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search movies..."
                  className="
                            w-full desktop:w-72 h-full px-2
                            bg-transparent text-white
                            border-b border-gray-500
                            focus:border-white
                            outline-none
                          "/>
              </div>
              {/* Suggestions */}
              {results.length > 0 && (
                <ul className='mt-2 max-h-60 overflow-y-auto'>
                  {results.map(movie => (
                    <Link key={movie.id} to={`/movie/${movie.id}`} onClick={() => setShowSearch(false)}>
                      <li className='flex items-center gap-2 p-2 hover:bg-gray-700 cursor-pointer'>
                        {movie.poster && (
                          <img src={movie.poster} className='w-11 rounded-sm' />
                        )}
                        <div>
                          <div className='text-white text-sm'>
                            {movie.title}
                          </div>
                          <div>
                            {movie.runtime}
                          </div>
                        </div>
                      </li>
                    </Link>
                  ))}
                </ul>
              )}
            </div>

          </div>
          <Link to={'/bookmarks'}>
            <div className='relative'>
              <img className='w-7' src="/assets/svgs/ring.svg" alt="" />
              {count > 0 && (
                <div className='absolute -top-1 -right-1 text-white bg-red-600 text-xs w-4 h-4 flex items-center justify-center rounded-full'>
                  {count}
                </div>
              )}
            </div>
          </Link>
          <div className='desktop:flex gap-2 hidden'>
            <img className='w-7 h-7 rounded-full' src="/assets/images/myimage.jpeg" alt="" />
            <img className='w-6' src="/assets/svgs/down.svg" alt="" />
          </div>
          <div className=''>
            <img className='w-10 desktop:hidden' src="/assets/svgs/hamburger.svg" alt="" onClick={() => setShowSidebar(true)} />
          </div>
        </div>
      </div>

      {/* Search Overlay for Mobile */}
      <div
        className={`
          fixed inset-0 bg-black/50 z-40 desktop:hidden transition-opacity
          ${showSearch ? "opacity-100" : "opacity-0 pointer-events-none"}
        `}
        onClick={() => setShowSearch(false)}
      />

      {/* Sidebar Overlay */}
      <div
        className={`
          fixed inset-0 bg-black/50 z-40 transition-opacity
          ${showSidebar ? "opacity-100" : "opacity-0 pointer-events-none"}
        `}
        onClick={() => setShowSidebar(false)}
      />

      {/* Sidebar */}
      <div
        className={`
          fixed top-0 left-0 h-screen w-64
          bg-neutral-900 text-white z-50
          transform transition-transform duration-300
          ${showSidebar ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="p-5 font-bold text-xl border-b border-gray-700 flex justify-around items-end">

          <div className='flex items-end gap-2'>
            <img className='w-10' src="/assets/svgs/Logo2.svg" alt="" />
            <div>
              ZMovies
            </div>
          </div>
          <div>
            <img className='w-7 h-7 rounded-full' src="/assets/images/myimage.jpeg" alt="" />
          </div>
        </div>

        <ul className="flex flex-col gap-6 p-5">
          <Link to="/" onClick={() => setShowSidebar(false)}>
            <li className='flex items-center gap-3'>
              <img className='w-7' src="/assets/svgs/home.svg" alt="" />
              Home</li>
          </Link>

          <li
          
            className="cursor-pointer flex items-center gap-3"
            onClick={() => {
              setShowSidebar(false)
              window.scrollBy({ top: 680, behavior: "smooth" })
            }}
          >
            <img className='w-7' src="/assets/svgs/explore.svg" alt="" />
            Discover
          </li>

          <Link to="/about-us" onClick={() => setShowSidebar(false)}>
            <li className='flex items-center gap-3'>
              <img className='w-7' src="/assets/svgs/about.svg" alt="" />
              About Us</li>
          </Link>
        </ul>
      </div>

    </>
  )
}

export default Navbar