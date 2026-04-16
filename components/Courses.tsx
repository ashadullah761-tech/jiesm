"use client";

import React from "react";
import { motion } from "framer-motion";
import { Clock, GraduationCap, ChevronRight, BookOpenText } from "lucide-react";

const courses = [
  {
    title: "Certificate in Export-Import Management",
    duration: "3 Months",
    fees: "Contact for Details",
    description: "Start-to-finish training on how to setup your export business, finding buyers, and processing orders.",
    id: "export-import",
  },
  {
    title: "Shipping & Logistics Management",
    duration: "4 Months",
    fees: "Contact for Details",
    description: "Deep dive into container movements, port operations, and global supply chain optimization.",
    id: "shipping",
  },
  {
    title: "Customs Clearance (CHA)",
    duration: "2 Months",
    fees: "Contact for Details",
    description: "Learn bill of entry, shipping bills, ICEGATE procedures, and customs regulations.",
    id: "customs",
  },
  {
    title: "Freight Forwarding Operations",
    duration: "3 Months",
    fees: "Contact for Details",
    description: "Master the art of booking space, consolidations, and multi-modal transport documentation.",
    id: "freight",
  },
  {
    title: "FOREX & International Payments",
    duration: "2 Months",
    fees: "Contact for Details",
    description: "Understand L/C, UCPDC 600, currency risks, and foreign exchange banking.",
    id: "forex",
  },
  {
    title: "Incoferms 2020 & Documentation",
    duration: "1 Month",
    fees: "Contact for Details",
    description: "Crucial short course covering contract terms and mandatory legal shipping documents.",
    id: "documentation",
  },
];

const Courses = () => {
  return (
    <section id="courses" className="py-24 bg-gray-50 dark:bg-[#001224]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-brand-teal font-bold text-xl uppercase tracking-widest mb-4">
            Our Specializations
          </h2>
          <h1 className="text-4xl md:text-5xl font-black text-brand-navy dark:text-white uppercase transition-colors">
            Comprehensive Training Programs
          </h1>
          <div className="w-24 h-2 bg-brand-gold mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-[#001f3f] rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-white/5 hover:border-brand-gold transition-all group flex flex-col h-full"
            >
              <div className="mb-6 p-4 bg-brand-navy/5 dark:bg-brand-gold/10 rounded-xl w-fit group-hover:bg-brand-gold transition-colors">
                <BookOpenText className="text-brand-navy dark:text-brand-gold w-8 h-8 group-hover:text-brand-navy transition-colors" />
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-brand-navy dark:text-white leading-snug">
                {course.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-400 mb-8 flex-grow">
                {course.description}
              </p>

              <div className="flex flex-col gap-4 border-t border-gray-100 dark:border-white/10 pt-6">
                <div className="flex items-center gap-2 text-sm font-bold text-brand-navy dark:text-brand-gold">
                  <Clock className="w-4 h-4" />
                  <span>Duration: {course.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-bold text-brand-teal">
                  <GraduationCap className="w-4 h-4" />
                  <span>{course.fees}</span>
                </div>

                <a
                  href="#enquiry"
                  className="mt-4 flex items-center justify-between bg-brand-navy text-white px-6 py-4 rounded-xl font-bold group-hover:bg-brand-teal transition-all"
                >
                  Enrol Now
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
