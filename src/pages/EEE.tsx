import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const features = [
  "Strong foundation in Power Systems, Power Electronics & Control Systems",
  "Well-equipped advanced laboratories",
  "Regular workshops, FDPs & conferences",
  "Internship opportunities at KSEB, KELTRON, TELK",
  "Active student bodies like IEEE & ISTE",
  "Excellent placement opportunities in core & IT sectors",
];

const programOutcomes = [
  "PO1: Apply knowledge of mathematics, science and engineering.",
  "PO2: Analyze complex engineering problems.",
  "PO3: Design solutions considering societal needs.",
  "PO4: Conduct research-based investigations.",
  "PO5: Use modern engineering tools effectively.",
  "PO6: Understand societal, legal and cultural responsibilities.",
  "PO7: Promote sustainability in engineering solutions.",
  "PO8: Follow professional ethics.",
  "PO9: Work effectively in teams.",
  "PO10: Communicate effectively.",
  "PO11: Apply project management principles.",
  "PO12: Engage in lifelong learning.",
];

const EEE: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Electrical & Electronics Engineering" />

      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-6xl mx-auto space-y-12">

          {/* TITLE */}
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} className="text-center">
            
          </motion.div>

          {/* PROFILE */}
          <div className="bg-white p-8 rounded-2xl shadow-lg space-y-4">
            <p>
              The Department of Electrical and Electronics Engineering,
              established in 2010, focuses on providing value-based education
              and preparing graduates for modern technological challenges.
            </p>

            <p>
              The department emphasizes Power Systems, Power Electronics,
              Drives, and Control Systems, supported by experienced faculty and
              modern laboratory facilities.
            </p>
          </div>

          {/* WHY EEE */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-6">
              Why Electrical & Electronics Engineering
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {features.map((item, i) => (
                <motion.div key={i} className="flex gap-3">
                  <span className="text-blue-600">◆</span>
                  <p className="text-sm text-gray-700">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* HOD */}
          <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg">
  <div className="grid md:grid-cols-3 gap-8 items-start">
    
    {/* 🔵 LEFT → IMAGE */}
    <div className="md:col-span-1 flex justify-center">
      <img
        src="https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/hod-pic.jpg"
        alt="HOD EEE"
        className="w-full max-h-[400px] object-contain rounded-xl shadow-md bg-gray-50 p-2"
      />
    </div>

    {/* 🟢 RIGHT → CONTENT */}
    <div className="md:col-span-2">
      
      <h2 className="text-2xl md:text-3xl font-bold mb-2">
        Dr. Manoj Kumar T
      </h2>

      <p className="text-gray-600 font-medium">
        Associate Professor & HOD
      </p>

      <p className="text-blue-600 font-medium mb-4">
        manojkumar@stthomascollege.ac.in
      </p>

      <h3 className="text-lg font-semibold mb-2">
        Message from the HoD
      </h3>

      <p className="text-gray-700 leading-relaxed mb-3">
        It is a pleasure to head the Department of Electrical and Electronics Engineering at St. Thomas College of Engineering & Technology, Kozhuvalloor, Chengannur. Our Department was established in 2010. The Department seeks to combine excellence in education with service to the industry.
      </p>

      <p className="text-gray-700 leading-relaxed mb-3">
        As we know that we cannot imagine the world without electricity, and nowadays, electrical and electronic devices have become an essential and inevitable part of our daily lives. Our goal is to provide students with a balance of intellectual and practical experiences that enable them to serve a variety of societal needs.
      </p>

      <p className="text-gray-700 leading-relaxed mb-3">
        The Department faculty have sound knowledge in emerging research areas like Adaptive & Robust control schemes for power electronic applications, High voltage power systems, Electrical machines and drives, Control of electric vehicles and energy management, Power system optimization and active distribution networks, energy management, and smart grid technologies.
      </p>

      <p className="text-gray-700 leading-relaxed mb-3">
        Our faculty members are continuing their respective research projects and publishing their research articles in reputed national and international journals.
      </p>

      <p className="text-gray-700 leading-relaxed">
        The department regularly organizes various professional development activities and grooms its students with communication classes and personality development programs.
      </p>

    </div>
  </div>
</div>

          {/* VISION & MISSION */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-bold text-lg mb-2">Vision</h3>
              <p>
                To produce ethically and socially responsible Electrical and
                Electronics Engineers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-bold text-lg mb-2">Mission</h3>
              <ul className="space-y-2 text-sm">
                <li>◆ Outcome-based teaching methods</li>
                <li>◆ Promote lifelong learning</li>
                <li>◆ Encourage social engagement</li>
              </ul>
            </div>
          </div>

          {/* PSO */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">
              Program Specific Outcomes (PSO)
            </h2>

            <ul className="space-y-3 text-sm text-gray-700">
              <li>
                ◆ Analyze, design and implement electrical and electronic systems
              </li>
              <li>
                ◆ Apply electrical system design and project management skills
              </li>
            </ul>
          </div>

          {/* PO */}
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

          {/* PEO */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">
              Program Educational Objectives (PEO)
            </h2>

            <ul className="space-y-3 text-sm text-gray-700">
              <li>
                ◆ Apply engineering fundamentals to solve real-world problems
              </li>
              <li>
                ◆ Develop leadership and communication skills
              </li>
              <li>
                ◆ Engage in lifelong learning and career growth
              </li>
            </ul>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default EEE;