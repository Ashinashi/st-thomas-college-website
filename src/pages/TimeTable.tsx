import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const timetables = [
  {
    title:
      "Time Table for First Semester B.Tech Degree Examination (R) – December 2025 (STC 2025 Scheme) Lab Examination",
    link: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/11/5_S1-Regular-Lab-Exam.pdf",
  },
  {
    title:
      "Time Table for First Semester B.Tech Degree Examination (R) – December 2025 (STC 2025 Scheme)",
    link: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/11/4_S1-Regular-Exam.pdf",
  },
  {
    title:
      "Time Table for Third Semester B.Tech Degree (Working Professionals) Examination (Regular) – November 2025 (STC 2025 Scheme)",
    link: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/11/3_WP-Exam.pdf",
  },
  {
    title:
      "Time Table for Third Semester B.Tech Degree (Working Professionals) Examination (Regular) – November 2025 (STC 2025 Scheme) – Lab Examinations",
    link: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/11/2_WP-lab-examination.pdf",
  },
];

const TimeTable: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Time Table" />

      {/* HEADER */}
      <div className="bg-gray-100 py-10 text-center">
        
      </div>

      {/* LIST */}
      <div className="bg-gray-50  py-10 px-4">
        <div className="max-w-6xl mx-auto">

          {timetables.map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="block w-full bg-white mb-4 px-6 py-4 rounded-xl shadow-sm hover:shadow-lg hover:bg-green-50 transition"
            >
              <div className="flex items-start gap-3">
                
                {/* BULLET */}
                <span className="text-green-600 text-xl mt-1">●</span>

                {/* TEXT */}
                <p className="text-gray-800 text-sm md:text-base leading-relaxed">
                  {item.title}
                </p>
              </div>
            </motion.a>
          ))}

        </div>
      </div>

      <Footer />
    </>
  );
};

export default TimeTable;