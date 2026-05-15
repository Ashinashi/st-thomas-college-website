import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const facilities = [
  "Ramps for easy access to buildings and classrooms",
  "Separate bathroom facilities for differently-abled individuals",
  "Spacious corridors and well-maintained pathways for smooth mobility",
  "Accessible seating arrangements in classrooms, labs, and common areas",
  "Supportive staff and faculty assistance whenever required",
];

const Disabled: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Facilities for Differently Abled" />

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
              St. Thomas College of Engineering and Technology is committed to
              creating an inclusive and accessible environment for
              differently-abled individuals. The campus is thoughtfully designed
              to ensure comfort, independence, and ease of movement.
            </p>
          </motion.div>

          {/* FACILITIES LIST */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Key Facilities
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {facilities.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-indigo-50 transition"
                >
                  {/* BULLET */}
                  <span className="text-indigo-600 text-lg mt-1">◆</span>

                  <p className="text-gray-700 text-sm">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CONCLUSION */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center text-gray-600 max-w-3xl mx-auto"
          >
            <p>
              These initiatives reflect our strong commitment to inclusivity and
              our belief in providing equal opportunities for all members of the
              campus community.
            </p>
          </motion.div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Disabled;