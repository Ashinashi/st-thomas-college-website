import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const IDP: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Institutional Development Plan" />

      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-6 md:p-8">

          {/* TITLE */}
          

          <p className="text-gray-600 text-center mb-6">
            The IDP outlines the strategic growth and development roadmap of the institution.
          </p>

          {/* 🔥 OPTIONAL ACTION BUTTONS */}
          <div className="flex justify-center gap-4 mb-6">
            <a
              href="/pdfs/Institutional-Development-Plan.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white px-5 py-2 rounded-lg shadow hover:opacity-90"
            >
              Open in New Tab
            </a>

            <a
              href="/pdfs/Institutional-Development-Plan.pdf"
              download
              className="bg-gray-800 text-white px-5 py-2 rounded-lg shadow hover:opacity-90"
            >
              Download PDF
            </a>
          </div>

          {/* ✅ FULL PDF VIEW */}
          <div className="w-full h-[80vh] border rounded-xl overflow-hidden shadow-md">
            <iframe
              src="/pdfs/Institutional-Development-Plan.pdf"
              title="Institutional Development Plan PDF"
              className="w-full h-full"
            />
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default IDP;