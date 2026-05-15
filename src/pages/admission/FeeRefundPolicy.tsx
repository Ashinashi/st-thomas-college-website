import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import PageBanner from "../../components/PageBanner";
import { motion } from "framer-motion";
import {
  GraduationCap,
  FileCheck,
  Users,
  ClipboardList,
  BadgeCheck,
} from "lucide-react";

const eligibility = [
  "Candidates must be citizens of India.",
  "Pass in Higher Secondary Examination of Kerala or equivalent recognized board.",
  "Minimum 45% marks in Mathematics, Physics and Chemistry / equivalent subjects together.",
  "For B.Tech Agriculture Engineering, students with Biology instead of Mathematics are also eligible.",
  "Admission policy follows latest norms of Government of Kerala, KTU, and AICTE.",
];

const documents = [
  "Mark List of qualifying examination & 2 copies",
  "Pass Certificate of qualifying examination",
  "SSLC / 10th Certificate for age proof & 2 copies",
  "KEAM 2024 / JEE 2024 Admit Card – 2 copies",
  "KEAM Data Sheet / JEE Score Card – 2 copies",
  "Transfer Certificate",
  "Conduct Certificate",
  "Community Certificate (for fee reservation claim)",
  "Migration Certificate",
  "Medical Fitness Certificate",
  "Passport / Stamp Size Photographs – 3 Nos",
];

const FeeRefundPolicy: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Admission Process & Policy" />

      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto space-y-12">

          {/* HERO */}
          <div className="bg-white shadow-xl rounded-2xl p-8 md:p-12 text-center">
            <GraduationCap
              className="mx-auto text-blue-600 mb-4"
              size={42}
            />

            <h2 className="text-4xl font-bold text-navy mb-4">
              Admission Policy
            </h2>

            <p className="text-gray-700 max-w-4xl mx-auto leading-relaxed">
              Admissions are conducted in accordance with the latest guidelines
              issued by the Government of Kerala, APJ Abdul Kalam
              Technological University (KTU), AICTE, and other statutory bodies.
            </p>
          </div>

          {/* ELIGIBILITY */}
          <div className="bg-white shadow-xl rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-navy mb-8 flex items-center gap-3">
              <BadgeCheck className="text-green-600" size={30} />
              Criteria of Eligibility
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {eligibility.map((item, index) => (
                <div
                  key={index}
                  className="p-4 border rounded-xl bg-gray-50 text-gray-700"
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-6 p-5 bg-blue-50 rounded-xl border">
              <p className="text-gray-700">
                <b>Age Requirement:</b> Applicants should have completed
                <b> 17 years of age</b> on or before <b>31st December 2024</b>.
                No relaxation in age is permitted.
              </p>
            </div>
          </div>

          {/* SEAT ALLOTMENT */}
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <Users className="text-blue-600 mb-4" size={34} />
              <h3 className="text-2xl font-bold text-navy mb-4">
                Merit & Management Seats
              </h3>

              <p className="text-gray-700 leading-relaxed">
                50% seats are filled through Government Quota by Commissioner
                for Entrance Examinations (CEE) through KEAM. Remaining 50%
                seats are under Management Quota. NRI seats are included in
                Management Quota and filled separately.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <ClipboardList className="text-green-600 mb-4" size={34} />
              <h3 className="text-2xl font-bold text-navy mb-4">
                Entrance Examination
              </h3>

              <p className="text-gray-700 leading-relaxed">
                Candidates should qualify in the Engineering Entrance
                Examination such as <b>KEAM 2024</b> conducted by Government of
                Kerala or <b>JEE 2024</b>.
              </p>
            </motion.div>
          </div>

          {/* TFW */}
          <div className="bg-white shadow-xl rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-navy mb-5">
              AICTE Tuition Fee Waiver Scheme (TFW)
            </h2>

            <p className="text-gray-700 leading-relaxed">
              5% of sanctioned seats in each branch (in addition to regular
              intake) are allotted by Government based on KEAM rank and family
              income, subject to scheme norms and eligibility.
            </p>
          </div>

          {/* DOCUMENTS */}
          <div className="bg-white shadow-xl rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-navy mb-8 flex items-center gap-3">
              <FileCheck className="text-orange-500" size={30} />
              Documents to be Submitted
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {documents.map((doc, index) => (
                <div
                  key={index}
                  className="flex gap-3 p-4 bg-gray-50 border rounded-xl"
                >
                  <span className="font-bold text-blue-600">
                    {index + 1}.
                  </span>
                  <p className="text-gray-700">{doc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default FeeRefundPolicy;
