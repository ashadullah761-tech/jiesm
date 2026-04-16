"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Award, History, Users } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 bg-white dark:bg-[#000c18]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image / Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop"
                alt="Logistics background"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-brand-gold p-8 rounded-2xl shadow-xl hidden md:block">
              <p className="text-4xl font-black text-brand-navy">20+</p>
              <p className="text-sm font-bold text-brand-navy uppercase tracking-wider">
                Years of Excellence
              </p>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-brand-navy dark:text-brand-gold font-bold text-xl uppercase tracking-widest mb-4">
              Export-Import Ki Duniya Mein Swagat Hai
            </h2>
            <h1 className="text-4xl md:text-5xl font-black mb-8 text-brand-navy dark:text-white leading-tight">
              Pioneering Export & Shipping Education in <span className="text-brand-teal">Jodhpur</span>
            </h1>
            
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 leading-relaxed">
              Jodhpur Institute of Export and Shipping Management (JIESM), led by visionary owner <span className="font-bold text-brand-navy dark:text-white">Rais Ahmed</span>, has been at the forefront of global trade education for over two decades. Our mission is to bridge the gap between local talent and global opportunities.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {[
                "Practical Industry Knowledge",
                "Case Study Based Learning",
                "Career Support & Placement",
                "Mentorship by Rais Ahmed",
                "Documentation & FOREX Mastery",
                "Logistics & Shipping Experts",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand-teal w-6 h-6 shrink-0" />
                  <span className="font-medium text-gray-700 dark:text-gray-300">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex gap-10 border-t border-gray-100 dark:border-white/10 pt-10">
              <div className="flex flex-col items-center">
                <Users className="text-brand-navy dark:text-brand-gold w-8 h-8 mb-2" />
                <span className="text-2xl font-black text-brand-navy dark:text-white">5000+</span>
                <span className="text-xs text-gray-500 uppercase font-bold">Students Trained</span>
              </div>
              <div className="flex flex-col items-center">
                <Award className="text-brand-navy dark:text-brand-gold w-8 h-8 mb-2" />
                <span className="text-2xl font-black text-brand-navy dark:text-white">100%</span>
                <span className="text-xs text-gray-500 uppercase font-bold">Practical Focus</span>
              </div>
              <div className="flex flex-col items-center">
                <History className="text-brand-navy dark:text-brand-gold w-8 h-8 mb-2" />
                <span className="text-2xl font-black text-brand-navy dark:text-white">2005</span>
                <span className="text-xs text-gray-500 uppercase font-bold">Established</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
