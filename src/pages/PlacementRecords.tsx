import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const PlacementRecords: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Placement Policy" />

      <div className="bg-gray-50 py-12 px-4">
        <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-xl p-6">

          {/* TITLE + DOWNLOAD */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Placement Policy Document
            </h2>

            <a
              href="/pdfs/placement-policy.pdf"
              download
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
            >
              Download PDF
            </a>
          </div>

          {/* PDF VIEWER */}
          <div className="w-full h-[800px] border rounded overflow-hidden">
            <iframe
              src="/pdfs/placement-policy.pdf"
              title="Placement Policy PDF"
              className="w-full h-full"
            />
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default PlacementRecords;