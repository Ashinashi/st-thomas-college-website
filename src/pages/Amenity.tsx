import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const features = [
  {
    title: "Study and Lounge Areas",
    desc: "Comfortable spaces with high-speed internet and charging stations for studying or socializing.",
  },
  {
    title: "Recreational Facilities",
    desc: "Indoor and outdoor options including gym, game rooms, and sports courts.",
  },
  {
    title: "Health and Wellness Services",
    desc: "Health clinic, counseling services, and wellness programs for student well-being.",
  },
  {
    title: "Food and Beverage Options",
    desc: "Food court, cafes, and snack bars with diverse dining choices.",
  },
  {
    title: "Retail and Convenience Stores",
    desc: "Shops for textbooks, supplies, personal care items, and daily essentials.",
  },
  {
    title: "Event Spaces",
    desc: "Multipurpose halls and auditoriums for workshops and cultural events.",
  },
  {
    title: "Banking and Postal Services",
    desc: "ATM, banking facilities, and postal services for easy access.",
  },
];

const Amenity: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Students Amenity Centre" />

      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-6xl mx-auto space-y-10">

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
              Welcome to the Students’ Amenity Centre at STCET, your go-to hub
              for essential services and recreational activities designed to
              enhance campus life. It provides a supportive and engaging
              environment where students can relax, connect, and thrive.
            </p>
          </motion.div>

          {/* FEATURES */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Key Features & Services
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {features.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4 p-4 rounded-xl hover:bg-blue-50 transition"
                >
                  {/* CUSTOM BULLET */}
                  <div className="text-blue-600 text-xl mt-1">◆</div>

                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* IMAGE GALLERY */}
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "https://images.unsplash.com/photo-1562774053-701939374585",
              "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d",
            ].map((img, i) => (
              <motion.img
                key={i}
                src={img}
                alt="Amenity Centre"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.2 }}
                className="rounded-xl shadow-md hover:scale-105 transition"
              />
            ))}
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Amenity;