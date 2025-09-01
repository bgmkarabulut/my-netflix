"use client";
import React from "react";
import { useParams } from "next/navigation";

import { Star, Plus, Check } from "lucide-react";

import { Play, Info } from "lucide-react";
import Link from "next/link";

import {
  useGetSeriesByIdQuery,
  useGetSimilarSeriesQuery,
} from "@/services/moviesApi";
import { useMyListStore } from "@/app/shared/store/useMyListStore";
import Navbar from "@/app/components/Navbar/Navbar";

const SeriesDetailPage = () => {
  const { id } = useParams();
  const { data: series, isLoading } = useGetSeriesByIdQuery(id as string);
  const { data: similar } = useGetSimilarSeriesQuery(id as string);
  const movieId = Number(id); // Ensure id is a number for API calls
  const addItem = useMyListStore((state) => state.addItem);
  const removeItem = useMyListStore((state) => state.removeItem);
  const isInList = useMyListStore((state) => state.isInList(movieId));

  if (isLoading || !series)
    return <div className="text-white p-6">Loading...</div>;
  const handleListToggle = () => {
    if (isInList) {
      removeItem(movieId);
    } else {
      addItem({
        id: movieId,
        title: series.title,
        name: series.name,
        poster_path: series.poster_path,
        media_type: "series", // Assuming this is always a movie for this page
      });
    }
  };
  return (
    <div>
      <Navbar />
      <div
        className="relative min-h-screen bg-cover bg-center"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${series.backdrop_path})`,
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-70"></div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row gap-10 items-start">
          <img
            src={`https://image.tmdb.org/t/p/w500${series.poster_path}`}
            alt={series.name}
            className="w-[300px] rounded-2xl shadow-lg mt-10"
          />
          <div className="text-white mt-10">
            <h1 className="text-4xl font-bold mb-4">{series.name}</h1>
            <div className="flex items-center gap-2 mb-4">
              <Star className="text-yellow-400 fill-yellow-400" />
              <span className="text-lg">{series.vote_average?.toFixed(1)}</span>
              <span className="text-gray-400 text-sm">
                ({series.vote_count} votes)
              </span>
            </div>
            <p className="text-gray-300 mb-4">
              First Air Date: {series.first_air_date}
            </p>
            <p className="text-lg leading-relaxed text-gray-200 mb-6">
              {series.overview}
            </p>
            <div className="flex gap-4">
              <button className="bg-red-600 hover:bg-red-700 transition px-6 py-3 rounded-xl font-semibold shadow-lg">
                <Play size={18} className="inline-block mr-2" />
                Watch Now
              </button>
              <button
                onClick={handleListToggle}
                className={`transition px-6 py-3 rounded-xl font-semibold shadow-lg flex items-center gap-2
                                ${
                                  isInList
                                    ? "bg-red-600 hover:bg-red-700"
                                    : "bg-gray-700 hover:bg-gray-600"
                                }
                              `}
              >
                {isInList ? (
                  <>
                    <Check size={18} />
                    <span>Added to List</span>
                  </>
                ) : (
                  <>
                    <Plus size={18} />
                    <span>Add to List</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-12">
          <h2 className="text-2xl text-white font-bold mb-6">Similar Series</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {similar?.results
              ?.slice(0, 5)
              .map(
                (sim: {
                  id: number;
                  name?: string;
                  poster_path: string | null;
                }) => (
                  <div
                    key={sim.id}
                    className="relative group cursor-pointer rounded-xl overflow-hidden"
                  >
                    <img
                      src={
                        sim.poster_path
                          ? `https://image.tmdb.org/t/p/w300${sim.poster_path}`
                          : "/no-poster.png"
                      }
                      alt={sim.name}
                      className="rounded-xl shadow-md w-full h-auto group-hover:opacity-80 transition"
                    />
                    <div className="absolute inset-0 flex items-end justify-center opacity-0 group-hover:opacity-100 transition bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3">
                      <div className="flex space-x-3">
                        <button className="p-2 bg-white text-black rounded-full hover:scale-110 transition">
                          <Play size={18} />
                        </button>
                        <Link href={`/series/${sim.id}`}>
                          <button className="p-2 bg-gray-800 text-white rounded-full hover:scale-110 transition">
                            <Info size={18} />
                          </button>
                        </Link>
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-center text-white truncate">
                      {sim.name}
                    </p>
                  </div>
                )
              )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeriesDetailPage;
