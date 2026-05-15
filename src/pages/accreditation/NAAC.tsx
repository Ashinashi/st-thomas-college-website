import { motion } from "framer-motion";
import Header from "../../components/Header";
import PageBanner from "../../components/PageBanner";
import Footer from "../../components/Footer";
import { FileText, Award } from "lucide-react";
import naacLogo from "@/assets/naac.png"; // ✅ Add logo image

const NAAC = () => {
  const pdfFile = "/pdfs/NAAC_Certificate_2024.pdf";

  return (
    <div className="flex flex-col bg-background min-h-screen">
      <Header />
      <PageBanner title="National Assessment and Accreditation Council (NAAC)" />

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
                src={naacLogo}
                alt="NAAC Logo"
                className="w-56 md:w-72 object-contain"
              />
            </div>

            {/* CONTENT */}
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg mb-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-blue-600 text-white p-3 rounded-xl">
                  <Award size={30} />
                </div>

                <h2 className="text-3xl font-bold text-navy">
                  NAAC Accreditation
                </h2>
              </div>

              <div className="space-y-5 text-gray-700 leading-relaxed text-lg">
                <p>
                  St. Thomas College of Engineering and Technology,
                  Chengannur has been accredited by the National Assessment
                  and Accreditation Council (NAAC), affirming its commitment
                  to academic excellence and quality assurance in higher education.
                </p>

                <p>
                  The institution was awarded a{" "}
                  <span className="font-semibold text-slate-800">
                    B+ Grade
                  </span>{" "}
                  in its first cycle of accreditation (2019), with a CGPA of{" "}
                  <span className="font-semibold text-slate-800">
                    2.58
                  </span>
                  , reflecting progress in teaching-learning, infrastructure,
                  research, and student support systems.
                </p>

                <p>
                  This recognition demonstrates the college’s dedication to
                  continuous improvement, innovation, and providing value-based
                  technical education aligned with national and global standards.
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
                      NAAC Certificate 2024
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">
                      Click below to open the accreditation certificate.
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
                  NAAC Certificate 2024
                </h3>
              </div>

              <iframe
                src={pdfFile}
                title="NAAC Certificate 2024"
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

export default NAAC;