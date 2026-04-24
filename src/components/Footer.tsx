"use client";

import { MapPin, Phone, Camera, MessageCircle } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-white pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <div className="text-2xl font-serif font-semibold tracking-wide text-foreground mb-6">
            AURA <span className="font-light text-primary">Aesthetics</span>
          </div>
          <p className="text-foreground/60 font-light max-w-sm mb-8">
            Premium medical spa offering bespoke aesthetic treatments tailored to enhance your natural beauty.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
              <Camera className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold text-foreground tracking-wider uppercase text-sm mb-6">Explore</h4>
          <ul className="space-y-4 text-foreground/70 font-light text-sm">
            <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
            <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-foreground tracking-wider uppercase text-sm mb-6">Contact</h4>
          <div className="space-y-4 text-foreground/70 font-light text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <span>123 Luxury Lane, Suite 400<br/>Beverly Hills, CA 90210</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-primary shrink-0" />
              <span>(310) 555-0198</span>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 text-center text-foreground/40 text-xs font-light">
        &copy; {new Date().getFullYear()} Aura Aesthetics Med Spa. All rights reserved. Designed by MadebyCebo.
      </div>
    </footer>
  );
}
