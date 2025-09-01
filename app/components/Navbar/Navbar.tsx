"use client";
import React, { useState, useEffect, useRef } from "react";
import NavbarItem from "./NavbarItem";
import { ChevronDown, Search, Bell, Play, Info } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { useMobileMenu } from "./store/useMobileMenu";
import AccountMenu from "./AccountMenu";
import { useAccountMenu } from "./store/useAccountMenu";
import { useBgAnimation } from "./store/bgAnimation";

import Link from "next/link";
import {
  useGetAllMoviesQuery,
  useGetAllSeriesQuery,
} from "@/services/moviesApi";
import { useProfileStore } from "@/app/shared/store/useProfileStore";

const Navbar = () => {
  const { isOpen: openMobile, toggle: toggleMobile } = useMobileMenu();
  const { isOpen: openAcc, toggle: toggleAccount } = useAccountMenu();
  const selectedProfile = useProfileStore((state) => state.selectedProfile);
  const { showBackground, setShowBackground } = useBgAnimation();

  const [searchTerm, setSearchTerm] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const { data: movies } = useGetAllMoviesQuery();
  const { data: series } = useGetAllSeriesQuery();

  const filteredMovies = searchTerm
    ? movies?.results.filter((m: any) =>
        (m.title || "").toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];
  const filteredSeries = searchTerm
    ? series?.results.filter((s: any) =>
        (s.name || "").toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setShowSearch(false);
        setSearchTerm("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 66) setShowBackground(true);
      else setShowBackground(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [setShowBackground]);

  return (
    <nav className="fixed top-0 w-full z-50">
      <div
        className={`w-full px-4 md:px-16 py-4 flex items-center transition duration-500 ${
          showBackground
            ? "bg-black/90"
            : "bg-gradient-to-b from-black/70 to-transparent"
        }`}
      >
        <Link href="/home">
          <img
            src="/logos.png"
            alt="logo"
            className="h-10 md:h-12 object-contain"
          />
        </Link>

        <div className="flex ml-8 gap-7 hidden lg:flex">
          <Link href="/home">
            <NavbarItem label="Home" />
          </Link>
          <Link href="/series">
            <NavbarItem label="Series" />
          </Link>
          <Link href="/movies">
            <NavbarItem label="Movies" />
          </Link>
          <Link href="/mylist">
            <NavbarItem label="My List" />
          </Link>
        </div>

        <div
          onClick={toggleMobile}
          className="lg:hidden flex items-center gap-2 ml-8 cursor-pointer relative"
        >
          <p className="text-white text-sm">Browse</p>
          <ChevronDown
            className={`text-white transition ${
              openMobile ? "rotate-180 " : ""
            }`}
          />
          <MobileMenu />
        </div>

        <div className="flex ml-4 relative" ref={searchRef}>
          {!showSearch && (
            <button
              onClick={() => setShowSearch(true)}
              className="text-white hover:text-gray-300 transition"
            >
              <Search size={20} />
            </button>
          )}

          {showSearch && (
            <input
              type="text"
              autoFocus
              placeholder="Search movies or series..."
              className="px-4 py-1 rounded-md bg-black/70 text-white outline-none w-64 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          )}

          {showSearch &&
            (filteredMovies.length > 0 || filteredSeries.length > 0) && (
              <div className="absolute top-10 left-0 w-64 bg-zinc-900 rounded-md shadow-lg overflow-hidden max-h-80 overflow-y-auto z-50">
                {filteredMovies.slice(0, 5).map((m: any) => (
                  <Link key={m.id} href={`/movie/${m.id}`}>
                    <div className="flex items-center gap-2 p-2 hover:bg-black/50 cursor-pointer">
                      <img
                        src={`https://image.tmdb.org/t/p/w92${m.poster_path}`}
                        alt={m.title}
                        className="w-10 rounded-md"
                      />
                      <div className="flex-1 flex justify-between items-center">
                        <span className="text-white truncate">{m.title}</span>
                        <div className="flex gap-1">
                          <Play size={14} className="text-white" />
                          <Info size={14} className="text-white" />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
                {filteredSeries.slice(0, 5).map((s: any) => (
                  <Link key={s.id} href={`/serie/${s.id}`}>
                    <div className="flex items-center gap-2 p-2 hover:bg-black/50 cursor-pointer">
                      <img
                        src={`https://image.tmdb.org/t/p/w92${s.poster_path}`}
                        alt={s.name}
                        className="w-10 rounded-md"
                      />
                      <div className="flex-1 flex justify-between items-center">
                        <span className="text-white truncate">{s.name}</span>
                        <div className="flex gap-1">
                          <Play size={14} className="text-white" />
                          <Info size={14} className="text-white" />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
        </div>

        <div className="flex ml-auto items-center gap-6">
          <Bell className="text-gray-200 hover:text-white cursor-pointer" />

          <div
            onClick={toggleAccount}
            className="flex items-center gap-2 cursor-pointer relative"
          >
            <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-md overflow-hidden">
              <img
                src={selectedProfile?.img || "/default.jpg"}
                alt={selectedProfile?.name || "Profile"}
                className="object-cover w-full h-full"
              />
            </div>
            <ChevronDown
              className={`text-white transition ${openAcc ? "rotate-180" : ""}`}
            />
            <AccountMenu />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
