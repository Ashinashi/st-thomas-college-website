import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const MOUs: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="MOUs" />

      <div className="bg-gray-50 py-12 px-4">
        <div className="max-w-7xl mx-auto bg-white shadow-xl rounded-2xl p-8">

          {/* TITLE */}
          

          <p className="text-lg text-gray-700 text-center mb-8">
            Number of functional MoUs with institutions of national, international importance, 
            universities, industries, and corporate houses during the last five years.
          </p>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-200 text-lg">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="p-3 border">Sl. No</th>
                  <th className="p-3 border text-left">Organisation</th>
                  <th className="p-3 border">Year</th>
                  <th className="p-3 border">Nature</th>
                  <th className="p-3 border">Validity</th>
                </tr>
              </thead>

              <tbody className="text-gray-700">
                {[
                  ["1", "STIC, CUSAT", "2024", "Industrial Interaction", "2027"],
                  ["2", "LSGD", "2024", "Industrial Interaction", "Upto Present"],
                  ["3", "INNAGRO", "2023", "Industrial Interaction", "2026"],
                  ["4", "FACEIN Technologies Pvt Ltd.", "2023", "Industrial Interaction", "Upto Present"],
                  ["5", "The Builders Association of India", "2023", "Industrial Interaction", "2023"],
                  ["6", "CET Campus", "2023", "Skill Development", "2023"],
                  ["7", "IIIC", "2022", "Industrial Interaction", "2024"],
                  ["8", "Techshore Inspection Services", "2022", "Industrial Interaction", "2022"],
                  ["9", "ROVONIZE", "2022", "Industrial Interaction", "2024"],
                  ["10", "University Teknology Mara", "2022", "Industrial Interaction", "2023"],
                  ["11", "C & T Engineers", "2022", "Skill Development", "2024"],
                  ["12", "Virtual Labs", "2022", "Industrial Interaction", "Upto Present"],
                  ["13", "ENCLEANERS", "2021", "Skill Development", "2023"],
                  ["14", "ASAP", "2021", "Skill Development", "2023"],
                  ["15", "Kinesys Solutions", "2020", "Skill Development", "2022"],
                  ["16", "Acutro Technologies", "2020", "Skill Development", "2024"],
                  ["17", "KELTRON", "2020", "Industrial Interaction", "2022"],
                  ["18", "Kerala State IT Infrastructure Limited", "2019", "Industrial Interaction", "Upto Present"],
                  ["19", "Sanjeevani Multispeciality Hospital", "2019", "Medical Interaction", "2024"],
                  ["20", "Internshala", "2019", "Industrial Interaction", "2019"],
                  ["21", "CADD Centre", "2019", "Industrial Interaction", "2019"],
                  ["22", "National Testing Agency", "2018", "Industrial Interaction", "2021"],
                  ["23", "Mary Matha Infrastructure Pvt Ltd.", "2018", "Industrial Interaction", "2023"],
                  ["24", "Kelachandra Machines", "2018", "Industrial Interaction", "2023"],
                  ["25", "Metrolla Steels Limited, Muvattupuzha", "2018", "Industrial Interaction", "2023"],
                  ["26", "REDHAT", "2018", "Industrial Interaction", "Upto Present"],
                  ["27", "ORACLE", "2018", "Industrial Interaction", "Upto Present"],
                  ["28", "NSEIT", "2015", "Industrial Interaction", "Upto Present"],
                ].map((row, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-100 transition"
                  >
                    <td className="p-3 border text-center">{row[0]}</td>
                    <td className="p-3 border">{row[1]}</td>
                    <td className="p-3 border text-center">{row[2]}</td>
                    <td className="p-3 border text-center">{row[3]}</td>
                    <td className="p-3 border text-center">{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default MOUs;