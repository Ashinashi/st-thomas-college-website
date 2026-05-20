import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const mensFeatures = [
  "24/7 Security with surveillance and staff",
  "Nutritious and diverse dining facilities",
  "Laundry services for convenience",
  "Recreational areas including gym, sports & internet",
];

const womensFeatures = [
  "24/7 Security with enhanced safety measures",
  "Healthy and varied meal options",
  "On-site laundry facilities",
  "Recreational areas with fitness & social activities",
];

const Hostel: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Hostel" />

      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-6xl mx-auto space-y-12">

          {/* TITLE */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            
          </motion.div>

          {/* INTRO */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="bg-white rounded-2xl shadow-lg p-8 text-gray-700 leading-relaxed"
          >
            <p>
              Welcome to the Hostel Facilities at STCET, where we provide a
              comfortable, safe, and inclusive living environment. Our men’s
              and women’s hostels are designed to offer a home away from home,
              fostering a sense of community and belonging.
            </p>
          </motion.div>

          {/* MEN'S HOSTEL */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Men’s Hostel
            </h2>

            <p className="text-gray-700 mb-4">
              The Men’s Hostel offers well-furnished rooms with single, double,
              and triple occupancy. Each room includes study desks, chairs,
              shelves, and storage. Common spaces such as lounges and study
              halls enhance the living experience.
            </p>

            {/* BULLETS */}
            <div className="grid md:grid-cols-2 gap-4">
              {mensFeatures.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-blue-600 text-lg mt-1">◆</span>
                  <p className="text-gray-700 text-sm">{item}</p>
                </div>
              ))}
            </div>

            {/* IMAGES */}
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              {[
                "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/Hostel-1.jpg",
                "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/Hostel-1.jpg",
              ].map((img, i) => (
                <motion.img
                  key={i}
                  src={img}
                  alt="Men Hostel"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.2 }}
                  className="rounded-xl shadow-md hover:scale-105 transition"
                />
              ))}
            </div>
          </motion.div>

          {/* WOMEN'S HOSTEL */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Women’s Hostel
            </h2>

            <p className="text-gray-700 mb-4">
              The Women’s Hostel provides a secure and nurturing environment
              with modern rooms, study spaces, and essential facilities
              designed for comfort and safety.
            </p>

            {/* BULLETS */}
            <div className="grid md:grid-cols-2 gap-4">
              {womensFeatures.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-pink-600 text-lg mt-1">◆</span>
                  <p className="text-gray-700 text-sm">{item}</p>
                </div>
              ))}
            </div>

            {/* IMAGES */}
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              {[
                "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/Hostel-1.jpg",
                "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/Hostel-1.jpg",
              ].map((img, i) => (
                <motion.img
                  key={i}
                  src={img}
                  alt="Women Hostel"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.2 }}
                  className="rounded-xl shadow-md hover:scale-105 transition"
                />
              ))}
            </div>
          </motion.div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Hostel;