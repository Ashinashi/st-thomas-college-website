import React from "react";
import Header from "../../../components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "../../../components/Footer";
import { motion } from "framer-motion";
import { BookOpen, CheckCircle2, Clock3 } from "lucide-react";

const lendingData = [
  {
    user: "Students",
    rows: [
      {
        service: "Lending Books - UG",
        books: "2",
        period: "15 Days",
        charge: "₹1 / day",
      },
    ],
  },
  {
    user: "Faculty",
    rows: [
      {
        service: "Lending Books",
        books: "5",
        period: "180 Days",
        charge: "₹1 / day",
      },
      {
        service: "Reference Books",
        books: "1",
        period: "4 Days",
        charge: "₹2 / day",
      },
      {
        service: "Non-Book Materials",
        books: "2",
        period: "4 Days",
        charge: "₹1 / day",
      },
    ],
  },
  {
    user: "Research Scholars",
    rows: [
      {
        service: "Lending Books",
        books: "3",
        period: "180 Days",
        charge: "₹1 / day",
      },
      {
        service: "Reference Books",
        books: "1",
        period: "4 Days",
        charge: "₹2 / day",
      },
      {
        service: "Non-Book Materials",
        books: "2",
        period: "4 Days",
        charge: "₹1 / day",
      },
    ],
  },
  {
    user: "Technical Staff",
    rows: [
      {
        service: "Lending Books",
        books: "3",
        period: "180 Days",
        charge: "₹1 / day",
      },
      {
        service: "Reference Books",
        books: "1",
        period: "4 Days",
        charge: "₹2 / day",
      },
    ],
  },
];

const LibraryLendingPolicy = () => {
  return (
    <>
      <Header />
      <PageBanner title="Books Lending Policy" />

      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto space-y-12">

          {/* INTRO */}
          <div className="bg-white shadow-xl rounded-2xl p-8 md:p-10">
            <h2 className="text-3xl font-bold text-navy mb-6">
              Library Books Lending Policy
            </h2>

            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Stack books will be issued to students for a period of
                <b> 14 days</b>. Books shall be returned on or before the due date.
                The same book may be reissued for another 14 days if it is not in demand.
              </p>

              <p>
                <b>E-Borrowers Tickets</b> are issued to students for borrowing books
                from the library.
              </p>

              <p>
                Students are advised to check books while borrowing. They will be
                responsible for any damage or mutilation noticed at the time of return.
              </p>

              <p>
                Teachers can borrow <b>5 books</b> at a time and should return them
                within <b>one month</b>. Books can be renewed on or before the due date.
              </p>
            </div>
          </div>

          {/* HIGHLIGHTS */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <BookOpen className="mx-auto text-blue-600 mb-3" size={34} />
              <h3 className="font-bold text-lg text-navy">Borrow Books</h3>
              <p className="text-gray-600 text-sm mt-2">
                Books issued according to category-wise limits.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <Clock3 className="mx-auto text-green-600 mb-3" size={34} />
              <h3 className="font-bold text-lg text-navy">Loan Period</h3>
              <p className="text-gray-600 text-sm mt-2">
                Loan duration varies by user type and material type.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <CheckCircle2 className="mx-auto text-orange-500 mb-3" size={34} />
              <h3 className="font-bold text-lg text-navy">Renewal Facility</h3>
              <p className="text-gray-600 text-sm mt-2">
                Renew on or before due date if no reservation exists.
              </p>
            </div>
          </div>

          {/* TABLE */}
          <div className="bg-white shadow-xl rounded-2xl p-8 overflow-x-auto">
            <h2 className="text-3xl font-bold text-navy mb-8 text-center">
              Lending Details
            </h2>

            <table className="w-full min-w-[900px] border-collapse">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="p-4 text-left">User Type</th>
                  <th className="p-4 text-left">Service</th>
                  <th className="p-4 text-center">No. of Books</th>
                  <th className="p-4 text-center">Period of Loan</th>
                  <th className="p-4 text-center">Overdue Charges</th>
                </tr>
              </thead>

              <tbody>
                {lendingData.map((group, index) =>
                  group.rows.map((row, i) => (
                    <motion.tr
                      key={`${index}-${i}`}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="border-b hover:bg-gray-50"
                    >
                      {i === 0 && (
                        <td
                          rowSpan={group.rows.length}
                          className="p-4 font-semibold text-navy align-top"
                        >
                          {group.user}
                        </td>
                      )}

                      <td className="p-4">{row.service}</td>
                      <td className="p-4 text-center">{row.books}</td>
                      <td className="p-4 text-center">{row.period}</td>
                      <td className="p-4 text-center">{row.charge}</td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default LibraryLendingPolicy;