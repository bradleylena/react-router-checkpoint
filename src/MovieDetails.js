import React from "react";
import { useParams, Link } from "react-router-dom";

function MovieDetails({ movies }) {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) {
    return <h2>Movie not found</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{movie.title}</h1>
      <img src={movie.posterURL} alt={movie.title} style={{ width: "300px" }} />
      <p>{movie.description}</p>
      <div style={{ marginTop: "20px" }}>
        <iframe
          width="560"
          height="315"
          src={movie.trailer}
          title={movie.title}
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>
      <br />
      <Link to="/">⬅ Back to Home</Link>
    </div>
  );
}

export default MovieDetails;
