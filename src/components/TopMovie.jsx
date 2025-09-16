import axios from 'axios'
import React, { useEffect, useState } from 'react'

const TopMovie = () => {
  const [movies, setMovies] = useState([])
let randomNum = Math.floor(Math.random() * 11);

  useEffect(() => {
    axios
      .get(
        'https://api.themoviedb.org/3/trending/movie/day?api_key=32953536f457d5010a0a983a0aa023e9'
      )
      .then((res) => setMovies(res.data.results))
      .catch((err) => console.log(err))
  }, [])

  console.log(movies);
  
  const imageBase = 'https://image.tmdb.org/t/p/original'

  return (
    <div>
      {movies.slice(randomNum, randomNum + 1).map((movie) => (
        <div
          key={movie.id}
          style={{
            height: '70vh',
            width: '100%',
            backgroundImage: `url(${imageBase + movie.backdrop_path})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            position: 'relative',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'rgba(0,0,0,0.5)',
            }}
          ></div>

          {/* المحتوى */}
          <div style={{ position: 'relative', maxWidth: '600px',left:'150px' }}>
            <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>
              {movie.title}
            </h1>
            <p style={{ fontSize: '18px', lineHeight: '1.6' }}>
              {movie.overview}
            </p>
            <p style={{ marginTop: '20px' ,fontSize:"20px"}}>⭐ {movie.vote_average}</p>
            <p style={{ marginTop: '20px' ,fontSize:"20px"}}> {movie.release_date}</p>
            <p style={{ marginTop: '20px' ,fontSize:"20px"}}> {movie.runtime}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default TopMovie
