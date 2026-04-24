"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col items-center w-full pt-32">
      <Header />
      
      <section className="w-full py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-serif text-foreground mb-6">Begin Your Journey</h1>
            <p className="text-xl text-foreground/70 font-light max-w-2xl mx-auto">
              Ready to discuss your bespoke treatment plan? Get in touch or visit us in Beverly Hills.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="bg-accent/30 p-8 md:p-12 rounded-3xl">
              <h2 className="text-3xl font-serif text-foreground mb-8">Book a Consultation</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-foreground/60">Full Name</label>
                    <input type="text" className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Jane Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-foreground/60">Email Address</label>
                    <input type="email" className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder="jane@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground/60">Interested Treatment</label>
                  <select className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all">
                    <option>Select a service</option>
                    <option>Injectables</option>
                    <option>Skin Rejuvenation</option>
                    <option>Body Contouring</option>
                    <option>Consultation Only</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground/60">Message</label>
                  <textarea className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all h-32" placeholder="Tell us about your goals..."></textarea>
                </div>
                <button type="button" className="w-full bg-foreground text-white py-4 rounded-xl font-medium hover:bg-primary transition-all shadow-lg shadow-foreground/10">
                  Submit Request
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-12 py-6">
              <div>
                <h3 className="text-2xl font-serif text-foreground mb-8">Location & Details</h3>
                <div className="space-y-8">
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-widest text-foreground mb-1">Our Address</h4>
                      <p className="text-foreground/70 font-light text-sm">123 Luxury Lane, Suite 400, Beverly Hills, CA 90210</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-widest text-foreground mb-1">Phone</h4>
                      <p className="text-foreground/70 font-light text-sm">(310) 555-0198</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-widest text-foreground mb-1">Email</h4>
                      <p className="text-foreground/70 font-light text-sm">hello@auraaesthetics.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm uppercase tracking-widest text-foreground mb-1">Clinic Hours</h4>
                      <div className="text-foreground/70 font-light text-sm space-y-1">
                        <div className="flex justify-between gap-8"><span>Mon - Fri</span><span>9:00 AM - 7:00 PM</span></div>
                        <div className="flex justify-between gap-8"><span>Saturday</span><span>10:00 AM - 5:00 PM</span></div>
                        <div className="flex justify-between gap-8"><span>Sunday</span><span>Closed</span></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
