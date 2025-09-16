    import React, { useEffect } from "react";
    import { MovieCard } from "../components/MovieCard";
    import TopMovie from "../components/TopMovie";
    import { useDispatch, useSelector } from "react-redux";
    import { fetchMovies } from "../Redux/Reducers/GetData";

    export const Home = () => {
        const theme = useSelector((state) => state.theme.theme);
    const dispatch = useDispatch();
    const { data: movies, isLoading } = useSelector((state) => state.movies);

    const genres = [
        { id: 35, name: "Comedy" },
        { id: 28, name: "Action" },
        { id: 18, name: "Drama" },
    ];

    useEffect(() => {
        genres.forEach((genre) => {
        dispatch(fetchMovies(genre.id)); 
        });
    }, [dispatch]);

    if (isLoading) return <p>Loading .........</p>;

    return (
        <div
        style={{
            backgroundColor: theme === "dark" ? "#030A1B" : "white",
            minHeight: "100vh",
            fontFamily: "Arial, sans-serif",
        }}
        >
        <TopMovie />
        {genres.map((genre) => (
            <section key={genre.id} style={{ marginBottom: "50px" }}>
            <h1
                style={{
                color: theme === "dark" ? "white" : "#030A1B",
                textAlign: "start",
                marginBottom: "30px",
                fontSize: "32px",
                letterSpacing: "1px",
                paddingLeft: "40px",
                }}
            >
                Popular {genre.name} Movies
            </h1>

            <div
                style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                gap: "25px",
                justifyItems: "center",
                }}
            >
                {movies[genre.id]?.slice(0, 8).map((movie) => (
                <MovieCard
                    key={movie.id}
                    id={movie.id}
                    title={movie.title}
                    poster_path={movie.poster_path}
                />
                ))}
            </div>
            </section>
        ))}
        </div>
    );
    };
