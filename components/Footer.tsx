import React from "react";
import Link from "next/link";
import { Ship, Mail, Phone, MapPin } from "lucide-react";

// Custom SVG Icons for brands removed from latest lucide-react
const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

const Footer = () => {
  return (
    <footer className="bg-brand-navy text-white pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Col */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-brand-gold rounded-lg">
                <Ship className="text-brand-navy w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-widest uppercase">JIESM</span>
            </Link>
            <p className="text-gray-400 leading-relaxed font-medium">
              Jodhpur Institute of Export and Shipping Management is India's leading training center for global trade logistics and shipping careers.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/5 hover:bg-brand-gold hover:text-brand-navy rounded-lg transition-all"><FacebookIcon className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-white/5 hover:bg-brand-gold hover:text-brand-navy rounded-lg transition-all"><TwitterIcon className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-white/5 hover:bg-brand-gold hover:text-brand-navy rounded-lg transition-all"><InstagramIcon className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-white/5 hover:bg-brand-gold hover:text-brand-navy rounded-lg transition-all"><LinkedinIcon className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8 text-brand-gold uppercase tracking-widest">Our Campus</h4>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li><Link href="#home" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="#about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#courses" className="hover:text-white transition-colors">Specialized Courses</Link></li>
              <li><Link href="#knowledge" className="hover:text-white transition-colors">Knowledge Hub</Link></li>
              <li><Link href="#enquiry" className="hover:text-white transition-colors">Enquiry Form</Link></li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-lg font-bold mb-8 text-brand-gold uppercase tracking-widest">Top Courses</h4>
            <ul className="space-y-4 text-gray-400 font-medium text-sm">
              <li>Export-Import Management</li>
              <li>Shipping & Logistics</li>
              <li>Customs Clearance (CHA)</li>
              <li>Freight Forwarding</li>
              <li>International Payments</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-8 text-brand-gold uppercase tracking-widest">Contact Info</h4>
            <ul className="space-y-6">
              <li className="flex gap-3 items-start">
                <MapPin className="text-brand-teal w-5 h-5 shrink-0" />
                <span className="text-gray-400 text-sm leading-relaxed">
                  Near Railway Station, <br />
                  Jodhpur, Rajasthan, India
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="text-brand-teal w-5 h-5 shrink-0" />
                <span className="text-gray-400 text-sm font-bold">+91 99999 00000</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="text-brand-teal w-5 h-5 shrink-0" />
                <span className="text-gray-400 text-sm font-bold">info@jiesm.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} JIESM - Jodhpur Institute of Export and Shipping Management.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">Owned by</span>
            <span className="text-brand-gold font-black uppercase text-sm">Rais Ahmed</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
