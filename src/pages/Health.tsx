import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const gymEquipment = [
  "6 Station Multi-Gym",
  "Chest Press",
  "Leg Press",
  "Pec-dec",
  "Rowing & Lat Pull",
  "Leg Extension",
  "Twister",
  "Cable Cross Over",
  "Ab Board",
  "Bench Press",
  "Weight Plate Stand",
  "Adjustable Weight Bench",
  "Leg Press Hack Squat Machine",
  "Cam Series Leg Extension / Leg Curl Machine",
  "Rubber Covered Hex Dumbbells",
  "Treadmill",
  "Elliptical Cross Trainer Machine",
];

const Health: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Health Facilities" />

      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-6xl mx-auto space-y-12">

          {/* TITLE */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            
          </motion.div>

          {/* NURSING STATION */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg p-8 space-y-4"
          >
            <h2 className="text-2xl font-semibold text-gray-800">
              Nursing Station
            </h2>

            <p className="text-gray-700 leading-relaxed">
              St. Thomas College of Engineering and Technology is committed to
              ensuring the health and well-being of all students, faculty, and
              staff. The campus nursing station is equipped to provide immediate
              medical assistance and support.
            </p>

            <p className="text-gray-700 leading-relaxed">
              Each department and laboratory is provided with fully equipped
              first aid kits to handle minor injuries and emergencies.
            </p>

            <p className="text-gray-700 leading-relaxed">
              Our visiting doctor, <strong>Dr. Judy Babu Thomas</strong>, is
              available for regular consultations and check-ups, offering
              professional medical advice to the campus community.
            </p>

            <p className="text-gray-700 leading-relaxed">
              The institution also has an MoU with <strong>Sanjeevani Hospital</strong>,
              ensuring priority medical assistance and advanced healthcare
              services during emergencies.
            </p>

            {/* IMAGE */}
            <motion.img
              src="https://images.unsplash.com/photo-1580281657527-47e4e8d7f4f5"
              alt="Health Facility"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="rounded-xl shadow-md mt-4 hover:scale-105 transition"
            />
          </motion.div>

          {/* GYMNASIUM */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Gymnasium
            </h2>

            {/* EQUIPMENT LIST */}
            <div className="grid md:grid-cols-2 gap-4">
              {gymEquipment.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start gap-3 p-2 hover:bg-green-50 rounded-lg transition"
                >
                  {/* BULLET */}
                  <span className="text-green-600 text-lg mt-1">◆</span>

                  <p className="text-gray-700 text-sm">{item}</p>
                </motion.div>
              ))}
            </div>

            {/* IMAGE */}
            <motion.img
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b"
              alt="Gym"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="rounded-xl shadow-md mt-6 hover:scale-105 transition"
            />
          </motion.div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Health;