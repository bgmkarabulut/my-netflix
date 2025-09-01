import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 p-4 md:p-8 z-10 flex justify-between items-center">
      <Link href="/" className="w-32 md:w-40">
        <Image
          src="/logos.png"
          alt="Netflix Logo"
          width={140}
          height={30}
          layout="responsive"
        />
      </Link>
    </header>
  );
}
