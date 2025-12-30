
async function fetchNetflixMovies() {

    // SEARCH CMOPANY MVIES BY ID
    // const res = await fetch(
    //     'https://api.themoviedb.org/3/discover/movie?with_companies=3166&api_key=e6add2e9702c4470436af1aea772d9e9'
    // );
    // const data = await res.json();
    // console.log(data)

    // // SEARCH COMPANY BY NAME
    // const resxx = await fetch(
    //     `https://api.themoviedb.org/3/search/company?query=pixar`,
    //     {
    //         headers: {
    //             Authorization: `Bearer ${import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN}`,
    //             "Content-Type": "application/json",
    //         },
    //     }
    // );

    // const dataxx = await resxx.json();
    // console.log(dataxx.results);
    // // GET MOVIE DATA
    const res1 = await fetch(`https://api.themoviedb.org/3/movie/1196067/credits`,
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN}`,
                "Content-Type": "application/json",
            },
        })
    const data1 = await res1.json();
    console.log(data1)

    // // SEARCH MOVIE BY NAME
    // const url = `https://api.themoviedb.org/3/search/movie?api_key=e6add2e9702c4470436af1aea772d9e9&query=${encodeURIComponent("Skyscraper")}`;

    // try {
    //     const res = await fetch(url);
    //     const data = await res.json();

    //     if (data.results && data.results.length > 0) {
    //         console.log(`Found ${data.results.length} results for The Matrix:`);
    //         data.results.forEach(movie => {
    //             console.log(movie);
    //         });
    //     } else {
    //         console.log(`No results found for "${movieName}"`);
    //     }
    // } catch (err) {
    //     console.error("Error fetching movie:", err);
    // }
}


export default fetchNetflixMovies