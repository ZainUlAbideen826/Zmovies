import { useState, useEffect } from 'react'
import { getTrailer } from '../functions/Getmovies'

function TrailerBtn({ id }) {
  const [link, setLink] = useState('')

  useEffect(() => {
    if (!id) return

    async function trailer() {
      const url = await getTrailer(id)
      setLink(url)
    }

    trailer()
  }, [id])

  const handleClick = () => {
    if (link) {
      window.open(link)
    }
  }

  return (
    <button
      onClick={handleClick}
      className="
        flex items-center justify-center gap-2
        px-6 py-3 rounded-xl
        bg-gray-700 hover:bg-gray-600
        font-semibold
        transition
      "
    >
      <img
        className="w-7"
        src="/assets/svgs/play02.svg"
        alt=""
      />
      <span>Watch Trailer</span>
    </button>
  )
}

export default TrailerBtn
