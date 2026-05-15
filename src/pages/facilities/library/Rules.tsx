import React from "react";
import Header from "../../../components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "../../../components/Footer";
import { motion } from "framer-motion";
import {
  BookOpen,
  Bell,
  Search,
  Smartphone,
  Globe,
  Printer,
  ShieldCheck,
} from "lucide-react";

const services = [
  { title: "Lending Services", icon: <BookOpen size={22} /> },
  { title: "Reference & Referral Services", icon: <Search size={22} /> },
  { title: "Current Awareness Services", icon: <Bell size={22} /> },
  { title: "User Education", icon: <BookOpen size={22} /> },
  { title: "Newspaper Services", icon: <BookOpen size={22} /> },
  { title: "OPAC / WEB OPAC / Android App", icon: <Smartphone size={22} /> },
  { title: "Online Access to E-Resources", icon: <Globe size={22} /> },
  { title: "Digital Library", icon: <Globe size={22} /> },
  { title: "Reprographic Services", icon: <Printer size={22} /> },
];

const rules = [
  "Silence must be maintained inside the library.",
  "No group discussions are permitted in the library.",
  "Personal belongings must be kept at the property counter.",
  "Printed materials and issued books are not allowed inside the library.",
  "Use of mobile phones is strictly prohibited.",
  "ID card and uniform are mandatory for entry.",
  "Sign the register kept at the entrance before entering.",
  "No books/materials may be taken out without librarian permission.",
  "The librarian reserves the right to recall borrowed books anytime.",
  "Refreshments are not allowed on library premises.",
  "Students may use the library during breaks and after class hours.",
  "Books are issued only on production of valid ID card.",
  "Issued books must be checked while borrowing.",
  "Books are issued for 14 days and can be renewed once.",
  "Fine of ₹1 per day per book after due date.",
  "Do not mark, tear, highlight or damage books.",
  "All books are barcoded; damaged barcode fine ₹50.",
  "Reference books are available for in-library use only.",
  "Journals and magazines are arranged section-wise.",
  "Users shall not damage or deface any library property.",
];

const galleryImages = [
  "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/central-library-2.jpg",
  "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/central-library-3.jpg",
  "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/central-library-4.jpg",
  "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/central-library-5.jpg",
  "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/central-library-6.jpg",
];

const LibraryRules = () => {
  return (
    <>
      <Header />
      <PageBanner title="Services, Rules & Regulations" />

      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto space-y-14">

          {/* SERVICES */}
          <div className="bg-white shadow-xl rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-navy mb-8 text-center">
              Library Services
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {services.map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="border rounded-xl p-5 flex items-center gap-4 bg-gray-50 hover:shadow-md transition"
                >
                  <div className="bg-blue-600 text-white p-3 rounded-xl">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold text-gray-800">{item.title}</h3>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RULES */}
          <div className="bg-white shadow-xl rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-navy mb-8 text-center">
              Rules & Regulations
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {rules.map((rule, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 border rounded-xl bg-gray-50"
                >
                  <ShieldCheck
                    size={20}
                    className="text-green-600 mt-1 shrink-0"
                  />
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {rule}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* AUTO SCROLL IMAGE GALLERY */}
          <div className="bg-white shadow-xl rounded-2xl p-8 overflow-hidden">
            <h2 className="text-3xl font-bold text-navy mb-8 text-center">
              Library Gallery
            </h2>

            <div className="relative w-full overflow-hidden">
              <motion.div
                className="flex gap-6"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  repeat: Infinity,
                  duration: 25,
                  ease: "linear",
                }}
              >
                {[...galleryImages, ...galleryImages].map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`Library ${index + 1}`}
                    className="w-80 h-56 object-cover rounded-2xl shadow-md flex-shrink-0"
                  />
                ))}
              </motion.div>
            </div>

            <p className="text-center text-sm text-gray-500 mt-5">
              Replace image URLs with your uploaded library photos.
            </p>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default LibraryRules;
