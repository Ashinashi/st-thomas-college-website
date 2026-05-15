import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const notifications = [
  {
    title:
      "Examination Registration for Second Semester B.Tech Degree Examinations (R), May 2026 (STC 2025 Scheme)",
    link: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/04/1_S2-Regular-Exam-Registration-May-2026.pdf",
  },
  {
    title:
      "Examination Registration for Fourth Semester B.Tech Degree Working Professionals (Regular) Examinations, April 2026 (STC WP 2025 Scheme)",
    link: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/03/4_S4-WP-Regular-Exam-Registration.pdf",
  },
  {
    title:
      "Revaluation Notification – First Semester B.Tech Degree Examination (Supplementary) January 2026 (STC 2025 Scheme)",
    link: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/03/5_Revaluation-S1-S-Jan-26.pdf",
  },
  {
    title:
      "Revaluation Notification – Third Semester B.Tech Degree (Working Professionals) Examination (Supplementary) – January 2026 (STC 2025 Scheme)",
    link: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/03/6_Revaluation-S3WP-S-Jan-26.pdf",
  },
  {
    title:
      "Publication of Results – Third Semester B.Tech Degree (Working Professionals) Examination (Supplementary) – January 2026 (STC WP 2025 Scheme)",
    link: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/03/6_Revaluation-S3WP-S-Jan-26.pdf",
  },
  {
    title:
      "Publication of Results – First Semester B.Tech Degree Examination (Supplementary) January 2026 (STC 2025 Scheme)",
    link: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/01/2_Results-S1-S-Jan-26.pdf",
  },
  {
    title:
      "Supplementary / Improvement Examination Notification: S1 B.Tech Degree Examination (S/I) – January 2026 (STC 2025 Scheme)",
    link: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/01/Supplemetary.pdf",
  },
  {
    title:
      "Publication of Results – First Semester B.Tech Degree Examination (Regular) December 2025 (STC 2025 Scheme)",
    link: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/01/2_Results-S1-R-Dec-25.pdf",
  },
  {
    title:
      "Revaluation Notification – First Semester B.Tech Degree Examination (Regular) December 2025 (STC 2025 Scheme)",
    link: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/01/4_Scrutiny-S1-R-Dec-25.pdf",
  },
  {
    title:
      "Scrutiny Notification – First Semester B.Tech Degree Examination (Regular) December 2025 (STC 2025 Scheme)",
    link: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/01/4_Scrutiny-S1-R-Dec-25.pdf",
  },
  {
    title:
      "Revaluation Notification – Third Semester B.Tech Degree (Working Professionals) Examination (Regular) – November 2025 (STC 2025 Scheme)",
    link: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/01/5_Revaluation-S3-WPR-Nov-25.pdf",
  },
  {
    title:
      "Scrutiny Notification – Third Semester B.Tech Degree (Working Professionals) Examination (Regular) – November 2025 (STC 2025 Scheme)",
    link: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/01/6_Scrutiny-S3-WPR-Nov-25.pdf",
  },
  {
    title:
      "Publication of Results – First Semester B.Tech Degree Examination (Regular) December 2025 (STC 2025 Scheme)",
    link: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/01/2_Results-S1-R-Dec-25.pdf",
  },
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
  {
    title:
      "Examination Registration for Third Semester B.Tech Degree Working Professionals (Regular) Examinations, November 2025 (STC WP 2025 Scheme)",
    link: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/11/1_WP-Exam-Registartion.pdf",
  },
  {
    title:
      "Examination Registration for First Semester B.Tech Degree (Regular) Examinations, December 2025 (STC 2025 Scheme)",
    link: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/11/01_Exam-Registartion.pdf",
  },
];

const ExamNotifications: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Notifications" />

      {/* HEADER */}
      <div className="bg-gray-100 py-10 text-center">
        
      </div>

      {/* LIST */}
      <div className="bg-gray-50  py-10 px-4">
        <div className="max-w-6xl mx-auto">

          {notifications.map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="block w-full bg-white mb-4 px-6 py-4 rounded-xl shadow-sm hover:shadow-lg hover:bg-blue-50 transition"
            >
              <div className="flex items-start gap-3">
                
                {/* BULLET */}
                <span className="text-blue-600 text-xl mt-1">●</span>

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

export default ExamNotifications;