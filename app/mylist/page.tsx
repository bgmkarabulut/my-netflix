"use client";

import React from "react";
import Link from "next/link";
import { Play, Info, X } from "lucide-react";

import { useMyListStore } from "@/app/shared/store/useMyListStore";
import Navbar from "../components/Navbar/Navbar";

const MyListPage = () => {
  const myList = useMyListStore((state) => state.items);
  const removeItem = useMyListStore((state) => state.removeItem);
  return (
    <>
      <Navbar />
      <div className="relative min-h-screen bg-black text-white p-6">
        <h1 className="text-2xl font-bold mb-6 mt-15">My List</h1>

        {myList.length === 0 ? (
          <div className="text-center mt-20 text-gray-300">
            Your list is empty.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {myList.map((movie) => (
              <div
                key={movie.id}
                className="relative group cursor-pointer rounded-xl overflow-hidden"
              >
                <img
                  src={
                    movie.poster_path
                      ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
                      : "/no-poster.png"
                  }
                  alt={movie.title || movie.name}
                  className="rounded-xl shadow-md w-full h-auto group-hover:opacity-80 transition"
                />

                <div className="absolute inset-0 flex items-end justify-center opacity-0 group-hover:opacity-100 transition bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3">
                  <div className="flex space-x-3">
                    <button className="p-2 bg-white text-black rounded-full hover:scale-110 transition">
                      <Play size={18} />
                    </button>

                    <Link href={`/movie/${movie.id}`}>
                      <button className="p-2 bg-gray-800 text-white rounded-full hover:scale-110 transition">
                        <Info size={18} />
                      </button>
                    </Link>

                    <button
                      onClick={() => removeItem(movie.id)}
                      className="p-2 bg-gray-800 text-white rounded-full hover:scale-110 transition"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>

                <p className="mt-2 text-sm text-center truncate">
                  {movie.title || movie.name}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default MyListPage;
