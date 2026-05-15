import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const Manual: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Examination Manual" />

      <div className="bg-gray-50 py-12 px-4 min-h-screen">
        <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-8 md:p-10">

          {/* TITLE */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-3">
              B.Tech Examination Manual 2025
            </h1>

            <p className="text-gray-600 max-w-3xl mx-auto">
              The examination manual provides complete guidelines regarding
              evaluation process, grading system, academic regulations,
              attendance rules, internal assessment, and university examination
              procedures followed by the institution.
            </p>
          </div>

          {/* PDF FULL VIEW */}
          <div className="w-full h-[90vh] rounded-2xl overflow-hidden border border-gray-200 shadow-lg">
            <iframe
              src="/pdfs/STC-B.Tech-Examination-Manual-2025 (1).pdf"
              title="B.Tech Examination Manual 2025"
              className="w-full h-full"
            />
          </div>

          {/* DOWNLOAD BUTTON */}
          <div className="text-center mt-8">
            <a
              href="/pdfs/STC-B.Tech-Examination-Manual-2025 (1).pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition duration-300 shadow-md"
            >
              Download PDF
            </a>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Manual;