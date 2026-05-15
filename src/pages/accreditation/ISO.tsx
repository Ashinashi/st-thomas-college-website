import { motion } from "framer-motion";
import Header from "../../components/Header";
import PageBanner from "../../components/PageBanner";
import Footer from "../../components/Footer";
import { FileText, BarChart3 } from "lucide-react";
import isoLogo from "@/assets/iso.png"; // ✅ Add logo image

const ISO = () => {
  const pdfFile = "/pdfs/NIRF-2025.pdf";

  return (
    <div className="flex flex-col bg-background min-h-screen">
      <Header />
      <PageBanner title="National Institutional Ranking Framework (NIRF)" />

      <main className="flex-grow py-16 bg-gray-50">
        <div className="container mx-auto px-4">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-7xl mx-auto"
          >

            {/* ✅ TOP LOGO */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-10 flex justify-center">
              <img
                src={isoLogo}
                alt="ISO Logo"
                className="w-56 md:w-72 object-contain"
              />
            </div>

            {/* CONTENT */}
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg mb-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-blue-600 text-white p-3 rounded-xl">
                  <BarChart3 size={30} />
                </div>

                <h2 className="text-3xl font-bold text-navy">
                  NIRF Participation
                </h2>
              </div>

              <div className="space-y-5 text-gray-700 leading-relaxed text-lg">
                <p>
                  Our college actively participates in the National
                  Institutional Ranking Framework (NIRF), instituted by the
                  Ministry of Education, Government of India.
                </p>

                <p>
                  The institution has an approved undergraduate intake of{" "}
                  <span className="font-semibold text-slate-800">
                    360 students
                  </span>{" "}
                  and a total student strength of{" "}
                  <span className="font-semibold text-slate-800">
                    733
                  </span>.
                </p>

                <p>
                  The college maintains steady progress in placements and
                  higher studies with median salary packages reaching up to{" "}
                  <span className="font-semibold text-slate-800">
                    ₹3,00,000 per annum
                  </span>.
                </p>
              </div>
            </div>

            {/* PDF CARD */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-10 border">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">

                <div className="flex items-center gap-4">
                  <div className="bg-blue-600 text-white p-4 rounded-2xl">
                    <FileText size={32} />
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-navy">
                      NIRF 2025 Report
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">
                      Click below to open the submitted report.
                    </p>
                  </div>
                </div>

                <a
                  href={pdfFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition"
                >
                  View PDF
                </a>
              </div>
            </div>

            {/* FULL VIEW PDF */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="p-5 border-b">
                <h3 className="text-2xl font-bold text-navy">
                  NIRF 2025 PDF Report
                </h3>
              </div>

              <iframe
                src={pdfFile}
                title="NIRF 2025"
                className="w-full h-[900px]"
              />
            </div>

          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ISO;