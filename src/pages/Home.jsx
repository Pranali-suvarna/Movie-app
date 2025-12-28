import { useEffect, useState } from "react";
import { searchMovies } from "../utils/api";
import MovieCard from "../components/MovieCard";
import LoadingSpinner from "../components/Loadingspinner";

function Home() {
  const [query, setQuery] = useState("avengers");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    searchMovies(query, page).then(data => {
      setMovies(page === 1 ? data.results : [...movies, ...data.results]);
      setLoading(false);
    });
  }, [query, page]);

  return (
    <div className="container">
      <input
        className="search-bar"
        placeholder="Search movies..."
        onChange={(e) => {
          setQuery(e.target.value);
          setPage(1);
        }}
      />

      <div className="movie-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {loading && <LoadingSpinner />}

      <button className="load-more" onClick={() => setPage(page + 1)}>
        Load More
      </button>
    </div>
  );
}

export default Home;
