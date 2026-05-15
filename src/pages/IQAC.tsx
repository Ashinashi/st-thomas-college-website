import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const composition = [
  "Head of the Institution as the Chairperson",
  "One member from the Management",
  "One senior administrative officer",
  "HOD’s & senior teachers representing all levels",
  "Nominees from Industry and Professional bodies",
  "Representatives from society, students, and alumni",
];

const functions = [
  "Development and implementation of quality benchmarks for academic and administrative activities",
  "Promoting quality culture and faculty development for effective teaching-learning",
  "Conducting internal academic audits and assisting external audits",
  "Dissemination of information on quality parameters",
  "Coordinating quality-related activities and best practices",
  "Documentation and maintenance of institutional quality database",
  "Collecting feedback from students, parents, and stakeholders",
  "Preparation of AQAR as per NAAC guidelines",
];

const IQAC: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Internal Quality Assurance Cell (IQAC)" />

      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-6xl mx-auto space-y-10">

          {/* TITLE */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            
          </motion.div>

          {/* DESCRIPTION */}
          <div className="bg-white p-8 rounded-2xl shadow-lg space-y-4">
            <p className="text-gray-700 text-justify">
              The Internal Quality Assurance Cell (IQAC) is established with the
              objective of developing and ensuring the quality of academic
              programmes and administrative performance within the institution.
            </p>

            <p className="text-gray-700 text-justify">
              As per UGC guidelines, the primary goal of IQAC is to create a
              structured system for conscious, consistent, and continuous
              improvement in institutional performance.
            </p>
          </div>

          {/* COMPOSITION */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-6 text-blue-700">
              IQAC Composition
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {composition.map((item, i) => (
                <motion.div key={i} className="flex gap-3">
                  <span className="text-blue-600">◆</span>
                  <p className="text-sm text-gray-700">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* FUNCTIONS */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-6 text-green-700">
              Functions of IQAC
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {functions.map((item, i) => (
                <motion.div key={i} className="flex gap-3">
                  <span className="text-green-600">◆</span>
                  <p className="text-sm text-gray-700">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 📄 PDF SECTION */}
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
            <h2 className="text-2xl font-semibold mb-6 text-indigo-700">
              Institutional Development Plan
            </h2>

            <a
              href="/pdfs/Institutional-Development-Plan.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-indigo-600 text-white font-semibold rounded-xl 
              shadow-md hover:bg-indigo-700 hover:scale-105 transition duration-300"
            >
              View / Download PDF
            </a>

            {/* Optional preview */}
            <div className="mt-8 border rounded-xl overflow-hidden">
              <iframe
                src="/pdfs/Institutional-Development-Plan.pdf"
                title="Institutional Development Plan"
                className="w-full h-[600px]"
              />
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default IQAC;