"use client";
import React, { useEffect, useMemo, useState } from "react";
import { Info } from "lucide-react";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useGetPopularMoviesQuery } from "@/services/moviesApi";
const Billboard = () => {
  const { data, error, isLoading } = useGetPopularMoviesQuery();
  const [videoKey, setVideoKey] = useState<string | null>(null);

  const featuredMovie = useMemo(() => {
    if (!data?.results || data.results.length === 0) return null;
    const index = Math.floor(Math.random() * data.results.length);
    return data.results[index];
  }, [data]);
  const router = useRouter();
  //tariler oynatmak öncelik yoksa posteri gösteriyor

  useEffect(() => {
    async function fetchTrailer() {
      if (!featuredMovie) return;
      try {
        const res = await axios.get(
          `https://api.themoviedb.org/3/movie/${featuredMovie.id}/videos?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=en-US`
        );
        const trailer = res.data.results.find(
          (v: any) => v.site === "YouTube" && v.type === "Trailer"
        );
        setVideoKey(trailer ? trailer.key : null);
      } catch (err) {
        console.error("Trailer fetch error:", err);
      }
    }
    fetchTrailer();
  }, [featuredMovie]);

  if (isLoading) return <p className="text-white p-4">Yükleniyor...</p>;
  if (error) return <p className="text-red-500 p-4">Film yüklenemedi.</p>;
  if (!featuredMovie) return null;

  return (
    <div className="relative w-full max-w-6xl mx-auto h-[500px] rounded-lg overflow-hidden">
      {videoKey ? (
        <iframe
          src={`https://www.youtube.com/embed/${videoKey}?autoplay=1&mute=1&loop=1&controls=0&playlist=${videoKey}`}
          className="absolute top-0 left-0 w-full h-full object-cover"
          allow="autoplay; fullscreen"
        />
      ) : (
        <img
          src={`https://image.tmdb.org/t/p/original${featuredMovie.backdrop_path}`}
          alt={featuredMovie.title}
          className="w-full h-full object-cover brightness-[60%]"
        />
      )}

      <div className="absolute top-[30%] md:top-[40%] ml-4 md:ml-16">
        <p className="text-white md:text-5xl lg:text-6xl font-bold drop-shadow-xl">
          {featuredMovie.title}
        </p>
        <p
          className="
        text-white 
        text-sm mt-3 
        md:mt-8 
        w-[80%] 
        lg:w-[50%] 
        drop-shadow-xl"
        >
          {featuredMovie.overview}
        </p>
        <div className="flex flex-row items-center mt-3 md:mt-4 gap-3">
          <button
            onClick={() => router.push(`/movies/${featuredMovie.id}`)}
            className="bg-white bg-opacity-40 text-gray rounded-md py-1 md:py-2 px-2 md:px-4 text-xs lg:text-lg font-semibold flex flex-row items-center hover:bg-opacity-30 transition"
          >
            <Info className="mr-1" /> More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default Billboard;
