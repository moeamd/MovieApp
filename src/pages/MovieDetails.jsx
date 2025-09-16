import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useSelector } from "react-redux";

export const MovieDetails = () => {
  const myTheme = useSelector((state) => state.theme.theme);
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);

  const posterPath = "https://image.tmdb.org/t/p/w500/";
  const backdropPath = "https://image.tmdb.org/t/p/w1280/";

  useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/movie/${id}?api_key=32953536f457d5010a0a983a0aa023e9&append_to_response=videos,credits`
      )
      .then((res) => {
        setMovie(res.data);
        const videos = res.data.videos.results;
        const trailer = videos.find(
          (vid) => vid.type === "Trailer" && vid.site === "YouTube"
        );
        if (trailer) setTrailerKey(trailer.key);
      })
      .catch((e) => console.log(e));
  }, [id]);

  if (!movie) {
    return <p style={{ color: "white", textAlign: "center" }}>Loading...</p>;
  }

  return (
    <main style={{ background:myTheme =='dark' ? '#030A1B' : 'white', minHeight: "100vh", color: "#fff" }}>

      <div
        style={{
          position: "relative",
          width: "100%",
          height: "70vh",
          overflow: "hidden",
          display: "flex",
          justifyContent: "center",

        }}
      >
        {movie.backdrop_path ? (
          <img
            src={backdropPath + movie.backdrop_path}
            alt={movie.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "#22254b",
            }}
          ></div>
        )}

        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.3) 40%, #22254b 100%)",
          }}
        ></div>
      </div>

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "30px 20px",
          display: "flex",
          flexDirection: "row",
          gap: "30px",
          marginTop: "-150px",
          position: "relative",
          zIndex: 2,
        }}
      >

        <div style={{ flex: "1", minWidth: "280px" }}>
          {movie.poster_path ? (
            <img
              src={posterPath + movie.poster_path}
              alt={movie.title}
              style={{
                width: "100%",
                borderRadius: "16px",
                boxShadow: "0 15px 35px rgba(0,0,0,0.8)",
              }}
            />
          ) : (
            <div
              style={{
                width: "100%",
                height: "400px",
                background: "#444",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#aaa",
                fontStyle: "italic",
              }}
            >
              No Image
            </div>
          )}
        </div>


        <div style={{ flex: "2" ,color:myTheme =='dark' ? 'white' : '#030A1B', marginTop:'100px',marginLeft:'40px'}}>
          <h1 style={{ fontSize: "40px", marginBottom: "10px" }}>
            {movie.title}
          </h1>
          <p style={{ fontSize: "18px", marginBottom: "20px" }}>
            {movie.tagline}
          </p>


          <div style={{ marginBottom: "20px" }}>
            <span style={{ fontSize: "22px" }}>
              ⭐ {movie.vote_average.toFixed(1)}
            </span>
            <span style={{ marginLeft: "15px" }}>
              {movie.vote_count} votes
            </span>
          </div>


          <p style={{ marginBottom: "10px"}}>
            📅 Release Date: {movie.release_date}
          </p>
          <p style={{ marginBottom: "20px"}}>
            ⏱ Runtime: {movie.runtime} min
          </p>


          <div style={{ margin: "15px 0" }}>
            {movie.genres.map((g) => (
              <span
                key={g.id}
                style={{
                  marginRight: "10px",
                  padding: "5px 12px",
                  background: "#333",
                  borderRadius: "12px",
                  fontSize: "14px",
                  color:'white',
                }}
              >
                {g.name}
              </span>
            ))}
          </div>


          <p style={{ lineHeight: "1.8",color:myTheme =='dark' ? 'white' : '#030A1B' }}>{movie.overview}</p>


          {trailerKey && (
            <button
              onClick={() => setShowTrailer(true)}
              style={{
                marginTop: "20px",
                padding: "12px 24px",
                background: "#e50914",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              ▶ Watch Trailer 
            </button>
          )}
        </div>
      </div>

      {/* Top Cast */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "40px auto",
          padding: "0 20px",
          
        }}
      >
        <h2 style={{ marginBottom: "15px" }}>Top Cast</h2>
        <div
          style={{
            display: "flex",
            gap: "50px",
            overflowX: "auto",
            paddingBottom: "10px",
            flexWrap:'wrap'
          }}
        >
          {movie.credits.cast.slice(0, 7).map((actor) => (
            <div key={actor.id} style={{ textAlign: "center", minWidth: "120px" }}>
              <img
                src={
                  actor.profile_path
                    ? `https://image.tmdb.org/t/p/w200/${actor.profile_path}`
                    : "https://via.placeholder.com/200x300?text=No+Image"
                }
                alt={actor.name}
                style={{ width: "160px",height:'160px',borderRadius:"50%" }}
              />
              <p style={{ fontSize: "14px", marginTop: "5px" }}>{actor.name}</p>
              <p style={{ fontSize: "12px", color: "#aaa" }}>
                {actor.character}
              </p>
            </div>
          ))}
        </div>
      </div>


{showTrailer && (
  <div
    style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.85)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 9999,
    }}
    onClick={() => setShowTrailer(false)}
  >
    <div
      style={{ width: "80%", maxWidth: "900px", position: "relative" }}
      onClick={(e) => e.stopPropagation()} 
    >
      <iframe
        src={`https://www.youtube.com/embed/${trailerKey}`}
        width="100%"
        height="500"
        title="Movie Trailer"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        style={{
          borderRadius: "12px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.7)",
        }}
      ></iframe>
    </div>
  </div>
)}

      {/* Responsive */}
      <style>
        {`
          @media (max-width: 900px) {
            main > div:nth-child(2) {
              flex-direction: column;
              align-items: center;
              margin-top: -50px !important;
            }
          }
        `}
      </style>
    </main>
  );
};
