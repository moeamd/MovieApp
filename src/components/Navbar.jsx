import React from "react";
import "../App.css";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { changeTheme } from "../Redux/Reducers/DarkAndLight";

export const Navbar = () => {
  const theme = useSelector((state) => state.theme.theme);
  const dispatch = useDispatch();
  const location = useLocation();

const changeCurrentTheme = () => {
  dispatch(changeTheme(theme === "dark" ? "light" : "dark"));
};


  const linkStyle = {
    textDecoration: "none",
    transition: "0.3s",
    color: theme === "dark" ? "white" : "#030A1B",
  };

  const activeLink = {
    color: "#228EE5",
    fontWeight: "bold",
  };

  return (
    <div
    style={{
      width: "75%",
      maxWidth: "1100px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      color: theme === "dark" ? "white" : "#030A1B",
      borderRadius: "40px",
      background: "rgba(0, 0, 0, 0.45)",
      backdropFilter: "blur(10px)",
      zIndex: "1000",
      position: "sticky",
      top: "20px",
      left: "50%",
      transform: "translateX(-37%)",
      padding: "14px 35px",
      boxShadow: "0 6px 20px rgba(0,0,0,0.5)",
      margin: "0 auto",
      transition: "all 0.3s ease",
    }}
      className="navbar"
    >
      <ul
        style={{
          display: "flex",
          gap: "40px",
          listStyle: "none",
          fontSize: "18px",
        }}
      >
        <li>
          <Link
            to="/"
            style={{
              ...linkStyle,
              ...(location.pathname === "/" ? activeLink : {}),
            }}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/movies"
            style={{
              ...linkStyle,
              ...(location.pathname === "/movies" ? activeLink : {}),
            }}
          >
            Movies
          </Link>
        </li>
        <li>
          <Link
            to="/series"
            style={{
              ...linkStyle,
              ...(location.pathname === "/series" ? activeLink : {}),
            }}
          >
            Series
          </Link>
        </li>
        <li>
          <Link
            to="/collection"
            style={{
              ...linkStyle,
              ...(location.pathname === "/collection" ? activeLink : {}),
            }}
          >
            Collection
          </Link>
        </li>
        <li>
          <Link
            to="/faq"
            style={{
              ...linkStyle,
              ...(location.pathname === "/faq" ? activeLink : {}),
            }}
          >
            FAQ
          </Link>
        </li>
      </ul>

      <div
        style={{
          display: "flex",
          gap: "25px",
          fontSize: "20px",
        }}
      >
        <i
          className="fa-solid fa-magnifying-glass"
          style={{ cursor: "pointer", transition: "0.3s" }}
        ></i>
        <i
          className="fa-solid fa-bell"
          style={{ cursor: "pointer", transition: "0.3s" }}
        ></i>
        <i
          className="fa-solid fa-user"
          style={{ cursor: "pointer", transition: "0.3s" }}
        ></i>
        <i
          onClick={changeCurrentTheme}
          className="fa-solid fa-moon"
          style={{ cursor: "pointer", transition: "0.3s" }}
        ></i>
        <Link to="/favorit">
          <i
            className="fa-solid fa-heart"
            style={{
              cursor: "pointer",
              color: "red",
              transition: "0.3s",
            }}
          ></i>
        </Link>
      </div>
    </div>
  );
};
