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

const meetingsData = [
  {
    year: "Academic Year 2025-26",
    meetings: [
      { title: "ATR of meeting held on 08-10-2025", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/01/ATR-Meeting-held-on-25-26-D-08-10-2025.pdf" },
      { title: "Minutes of meeting held on 08-10-2025", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/01/Meeting-Minutes-held-on-25-26-D-08-10-2025.pdf" },
      { title: "ATR of meeting held on 22-09-2025", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/01/ATR-Meeting-held-on-25-26-D-22-09-2025.pdf" },
      { title: "Minutes of meeting held on 22-09-2025", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/01/Meeting-Minutes-held-on-25-26-D-22-09-2025.pdf" },
      { title: "ATR of meeting held on 11-09-2025", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/01/ATR-Meeting-held-on-25-26-D-11-09-2025.pdf" },
      { title: "Minutes of meeting held on 11-09-2025", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/11/Meeting-Minutes-held-on-25-26-D-11-09-2025.pdf" },
    ]
  },
  {
    year: "Academic Year 2024-25",
    meetings: [
      { title: "Minutes of meeting held on 23-07-2024", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-24-25-D-23-07-2024.pdf" },
      { title: "Minutes of meeting held on 28-06-2024", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-24-25-D-28-06-2024.pdf" },
    ]
  },
  {
    year: "Academic Year 2023-24",
    meetings: [
      { title: "Minutes of meeting held on 27-03-2024", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-23-24-D-27-03-2024.pdf" },
      { title: "Minutes of meeting held on 25-01-2024", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-23-24-D-25-01-2024.pdf" },
      { title: "Minutes of meeting held on 22-09-2023", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-23-24-D-22-09-2023.pdf" },
      { title: "Minutes of meeting held on 09-06-2023", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-23-24-D-09-06-2023.pdf" },
    ]
  },
  {
    year: "Academic Year 2022-23",
    meetings: [
      { title: "Minutes of meeting held on 22-03-2023", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-22-23-D-22-03-2023.pdf" },
      { title: "Minutes of meeting held on 05-01-2023", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-22-23-D-05-01-2023.pdf" },
      { title: "Minutes of meeting held on 23-11-2022", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-22-23-D-23-11-2022.pdf" },
      { title: "Minutes of meeting held on 04-11-2022", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-22-23-D-04-11-2022.pdf" },
      { title: "Minutes of meeting held on 12-08-2022", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-22-23-D-12-08-2022.pdf" },
      { title: "Minutes of meeting held on 29-06-2022", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-22-23-D-29-06-2022.pdf" },
    ]
  },
  {
    year: "Academic Year 2021-22",
    meetings: [
      { title: "Minutes of meeting held on 27-05-2022", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-21-22-D-27-05-2022.pdf" },
      { title: "Minutes of meeting held on 25-04-2022", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-21-22-D-25-04-2022.pdf" },
      { title: "Minutes of meeting held on 23-02-2022", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-21-22-D-23-02-2022.pdf" },
      { title: "Minutes of meeting held on 07-02-2022", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-21-22-D-07-02-2022.pdf" },
      { title: "Minutes of meeting held on 06-12-2021", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-21-22-D-06-12-2021.pdf" },
    ]
  },
  {
    year: "Academic Year 2020-21",
    meetings: [
      { title: "Minutes of meeting held on 22-01-2021", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-20-21-D-22-01-2021.pdf" },
      { title: "Minutes of meeting held on 03-11-2020", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-20-21-D-03-11-2020.pdf" },
      { title: "Minutes of meeting held on 27-10-2020", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-20-21-D-27-10-2020.pdf" },
      { title: "Minutes of meeting held on 19-10-2020", url: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Meeting-Minutes-held-on-20-21-D-19-10-2020.pdf" },
    ]
  }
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
              IQAC Document
            </h2>

            <a
              href="/pdfs/IQAC-Order.pdf"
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
                src="/pdfs/IQAC-Order.pdf"
                title="IQAC Document"
                className="w-full h-[600px]"
              />
            </div>
          </div>

          {/* 📅 IQAC MEETINGS */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-6 text-indigo-700 text-center">
              IQAC Meetings & ATR
            </h2>
            <div className="space-y-6">
              {meetingsData.map((yearGroup, index) => (
                <div key={index} className="border-b border-gray-200 pb-6 last:border-0">
                  <h3 className="text-xl font-medium text-gray-800 mb-4 bg-gray-100 p-3 rounded-lg border-l-4 border-indigo-600">{yearGroup.year}</h3>
                  <div className="grid md:grid-cols-2 gap-4 pl-2">
                    {yearGroup.meetings.map((meeting, mIndex) => (
                      <a
                        key={mIndex}
                        href={meeting.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-100 hover:border-indigo-300 transition-all group"
                      >
                        <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" /></svg>
                        </div>
                        <span className="text-sm font-medium text-gray-700 group-hover:text-indigo-700">{meeting.title}</span>
                      </a>
                    ))}
                  </div>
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

export default IQAC;