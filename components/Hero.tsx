"use client";

import React from "react";
import { motion } from "framer-motion";
import { Anchor, ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10000ms] hover:scale-110"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop')`, // Shipping container port image
        }}
      />
      <div className="absolute inset-0 z-10 hero-overlay" />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <Anchor className="text-brand-gold w-8 h-8" />
            <span className="text-brand-gold uppercase tracking-[0.3em] font-semibold text-sm">
              Jodhpur Institute of Export and Shipping Management
            </span>
          </div>

          <h1 className="text-5xl md:text-8xl font-black mb-6 leading-tight uppercase tracking-tight">
            Master <span className="text-brand-gold">Global Trade</span> <br />
            with JIESM
          </h1>

          <p className="text-lg md:text-2xl mb-10 max-w-3xl mx-auto text-gray-300 font-medium">
            Expert Courses in Export, Import & Shipping Management. 
            Owned by <span className="text-white font-bold underline decoration-brand-teal">Rais Ahmed</span>, Based in the heart of Jodhpur, Rajasthan.
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <a
              href="#courses"
              className="group bg-brand-navy border-2 border-brand-gold text-white px-10 py-5 rounded-full font-bold text-lg flex items-center gap-3 hover:bg-brand-gold hover:text-brand-navy transition-all duration-300"
            >
              Explore Courses
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#enquiry"
              className="bg-brand-teal hover:bg-teal-600 text-white px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 shadow-xl shadow-brand-teal/20"
            >
              Enquire Now
            </a>
          </div>
        </motion.div>
      </div>

      {/* Modern Wave Decal */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-[150px]"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-[#ffffff] dark:fill-[#000c18]"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
