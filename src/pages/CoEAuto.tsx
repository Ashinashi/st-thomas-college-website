import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const staff = [
  {
    category: "Controller of Examinations",
    members: [
      {
        name: "Dr. Vipin Gopan",
        role: "Controller of Examinations",
        email: "coe@stthomascollege.ac.in",
        image: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/vipin-me.jpg",
      },
    ],
  },
  {
    category: "Deputy Controller of Examinations",
    members: [
      {
        name: "Prof. Bejoy Antony",
        role: "Deputy Controller (Examinations)",
        email: "dycoeconduction@stthomascollege.ac.in",
        image: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/06/IMG-20250416-WA0002.jpg",
      },
      {
        name: "Prof. Rejeenth V R",
        role: "Deputy Controller (Valuation)",
        email: "dycoevaluation@stthomascollege.ac.in",
        image: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/03/Rejeenth-V-R-CSE.jpg",
      },
    ],
  },
  {
    category: "Assistant Controllers",
    members: [
      {
        name: "Prof. Roshin Thomas Varughese",
        role: "Assistant Controller",
        email: "roshinthomas@stthomascollege.ac.in",
        image: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/roshin-me.jpg",
      },
      {
        name: "Prof. Chinjulekshmi P S",
        role: "Assistant Controller",
        email: "chinjulekshmi@stthomascollege.ac.in",
        image: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/chinjulekshmi.jpg",
      },
      {
        name: "Prof. Sunu S Suresh",
        role: "Assistant Controller",
        email: "sunusandeep089@stthomascollege.ac.in",
        image: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/sunu.jpg",
      },
      {
        name: "Prof. Helen Thomas",
        role: "Assistant Controller",
        email: "helen@stthomascollege.ac.in",
        image: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/02/Helen-Thomas.jpg",
      },
    ],
  },
];

const CoEAuto: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Office of the Controller of Examinations (Autonomous)" />

      <div className="bg-gray-50  py-14 px-4">
        <div className="max-w-6xl mx-auto">

          {/* TITLE */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            
            <p className="text-gray-600 max-w-2xl mx-auto">
              The Office of the Controller of Examinations (CoE) ensures smooth
              conduct of examinations, evaluation, and timely publication of
              results with transparency and integrity.
            </p>
          </motion.div>

          {/* SECTIONS */}
          {staff.map((section, index) => (
            <div key={index} className="mb-14">

              {/* SECTION TITLE */}
              <motion.h2
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="text-2xl font-semibold text-gray-800 mb-6 border-l-4 border-blue-600 pl-4"
              >
                {section.category}
              </motion.h2>

              {/* CARDS */}
              <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {section.members.map((person, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
                  >
                    <img
                      src={person.image}
                      alt={person.name}
                      className="w-full h-56 object-cover"
                    />

                    <div className="p-5 text-center">
                      <h3 className="text-lg font-semibold text-gray-800">
                        {person.name}
                      </h3>
                      <p className="text-sm text-blue-600 mb-2">
                        {person.role}
                      </p>
                      <p className="text-xs text-gray-500 mb-4">
                        {person.email}
                      </p>

                      <button className="text-sm px-4 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition">
                        View Full Profile
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}

        </div>
      </div>

      <Footer />
    </>
  );
};

export default CoEAuto;