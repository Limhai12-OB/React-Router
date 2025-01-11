import React, { useState, useEffect } from "react";
import axios from "axios";

function MovieList() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/discover/movie?api_key=aacdbe83dedab8fc913bd72adf3fdbad"
        );
        setMovies(response.data.results);
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };

    fetchMovies();
  }, []);

  return (
    <>
      <ul className="grid lg:grid-cols-5 md:grid-cols-3 p-5 gap-5 mr-10 mt-12">
        {movies.map((movie) => (
          <li className="">
            <div className="bg-slate-600 p-3   rounded-md ">
              <img
                className="rounded-md "
                src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
                alt="Movie "
              />
              <h1 className="">{movie.title}</h1>
              <p>
                {movie.original_language} | {movie.release_date}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default MovieList;

// key={movie.id}
