import axios from "axios";
import type { Movie } from "../types/movie";

const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    Authorization: `Bearer ${TOKEN}`,
  },
});

// популярные фильмы
export const getTrendingMovies = async (): Promise<Movie[]> => {
  const response = await api.get("/trending/movie/day");
  return response.data.results;
};

// поиск фильмов
export const searchMovies = async (query: string): Promise<Movie[]> => {
  const response = await api.get("/search/movie", {
    params: {
      query: query,
    },
  });

  return response.data.results;
};


