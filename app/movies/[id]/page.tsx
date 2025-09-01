// /app/movie/[id]/page.tsx
"use client";
import React from "react";
import { useParams } from "next/navigation";

import { Star, Plus, Check } from "lucide-react"; // Import Plus and Check icons

import { Play, Info } from "lucide-react";
import Link from "next/link";

import { useMyListStore } from "@/app/shared/store/useMyListStore";
import {
  useGetMovieByIdQuery,
  useGetSimilarMoviesQuery,
} from "@/services/moviesApi";
import Navbar from "@/app/components/Navbar/Navbar";

const MovieDetailPage = () => {
  const { id } = useParams();
  const movieId = Number(id);

  const { data: movie, isLoading, error } = useGetMovieByIdQuery(id as string);
  const { data: similar, isLoading: loadingSimilar } =
    useGetSimilarMoviesQuery(movieId);

  const addItem = useMyListStore((state) => state.addItem);
  const removeItem = useMyListStore((state) => state.removeItem);
  const isInList = useMyListStore((state) => state.isInList(movieId));

  if (isLoading) return <p className="text-white">Loading...</p>;
  if (error) return <p className="text-red-500">Bir hata oluştu.</p>;
  if (!movie) return null;

  const handleListToggle = () => {
    if (isInList) {
      removeItem(movieId);
    } else {
      addItem({
        id: movieId,
        title: movie.title,
        name: movie.name,
        poster_path: movie.poster_path,
        media_type: "movie",
      });
    }
  };

  return (
    <>
      <Navbar />
      <div
        className="relative min-h-screen bg-cover bg-center "
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-70"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center md:items-start gap-10">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title || movie.name}
            className="w-[300px] rounded-2xl shadow-lg mt-10"
          />

          <div className="text-white mt-10">
            <h1 className="text-4xl font-bold mb-4">
              {movie.title || movie.name}
            </h1>

            <div className="flex items-center gap-2 mb-4">
              <Star className="text-yellow-400 fill-yellow-400" />
              <span className="text-lg">{movie.vote_average.toFixed(1)}</span>
              <span className="text-gray-400 text-sm">
                ({movie.vote_count} votes)
              </span>
            </div>

            <p className="text-gray-300 mb-2">
              Release Date: {movie.release_date || movie.first_air_date}
            </p>
            {movie.runtime && (
              <p className="text-gray-300 mb-4">
                Duration: {movie.runtime} min
              </p>
            )}

            <p className="text-lg leading-relaxed text-gray-200 mb-6">
              {movie.overview}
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
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
          <h2 className="text-2xl font-bold text-white mb-6">Similar Movies</h2>

          {loadingSimilar ? (
            <p className="text-gray-400">Loading similar movies...</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {similar?.results
                ?.slice(0, 5)
                .map(
                  (sim: {
                    id: number;
                    title?: string;
                    name?: string;
                    poster_path: string | null;
                  }) => (
                    <div key={sim.id} className="relative cursor-pointer group">
                      <img
                        src={`https://image.tmdb.org/t/p/w300${sim.poster_path}`}
                        alt={sim.title || sim.name}
                        className="rounded-xl shadow-md w-full h-auto"
                      />

                      <div className="absolute bottom-0 left-0 right-0 bg-black/70 opacity-0 group-hover:opacity-100 transition p-2 flex items-center justify-center gap-4 rounded-b-xl">
                        <Link href={`/movies/${sim.id}`}>
                          <button className="p-2 bg-white text-black rounded-full hover:scale-110 transition">
                            <Play size={18} />
                          </button>
                        </Link>

                        <Link href={`/movies/${sim.id}`}>
                          <button className="p-2 bg-gray-800 text-white rounded-full hover:scale-110 transition">
                            <Info size={18} />
                          </button>
                        </Link>
                      </div>

                      <p className="mt-2 text-sm text-white text-center truncate">
                        {sim.title || sim.name}
                      </p>
                    </div>
                  )
                )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MovieDetailPage;
