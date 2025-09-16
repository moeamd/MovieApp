import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { addFavorite, removeFavorite } from "../Redux/Reducers/FavoritesReducer";


export const MovieCard = ({ id, title, poster_path }) => {
  const imgPath = "https://image.tmdb.org/t/p/w500";
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.theme);
  const favorites = useSelector((state) => state.favorites.favorites);

  const movie = { id, title, poster_path };
  const isFavorite = favorites.some((fav) => fav.id === id);

  const handleFavoriteClick = (e) => {
    e.preventDefault();

    let saved = JSON.parse(localStorage.getItem("ids") || "[]");

    if (isFavorite) {
      dispatch(removeFavorite(id));
      saved = saved.filter((movieId) => movieId !== id);
    } else {
      dispatch(addFavorite(movie));
      if (!saved.includes(id)) {
        saved.push(id);
      }
    }

    localStorage.setItem("ids", JSON.stringify(saved));
  };

  return (
    <Link
      to={`/movie/${id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "280px",
          borderRadius: "16px",
          overflow: "hidden",
          backgroundColor: "#2c2f66",
          boxShadow: "0 6px 15px rgba(0,0,0,0.3)",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          cursor: "pointer",
          position: "relative",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-8px)";
          e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.5)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.3)";
        }}
      >
        {/* زر المفضلة */}
        <div
          style={{
            position: "absolute",
            width: "70px",
            height: "70px",
            top: "-20px",
            left: "-20px",
            backgroundColor: "transparent",
            backdropFilter: "blur(4px)",
            border: `10px solid ${theme === "dark" ? "#030A1B" : "white"}`,
            borderRadius: "10px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            cursor: "pointer",
          }}
          onClick={handleFavoriteClick}
        >
          <i
            className={`fa-solid ${isFavorite ? "fa-check" : "fa-plus"}`}
            style={{ color: "white", fontSize: "40px" }}
          ></i>
        </div>

        {/* صورة الفيلم */}
        <img
          src={imgPath + poster_path}
          alt={title}
          style={{
            width: "100%",
            height: "360px",
            objectFit: "cover",
          }}
        />
      </div>
    </Link>
  );
};
