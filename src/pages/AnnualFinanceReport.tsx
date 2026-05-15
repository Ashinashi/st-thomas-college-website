import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const AnnualFinanceReport = () => {
  return (
    <>
      <Header />
      <PageBanner title="Annual Finance Report" />

      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-xl p-8">

          

          {/* PDF VIEW */}
          <iframe
            src="/pdfs/finance-report.pdf" // 👉 replace file
            className="w-full h-[700px] border rounded-lg"
            title="Finance Report"
          />

        </div>
      </div>

      <Footer />
    </>
  );
};

export default AnnualFinanceReport;