import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const AnnualAcademicReport = () => {
  return (
    <>
      <Header />
      <PageBanner title="Annual Academic Report" />

      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-xl p-8">

          

          {/* PDF VIEW */}
          <iframe
            src="/pdfs/academic-report.pdf" // 👉 replace file
            className="w-full h-[700px] border rounded-lg"
            title="Academic Report"
          />

        </div>
      </div>

      <Footer />
    </>
  );
};

export default AnnualAcademicReport;