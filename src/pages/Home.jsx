import { LandingMovie, ProductionCompanies, MovieList, Footer } from '../components/index'

function Home() {
  return (
    <>
      <div>
        <LandingMovie />
        <div className='flex justify-center'>
          <ProductionCompanies />
        </div>
        <div className='flex items-center justify-center shrink-0'>
          <MovieList
            header="Trending Movies"
            query="https://api.themoviedb.org/3/movie/popular?language=en-US&page=1" />
        </div>

        <div className='flex items-center justify-center shrink-0'>
          <MovieList
            header="Top Rated Movies"
            query="https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1"
          />
        </div>

        <div className='flex items-center justify-center shrink-0'>
          <MovieList
            header="90s Classics"
            query="https://api.themoviedb.org/3/discover/movie?primary_release_date.gte=1990-01-01&primary_release_date.lte=1999-12-31"
          />
        </div>

        <div className='flex items-center justify-center shrink-0'>
          <MovieList
            header="Action Movies"
            query="https://api.themoviedb.org/3/discover/movie?with_genres=28"
          />
        </div>

        <div className='flex items-center justify-center shrink-0'>
          <MovieList
            header="Comedy Movies"
            query="https://api.themoviedb.org/3/discover/movie?with_genres=35"
          />
        </div>

        <div className='flex items-center justify-center shrink-0'>
          <MovieList
            header="Horror Movies"
            query="https://api.themoviedb.org/3/discover/movie?with_genres=27"
          />
        </div>

        <div className='flex items-center justify-center shrink-0'>
          <MovieList
            header="Romance Movies"
            query="https://api.themoviedb.org/3/discover/movie?with_genres=10749"
          />
        </div>


        <div className='flex items-center justify-center shrink-0'>
          <MovieList
            header="Upcoming Movies"
            query="https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1"
          />
        </div>

        <Footer />
      </div>
    </>
  )
}

export default Home
