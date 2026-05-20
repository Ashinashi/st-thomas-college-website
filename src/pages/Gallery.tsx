import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const images = [
  "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/academic-gallery1.jpg",
  "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/academic-gallery2.jpg",
  "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/academic-gallery3.jpg",
];

const Gallery: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Academic Gallery" />

      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-6xl mx-auto space-y-10">

          {/* TITLE */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            
          </motion.div>

          {/* CONTENT */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="bg-white rounded-2xl shadow-lg p-8 text-gray-700 leading-relaxed space-y-5"
          >
            <p>
              Welcome to the Academic Gallery at STCET, a vibrant hub for
              artistic and intellectual exploration. The gallery showcases a
              diverse array of exhibitions spanning arts, technology,
              engineering, and science.
            </p>

            <p>
              Located at the heart of the campus, it serves as a dynamic space
              where students, faculty, and the community engage with creative
              works and scholarly projects. Featuring contributions from both
              internal and external collections, the gallery inspires
              creativity and meaningful dialogue.
            </p>

            <p>
              We regularly host educational programs such as lectures,
              workshops, and guided tours to provide deeper insights into the
              exhibits. These initiatives encourage interdisciplinary
              collaboration and enrich the academic experience.
            </p>

            <p>
              Join us to explore a world of creativity and knowledge — whether
              you are an art enthusiast, student, or researcher, this is where
              ideas come to life.
            </p>
          </motion.div>

          {/* IMAGE GRID */}
          <div className="grid md:grid-cols-3 gap-6">
            {images.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2 }}
                className="overflow-hidden rounded-xl shadow-md"
              >
                <img
                  src={img}
                  alt="Academic Gallery"
                  className="w-full h-64 object-cover hover:scale-110 transition duration-300"
                />
              </motion.div>
            ))}
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Gallery;