import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const documents = [
  { title: "Library Events", link: "/facilities/library/events" },
  { title: "Library Manual", link: "/facilities/library/manual" },
  { title: "Services, Rules & Regulations", link: "/facilities/library/rules" },
  { title: "Resources", link: "/facilities/library/resources" },
  { title: "Books Lending Policy", link: "/facilities/library/lending-policy" },
  { title: "Library Committee", link: "/facilities/library/committee" },
];

const Library: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Central Library" />

      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-6xl mx-auto">

          {/* TITLE */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            
          </motion.div>

          {/* CONTENT */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-2xl shadow-lg p-8 text-gray-700 leading-relaxed space-y-5"
          >
            <p>
              The central library of STCET is situated in a separate building
              named Dr. Philipose Mar Chrysostom Central Library under 3 floors,
              including a stack area on the first floor, circulation section,
              reference, technical, digital library, reprography on the ground
              floor, and a research area with video conferencing facility on the
              third floor. The reading area has a seating capacity of 300.
            </p>

            <p>
              The building was inaugurated by H.E. Adv. P.S. Sreedharan Pillai,
              Honorable Governor of Goa, in the presence of Sri. Saji Cherian,
              Honorable Minister of Fisheries, Cultural and Youth Affairs,
              Govt. of Kerala and blessed by H.G. Dr. Mathews Mar Thimothios.
            </p>

            <p>
              The library is fully automated using LIBSOFT since 2010, providing
              complete information on book classification, issue, and return.
              Users can search holdings through OPAC using keywords like author,
              title, or accession number.
            </p>

            <p>
              The library has a collection of 19,180 volumes and 8,183 titles,
              including materials for competitive exams. It is a registered
              member of NDL with access to over 6 lakh e-books and has
              subscriptions to DELNET and KNIMBUS e-journals accessible via
              Wi-Fi/LAN.
            </p>

            <p>
              Services include automated circulation, OPAC, reprography,
              internet browsing, and library orientation. A digital library with
              14 systems provides access to e-journals, e-books, and NPTEL
              lectures with full staff support.
            </p>
          </motion.div>

          {/* IMAGE GALLERY */}
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {[
              "https://www.stthomascollege.ac.in/wp-content/uploads/2024/12/libraryg1.jpg",
              "https://www.stthomascollege.ac.in/wp-content/uploads/2024/12/libraryg2.jpg",
              "https://www.stthomascollege.ac.in/wp-content/uploads/2024/12/libraryg3.jpg",
            ].map((img, i) => (
              <motion.img
                key={i}
                src={img}
                alt="Library"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.2 }}
                className="rounded-xl shadow-md hover:scale-105 transition"
              />
            ))}
          </div>

          {/* DOCUMENT LINKS */}
          <div className="mt-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 border-b pb-4">
              Library Resources & Documents
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {documents.map((doc, index) => (
                <Link
                  key={index}
                  to={doc.link}
                  className="block bg-white p-4 rounded-xl shadow-sm hover:shadow-lg hover:bg-blue-50 transition border border-gray-100"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 text-lg">📄</span>
                      </div>
                      <p className="text-gray-800 font-semibold">{doc.title}</p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Library;