import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const Disclosure: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Mandatory Disclosure" />

      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-6 md:p-8">

          {/* TITLE */}
          

          <p className="text-gray-600 text-center mb-6">
            All mandatory disclosures as per AICTE norms are provided below.
          </p>

          {/* ✅ PDF FULL VIEW */}
          <div className="w-full h-[80vh] border rounded-xl overflow-hidden shadow-md">
            <iframe
              src="/pdfs/Mandatory-Disclosure-2024.pdf"
              title="Mandatory Disclosure PDF"
              className="w-full h-full"
            />
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Disclosure;