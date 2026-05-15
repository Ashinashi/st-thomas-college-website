import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const stcStudents = [
  "Bestin Jacob",
  "Jyothy Lakshmi",
  "Sudhi P S",
  "Kishor V Gopal",
  "Navaneeth Nalesh C T",
  "Arjun K M",
];

const uitmStudents = [
  "Amirah Hanis binti Azman",
  "Amirul Amri bin Ahmad Nizam",
  "Awangku Muhammad Dzul Hisyam bin Awang Basuandi",
  "Muhamad Ariff Fahmi bin Md Amin Hamzas",
  "Muhamad Zahiruddin bin Razlan",
  "Norshamimie binti Mohd Nazir",
];

const International: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="International Student Mobility Program" />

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
            className="bg-white rounded-2xl shadow-lg p-8 text-gray-700 leading-relaxed space-y-4"
          >
            <p>
              St. Thomas College of Engineering and Technology (STC) has signed
              a Memorandum of Understanding (MoU) with Universiti Teknologi MARA
              (UiTM), Malaysia, to promote student and faculty exchange programs
              and collaborative research initiatives.
            </p>

            <p>
              This partnership provides international exposure, access to
              advanced research facilities, and opportunities for cross-cultural
              learning. The first exchange program took place during the
              2024–2025 academic year, marking a milestone in global academic
              collaboration.
            </p>
          </motion.div>

          {/* STC TO UiTM */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg p-8 space-y-4"
          >
            <h2 className="text-2xl font-semibold text-gray-800">
              STC to UiTM: Exploring Research & Innovation
            </h2>

            <p className="text-gray-700">
              From June 16–22, 2024, STC students participated in an enriching
              exchange program at UiTM, Malaysia. They explored advanced labs,
              research facilities, and interacted with faculty and students,
              gaining valuable academic insights.
            </p>

            <p className="text-gray-700">
              The experience also included cultural exposure, helping students
              build international connections and understand global diversity.
            </p>

            {/* STUDENTS */}
            <div className="grid md:grid-cols-2 gap-3 mt-4">
              {stcStudents.map((name, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-blue-600">◆</span>
                  <p className="text-sm text-gray-700">{name}</p>
                </div>
              ))}
            </div>

            {/* IMAGE */}
            <motion.img
              src="https://images.unsplash.com/photo-1523580494863-6f3031224c94"
              alt="Exchange Program"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="rounded-xl shadow-md mt-4 hover:scale-105 transition"
            />
          </motion.div>

          {/* UiTM TO STC */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg p-8 space-y-4"
          >
            <h2 className="text-2xl font-semibold text-gray-800">
              UiTM to STC: Kerala’s Innovation Ecosystem
            </h2>

            <p className="text-gray-700">
              From November 17–23, 2024, UiTM students visited STC as part of the
              exchange program. They explored Kerala’s innovation ecosystem
              through visits to leading institutions.
            </p>

            <p className="text-gray-700">
              The delegation also conducted a seminar on sustainable initiatives
              in Malaysia, encouraging discussions on global environmental
              challenges and solutions.
            </p>

            {/* STUDENTS */}
            <div className="grid md:grid-cols-2 gap-3 mt-4">
              {uitmStudents.map((name, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-green-600">◆</span>
                  <p className="text-sm text-gray-700">{name}</p>
                </div>
              ))}
            </div>

            {/* IMAGE */}
            <motion.img
              src="https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d"
              alt="International Collaboration"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="rounded-xl shadow-md mt-4 hover:scale-105 transition"
            />
          </motion.div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default International;