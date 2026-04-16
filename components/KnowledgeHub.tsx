"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe2, FileText, Briefcase, TrendingUp } from "lucide-react";

const KnowledgeHub = () => {
  const hubs = [
    {
      icon: <Globe2 className="w-10 h-10" />,
      title: "Global Reach",
      text: "Understand how to expand local businesses to international markets like the USA, Europe, and Middle East.",
    },
    {
      icon: <FileText className="w-10 h-10" />,
      title: "Essential Documents",
      text: "Master LC, Bill of Lading, Invoice, Packing List, and Export Permits required for smooth trade.",
    },
    {
      icon: <Briefcase className="w-10 h-10" />,
      title: "High Demand Careers",
      text: "The shipping industry is growing. Companies look for skilled managers in logistics & freight.",
    },
    {
      icon: <TrendingUp className="w-10 h-10" />,
      title: "Forex & ROI",
      text: "Learn foreign exchange risk management and how to maximize profits in international transactions.",
    },
  ];

  return (
    <section id="knowledge" className="py-24 bg-brand-navy text-white overflow-hidden relative">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-teal rounded-full blur-[150px] opacity-20 -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-gold rounded-full blur-[150px] opacity-20 -ml-48 -mb-48"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-brand-gold font-bold text-xl uppercase tracking-widest mb-4">
              Knowledge Hub
            </h2>
            <h1 className="text-4xl md:text-5xl font-black mb-10 leading-tight">
              Why Choose a Career in <br />
              <span className="text-brand-teal">Export-Import?</span>
            </h1>
            <p className="text-gray-300 text-lg mb-12 leading-relaxed max-w-xl">
              India's export sector is booming. With the "Make in India" initiative, thousands of new opportunities are being created every month. JIESM provides the exact technical roadmap to succeed.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {hubs.map((hub, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col gap-4"
                >
                  <div className="text-brand-gold">{hub.icon}</div>
                  <h3 className="text-xl font-bold">{hub.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {hub.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop"
                alt="Global Logistics"
                className="rounded-3xl shadow-2xl relative z-10 border border-white/10"
              />
              <div className="absolute -top-6 -right-6 w-full h-full border-2 border-brand-gold/30 rounded-3xl -z-0"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KnowledgeHub;
