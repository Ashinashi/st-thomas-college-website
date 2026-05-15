import { motion } from "framer-motion";
import Header from "../../components/Header";
import PageBanner from "../../components/PageBanner";
import Footer from "../../components/Footer";
import { FileText } from "lucide-react";

const RD = () => {
  const pdfFile = "/pdfs/R-D-Cell.pdf";

  return (
    <div className="flex flex-col bg-background min-h-screen">
      <Header />
      <PageBanner title="Research & Development (R & D) Cell" />

      <main className="flex-grow py-16 bg-gray-50">
        <div className="container mx-auto px-4">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-6xl mx-auto"
          >

            {/* CONTENT CARD */}
            <div className="bg-white p-8 rounded-xl shadow-md border border-border/50 space-y-6 mb-10">

              {/* ABOUT */}
              <section>
                <h2 className="text-xl font-semibold text-sky-600 mb-3">
                  About R & D Cell
                </h2>

                <p className="text-muted-foreground leading-relaxed">
                  The Research & Development (R & D) Cell is established to
                  promote a strong research culture among faculty members and
                  students. It acts as a central body to encourage, coordinate,
                  and support research activities in emerging areas of science,
                  engineering, and technology.
                </p>

                <p className="text-muted-foreground leading-relaxed mt-3">
                  The cell bridges academic learning with real-world problem
                  solving through innovation, consultancy, and industry
                  collaboration. It also supports publications, funded projects,
                  and interdisciplinary research.
                </p>
              </section>

              {/* OBJECTIVES */}
              <section>
                <h2 className="text-xl font-semibold text-sky-600 mb-3">
                  Objectives of R & D Cell
                </h2>

                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Create a vibrant research ecosystem.</li>
                  <li>Encourage quality research and innovation.</li>
                  <li>Promote publications in reputed journals.</li>
                  <li>Motivate funded research proposals.</li>
                  <li>Support patents, copyrights, and IPR.</li>
                  <li>Build industry and research collaborations.</li>
                  <li>Conduct seminars, FDPs, and conferences.</li>
                  <li>Guide projects, startups, and entrepreneurship.</li>
                </ul>
              </section>

              {/* FUNCTIONS */}
              <section>
                <h2 className="text-xl font-semibold text-sky-600 mb-3">
                  Functions and Activities
                </h2>

                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Identify thrust areas for research.</li>
                  <li>Monitor ongoing projects.</li>
                  <li>Facilitate industry-academia interaction.</li>
                  <li>Organize research workshops.</li>
                  <li>Encourage collaborative research.</li>
                  <li>Maintain records of publications and patents.</li>
                  <li>Support innovation and incubation initiatives.</li>
                </ul>
              </section>

              {/* OUTCOME */}
              <section>
                <h2 className="text-xl font-semibold text-sky-600 mb-3">
                  Outcome and Impact
                </h2>

                <p className="text-muted-foreground leading-relaxed">
                  The R & D Cell enhances institutional research output,
                  strengthens academic reputation, and contributes to
                  technological and societal advancement by transforming ideas
                  into impactful outcomes.
                </p>
              </section>

            </div>

            {/* PDF SECTION */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-10 border">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">

                <div className="flex items-center gap-4">
                  <div className="bg-blue-600 text-white p-4 rounded-2xl">
                    <FileText size={32} />
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-navy">
                      R & D Cell PDF
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">
                      Click below to open the official document.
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
                  R & D Cell Document
                </h3>
              </div>

              <iframe
                src={pdfFile}
                title="R & D Cell PDF"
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

export default RD;
