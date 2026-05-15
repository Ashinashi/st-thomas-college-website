import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const results = [
  {
    title:
      "Publication of Results – Third Semester B.Tech Degree (Working Professionals) Examination (Supplementary) – January 2026 (STC WP 2025 Scheme)",
    link: "https://stthomaserp.in/st-thomas-examcell/examresults",
  },
  {
    title:
      "Publication of Results – First Semester B.Tech Degree Examination (Supplementary) January 2026 (STC 2025 Scheme)",
    link: "https://stthomaserp.in/st-thomas-examcell/examresults",
  },
  {
    title:
      "Publication of Results – First Semester B.Tech Degree Examination (Regular) December 2025 (STC 2025 Scheme)",
    link: "https://stthomaserp.in/st-thomas-examcell/examresults",
  },
  {
    title:
      "THIRD SEMESTER B.TECH DEGREE WORKING PROFESSIONALS EXAMINATION (R) NOVEMBER 2025 (STC 2025 SCHEME)",
    link: "https://stthomaserp.in/st-thomas-examcell/examresults",
  },
];

const Results: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Results" />

      {/* HEADER */}
      <div className="bg-gray-100 py-10 text-center">
        
      </div>

      {/* LIST */}
      <div className="bg-gray-50  py-10 px-4">
        <div className="max-w-6xl mx-auto">

          {results.map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="block w-full bg-white mb-4 px-6 py-4 rounded-xl shadow-sm hover:shadow-lg hover:bg-purple-50 transition"
            >
              <div className="flex items-start gap-3">
                
                {/* BULLET */}
                <span className="text-purple-600 text-xl mt-1">●</span>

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

export default Results;