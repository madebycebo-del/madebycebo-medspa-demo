"use client";

import { motion } from "framer-motion";
import { ChevronRight, Calendar } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

const services = [
  {
    title: "Neuromodulators (Botox)",
    desc: "Smooth fine lines and prevent wrinkles with our precision Botox and Dysport treatments.",
    category: "Injectables",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Dermal Fillers",
    desc: "Restore volume to cheeks, lips, and under-eyes for a youthful, refreshed appearance.",
    category: "Injectables",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Laser Skin Resurfacing",
    desc: "Target sun damage, scarring, and uneven texture with our advanced laser technology.",
    category: "Skin Rejuvenation",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Medical Grade Peels",
    desc: "Deeper exfoliation to reveal glowing, clear skin and target hyperpigmentation.",
    category: "Skin Rejuvenation",
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Body Sculpting",
    desc: "Non-invasive fat reduction treatments to contour your body without surgery.",
    category: "Body Contouring",
    image: "https://images.unsplash.com/photo-1519415510236-8557b104c524?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "HydraFacial",
    desc: "The ultimate 3-in-1 treatment to cleanse, extract, and hydrate your skin.",
    category: "Skin Rejuvenation",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=2070&auto=format&fit=crop",
  }
];

export default function ServicesPage() {
  return (
    <main className="flex min-h-screen flex-col items-center w-full pt-32">
      <Header />
      
      <section className="w-full py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h1 className="text-5xl md:text-6xl font-serif text-foreground mb-6">Our Treatments</h1>
            <p className="text-xl text-foreground/70 font-light max-w-2xl">
              From precision injectables to advanced skin rejuvenation, we offer a curated menu of non-invasive aesthetic treatments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {services.map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group"
              >
                <div className="relative h-64 w-full overflow-hidden rounded-2xl mb-6">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase text-primary">
                    {service.category}
                  </div>
                </div>
                <h3 className="text-2xl font-serif text-foreground mb-3">{service.title}</h3>
                <p className="text-foreground/70 font-light text-sm leading-relaxed mb-6">
                  {service.desc}
                </p>
                <Link href="/contact" className="flex items-center text-primary font-medium text-sm hover:underline underline-offset-4">
                  Book this treatment <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-24 bg-accent/30 mt-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-serif mb-6 text-foreground">Not sure what you need?</h2>
          <p className="text-foreground/70 mb-10 font-light text-lg">
            Schedule a comprehensive consultation. Our experts will assess your skin and create a bespoke treatment plan tailored to your goals.
          </p>
          <Link href="/contact" className="bg-primary text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-primary/90 transition-all inline-flex items-center gap-2 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transform hover:-translate-y-1">
            Book Consultation <Calendar className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
