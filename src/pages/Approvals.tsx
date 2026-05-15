import React, { useState } from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const Approvals: React.FC = () => {
  const [openEOA, setOpenEOA] = useState(false);
  const [openUniversity, setOpenUniversity] = useState(false);
  const [openNAAC, setOpenNAAC] = useState(false);
  const [openNBA, setOpenNBA] = useState(false);

  /* =====================================
     ADD YOUR PDF LINKS BELOW
     ===================================== */

  const ugcLink =
    "https://yourdomain.com/pdfs/ugc-2f.pdf";

  const eoaList = [
    {
      year: "2025-2028",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/07/aicte-eoa-2025-2028.pdf",
    },
    {
      year: "2023-2024",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/aicte-eoa-2023-2024.pdf",
    },
    {
      year: "2022-2023",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/aicte-eoa-2022-2023.pdf",
    },
    {
      year: "2021-2022",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/eoa-report_21-22.pdf",
    },
    {
      year: "2020-2021",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/aicte-eoa-2020-2021.pdf",
    },
    {
      year: "2019-2020",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/aicte-eoa-2019-2020.pdf",
    },
    {
      year: "2018-2019",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/aicte-eoa-2018-2019.pdf",
    },
    {
      year: "2017-2018",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/aicte-eoa-2017-2018.pdf",
    },
    {
      year: "2016-2017",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/aicte-eoa-2016-2017.pdf",
    },
    {
      year: "2015-2016",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/aicte-eoa-2015-2016.pdf",
    },
    {
      year: "2014-2015",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/aicte-eoa-2014-2015.pdf",
    },
    {
      year: "2013-2014",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/aicte-eoa-2013-2014.pdf",
    },
    {
      year: "2012-2013",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/aicte-eoa-2012-2013.pdf",
    },
    {
      year: "2011-2012",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/aicte-eoa-2011-2012.pdf",
    },
    {
      year: "2010-2011",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/aicte-eoa-2010-2011.pdf",
    },
  ];

  const universityList = [
    {
      year: "2025-2026",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/07/2025-26.pdf",
    },
    {
      year: "2024-2025",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/2024-25.pdf",
    },
    {
      year: "2023-2024",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/2023-24.pdf",
    },
    {
      year: "2022-2023",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/2022-23.pdf",
    },
    {
      year: "2021-2022",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/2021-22.pdf",
    },
    {
      year: "2020-2021",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/2020-21.pdf",
    },
    {
      year: "2019-2020",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/2019-20.pdf",
    },
    {
      year: "2018-2019",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/2018-19.pdf",
    },
    {
      year: "2017-2018",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/2017-18.pdf",
    },
    {
      year: "2016-2017",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/2016-17.pdf",
    },
    {
      year: "2015-2016",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/2015-16.pdf",
    },
  ];

  return (
    <>
      <Header />
      <PageBanner title="Approvals" />

      <div className="bg-gray-50 py-12 px-4 min-h-screen">
        <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-8 md:p-10">

          {/* TITLE */}
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-gray-800 mb-3">
              Approvals & Certifications
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Access official approval documents, recognitions and certifications
              of the institution.
            </p>
          </div>

          {/* TOP BUTTONS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">

            {/* UGC */}
            <a
              href={ugcLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-2xl bg-blue-50 border border-blue-100 hover:bg-blue-600 hover:text-white transition duration-300 shadow-md hover:shadow-xl text-center group"
            >
              <h3 className="font-semibold text-lg">UGC - 2F</h3>
              <p className="text-sm mt-2 opacity-70 group-hover:opacity-100">
                View PDF
              </p>
            </a>

            {/* AICTE */}
            <button
              onClick={() => {
                setOpenEOA(!openEOA);
                setOpenUniversity(false);
                setOpenNAAC(false);
                setOpenNBA(false);
              }}
              className="p-6 rounded-2xl bg-green-50 border border-green-100 hover:bg-green-600 hover:text-white transition duration-300 shadow-md hover:shadow-xl text-center"
            >
              <h3 className="font-semibold text-lg">AICTE EOA</h3>
              <p className="text-sm mt-2 opacity-70">
                {openEOA ? "Hide Documents" : "View Documents"}
              </p>
            </button>

            {/* UNIVERSITY */}
            <button
              onClick={() => {
                setOpenUniversity(!openUniversity);
                setOpenEOA(false);
                setOpenNAAC(false);
                setOpenNBA(false);
              }}
              className="p-6 rounded-2xl bg-purple-50 border border-purple-100 hover:bg-purple-600 hover:text-white transition duration-300 shadow-md hover:shadow-xl text-center"
            >
              <h3 className="font-semibold text-lg">University Approval</h3>
              <p className="text-sm mt-2 opacity-70">
                {openUniversity ? "Hide Documents" : "View Documents"}
              </p>
            </button>

            {/* NAAC */}
            <button
              onClick={() => {
                setOpenNAAC(!openNAAC);
                setOpenEOA(false);
                setOpenUniversity(false);
                setOpenNBA(false);
              }}
              className="p-6 rounded-2xl bg-orange-50 border border-orange-100 hover:bg-orange-600 hover:text-white transition duration-300 shadow-md hover:shadow-xl text-center"
            >
              <h3 className="font-semibold text-lg">NAAC Accreditation</h3>
              <p className="text-sm mt-2 opacity-70">
                {openNAAC ? "Hide Documents" : "View Documents"}
              </p>
            </button>

            {/* NBA */}
            <button
              onClick={() => {
                setOpenNBA(!openNBA);
                setOpenEOA(false);
                setOpenUniversity(false);
                setOpenNAAC(false);
              }}
              className="p-6 rounded-2xl bg-red-50 border border-red-100 hover:bg-red-600 hover:text-white transition duration-300 shadow-md hover:shadow-xl text-center"
            >
              <h3 className="font-semibold text-lg">NBA Accreditation</h3>
              <p className="text-sm mt-2 opacity-70">
                {openNBA ? "Hide Documents" : "View Documents"}
              </p>
            </button>

          </div>

          {/* AICTE LIST */}
          {openEOA && (
            <div className="mt-8 border-t pt-8">
              <h2 className="text-2xl font-bold text-green-700 text-center mb-8">
                AICTE EOA Documents
              </h2>

              <div className="grid md:grid-cols-2 gap-5">
                {eoaList.map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-5 rounded-xl border bg-gray-50 hover:bg-green-600 hover:text-white transition duration-300 shadow-sm hover:shadow-lg"
                  >
                    <p className="font-semibold text-lg">
                      AICTE EOA {item.year}
                    </p>
                    <p className="text-sm opacity-80 mt-1">
                      Click to View PDF
                    </p>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* UNIVERSITY LIST */}
          {openUniversity && (
            <div className="mt-8 border-t pt-8">
              <h2 className="text-2xl font-bold text-purple-700 text-center mb-8">
                University Approval Documents
              </h2>

              <div className="grid md:grid-cols-2 gap-5">
                {universityList.map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-5 rounded-xl border bg-gray-50 hover:bg-purple-600 hover:text-white transition duration-300 shadow-sm hover:shadow-lg"
                  >
                    <p className="font-semibold text-lg">
                      AY {item.year}
                    </p>
                    <p className="text-sm opacity-80 mt-1">
                      Click to View PDF
                    </p>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* NAAC LIST */}
          {openNAAC && (
            <div className="mt-8 border-t pt-8">
              <h2 className="text-2xl font-bold text-orange-700 text-center mb-8">
                NAAC Accreditation Documents
              </h2>
              <div className="grid md:grid-cols-2 gap-5">
                <a
                  href="/pdfs/naac-certificate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-5 rounded-xl border bg-gray-50 hover:bg-orange-600 hover:text-white transition duration-300 shadow-sm hover:shadow-lg"
                >
                  <p className="font-semibold text-lg">NAAC Certificate</p>
                  <p className="text-sm opacity-80 mt-1">Click to View PDF</p>
                </a>
              </div>
            </div>
          )}

          {/* NBA LIST */}
          {openNBA && (
            <div className="mt-8 border-t pt-8">
              <h2 className="text-2xl font-bold text-red-700 text-center mb-8">
                NBA Accreditation Documents
              </h2>
              <div className="grid md:grid-cols-2 gap-5">
                <a
                  href="/pdfs/nba-certificate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-5 rounded-xl border bg-gray-50 hover:bg-red-600 hover:text-white transition duration-300 shadow-sm hover:shadow-lg"
                >
                  <p className="font-semibold text-lg">NBA Certificate</p>
                  <p className="text-sm opacity-80 mt-1">Click to View PDF</p>
                </a>
              </div>
            </div>
          )}

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Approvals;