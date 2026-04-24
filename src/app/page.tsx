"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Star, MapPin, Phone, Camera, MessageCircle, Calendar, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-between w-full">
      {/* Navigation */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="text-2xl font-serif font-semibold tracking-wide text-foreground">
            AURA <span className="font-light text-primary">Aesthetics</span>
          </div>
          <nav className="hidden md:flex space-x-8 text-sm font-medium tracking-wide">
            <a href="#services" className="hover:text-primary transition-colors">Services</a>
            <a href="#testimonials" className="hover:text-primary transition-colors">Results</a>
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </nav>
          <button className="bg-foreground text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-primary transition-colors flex items-center gap-2">
            Book Now <Calendar className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-accent">
        {/* Abstract shapes for luxury feel since we don't have images */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-[-10%] right-[-5%] w-[50vw] h-[50vw] rounded-full bg-primary blur-3xl" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-secondary blur-3xl" />
        </div>
        
        <div className="relative z-10 text-center max-w-4xl px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-serif text-foreground leading-tight mb-6"
          >
            Refine Your Natural <br/> <span className="italic text-primary">Beauty</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-foreground/80 mb-10 max-w-2xl mx-auto font-light"
          >
            Experience the pinnacle of non-invasive aesthetic treatments in a serene, luxurious environment. Tailored specifically to your unique profile.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="bg-primary text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transform hover:-translate-y-1">
              Schedule Consultation <ArrowRight className="w-5 h-5" />
            </button>
            <button className="bg-white text-foreground border border-gray-200 px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
              View Treatments
            </button>
          </motion.div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="w-full bg-foreground py-8 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between items-center gap-8 text-white/70 text-sm font-medium uppercase tracking-widest">
          <div className="flex items-center gap-2"><Star className="w-4 h-4 text-primary fill-primary" /> Board Certified</div>
          <div className="flex items-center gap-2"><Star className="w-4 h-4 text-primary fill-primary" /> Award Winning</div>
          <div className="flex items-center gap-2"><Star className="w-4 h-4 text-primary fill-primary" /> Advanced Technology</div>
          <div className="flex items-center gap-2"><Star className="w-4 h-4 text-primary fill-primary" /> 5-Star Rated</div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="w-full py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-primary text-sm font-bold tracking-widest uppercase mb-3">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-foreground">Signature Treatments</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Injectables",
                desc: "Neuromodulators and dermal fillers to restore volume and smooth fine lines with precision.",
                image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop",
              },
              {
                title: "Skin Rejuvenation",
                desc: "Advanced laser therapies, microneedling, and medical-grade peels for a radiant complexion.",
                image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop",
              },
              {
                title: "Body Contouring",
                desc: "Non-surgical body sculpting to target stubborn fat and enhance your natural silhouette.",
                image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2070&auto=format&fit=crop",
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="relative h-[400px] w-full overflow-hidden rounded-2xl mb-6">
                  {/* Using standard img for demo since next/image needs config for external domains */}
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
                </div>
                <h4 className="text-2xl font-serif text-foreground mb-3">{service.title}</h4>
                <p className="text-foreground/70 font-light mb-4">{service.desc}</p>
                <div className="flex items-center text-primary font-medium text-sm group-hover:underline underline-offset-4">
                  Learn more <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="w-full py-24 bg-accent/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Star className="w-8 h-8 text-primary mx-auto mb-6 opacity-50" />
          <h2 className="text-3xl md:text-4xl font-serif text-foreground leading-relaxed mb-10">
            "The level of care and attention to detail at Aura is unmatched. They enhanced my natural features exactly how I envisioned. I've never felt more confident."
          </h2>
          <div className="font-medium text-foreground uppercase tracking-wider text-sm">Sarah Jenkins</div>
          <div className="text-foreground/60 text-sm mt-1">Dermal Filler Patient</div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="w-full py-24 bg-foreground text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Ready to reveal your best self?</h2>
          <p className="text-white/70 mb-10 font-light text-lg">
            Book a complimentary consultation with our aesthetic experts to discuss your bespoke treatment plan.
          </p>
          <button className="bg-primary text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-primary/90 transition-all flex items-center justify-center gap-2 mx-auto shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transform hover:-translate-y-1">
            Book Your Consultation <Calendar className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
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

          <div>
            <h4 className="font-bold text-foreground tracking-wider uppercase text-sm mb-6">Hours</h4>
            <div className="space-y-2 text-foreground/70 font-light text-sm">
              <div className="flex justify-between"><span>Mon - Fri</span><span>9am - 7pm</span></div>
              <div className="flex justify-between"><span>Saturday</span><span>10am - 5pm</span></div>
              <div className="flex justify-between"><span>Sunday</span><span>Closed</span></div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 text-center text-foreground/40 text-xs font-light">
          &copy; {new Date().getFullYear()} Aura Aesthetics Med Spa. All rights reserved. Designed by MadebyCebo.
        </div>
      </footer>
    </main>
  );
}
