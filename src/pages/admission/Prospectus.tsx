import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import PageBanner from "../../components/PageBanner";
import { FileText } from "lucide-react";

const ProcessAndPolicy: React.FC = () => {
  const pdfUrl = "/pdfs/Brochure-2025 (1).pdf"; // place file inside public/pdf folder

  return (
    <>
      <Header />
      <PageBanner title="Admission Brochure" />

      <section className="bg-gray-50 py-16 px-4 min-h-[70vh]">
        <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-2xl p-8 md:p-10">

          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold text-navy mb-4">
              Admission Brochure 2025
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Download or view the official brochure containing admission
              details, courses offered, fee structure, facilities, and other
              important information.
            </p>
          </div>

          {/* PDF CARD */}
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">

            <div className="flex items-center gap-4">
              <div className="bg-blue-600 text-white p-4 rounded-2xl">
                <FileText size={32} />
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-navy">
                  Brochure-2025
                </h3>
                <p className="text-gray-600 text-sm mt-1">
                  Click below to open the brochure PDF.
                </p>
              </div>
            </div>

            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition"
            >
              View PDF
            </a>
          </div>

          {/* PDF PREVIEW */}
          <div className="mt-10 rounded-2xl overflow-hidden border">
            <iframe
              src={pdfUrl}
              title="Admission Brochure PDF"
              className="w-full h-[800px]"
            />
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default ProcessAndPolicy;