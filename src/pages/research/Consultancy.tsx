import { motion } from "framer-motion";
import Header from "../../components/Header";
import PageBanner from "../../components/PageBanner";
import Footer from "../../components/Footer";
import {
  Briefcase,
  Building2,
  CheckCircle2,
  Landmark,
  FileText,
} from "lucide-react";

const Consultancy = () => {
  const pdfFile = "/pdfs/List-Of-Consultancy-Works.pdf";

  return (
    <div className="flex flex-col bg-background min-h-screen">
      <Header />
      <PageBanner title="Consultancy" />

      <main className="flex-grow py-16 bg-gray-50">
        <div className="container mx-auto px-4">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-7xl mx-auto space-y-10"
          >

            {/* INTRO */}
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-blue-600 text-white p-3 rounded-xl">
                  <Briefcase size={30} />
                </div>

                <h2 className="text-3xl font-bold text-navy">
                  Centre for Research, Innovation & Consultancy (C-RIC)
                </h2>
              </div>

              <div className="space-y-5 text-gray-700 leading-relaxed text-lg">
                <p>
                  Centre for Research, Innovation & Consultancy (C-RIC) is a
                  dedicated team of professionals, consultants, and experts
                  blended with enthusiasm and a proven record of commitment to
                  society and nation-building in engineering and allied fields.
                </p>

                <p>
                  C-RIC delivers consultancy services using advanced technology,
                  engineering methodologies, and reliable professional
                  practices, making it a quality-oriented and service-driven
                  consulting group.
                </p>
              </div>
            </div>

            {/* LEADERSHIP */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center gap-3 mb-5">
                <Building2 className="text-blue-600" size={26} />
                <h3 className="text-2xl font-bold text-navy">
                  Leadership & Expert Team
                </h3>
              </div>

              <p className="text-gray-700 leading-relaxed text-lg mb-4">
                C-RIC activities are headed by{" "}
                <span className="font-semibold text-navy">
                  Dr. Suresh P.S.
                </span>
                , Professor and Head, Department of Civil Engineering,
                St. Thomas College of Engineering and Technology, Chengannur.
              </p>

              <p className="text-gray-700 leading-relaxed text-lg">
                The team includes senior faculty members, industrial experts,
                and consultants with expertise in:
              </p>

              <div className="grid md:grid-cols-2 gap-4 mt-6">
                {[
                  "Transportation Systems Engineering",
                  "Structural Engineering",
                  "Geotechnical Engineering",
                  "Environmental Engineering",
                  "Water Resources Engineering",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-blue-50 border rounded-xl p-4 font-medium text-navy"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* SERVICES */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-navy mb-6">
                Consultancy Services
              </h3>

              <div className="space-y-4 text-gray-700 text-lg">
                {[
                  "Infrastructure planning and engineering consultancy",
                  "Structural design review and technical scrutiny",
                  "Road redevelopment and DPR preparation",
                  "Government and local body technical project support",
                ].map((item, i) => (
                  <div className="flex gap-3" key={i}>
                    <CheckCircle2
                      className="text-green-600 mt-1"
                      size={20}
                    />
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* PROJECTS */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center gap-3 mb-6">
                <Landmark className="text-orange-500" size={26} />
                <h3 className="text-2xl font-bold text-navy">
                  Major Projects Completed
                </h3>
              </div>

              <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
                <div className="border rounded-xl p-5">
                  <h4 className="font-semibold text-navy mb-2">
                    Rebuild Kerala Initiative
                  </h4>

                  <p>
                    C-RIC offered consulting services for redevelopment of
                    roads affected by floods in Alappuzha, Pathanamthitta,
                    and Kottayam districts under Rebuild Kerala Initiative,
                    LSGD Kerala.
                  </p>

                  <p className="mt-2">
                    DPR preparation of 7 roads covering approximately
                    25 km was successfully completed.
                  </p>
                </div>

                <div className="border rounded-xl p-5">
                  <h4 className="font-semibold text-navy mb-2">
                    Koothattukulam Municipality Office Building
                  </h4>

                  <p>
                    Structural design scrutiny for the proposed New Municipal
                    Office Building under KIIFB.
                  </p>

                  <p className="mt-2 font-medium">
                    Estimated Project Cost: ₹7,77,60,000
                  </p>

                  <p className="font-medium">
                    Floor Area: 1477.62 SQM
                  </p>
                </div>
              </div>
            </div>

            {/* PDF CARD */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="bg-red-600 text-white p-4 rounded-2xl">
                    <FileText size={30} />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-navy">
                      Consultancy Works PDF
                    </h3>
                    <p className="text-gray-600">
                      View the complete list of consultancy works.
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
                  List Of Consultancy Works
                </h3>
              </div>

              <iframe
                src={pdfFile}
                title="Consultancy Works PDF"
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

export default Consultancy;