import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const BOG: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Board of Governance" />

      <div className="bg-gray-50  py-10 px-4">
        <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-6 md:p-8">

          {/* TITLE */}
          

          {/* DESCRIPTION */}
          <p className="text-gray-600 text-center mb-6 max-w-2xl mx-auto">
            The Board of Governance (BOG) provides strategic direction and ensures 
            that the institution maintains high academic standards and continuous growth.
          </p>

          {/* PDF VIEWER */}
          <div className="w-full h-[80vh] rounded-xl overflow-hidden border">
          <iframe
  src="/BOARD-OF-GOVERNANCE%20(1).pdf"
  title="Board of Governance PDF"
  className="w-full h-full"
/>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default BOG;