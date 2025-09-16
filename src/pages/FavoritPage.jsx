import axios from "axios";
import React, { useEffect, useState } from "react";
import { MovieCard } from "../components/MovieCard";

export const FavoritPage = () => {
  const [movies, setMovies] = useState([]);

  let saved = JSON.parse(localStorage.getItem("ids") || "[]");

  useEffect(() => {
    if (saved.length > 0) {
      Promise.all(
        saved.map((id) =>
          axios.get(
            `https://api.themoviedb.org/3/movie/${id}?api_key=32953536f457d5010a0a983a0aa023e9&append_to_response=videos,credits`
          )
        )
      )
        .then((res) => {
          setMovies(res.map((r) => r.data));
        })
        .catch((err) => {
          console.error(err);
        });
    }
  }, [saved]);

  const clearAll = () => {
    localStorage.removeItem("ids");
    setMovies([]);
  };

  return (
    <div
      style={{
        position:'relative',
        top:'140px',
        minHeight: "100vh",
        paddingTop: "180px",
        padding: "20px",
        textAlign: "center",
        // background: "linear-gradient(135deg, #030A1B, #101B3C)",
        color: "#fff",
      }}
    >
      <div
        style={{
          margin: "0 auto 30px",
          padding: "15px 25px",
          background: "#141E3D",
          borderRadius: "12px",
          display: "inline-block",
          boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
          fontSize: "18px",
          fontWeight: "bold",
        }}
      >
        Favorites Count: {movies.length}
      </div>

      {movies.length > 0 && (
        <button
          onClick={clearAll}
          style={{
            marginBottom: "40px",
            padding: "12px 28px",
            background: "crimson",
            color: "white",
            border: "none",
            borderRadius: "25px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => (e.currentTarget.style.background = "#e63946")}
          onMouseOut={(e) => (e.currentTarget.style.background = "crimson")}
        >
          Clear All 🗑
        </button>
      )}

      {movies.length === 0 ? (
        <h2 style={{ color: "#bbb", marginTop: "40px" }}>
          No favorite movies yet 🎬
        </h2>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "25px",
            justifyContent: "center",
          }}
        >
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              id={movie.id}
              title={movie.title}
              poster_path={movie.poster_path}
            />
          ))}
        </div>
      )}
    </div>
  );
};
