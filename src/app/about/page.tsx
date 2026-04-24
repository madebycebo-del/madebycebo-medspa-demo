"use client";

import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col items-center w-full pt-32">
      <Header />
      
      <section className="w-full py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h4 className="text-primary text-sm font-bold tracking-widest uppercase mb-4">Our Philosophy</h4>
              <h1 className="text-5xl md:text-6xl font-serif text-foreground mb-8 leading-tight">Elevating Natural Beauty Through Science</h1>
              <div className="space-y-6 text-foreground/80 font-light leading-relaxed">
                <p>
                  At Aura Aesthetics, we believe that aesthetic treatments should enhance, not mask, your natural features. Founded by industry-leading medical professionals, our spa combines medical expertise with a luxury wellness experience.
                </p>
                <p>
                  Every patient journey starts with a deep understanding of your unique profile. We utilize state-of-the-art technology and board-certified techniques to deliver results that are subtle, sophisticated, and effective.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop" 
                  alt="Clinical environment"
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-xl hidden lg:block max-w-[280px]">
                <div className="text-4xl font-serif text-primary mb-2">15+</div>
                <div className="text-xs font-bold uppercase tracking-widest text-foreground/60">Years of Clinical Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-foreground">Meet Our Founders</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {[
              {
                name: "Dr. Elena Vance",
                role: "Medical Director",
                image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=2070&auto=format&fit=crop",
              },
              {
                name: "Marcus Thorne",
                role: "Lead Aesthetician",
                image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=2070&auto=format&fit=crop",
              }
            ].map((founder, i) => (
              <div key={i} className="text-center">
                <div className="aspect-square rounded-full overflow-hidden mb-6 max-w-[240px] mx-auto ring-4 ring-accent ring-offset-4">
                  <img src={founder.image} alt={founder.name} className="object-cover w-full h-full" />
                </div>
                <h3 className="text-2xl font-serif text-foreground">{founder.name}</h3>
                <p className="text-primary text-sm font-medium mt-1">{founder.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
