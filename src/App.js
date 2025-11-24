import { useState } from "react";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";

function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);

  const API_KEY = "f7237299"; 

  const fetchMovies = async () => {
    if (!search.trim()) return;

    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}`
    );
    const data = await res.json();

    if (data.Search) {
      setMovies(data.Search);
    } else {
      setMovies([]);
    }
  };

  return (
    <div className="App">
      <h1>Buscador de Películas 🎬</h1>
      <SearchBar search={search} setSearch={setSearch} onSearch={fetchMovies} />
      <MovieList movies={movies} />
    </div>
  );
}

export default App;
