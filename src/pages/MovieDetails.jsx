import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails, getMovieCredits } from "../utils/api";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);

  useEffect(() => {
    getMovieDetails(id).then(setMovie);
    getMovieCredits(id).then(data => {
      setCast(data.cast.slice(0, 8)); // top 8 actors
    });
  }, [id]);

  const toggleFavorite = () => {
    let favs = JSON.parse(localStorage.getItem("favorites")) || [];

    favs.find(m => m.id === movie.id)
      ? favs = favs.filter(m => m.id !== movie.id)
      : favs.push(movie);

    localStorage.setItem("favorites", JSON.stringify(favs));
    alert("Favorites updated");
  };

  if (!movie) return <p className="spinner">Loading...</p>;

  return (
    <div className="details-page">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />

      <div>
        <h1>{movie.title}</h1>
        <p>{movie.overview}</p>

        <p><b>Genres:</b> {movie.genres.map(g => g.name).join(", ")}</p>
        <p><b>Runtime:</b> {movie.runtime} mins</p>
        <p><b>Rating:</b> ⭐ {movie.vote_average}</p>

        <button onClick={toggleFavorite}>
          Add / Remove Favorite
        </button>

        {/* ACTORS SECTION */}
        <h2 style={{ marginTop: "30px" }}>Actors</h2>

        <div className="actors">
          {cast.map(actor => (
            <div key={actor.id} className="actor-card">
              <img
                src={
                  actor.profile_path
                    ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                    : "/no-avatar.png"
                }
                alt={actor.name}
              />
              <p>{actor.name}</p>
              <span>{actor.character}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;

