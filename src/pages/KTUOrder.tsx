import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const KTUOrder: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Autonomy Order - KTU" />

      <div className="bg-gray-50 py-12 px-4 ">
        <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-6 md:p-8">

          {/* TITLE */}
          

          {/* INTRODUCTORY PARAGRAPH */}
          <p className="text-gray-700 mb-6 text-lg leading-relaxed">
            APJ Abdul Kalam Technological University, Thiruvananthapuram, has officially granted 
            <span className="font-semibold"> Academic Autonomous Status </span> to 
            St. Thomas College of Engineering &amp; Technology, Chengannur based on the recommendation 
            of the University Syndicate and in accordance with UGC regulations. This order empowers the 
            institution to design and implement its own curriculum, academic regulations, and evaluation 
            systems, while continuing its affiliation with KTU for the award of degrees.
          </p>

          {/* PDF VIEWER */}
          <div className="w-full h-[85vh] rounded-xl overflow-hidden border shadow">
            <iframe
              src="/pdfs/KTU-Order-Autonomous.pdf"
              title="KTU Autonomy Order"
              className="w-full h-full"
            />
          </div>

          {/* DOWNLOAD BUTTON */}
          <div className="text-center mt-6">
            <a
              href="/pdfs/KTU-Order-Autonomous.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-primary text-white px-6 py-2 rounded-lg font-medium hover:opacity-90 transition"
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

export default KTUOrder;
