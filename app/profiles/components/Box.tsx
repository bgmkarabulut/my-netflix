"use client";

import { useProfileStore } from "@/app/shared/store/useProfileStore";
import { authorizedUsers } from "@/data/authorizedProfile";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Box() {
  const { data: session } = useSession();
  const router = useRouter();
  const setSelectedProfile = useProfileStore(
    (state) => state.setSelectedProfile
  );
  if (!session?.user?.email) {
    return <p className="text-white">You must sign in to see profiles.</p>;
  }

  // Kullanıcı yetkili mi kontrol et
  const isAuthorized = authorizedUsers.some(
    (user) => user.email === session.user?.email
  );

  if (!isAuthorized) {
    return (
      <p className="text-white">You are not authorized to view profiles.</p>
    );
  }

  // Tüm profilleri topla
  const allProfiles = authorizedUsers.flatMap((user) => user.profiles);

  // Profile tıklayınca Home sayfasına yönlendir
  const handleProfileClick = (profile: { name: string; img: string }) => {
    setSelectedProfile(profile); // store artık doğru tipte obje alıyor
    router.push("/home");
  };

  return (
    <>
      <h1 className="text-4xl md:text-5xl font-bold mb-12">Who's watching?</h1>
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 mt-10">
        {allProfiles.map((profile) => (
          <div
            key={profile.name}
            className="flex flex-col items-center group cursor-pointer"
            onClick={() => handleProfileClick(profile)}
          >
            <div className="w-44 h-44 rounded-md border-2 border-transparent group-hover:border-white overflow-hidden flex items-center justify-center">
              <img
                src={profile.img}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-4 text-gray-400 text-2xl text-center group-hover:text-white">
              {profile.name}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
