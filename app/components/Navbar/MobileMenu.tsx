// MobileMenu.tsx
"use client";
import React from "react";
import Link from "next/link";
import { useMobileMenu } from "./store/useMobileMenu";

const MobileMenu = () => {
  const { isOpen } = useMobileMenu();

  return (
    <div
      className={`absolute top-10 left-0 w-40 bg-black/90 rounded-md shadow-lg transition duration-300 ${
        isOpen
          ? "opacity-100 scale-100"
          : "opacity-0 scale-95 pointer-events-none"
      }`}
    >
      <ul className="flex flex-col p-2 text-white">
        {" "}
        {/* text-white burası */}
        <li className="p-2 hover:bg-gray-700 rounded">
          <Link href="/home">Home</Link>
        </li>
        <li className="p-2 hover:bg-gray-700 rounded">
          <Link href="/series">Series</Link>
        </li>
        <li className="p-2 hover:bg-gray-700 rounded">
          <Link href="/movies">Movies</Link>
        </li>
        <li className="p-2 hover:bg-gray-700 rounded">
          <Link href="/mylist">My List</Link>
        </li>
      </ul>
    </div>
  );
};

export default MobileMenu;
