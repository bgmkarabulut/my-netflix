"use client";
import React from "react";
import { Play, Info, Check, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMyListStore } from "@/app/shared/store/useMyListStore";

interface SeriesCardProps {
  series: {
    id: number;
    name?: string;
    poster_path: string | null;
    backdrop_path?: string;
  };
}

const SeriesCard: React.FC<SeriesCardProps> = ({ series }) => {
  const router = useRouter();
  const addItem = useMyListStore((state) => state.addItem);
  const removeItem = useMyListStore((state) => state.removeItem);
  const isInList = useMyListStore((state) => state.isInList(series.id));

  const handleListToggle = () => {
    if (isInList) {
      removeItem(series.id);
    } else {
      addItem({
        id: series.id,
        name: series.name,
        poster_path: series.poster_path || "",
        media_type: "series",
      });
    }
  };

  return (
    <div className="relative group cursor-pointer rounded-xl overflow-hidden">
      <img
        src={
          series.poster_path
            ? `https://image.tmdb.org/t/p/w300${series.poster_path}`
            : "/no-poster.png"
        }
        alt={series.name}
        className="rounded-xl shadow-md w-full h-auto group-hover:opacity-80 transition"
      />

      <div className="absolute inset-0 flex items-end justify-center opacity-0 group-hover:opacity-100 transition bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3">
        <div className="flex space-x-3">
          <button className="p-2 bg-white text-black rounded-full hover:scale-110 transition">
            <Play size={18} />
          </button>

          <button
            onClick={() => router.push(`/series/${series.id}`)}
            className="p-2 bg-gray-800 text-white rounded-full hover:scale-110 transition"
          >
            <Info size={18} />
          </button>

          <button
            onClick={handleListToggle}
            className={`p-2 rounded-full hover:scale-110 transition ${
              isInList ? "bg-red-600 text-white" : "bg-gray-500 text-white"
            }`}
          >
            {isInList ? <Check size={18} /> : <Plus size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SeriesCard;
