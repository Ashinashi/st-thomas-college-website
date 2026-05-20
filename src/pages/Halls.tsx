import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const Halls: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Conference & Seminar Halls" />

      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-6xl mx-auto space-y-16">

          {/* TITLE */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            
          </motion.div>

          {/* CONFERENCE HALL */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Conference Hall
            </h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              Welcome to the Conference Hall at STCET, a premier venue for
              academic and professional events. Designed to facilitate a wide
              range of gatherings, it is equipped with state-of-the-art
              technology and modern amenities to ensure a seamless experience.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              The hall offers a spacious and adaptable environment, perfect for
              conferences, seminars, workshops, and guest lectures. With
              advanced audiovisual systems, high-speed internet, and comfortable
              seating, it supports both large-scale presentations and intimate
              discussions.
            </p>

            <p className="text-gray-700 leading-relaxed">
              Our dedicated event management team ensures smooth coordination,
              making it an ideal venue for academic and professional excellence.
            </p>

            {/* IMAGES */}
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              {[
                "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Conference-room.jpg",
                "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/seminar-hall.jpg",
              ].map((img, i) => (
                <motion.img
                  key={i}
                  src={img}
                  alt="Conference Hall"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.2 }}
                  className="rounded-xl shadow-md hover:scale-105 transition"
                />
              ))}
            </div>
          </motion.div>

          {/* SEMINAR HALL */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Seminar Hall
            </h2>

            <p className="text-gray-700 leading-relaxed mb-4">
              Welcome to the Seminar Hall at STCET, an ideal space for academic
              discourse and collaborative learning. It supports lectures,
              workshops, panel discussions, and small conferences.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              Strategically located on campus, the Seminar Hall features
              flexible seating, advanced audiovisual tools, and a layout
              designed to enhance engagement and interaction.
            </p>

            <p className="text-gray-700 leading-relaxed">
              The space encourages open dialogue and collaboration, supported by
              dedicated staff to ensure a smooth and successful event experience.
            </p>

            {/* IMAGES */}
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              {[
                "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Conference-room1.jpg",
                "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/seminar-hall1.jpg",
              ].map((img, i) => (
                <motion.img
                  key={i}
                  src={img}
                  alt="Seminar Hall"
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

export default Halls;