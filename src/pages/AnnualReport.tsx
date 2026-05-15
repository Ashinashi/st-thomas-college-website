import React, { useState } from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const AnnualReport: React.FC = () => {
  const [openAcademic, setOpenAcademic] = useState(false);
  const [openFinance, setOpenFinance] = useState(false);

  /* ===============================
     ADD YOUR PDF LINKS BELOW
     =============================== */

  const aqarList = [
    {
      year: "2023-2024",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/07/AQAR-23-24.pdf",
    },
    {
      year: "2022-2023",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/AQAR-22-23.pdf",
    },
    {
      year: "2021-2022",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/AQAR-21-22.pdf",
    },
    {
      year: "2020-2021",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/AQAR-20-21.pdf",
    },
    {
      year: "2019-2020",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/AQAR-19-20.pdf",
    },
    {
      year: "2018-2019",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/AQAR-18-19.pdf",
    },
  ];

  const financeList = [
    {
      year: "2024-2025",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/09/FAD-24-25.pdf",
    },
    {
      year: "2023-2024",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/FAD-23-24.pdf",
    },
    {
      year: "2022-2023",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/FAD-22-23.pdf",
    },
    {
      year: "2021-2022",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/FAD-21-22.pdf",
    },
    {
      year: "2020-2021",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/FAD-20-21.pdf",
    },
    {
      year: "2019-2020",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/FAD-19-20.pdf",
    },
    {
      year: "2018-2019",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/FAD-18-19.pdf",
    },
    {
      year: "2017-2018",
      link: "https://yourdomain.com/pdfs/finance-2017-2018.pdf",
    },
    {
      year: "2016-2017",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/FAD-17-18.pdf",
    },
    {
      year: "2015-2016",
      link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/FAD-15-16.pdf",
    },
  ];

  return (
    <>
      <Header />
      <PageBanner title="Annual Report" />

      <div className="bg-gray-50 py-12 px-4 min-h-screen">
        <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-2xl p-10 text-center">

          {/* TITLE */}
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Annual Reports
          </h1>

          <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
            Access academic and financial annual reports of the institution.
            Click below to view downloadable PDF reports.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-col md:flex-row gap-6 justify-center">

            {/* Academic */}
            <button
              onClick={() => setOpenAcademic(!openAcademic)}
              className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold shadow-md hover:bg-blue-700 hover:scale-105 transition duration-300"
            >
              Annual Academic Report
              <p className="text-xs mt-1 opacity-80">
                {openAcademic ? "Hide Reports" : "View Reports"}
              </p>
            </button>

            {/* Finance */}
            <button
              onClick={() => setOpenFinance(!openFinance)}
              className="px-8 py-4 bg-green-600 text-white rounded-xl font-semibold shadow-md hover:bg-green-700 hover:scale-105 transition duration-300"
            >
              Annual Finance Report
              <p className="text-xs mt-1 opacity-80">
                {openFinance ? "Hide Reports" : "View Reports"}
              </p>
            </button>

          </div>

          {/* AQAR REPORTS */}
          {openAcademic && (
            <div className="mt-12 border-t pt-8">
              <h2 className="text-2xl font-bold text-blue-700 mb-6">
                AQAR Reports
              </h2>

              <div className="grid md:grid-cols-2 gap-5">
                {aqarList.map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-5 rounded-xl border bg-gray-50 hover:bg-blue-600 hover:text-white transition duration-300 shadow-sm hover:shadow-lg"
                  >
                    <p className="font-semibold text-lg">
                      AQAR {item.year}
                    </p>
                    <p className="text-sm opacity-80 mt-1">
                      Click to View PDF
                    </p>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* FINANCE REPORTS */}
          {openFinance && (
            <div className="mt-12 border-t pt-8">
              <h2 className="text-2xl font-bold text-green-700 mb-6">
                Financial Reports
              </h2>

              <div className="grid md:grid-cols-2 gap-5">
                {financeList.map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-5 rounded-xl border bg-gray-50 hover:bg-green-600 hover:text-white transition duration-300 shadow-sm hover:shadow-lg"
                  >
                    <p className="font-semibold text-lg">
                      FY {item.year}
                    </p>
                    <p className="text-sm opacity-80 mt-1">
                      Click to View PDF
                    </p>
                  </a>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      <Footer />
    </>
  );
};

export default AnnualReport;