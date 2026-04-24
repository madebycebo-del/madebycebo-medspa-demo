"use client";

import { useState, useEffect } from "react";
import { Calendar } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled || pathname !== "/" ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link href="/" className="text-2xl font-serif font-semibold tracking-wide text-foreground">
          AURA <span className="font-light text-primary">Aesthetics</span>
        </Link>
        <nav className="hidden md:flex space-x-8 text-sm font-medium tracking-wide">
          <Link href="/services" className={`hover:text-primary transition-colors ${pathname === "/services" ? "text-primary" : ""}`}>Services</Link>
          <Link href="/about" className={`hover:text-primary transition-colors ${pathname === "/about" ? "text-primary" : ""}`}>About</Link>
          <Link href="/contact" className={`hover:text-primary transition-colors ${pathname === "/contact" ? "text-primary" : ""}`}>Contact</Link>
        </nav>
        <Link href="/contact" className="bg-foreground text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-primary transition-colors flex items-center gap-2">
          Book Now <Calendar className="w-4 h-4" />
        </Link>
      </div>
    </header>
  );
}
