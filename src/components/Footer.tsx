import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Facebook, Linkedin, Twitter, Instagram } from "lucide-react";
import AnimatedSection, { staggerContainer, staggerItem } from "./AnimatedSection";

import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {/* LEFT SECTION */}
          <motion.div variants={staggerItem}>
            
            {/* LOGO + TITLE */}
            <div className="flex flex-col items-start mb-4">
              <img
                src={logo}
                alt="St Thomas College"
                className="h-24 w-69 object-contain mb-2"  // ✅ UPDATED SIZE
              />
              <span className="font-heading font-bold text-lg leading-snug">
                St. Thomas College of Engineering & Technology
              </span>
            </div>

            <p className="text-sm opacity-70 leading-relaxed mb-4">
              Providing world-class education. Empowering students to become leaders, innovators, and change-makers.
            </p>

            <div className="flex gap-3">
              
              <a
                href="https://www.facebook.com/stthomascollege.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <motion.div
                  whileHover={{ scale: 1.2, y: -3 }}
                  className="w-8 h-8 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </motion.div>
              </a>

              <a
                href="https://linkedin.com/company/yourpage"
                target="_blank"
                rel="noopener noreferrer"
              >
                <motion.div
                  whileHover={{ scale: 1.2, y: -3 }}
                  className="w-8 h-8 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </motion.div>
              </a>

              <a
                href="https://twitter.com/st_thomascollege"
                target="_blank"
                rel="noopener noreferrer"
              >
                <motion.div
                  whileHover={{ scale: 1.2, y: -3 }}
                  className="w-8 h-8 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                </motion.div>
              </a>

              <a
                href="https://www.instagram.com/st.thomascollegechengannur/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <motion.div
                  whileHover={{ scale: 1.2, y: -3 }}
                  className="w-8 h-8 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </motion.div>
              </a>

            </div>
          </motion.div>

          {/* CONTACT */}
          <motion.div variants={staggerItem}>
            <h3 className="font-heading font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm opacity-70">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1" />
                St. Thomas College of Engineering & Technology Kozhuvalloor P.O, Chengannur Alappuzha Dist, Kerala – 689 521.
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Tel: 0479-2369993, 2369994
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                info@stthomascollege.ac.in
              </p>
            </div>
          </motion.div>

          {/* SUBSCRIBE */}
          <motion.div variants={staggerItem}>
            <h3 className="font-heading font-semibold mb-4">Get Connected</h3>
            <p className="text-sm opacity-70 mb-4">
              Subscribe to stay updated with latest news, events, and admission information.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-2 rounded-l text-sm text-foreground bg-background flex-1 outline-none"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="bg-accent text-accent-foreground px-4 py-2 rounded-r text-sm font-semibold hover:opacity-90"
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="border-t border-primary-foreground/10 py-4">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between text-xs opacity-50">
          <p>© 2026 Hobots. All rights reserved.</p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <Link to="/about/disclosure" className="hover:opacity-100 transition-opacity">
              Disclaimer
            </Link>
            <Link to="/about/disclosure" className="hover:opacity-100 transition-opacity">
              Privacy Policy
            </Link>
            <Link to="/about/disclosure" className="hover:opacity-100 transition-opacity">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;