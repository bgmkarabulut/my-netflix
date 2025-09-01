import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;

export const moviesApi = createApi({
  reducerPath: "moviesApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://api.themoviedb.org/3" }),
  endpoints: (builder) => ({
    getPopularMovies: builder.query<any, void>({
      query: () => `/movie/popular?api_key=${API_KEY}&language=en-US&page=1`,
    }),

    getTrendingMovies: builder.query<any, void>({
      query: () => `/trending/movie/week?api_key=${API_KEY}&language=en-US`,
    }),
    getAllMovies: builder.query<any, void>({
      query: () => `/discover/movie?api_key=${API_KEY}&language=en-US`,
    }),
    getMovieById: builder.query<any, string>({
      query: (id) => `/movie/${id}?api_key=${API_KEY}&language=en-US`,
    }),

    getSimilarMovies: builder.query<any, number>({
      query: (id) =>
        `/movie/${id}/similar?api_key=${API_KEY}&language=en-US&page=1`,
    }),

    getTrendingSeries: builder.query<any, void>({
      query: () => `/trending/tv/week?api_key=${API_KEY}&language=en-US`,
    }),
    getAllSeries: builder.query<any, void>({
      query: () => `/discover/tv?api_key=${API_KEY}&language=en-US`,
    }),
    getSeriesById: builder.query<any, string>({
      query: (id) => `/tv/${id}?api_key=${API_KEY}&language=en-US`,
    }),
    getSimilarSeries: builder.query<any, string>({
      query: (id) =>
        `/tv/${id}/similar?api_key=${API_KEY}&language=en-US&page=1`,
    }),
  }),
});

export const {
  useGetPopularMoviesQuery,
  useGetTrendingMoviesQuery,
  useGetMovieByIdQuery,
  useGetTrendingSeriesQuery,
  useGetAllMoviesQuery,
  useGetSimilarMoviesQuery,
  useGetAllSeriesQuery,
  useGetSeriesByIdQuery,
  useGetSimilarSeriesQuery,
} = moviesApi;
