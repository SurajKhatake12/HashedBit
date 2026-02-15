import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import movies from "./moviesData";

function MovieDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) {
    return <h2>Movie not found</h2>;
  }

  return (
    <div className="container">
      <h1>{movie.title}</h1>

      <img src={movie.imageUrl} alt={movie.title} />


      <p>{movie.description}</p>

      <button onClick={() => navigate(`/book/${movie.id}`)}>
        Book Seat
      </button>
    </div>
  );
}

export default MovieDetailsPage;
