import React from "react";
import Header from "../../../components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "../../../components/Footer";
import { FileText } from "lucide-react";

const LibraryManual = () => {
  const pdfUrl =
    "https://www.stthomascollege.ac.in/wp-content/uploads/2024/12/Library-Manual-Final-2024.pdf"; // Replace with your actual PDF URL

  return (
    <>
      <Header />
      <PageBanner title="Library Manual" />

      <div className="bg-gray-50 py-16 px-4 min-h-[60vh]">
        <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8 md:p-10">
          
          <h2 className="text-3xl font-bold text-navy mb-4">
            Library Manual
          </h2>

          <p className="text-gray-600 leading-relaxed mb-8">
            Download and view the official Library Manual for detailed
            information regarding library rules, services, membership,
            circulation policies, and facilities.
          </p>

          {/* PDF LINK CARD */}
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">

            <div className="flex items-center gap-4">
              <div className="bg-blue-600 text-white p-3 rounded-xl">
                <FileText size={28} />
              </div>

              <div>
                <h3 className="text-xl font-semibold text-navy">
                  Library Manual PDF
                </h3>
                <p className="text-sm text-gray-600">
                  Click below to open the PDF document.
                </p>
              </div>
            </div>

            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              View PDF
            </a>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default LibraryManual;