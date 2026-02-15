import React from "react";
import { useNavigate } from "react-router-dom";
import movies from "./moviesData.jsx";

function MovieListPage() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>Movie List</h1>

      <div className="movie-grid">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="movie-card"
            onClick={() => navigate(`/movie/${movie.id}`)}
          >
            <img src={movie.imageUrl} alt={movie.title} />

            <h3>{movie.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieListPage;
