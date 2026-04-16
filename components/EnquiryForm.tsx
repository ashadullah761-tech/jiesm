"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, Phone, Mail, MapPin, Loader2, CheckCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  course: z.string().min(1, "Please select a course"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

const EnquiryForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setError(null);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          interested_course: data.course,
          message: data.message,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit enquiry");
      }

      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="enquiry" className="py-24 bg-gray-50 dark:bg-[#000c18]">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto bg-white dark:bg-[#001f3f] rounded-[2rem] shadow-2xl overflow-hidden border border-gray-100 dark:border-white/5">
          <div className="flex flex-col lg:flex-row">
            {/* Left Side: Contact Info */}
            <div className="lg:w-2/5 bg-brand-navy p-12 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-teal rounded-full blur-[100px] opacity-20 -mr-32 -mt-32"></div>
              
              <h2 className="text-brand-gold font-bold text-xl uppercase tracking-widest mb-6">
                Get In Touch
              </h2>
              <h1 className="text-4xl font-black mb-10 leading-tight">
                Ready to Start Your <br />
                <span className="text-brand-teal">Global Journey?</span>
              </h1>

              <div className="space-y-8 relative z-10">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-xl">
                    <MapPin className="text-brand-gold w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Location</h4>
                    <p className="text-gray-400">Jodhpur, Rajasthan, India</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-xl">
                    <Phone className="text-brand-gold w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Call Us</h4>
                    <p className="text-gray-400">+91 99999 00000</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-xl">
                    <Mail className="text-brand-gold w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Email</h4>
                    <p className="text-gray-400">info@jiesm.com</p>
                  </div>
                </div>
              </div>

              <div className="mt-16 pt-10 border-t border-white/10">
                <p className="text-brand-gold font-bold uppercase tracking-widest mb-2">Owned By</p>
                <p className="text-2xl font-black">Rais Ahmed</p>
              </div>
            </div>

            {/* Right Side: Form */}
            <div className="lg:w-3/5 p-12">
              <h3 className="text-2xl font-bold text-brand-navy dark:text-white mb-8">
                Send an Enquiry
              </h3>

              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 dark:bg-green-900/20 p-8 rounded-2xl flex flex-col items-center text-center gap-4 border border-green-100 dark:border-green-900/30"
                >
                  <CheckCircle className="text-green-500 w-16 h-16" />
                  <h4 className="text-2xl font-bold text-green-800 dark:text-green-400">Enquiry Submitted!</h4>
                  <p className="text-green-700 dark:text-green-300">
                    Thank you for your interest. Our team will contact you shortly.
                  </p>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="text-brand-navy font-bold underline mt-4"
                  >
                    Send another enquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
                        Full Name
                      </label>
                      <input
                        {...register("name")}
                        className="w-full bg-gray-50 dark:bg-[#000c18] border border-gray-200 dark:border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all"
                        placeholder="John Doe"
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1 font-bold">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
                        Email Address
                      </label>
                      <input
                        {...register("email")}
                        className="w-full bg-gray-50 dark:bg-[#000c18] border border-gray-200 dark:border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all"
                        placeholder="john@example.com"
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1 font-bold">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
                        Phone Number
                      </label>
                      <input
                        {...register("phone")}
                        className="w-full bg-gray-50 dark:bg-[#000c18] border border-gray-200 dark:border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all"
                        placeholder="+91 00000 00000"
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1 font-bold">{errors.phone.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
                        Interested Course
                      </label>
                      <select
                        {...register("course")}
                        className="w-full bg-gray-50 dark:bg-[#000c18] border border-gray-200 dark:border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all text-gray-500"
                      >
                        <option value="">Select a course</option>
                        <option value="export-import">Export-Import Management</option>
                        <option value="shipping">Shipping & Logistics</option>
                        <option value="customs">Customs Clearance</option>
                        <option value="freight">Freight Forwarding</option>
                        <option value="forex">FOREX & Payments</option>
                      </select>
                      {errors.course && <p className="text-red-500 text-xs mt-1 font-bold">{errors.course.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
                      Message
                    </label>
                    <textarea
                      {...register("message")}
                      rows={4}
                      className="w-full bg-gray-50 dark:bg-[#000c18] border border-gray-200 dark:border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-brand-teal transition-all"
                      placeholder="Tell us more about your career goals..."
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-1 font-bold">{errors.message.message}</p>}
                  </div>

                  {error && (
                    <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-xl text-sm font-bold border border-red-100 dark:border-red-900/30">
                       {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-navy dark:bg-brand-gold text-white dark:text-brand-navy py-5 rounded-xl font-black text-lg uppercase tracking-widest hover:scale-[1.02] transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:scale-100 shadow-xl"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-6 h-6 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        Submit Enquiry
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnquiryForm;
