"use client";
import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SeriesCard from "./SeriesCard";

interface SeriesListProps {
  title: string;
  queryHook: () => any;
  isGrid?: boolean;
  maxItems?: number;
  cardWidth?: string;
}

const SeriesList: React.FC<SeriesListProps> = ({
  title,
  queryHook,
  isGrid = false,
  maxItems,
  cardWidth,
}) => {
  const { data, error, isLoading } = queryHook();
  const rowRef = useRef<HTMLDivElement>(null);

  if (isLoading) return <p className="text-white p-4">Loading...</p>;
  if (error) return <p className="text-red-500 p-4">Failed to load series.</p>;

  const handleScroll = (direction: "left" | "right") => {
    if (rowRef.current) {
      const scrollAmount = rowRef.current.clientWidth;
      rowRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  if (isGrid) {
    return (
      <div className="px-4 md:px-12 mt-4 space-y-8">
        <p className="text-white text-xl md:text-2xl lg:text-3xl font-semibold mb-2">
          {title}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {data?.results?.map((series: any) => (
            <SeriesCard key={series.id} series={series} />
          ))}
        </div>
      </div>
    );
  }

  // Horizontal scroll view
  const seriesList =
    data?.results?.slice(0, maxItems || data.results.length) || [];

  return (
    <div className="px-4 md:px-12 mt-4 space-y-4">
      <p className="text-white text-xl md:text-2xl lg:text-3xl font-semibold mb-2">
        {title}
      </p>
      <div className="flex items-center relative">
        <button
          onClick={() => handleScroll("left")}
          className="z-10 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition absolute left-0"
        >
          <ChevronLeft size={24} />
        </button>

        <div
          ref={rowRef}
          className="flex overflow-x-auto scrollbar-hide gap-4 p-2"
        >
          {seriesList.map((series: any) => (
            <div
              key={series.id}
              className={`flex-shrink-0 ${cardWidth || "w-[180px]"}`}
            >
              <SeriesCard series={series} />
            </div>
          ))}
        </div>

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

export default SeriesList;
