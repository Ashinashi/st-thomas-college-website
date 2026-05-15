import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const features = [
  "Diverse menu with snacks, meals, and beverages",
  "Fresh salads, sandwiches, and international cuisines",
  "Daily specials made with locally sourced ingredients",
  "Eco-friendly practices and waste reduction initiatives",
  "Healthy and nutritious food options",
  "Comfortable seating and friendly ambiance",
];

const Canteen: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Canteen / Cafeteria" />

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
            className="bg-white rounded-2xl shadow-lg p-8 text-gray-700 leading-relaxed space-y-4"
          >
            <p>
              Welcome to the College Cafeteria at STCET, the perfect place to
              relax, refuel, and connect with friends. Our cafeteria offers a
              diverse menu designed to cater to all tastes and dietary
              preferences.
            </p>

            <p>
              Located centrally on campus, it provides a comfortable and
              inviting atmosphere for quick snacks or relaxed meals. From fresh
              salads and hearty sandwiches to international cuisines and daily
              specials, every meal is crafted to be enjoyable.
            </p>

            <p>
              We are also committed to sustainability and healthy living through
              eco-friendly practices, waste reduction, and nutritious food
              options that support student well-being.
            </p>

            <p>
              More than just a dining space, the cafeteria is a vibrant community
              hub where students, faculty, and staff come together to socialize,
              collaborate, and unwind.
            </p>
          </motion.div>

          {/* FEATURES */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Highlights
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {features.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-orange-50 transition"
                >
                  {/* BULLET */}
                  <span className="text-orange-600 text-lg mt-1">◆</span>

                  <p className="text-gray-700 text-sm">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* IMAGE */}
          <motion.img
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9"
            alt="Cafeteria"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="rounded-2xl shadow-md hover:scale-105 transition"
          />

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Canteen;