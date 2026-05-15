import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const features = [
  "NBA Accredited Programme ensuring quality education",
  "Experienced and highly qualified faculty",
  "Strong mentoring system for students",
  "Well-equipped laboratories and department library",
  "Active co-curricular and extra-curricular activities",
  "Consultancy projects for real-world exposure",
  "Industry collaborations and MoUs",
  "Holistic education with technical & ethical values",
];

const Civil: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Department of Civil Engineering" />

      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-6xl mx-auto space-y-12">

          {/* TITLE */}
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} className="text-center">
            
            <p className="text-green-600 font-semibold mt-2">
              Accredited by NBA (2022–2028)
            </p>
          </motion.div>

          {/* PROFILE */}
          <div className="bg-white p-8 rounded-2xl shadow-lg space-y-4">
            <p>
              The Department of Civil Engineering at St. Thomas College of
              Engineering and Technology, established in 2010, is committed to
              delivering quality technical education and fostering innovation.
            </p>

            <p>
              The department offers undergraduate and working professional
              programs, focusing on infrastructure development, research, and
              industry collaboration.
            </p>
          </div>

          {/* PROGRAMS */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">Programmes Offered</h2>

            <ul className="space-y-2 text-gray-700">
              <li>◆ B.Tech Civil Engineering (4 Years)</li>
              <li>◆ B.Tech Civil Engineering (Working Professionals – 3 Years)</li>
            </ul>
          </div>

          {/* WHY STCET */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-6">Why STCET - C.E.</h2>

            <div className="grid md:grid-cols-2 gap-4">
              {features.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="flex gap-3"
                >
                  <span className="text-blue-600">◆</span>
                  <p className="text-gray-700 text-sm">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* VISION & MISSION */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-bold text-lg mb-2">Vision</h3>
              <p>
                To create Civil Engineers who contribute to society and industry
                through technical and ethical empowerment.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-bold text-lg mb-2">Mission</h3>
              <ul className="space-y-2 text-sm">
                <li>◆ Provide conducive learning environment</li>
                <li>◆ Encourage industry-academia interaction</li>
                <li>◆ Promote socio-environmental engagement</li>
              </ul>
            </div>
          </div>

      {/* HOD */}
<div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg">
  <div className="grid md:grid-cols-3 gap-8 items-start">
    
    {/* 🔵 LEFT → IMAGE */}
    <div className="md:col-span-1 flex justify-center">
      <img
        src="https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/faculty-3.jpg"
        alt="HOD"
        className="w-full max-h-[400px] object-contain rounded-xl shadow-md bg-gray-50 p-2"
      />
    </div>

    {/* 🟢 RIGHT → CONTENT */}
    <div className="md:col-span-2">
      
      <h2 className="text-2xl md:text-3xl font-bold mb-2">
        Prof. Chris Merin Varghese
      </h2>

      <p className="text-gray-600 font-medium">
        Assistant Professor and HOD IC
      </p>

      <p className="text-blue-600 font-medium mb-4">
        chrismerin@stthomascollege.ac.in
      </p>

      <h3 className="text-lg font-semibold mb-2">
        Message from the HOD
      </h3>

      <p className="text-gray-700 leading-relaxed mb-3">
        I am delighted to extend a warm welcome to the Department of Civil Engineering at the St. Thomas College of Engineering and Technology, Chengannur.
      </p>

      <p className="text-gray-700 leading-relaxed mb-3">
        Department of Civil Engineering is accredited by National Board of Accreditation (NBA). This along with NAAC accreditation of college underscore our unwavering commitment to upholding superior standards in education and infrastructure for our students.
      </p>

      <p className="text-gray-700 leading-relaxed">
        Civil engineering is an ever-evolving field that embraces new technologies and methodologies. In today’s digital era, Information and Communication Technology (ICT) plays a pivotal role in civil engineering along with other branches of engineering. We recognize this significance and ensure that our students are proficient in utilizing cutting-edge tools alongside the basic tools like Design and Drafting, Building Information Modelling and Project planning, to tackle complex engineering challenges.
      </p>

    </div>
  </div>
</div>
          {/* NEWS */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-6">News & Events</h2>

            <ul className="space-y-3 text-sm text-gray-700">
              <li>◆ FDP on Resilient Infrastructures (June 2025)</li>
              <li>◆ AICTE ATAL FDP on Smart Cities</li>
              <li>◆ University Rank Holders Recognition</li>
              <li>◆ Semester Toppers Achievement Awards</li>
            </ul>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Civil;