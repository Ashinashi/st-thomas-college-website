import React from "react";
import Header from "../../../components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "../../../components/Footer";
import { motion } from "framer-motion";
import {
  BookOpen,
  Newspaper,
  Monitor,
  Database,
  CheckCircle2,
} from "lucide-react";

const stats = [
  { label: "No. of Books", value: "19180" },
  { label: "No. of Titles", value: "8183" },
  { label: "Periodicals", value: "05" },
  { label: "Journals", value: "48" },
  { label: "Newspapers", value: "05" },
  { label: "CDs / DVDs", value: "564" },
  { label: "Online Journals", value: "DELNET, NDL" },
  { label: "E-Books", value: "DELNET, NDL" },
];

const facilities = [
  "Access to library resources",
  "OPAC",
  "Fully computerised service",
  "Reprography",
  "Scanning and printing",
  "Feedback and Suggestion Box",
  "Resource Sharing through e-mail",
  "Awareness of significant days through notice board",
  "Digitized previous University question papers",
  "Display of new arrivals",
  "User orientation programmes",
  "Training for e-journal use",
];

const gallery = [
  "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/central-library-6.jpg",
  "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/central-library-1.jpg",
  "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/2V5A1803-scaled.jpg",
];

const LibraryResources = () => {
  return (
    <>
      <Header />
      <PageBanner title="Resources" />

      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto space-y-14">

          {/* INTRO */}
          <div className="bg-white shadow-xl rounded-2xl p-8 md:p-10">
            <h2 className="text-3xl font-bold text-navy mb-6">
              Library Resources
            </h2>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              <div>
                <h3 className="text-xl font-semibold text-navy mb-2 flex items-center gap-2">
                  <BookOpen size={20} /> Books
                </h3>
                <p>
                  The Library Information Centre has acquired over{" "}
                  <b>19,180 books</b>. Books are classified according to the{" "}
                  <b>DDC Scheme of Library Classification</b>. LIC Digital
                  Catalogue (OPAC) is available through the institute LAN.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-navy mb-2 flex items-center gap-2">
                  <Newspaper size={20} /> Journals
                </h3>
                <p>
                  The LIC subscribes to print journals and periodicals for
                  academic and research purposes.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-navy mb-2 flex items-center gap-2">
                  <Monitor size={20} /> E-Journals & E-Resources
                </h3>
                <p>
                  The Library provides access to several online electronic
                  journals and digital resources for students and faculty.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-navy mb-2 flex items-center gap-2">
                  <Database size={20} /> Other Services
                </h3>
                <p>
                  NPTEL (IITs & IISc initiative) provides engineering course
                  materials and video lectures. National Digital Library of India
                  (NDLI), developed by IIT Kharagpur, offers access to vast
                  educational and research resources through a single platform.
                </p>
              </div>
            </div>
          </div>

          {/* STATISTICS */}
          <div className="bg-white shadow-xl rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-navy mb-8 text-center">
              Library Statistics
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="bg-gray-50 border rounded-xl p-6 text-center"
                >
                  <h3 className="text-3xl font-bold text-blue-600 mb-2">
                    {item.value}
                  </h3>
                  <p className="text-gray-700 font-medium">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* DIGITAL LIBRARY */}
          <div className="bg-white shadow-xl rounded-2xl p-8 md:p-10">
            <h2 className="text-3xl font-bold text-navy mb-6">
              Digital Library
            </h2>

            <p className="text-gray-700 leading-relaxed">
              A Digital Library with adequate computer systems is provided for
              accessing e-resources such as e-journals, e-books, NPTEL lectures,
              and academic databases. Library staff support and supervision are
              available throughout operating hours. It also enables students to
              register for relevant online courses aligned with their curriculum.
            </p>
          </div>

          {/* FACILITIES */}
          <div className="bg-white shadow-xl rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-navy mb-8 text-center">
              Facilities
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {facilities.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-gray-50 border rounded-xl"
                >
                  <CheckCircle2
                    size={18}
                    className="text-green-600 mt-1 shrink-0"
                  />
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* GALLERY */}
          <div className="bg-white shadow-xl rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-navy mb-8 text-center">
              Library Gallery
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              {gallery.map((img, index) => (
                <motion.img
                  key={index}
                  whileHover={{ scale: 1.03 }}
                  src={img}
                  alt={`Library ${index + 1}`}
                  className="w-full h-64 object-cover rounded-2xl shadow-md"
                />
              ))}
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default LibraryResources;