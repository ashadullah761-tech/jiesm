"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Amit Sharma",
    role: "Export Manager, TexGlobal",
    text: "Joining JIESM was the best decision for my career. Rais Ahmed's practical approach to documentation helped me land a job in a top textile export house.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
  },
  {
    name: "Priyanka Rathore",
    role: "Founder, Desert Crafts",
    text: "I wanted to export Jodhpur's furniture globally. JIESM taught me how to find international buyers and manage logistics safely.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop",
  },
  {
    name: "Vikram Singh",
    role: "Logistics Coordinator",
    text: "The Customs Clearance course is incredibly detailed. The knowledge of ICEGATE and bill of entry given here is second to none.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop",
  },
  {
    name: "Sanjay Mehta",
    role: "Merchant Exporter",
    text: "Comprehensive training! From FOREX to Freight Forwarding, everything was covered. Highly recommended for beginners.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-white dark:bg-[#000c18]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-brand-teal font-bold text-xl uppercase tracking-widest mb-4">
            Success Stories
          </h2>
          <h1 className="text-4xl md:text-5xl font-black text-brand-navy dark:text-white uppercase">
            What Our Students Say
          </h1>
          <div className="w-24 h-2 bg-brand-gold mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 dark:bg-[#001f3f] p-10 rounded-3xl relative group border border-transparent hover:border-brand-gold transition-all"
            >
              <Quote className="absolute top-8 right-8 text-brand-gold/20 w-16 h-16 group-hover:text-brand-gold/40 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-brand-gold text-brand-gold" />
                ))}
              </div>

              <p className="text-xl text-gray-700 dark:text-gray-300 italic mb-8 leading-relaxed">
                "{t.text}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-brand-teal"
                />
                <div>
                  <h4 className="text-lg font-bold text-brand-navy dark:text-white">{t.name}</h4>
                  <p className="text-sm text-brand-teal font-medium">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
