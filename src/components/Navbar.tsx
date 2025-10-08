import Image from "next/image";
import Link from "next/link";
import React from "react";
import SearchBar from "./SearchBar";
import { Bell, HomeIcon, ShoppingCart } from "lucide-react";

const Navbar = () => {
  return (
    <div className="w-full flex justify-between border-b border-gray-200 pb-4">
      {/* LEFT */}
      <Link href="/#" className="flex items-center">
        <Image
          src="/logo.png"
          alt="DeLaw Tech"
          width={36}
          height={36}
          className="w-6 h-6 md:w-9 md:h-9"
        />
        <p className="text-md font-medium tracking-wider hidden md:block">
          DE_LAW TREND
        </p>
      </Link>
      {/* RIGHT */}
      <div className="flex items-center gap-6">
        <SearchBar />
        <Link href="/#">
          <HomeIcon className="w-4 h-4 text-gray-600" />
        </Link>
        <Bell className="w-4 h-4 text-gray-600" />
        <ShoppingCart className="w-4 h-4 text-gray-600" />
        <Link href="/login">Sign in</Link>
      </div>
    </div>
  );
};

export default Navbar;
