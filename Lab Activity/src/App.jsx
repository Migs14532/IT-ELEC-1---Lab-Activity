import { useState, useEffect } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import Footer from "./components/Footer";

const API_KEY = "3ae4907c";

function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("Avengers");

  const fetchMovies = async (query) => {
    const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`);
    const data = await response.json();
    if (data.Search) {
      setMovies(data.Search);
    } else {
      setMovies([]);
    }
  };

  useEffect(() => {
    fetchMovies("Avengers");
  }, []);

  const openTrailer = (movieTitle) => {
    const youtubeSearchUrl = `https://ww4.fmovies.co/home/=${encodeURIComponent(
      movieTitle + " trailer"
    )}`;
    window.open(youtubeSearchUrl, "_blank");
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 text-gray-800">
      <Header />
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onSearch={() => fetchMovies(searchTerm)}
      />
      <MovieList movies={movies} onSelectMovie={openTrailer} />
      <Footer />
    </div>
  );
}

export default App;
