"use client";
import React from "react";

import { useGetAllSeriesQuery } from "@/services/moviesApi";
import Navbar from "../components/Navbar/Navbar";
import SeriesCard from "./components/SeriesCard";
interface SeriesItem {
  id: number;
  name?: string;
  poster_path: string | null;
  backdrop_path?: string;
}

const SeriesPage = () => {
  const { data, error, isLoading } = useGetAllSeriesQuery();

  if (isLoading) {
    return <div className="text-white">Loading...</div>;
  }
  if (error) {
    return <div className="text-red-500">Failed to load series</div>;
  }

  return (
    <div>
      <Navbar />
      <div className="p-6 bg-zinc-900 min-h-screen">
        <h1 className="text-2xl font-bold mb-6 text-white mt-10">All Series</h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {data?.results?.map((series: SeriesItem) => (
            <SeriesCard key={series.id} series={series} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SeriesPage;
