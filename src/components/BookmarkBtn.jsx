import { useState, useEffect } from 'react'
import {
  addBookmark,
  removeBookmark,
  isBookmarked
} from '../functions/bookmarks'
import { useDispatch } from "react-redux"
import { increment, decrement } from "../redux/WatchlistSlice"

function BookmarkBtn({ movie }) {
  const dispatch = useDispatch()
  const [bookmarked, setBookmarked] = useState(false)

  useEffect(() => {
    if (movie?.id) {
      setBookmarked(isBookmarked(movie.id))
    }
  }, [movie])

  const handleBookmark = () => {
    if (bookmarked) {
      removeBookmark(movie.id)
      dispatch(decrement())
    } else {
      addBookmark(movie)
      dispatch(increment())
    }
    setBookmarked(!bookmarked)
  }

  return (
    <button
      onClick={handleBookmark}
      className={`
        flex items-center justify-center gap-2
        px-6 py-3 rounded-xl
        font-semibold
        transition
        outline-2
      `}
    >
      {bookmarked ? (
        <img
          className='w-7'
          src="/assets/svgs/bookmarked.svg"
        />
      ) : (
        <img
          className='w-7'
          src="/assets/svgs/Notbookmark.svg"
        />
      )}

      <span>
        {bookmarked ? "Remove from Watchlist" : "Add to Watchlist"}
      </span>
    </button>
  )
}

export default BookmarkBtn
