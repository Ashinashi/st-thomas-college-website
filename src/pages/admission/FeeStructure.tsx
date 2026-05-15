import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import PageBanner from "../../components/PageBanner";
import { motion } from "framer-motion";
import { IndianRupee, GraduationCap, BadgeInfo } from "lucide-react";

const feeData = [
  {
    course: "B.Tech Civil Engineering",
    merit: "40,000",
    management: "50,000",
    nri: "75,000",
  },
  {
    course: "B.Tech Mechanical Engineering",
    merit: "40,000",
    management: "50,000",
    nri: "75,000",
  },
  {
    course: "B.Tech Electrical & Electronics Engineering",
    merit: "40,000",
    management: "50,000",
    nri: "70,000",
  },
  {
    course: "B.Tech Electronics & Communication Engineering",
    merit: "40,000",
    management: "50,000",
    nri: "70,000",
  },
  {
    course: "B.Tech Computer Science & Engineering",
    merit: "75,000",
    management: "80,000",
    nri: "100,000",
  },
  {
    course: "B.Tech Agriculture Engineering",
    merit: "60,000",
    management: "75,000",
    nri: "85,000",
  },
  {
    course:
      "B.Tech Computer Science & Engineering (Artificial Intelligence & Machine Learning)",
    merit: "75,000",
    management: "90,000",
    nri: "110,000",
  },
];

const FeeStructure: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Fee Structure" />

      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto space-y-10">

          {/* HERO */}
          <div className="bg-white shadow-xl rounded-2xl p-8 md:p-12 text-center">
            <IndianRupee
              className="mx-auto text-blue-600 mb-4"
              size={42}
            />

            <h2 className="text-4xl font-bold text-navy mb-4">
              Tuition Fee Structure
            </h2>

            <p className="text-gray-700 max-w-4xl mx-auto leading-relaxed">
              The fee structure varies according to course and admission quota.
              Candidates are advised to review the details below before
              admission.
            </p>
          </div>

          {/* INFO CARDS */}
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl shadow-lg p-6 text-center"
            >
              <GraduationCap className="mx-auto text-green-600 mb-3" size={34} />
              <h3 className="font-bold text-lg text-navy">Merit Seats</h3>
              <p className="text-sm text-gray-600 mt-2">
                Government allotted merit quota fee structure.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl shadow-lg p-6 text-center"
            >
              <IndianRupee className="mx-auto text-orange-500 mb-3" size={34} />
              <h3 className="font-bold text-lg text-navy">
                Management Seats
              </h3>
              <p className="text-sm text-gray-600 mt-2">
                Applicable for management quota admissions.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl shadow-lg p-6 text-center"
            >
              <BadgeInfo className="mx-auto text-blue-600 mb-3" size={34} />
              <h3 className="font-bold text-lg text-navy">NRI Seats</h3>
              <p className="text-sm text-gray-600 mt-2">
                Separate fee structure for NRI quota admissions.
              </p>
            </motion.div>
          </div>

          {/* TABLE */}
          <div className="bg-white shadow-xl rounded-2xl p-8 overflow-x-auto">
            <h2 className="text-3xl font-bold text-navy mb-8 text-center">
              Course Wise Fees
            </h2>

            <table className="w-full min-w-[950px] border-collapse">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="p-4 text-left">Courses</th>
                  <th className="p-4 text-center">Merit Fees (₹)</th>
                  <th className="p-4 text-center">Management Fees (₹)</th>
                  <th className="p-4 text-center">NRI Fees (₹)</th>
                </tr>
              </thead>

              <tbody>
                {feeData.map((item, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="p-4 font-semibold text-navy">
                      {item.course}
                    </td>
                    <td className="p-4 text-center">{item.merit}</td>
                    <td className="p-4 text-center">{item.management}</td>
                    <td className="p-4 text-center">{item.nri}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* FOOT NOTE */}
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
            <p className="text-gray-700 leading-relaxed">
              <b>Note:</b> Admission Fee, University Registration Fee,
              Examination Fee, Caution Deposit, and other applicable charges
              are additional as per prevailing rules.
            </p>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default FeeStructure;
