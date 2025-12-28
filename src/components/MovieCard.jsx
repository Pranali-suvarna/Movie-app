

import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
  <Link to={`/movie/${movie.id}`} className="movie-card">
    <img
      src={
        movie.poster_path
          ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
          : "/no-image.png"
      }
      alt={movie.title}
    />
    <h4>{movie.title}</h4>
    <p>{movie.release_date?.slice(0, 4)}</p>
    <span>⭐ {movie.vote_average}</span>
  </Link>
);

}

export default MovieCard;
