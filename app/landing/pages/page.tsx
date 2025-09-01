import Header from "@/app/landing/pages/components/Header";
import Hero from "@/app/landing/pages/components/Hero";
import Image from "next/image";

export default function LandingPage() {
  return (
    <div className="relative bg-black min-h-screen text-white font-sans">
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/background.jpg"
          alt="Netflix Background"
          layout="fill"
          objectFit="cover"
          className="opacity-50"
        />
      </div>
      <Header />
      <Hero />
    </div>
  );
}
