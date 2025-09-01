"use client";
import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import MovieCard from "./MovieCard";

interface MovieListProps {
  title: string;
  queryHook: () => any;
  maxItems?: number; // homepage için kaç film gösterilecek
  cardWidth?: string; // kart genişliği
}

const MovieList: React.FC<MovieListProps> = ({
  title,
  queryHook,
  maxItems,
  cardWidth,
}) => {
  const { data, error, isLoading } = queryHook();
  const rowRef = useRef<HTMLDivElement>(null);

  if (isLoading) return <p className="text-white p-4">Loading...</p>;
  if (error) return <p className="text-red-500 p-4">Failed to load movies.</p>;

  const movies = data?.results?.slice(0, maxItems || data.results.length) || [];

  const handleScroll = (direction: "left" | "right") => {
    if (rowRef.current) {
      const scrollAmount = rowRef.current.clientWidth;
      if (direction === "left") {
        rowRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        rowRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  return (
    <div className="px-4 md:px-12 mt-4 space-y-4">
      <p className="text-white text-xl md:text-2xl lg:text-3xl font-semibold mb-2">
        {title}
      </p>
      <div className="flex items-center relative">
        {/* Left Scroll */}
        <button
          onClick={() => handleScroll("left")}
          className="z-10 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition absolute left-0"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Movie Cards */}
        <div
          ref={rowRef}
          className="flex overflow-x-auto scrollbar-hide gap-4 p-2"
        >
          {movies.map((movie: any) => (
            <div
              key={movie.id}
              className={`flex-shrink-0 ${cardWidth || "w-[180px]"}`}
            >
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>

        {/* Right Scroll */}
        <button
          onClick={() => handleScroll("right")}
          className="z-10 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition absolute right-0"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default MovieList;
