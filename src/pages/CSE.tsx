import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const features = [
  "Strong programming, problem-solving & project management skills",
  "Exposure to AI, ML, Data Science & Cybersecurity",
  "Cutting-edge research opportunities",
  "Industry collaboration, internships & consultancy",
  "Innovation & startup culture encouragement",
  "Strong community and industry engagement",
];

const programOutcomes = [
  "PO1: Apply knowledge of mathematics, science, and engineering fundamentals.",
  "PO2: Analyze complex engineering problems using research and principles.",
  "PO3: Design solutions considering societal and environmental factors.",
  "PO4: Conduct research-based investigations and interpret data.",
  "PO5: Use modern engineering and IT tools effectively.",
  "PO6: Understand societal, legal, and cultural responsibilities.",
  "PO7: Promote sustainability in engineering solutions.",
  "PO8: Follow ethical principles in professional practice.",
  "PO9: Work effectively in teams and multidisciplinary environments.",
  "PO10: Communicate effectively with society and professionals.",
  "PO11: Apply project management and financial principles.",
  "PO12: Engage in lifelong learning.",
];

const CSE: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Computer Science & Engineering" />

      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-6xl mx-auto space-y-12">

          {/* TITLE */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            
            <p className="text-green-600 font-semibold mt-2">
              NBA Accredited (2022–2025)
            </p>
          </motion.div>

          {/* PROFILE */}
          <div className="bg-white p-8 rounded-2xl shadow-lg space-y-4">
            <p>
              The Department of Computer Science and Engineering is committed to
              developing top-class technical professionals capable of driving
              innovation and excellence in the IT industry.
            </p>
            <p>
              With state-of-the-art laboratories and value-based education, the
              department equips students with skills required to adapt to
              emerging technologies and evolving industry demands.
            </p>
          </div>

          {/* WHY STCCSE */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-6">WHY STCCSE</h2>

            <div className="grid md:grid-cols-2 gap-4">
              {features.map((item, i) => (
                <div key={i} className="flex gap-3">
                  <span className="text-blue-600">◆</span>
                  <p className="text-sm text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* VISION & MISSION */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-bold text-lg mb-2">Vision</h3>
              <p>
                To create industry-ready and socially responsible Computer
                Science Engineers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-bold text-lg mb-2">Mission</h3>
              <ul className="space-y-2 text-sm">
                <li>◆ Encourage analytical and innovative thinking</li>
                <li>◆ Promote industry-academia interaction</li>
                <li>◆ Engage with society through outreach programs</li>
              </ul>
            </div>
          </div>

          {/* ✅ HOD WITH IMAGE */}
          <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg">
            <div className="grid md:grid-cols-3 gap-8 items-start">

              {/* 🔵 IMAGE */}
              <div className="md:col-span-1">
                <img
                  src="https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/hod-1.jpg"
                  alt="HOD"
                  className="w-full h-auto object-contain rounded-xl shadow-md"
                />
              </div>

              {/* 🟢 CONTENT */}
              <div className="md:col-span-2">

                <h2 className="text-2xl md:text-3xl font-bold mb-2">
                  Dr. Ram Mohan
                </h2>

                <p className="text-gray-600 font-medium">
                  Head of the Department
                </p>

                <p className="text-blue-600 font-medium mb-4">
                  hodcse@stthomascollege.ac.in
                </p>

                <h3 className="text-lg font-semibold mb-2">
                  Message from the HoD
                </h3>

                <p className="text-gray-700 leading-relaxed">
                  Our department continues to excel in teaching and research
                  across Artificial Intelligence, Cybersecurity, Data Science,
                  and Software Engineering. We are committed to equipping
                  students with strong technical and problem-solving skills to
                  thrive in the rapidly evolving technology landscape.
                </p>

              </div>
            </div>
          </div>

          {/* PROGRAM OUTCOMES */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-6">
              Program Outcomes (PO)
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {programOutcomes.map((po, i) => (
                <div key={i} className="flex gap-3">
                  <span className="text-green-600">◆</span>
                  <p className="text-sm text-gray-700">{po}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default CSE;