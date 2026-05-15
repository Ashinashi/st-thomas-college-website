import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import PageBanner from "../../components/PageBanner";
import { motion } from "framer-motion";
import {
  IndianRupee,
  FileText,
  BadgeInfo,
  RefreshCcw,
  CheckCircle2,
} from "lucide-react";

const refundTable = [
  {
    category: "1",
    refund: "100%",
    time: "15 days or more before the formally notified last date of admission",
  },
  {
    category: "2",
    refund: "90%",
    time: "Less than 15 days before the formally notified last date of admission",
  },
  {
    category: "3",
    refund: "80%",
    time: "15 days or less after the formally notified last date of admission",
  },
  {
    category: "4",
    refund: "50%",
    time: "30 days or less, but more than 15 days after the formally notified last date of admission",
  },
  {
    category: "5",
    refund: "0%",
    time: "More than 30 days after the formally notified last date of admission",
  },
];

const procedures = [
  "Application for cancellation and refund request must be submitted with signatures of both student and parent.",
  "Refund process starts only after submission of application and return of all fee payment receipts.",
  "Refund will not be made in cash.",
  "Refund shall be processed only through Cheque / RTGS / NEFT.",
  "Refund processing and transfer may take up to 10 days.",
  "College reserves the right to revise the refund policy based on statutory authority notifications.",
];

const ProcessAndPolicy: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Fee Refund Policy" />

      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto space-y-12">

          {/* HERO */}
          <div className="bg-white shadow-xl rounded-2xl p-8 md:p-12 text-center">
            <RefreshCcw
              className="mx-auto text-blue-600 mb-4"
              size={42}
            />

            <h2 className="text-4xl font-bold text-navy mb-4">
              Fee Refund Policy 2024 – 25
            </h2>

            <p className="text-gray-700 max-w-4xl mx-auto leading-relaxed">
              In accordance with UGC Guidelines and AICTE regulations,
              the institution follows a transparent fee refund process for
              students withdrawing admission within the permitted timeline.
            </p>
          </div>

          {/* SPECIAL NOTE */}
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
            <p className="text-gray-700 leading-relaxed">
              <b>Important:</b> If a student withdraws before the commencement
              of the course, the entire fee collected shall be refunded after a
              deduction of processing fee not exceeding <b>₹1,000</b>, up to
              <b> 31st October 2024</b>.
            </p>
          </div>

          {/* TABLE */}
          <div className="bg-white shadow-xl rounded-2xl p-8 overflow-x-auto">
            <h2 className="text-3xl font-bold text-navy mb-8 text-center">
              Refund Percentage Table
            </h2>

            <table className="w-full min-w-[950px] border-collapse">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="p-4 text-left">Category</th>
                  <th className="p-4 text-center">Refund</th>
                  <th className="p-4 text-left">
                    Notice of Withdrawal Received
                  </th>
                </tr>
              </thead>

              <tbody>
                {refundTable.map((item, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="p-4 font-semibold text-navy">
                      {item.category}
                    </td>
                    <td className="p-4 text-center font-bold text-green-600">
                      {item.refund}
                    </td>
                    <td className="p-4 text-gray-700">{item.time}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* PROCEDURE */}
          <div className="bg-white shadow-xl rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-navy mb-8 flex items-center gap-3">
              <FileText className="text-orange-500" size={30} />
              Refund Procedure
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {procedures.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-3 p-4 bg-gray-50 border rounded-xl"
                >
                  <CheckCircle2
                    size={18}
                    className="text-green-600 mt-1 shrink-0"
                  />
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FOOTER NOTE */}
          <div className="bg-white shadow-lg rounded-2xl p-6 border-l-4 border-blue-600">
            <div className="flex gap-4">
              <BadgeInfo className="text-blue-600 shrink-0" size={26} />
              <p className="text-gray-700 leading-relaxed">
                The college reserves the right to amend the Fee Refund Policy
                in accordance with future notifications/orders issued by UGC,
                AICTE, Government, or other regulatory authorities. Updated
                policies will be published on the official website.
              </p>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default ProcessAndPolicy;
