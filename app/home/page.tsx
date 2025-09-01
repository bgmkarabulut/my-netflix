"use client";

import {
  useGetPopularMoviesQuery,
  useGetTrendingMoviesQuery,
  useGetTrendingSeriesQuery,
} from "@/services/moviesApi";
import React from "react";
import Navbar from "../components/Navbar/Navbar";
import Billboard from "../movies/components/Billboard";
import MovieList from "../movies/components/MovieList";
import SeriesList from "../series/components/SeriesList";
const Home = () => {
  return (
    <div className="relative bg-black">
      <Navbar />
      <Billboard />
      <div className="pb-10">
        <MovieList
          title="Trending Now Movies"
          queryHook={useGetTrendingMoviesQuery}
        />
      </div>
      <div className="pb-10">
        <MovieList
          title="Popular Movies"
          queryHook={useGetPopularMoviesQuery}
        />
      </div>
      <div className="pb-10">
        <SeriesList
          title="Trending Series"
          queryHook={useGetTrendingSeriesQuery}
        />
      </div>
    </div>
  );
};

export default Home;
