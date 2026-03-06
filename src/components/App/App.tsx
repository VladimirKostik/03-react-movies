import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { getTrendingMovies, searchMovies } from "../../services/movieService";
import type { Movie } from "../../types/movie";

import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  // загрузка популярных фильмов
  useEffect(() => {
    const fetchTrendingMovies = async () => {
      try {
        setLoading(true);
        setError(false);

        const data = await getTrendingMovies();

        setMovies(data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingMovies();
  }, []);

  // поиск фильмов
  const handleSearch = async (query: string) => {
    try {
      setLoading(true);
      setError(false);

      // очистка старого поиска
      setMovies([]);

      const data = await searchMovies(query);

      if (data.length === 0) {
        toast.error("No movies found for your request.");
        return;
      }

      setMovies(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  // открыть модалку
  const handleSelectMovie = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  // закрыть модалку
  const handleCloseModal = () => {
    setSelectedMovie(null);
  };

  return (
    <>
      <SearchBar onSubmit={handleSearch} />

      {loading && <Loader />}

      {error && <ErrorMessage />}

      {!loading && !error && movies.length > 0 && (
        <MovieGrid movies={movies} onSelect={handleSelectMovie} />
      )}

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={handleCloseModal} />
      )}
    </>
  );
}

export default App;