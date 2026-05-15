import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const UGCOrder: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Autonomy Order - UGC" />

      <div className="bg-gray-50 py-12 px-4 ">
        <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-6 md:p-8">

          {/* TITLE */}
          

          {/* INTRODUCTORY PARAGRAPH */}
          <p className="text-gray-700 mb-6 text-lg leading-relaxed">
            The University Grants Commission (UGC), Government of India, has granted Autonomous Status to 
            <span className="font-semibold"> St. Thomas College of Engineering &amp; Technology, Chengannur </span> 
            following a comprehensive evaluation of its academic standards, governance practices, research contributions, 
            student support systems, and dedication to quality improvement in higher education. This status enables greater 
            flexibility, promotes quality education, and enhances the overall academic standards of the institution.
          </p>

          {/* PDF VIEWER */}
          <div className="w-full h-[85vh] rounded-xl overflow-hidden border shadow">
            <iframe
              src="/pdfs/UGC-Autonomous-Conferement-Order.pdf"
              title="UGC Autonomy Order"
              className="w-full h-full"
            />
          </div>

          {/* DOWNLOAD BUTTON */}
          <div className="text-center mt-6">
            <a
              href="/pdfs/UGC-Autonomous-Conferement-Order.pdf"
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

export default UGCOrder;
