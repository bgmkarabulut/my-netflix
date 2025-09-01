"use client";

import { useEffect, useState } from "react";
import { useAccountMenu } from "./store/useAccountMenu";

import { signOut } from "next-auth/react";
import { useProfileStore } from "@/app/shared/store/useProfileStore";

const AccountMenu = () => {
  const [mounted, setMounted] = useState(false);
  const { isOpen } = useAccountMenu();
  const selectedProfile = useProfileStore((state) => state.selectedProfile);
  const clearProfile = useProfileStore((state) => state.clearProfile);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 50); // persist load için kısa gecikme
    return () => clearTimeout(timer);
  }, []);

  if (!mounted || !isOpen) return null;

  const handleSignOut = async () => {
    clearProfile();
    await signOut({ callbackUrl: "/" });
  };

  return (
    <div className="bg-black w-56 absolute top-14 right-0 py-5 flex-col border-2 border-gray-800 flex">
      <div className="flex flex-col gap-3 px-3">
        <div className="flex items-center gap-3 w-full">
          <img
            src={selectedProfile?.img || "/default.jpg"}
            alt={selectedProfile?.name || "Profile"}
            className="w-8 rounded-md"
          />
          <p className="text-white text-sm">
            {selectedProfile?.name || "Guest"}
          </p>
        </div>
        <div
          className="px-3 text-center text-white text-sm hover:underline cursor-pointer mt-2"
          onClick={handleSignOut}
        >
          Sign Out
        </div>
      </div>
    </div>
  );
};

export default AccountMenu;
