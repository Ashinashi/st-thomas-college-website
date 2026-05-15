import { motion } from "framer-motion";
import Header from "../../components/Header";
import PageBanner from "../../components/PageBanner";
import Footer from "../../components/Footer";
import { FileText } from "lucide-react";
import nbaLogo from "@/assets/nba.png"; // ✅ Add logo image in assets

const NBA = () => {
  const pdfs = [
    {
      title: "NBA Certificate - CSE / CE 2024",
      file: "/pdfs/NBA-Certificate-CSE-CE-2024.pdf",
    },
    {
      title: "NBA Certificate - CSE / CE 2024 (1)",
      file: "/pdfs/NBA-Certificate-CSE-CE-2024 (1).pdf",
    },
    {
      title: "NBA Accreditation - ECE",
      file: "/pdfs/nba-accreditation-ece.pdf",
    },
  ];

  return (
    <div className="flex flex-col bg-background min-h-screen">
      <Header />
      <PageBanner title="National Board of Accreditation (NBA)" />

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
                src={nbaLogo}
                alt="NBA Logo"
                className="w-56 md:w-72 object-contain"
              />
            </div>

            {/* INTRO */}
            <div className="bg-white p-8 rounded-2xl shadow-lg mb-10">
              <h2 className="text-3xl font-bold text-navy mb-6">
                NBA Accreditation
              </h2>

              <div className="space-y-5 text-gray-700 leading-relaxed text-lg">
                <p>
                  Our college has earned accreditation from the National Board
                  of Accreditation for its core engineering programmes,
                  reflecting a strong commitment to academic excellence and
                  outcome-based education.
                </p>

                <p>
                  The programmes in Computer Science and Engineering, Civil
                  Engineering, and Electronics and Communication Engineering
                  have undergone rigorous evaluation, compliance verification,
                  and expert peer review.
                </p>

                <p>
                  This accreditation highlights the institution’s focus on
                  measurable learning outcomes, professional competence,
                  continuous improvement, quality teaching, and modern
                  infrastructure.
                </p>
              </div>
            </div>

            {/* PDF CARDS */}
            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {pdfs.map((pdf, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl shadow-lg p-6 border"
                >
                  <div className="flex items-center gap-4 mb-5">
                    <div className="bg-blue-600 text-white p-3 rounded-xl">
                      <FileText size={28} />
                    </div>

                    <h3 className="font-semibold text-navy text-lg leading-snug">
                      {pdf.title}
                    </h3>
                  </div>

                  <a
                    href={pdf.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
                  >
                    View PDF
                  </a>
                </motion.div>
              ))}
            </div>

            {/* PDF PREVIEW */}
            <div className="space-y-10">
              {pdfs.map((pdf, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden"
                >
                  <div className="p-5 border-b">
                    <h3 className="text-2xl font-bold text-navy">
                      {pdf.title}
                    </h3>
                  </div>

                  <iframe
                    src={pdf.file}
                    title={pdf.title}
                    className="w-full h-[850px]"
                  />
                </div>
              ))}
            </div>

          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NBA;