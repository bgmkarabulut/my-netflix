"use client";

import { Button } from "@/app/components/ui/button";
import { Chrome } from "lucide-react";
import { signIn } from "next-auth/react";

export default function Hero() {
  return (
    <section className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-64px)] md:min-h-[calc(100vh-80px)] text-center p-4">
      <h1 className="text-3xl md:text-5xl font-bold mb-4">
        Unlimited movies, TV shows and more
      </h1>
      <h2 className="text-lg md:text-2xl font-normal mb-6">
        Watch anywhere. Cancel anytime.
      </h2>

      <Button
        variant="destructive"
        onClick={() => signIn("google")}
        className="w-40 h-12"
      >
        <Chrome />
        <span>Sign in with Google</span>
      </Button>
    </section>
  );
}
