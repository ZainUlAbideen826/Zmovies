async function getId() {
    const res = await fetch("https://api.themoviedb.org/3/trending/movie/day",
    {
        method: "GET",
        headers: {
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN}`,
        "Content-Type": "application/json",
        },
    })
    const data = await res.json();
    const id = data.results[0].id

    return id;
}

export default getId