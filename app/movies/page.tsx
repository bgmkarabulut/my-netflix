"use client";
import { useGetAllMoviesQuery } from "@/services/moviesApi";
import React from "react";
import Navbar from "../components/Navbar/Navbar";
import MovieCard from "./components/MovieCard";

const AllMoviesPage = () => {
  const { data, error, isLoading } = useGetAllMoviesQuery();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-white">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen text-red-500">
        Failed to load movies.
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="relative min-h-screen bg-zinc-900 text-white p-6">
        <h1 className="text-2xl font-bold mb-6 mt-10">All Movies</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {data?.results?.map(
            (movie: {
              id: number;
              title?: string;
              name?: string;
              poster_path: string | null;
              backdrop_path?: string;
              media_type?: string;
            }) =>
              movie.poster_path && <MovieCard key={movie.id} movie={movie} />
          )}
        </div>
      </div>
    </div>
  );
};

export default AllMoviesPage;
