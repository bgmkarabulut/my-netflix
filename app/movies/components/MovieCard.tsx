// MovieCard.tsx
"use client";
import React from "react";
import { Play, Info, Plus, Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMyListStore } from "@/app/shared/store/useMyListStore";
interface MovieCardProps {
  movie: {
    id: number;
    title?: string;
    name?: string;
    poster_path: string | null; // null olabilir
    backdrop_path?: string;
    media_type?: string;
  };
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  const router = useRouter();
  const addItem = useMyListStore((state) => state.addItem);
  const removeItem = useMyListStore((state) => state.removeItem);
  const isInList = useMyListStore((state) => state.isInList(movie.id));

  const handleListToggle = () => {
    if (isInList) {
      removeItem(movie.id);
    } else {
      addItem({
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path || "/no-poster.png", // fallback string
        media_type: "movie",
      });
    }
  };

  return (
    <div className="relative group cursor-pointer rounded-xl overflow-hidden">
      <img
        src={
          movie.poster_path
            ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
            : "/no-poster.png"
        }
        alt={movie.title || movie.name}
        className="rounded-xl shadow-md w-full h-auto group-hover:opacity-80 transition"
      />

      {/* Hover Overlay */}
      <div className="absolute inset-0 flex items-end justify-center opacity-0 group-hover:opacity-100 transition bg-gradient-to-t from-black/80 via-black/30 to-transparent p-1">
        <div className="flex space-x-1">
          <button className="p-1 bg-white text-black rounded-full hover:scale-110 transition">
            <Play size={16} />
          </button>
          <button
            onClick={() => router.push(`/movies/${movie.id}`)}
            className="p-1 bg-gray-800 text-white rounded-full hover:scale-110 transition"
          >
            <Info size={16} />
          </button>
          <button
            onClick={handleListToggle}
            className={`p-1 rounded-full hover:scale-110 transition ${
              isInList ? "bg-red-600 text-white" : "bg-gray-500 text-white"
            }`}
          >
            {isInList ? <Check size={16} /> : <Plus size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
