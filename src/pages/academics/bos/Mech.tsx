import React from "react";
import Header from "../../../components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "../../../components/Footer";

const MechanicalEngineering = () => (
  <>
    <Header />
      <PageBanner title="BOS - Mechanical Engineering" />

    <div className="bg-gray-50 py-12 px-4 ">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl p-8">

        

        {/* BOS TABLE */}
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse rounded-lg overflow-hidden shadow-md">
            <thead>
              <tr className="bg-gradient-to-r from-gray-700 to-gray-500 text-white text-sm md:text-base">
                <th className="px-4 py-3 text-left">Sl No</th>
                <th className="px-4 py-3 text-left">Category</th>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Designation</th>
                <th className="px-4 py-3 text-left">Position in BOS</th>
              </tr>
            </thead>
            <tbody className="text-gray-700 text-sm md:text-base">
              {[
                {
                  no: 1,
                  category: "Head of the Department concerned",
                  name: "Dr. S. Sarath",
                  designation: "Professor & HOD",
                  position: "Chairperson (Ex-Officio)",
                },
                {
                  no: 2,
                  category: "All Faculty Members",
                  name: "All Faculty Members of the Department",
                  designation: "-",
                  position: "Member",
                },
                {
                  no: 3,
                  category:
                    "Two subject Experts from outside the parent University (nominated by Academic Council)",
                  name: "Dr. T Asokan",
                  designation:
                    "Professor, Department of Engineering Design, IIT Madras",
                  position: "Member",
                },
                {
                  no: 3,
                  category:
                    "Two subject Experts from outside the parent University (nominated by Academic Council)",
                  name: "Dr. S. Kanmani Subbu",
                  designation:
                    "Assistant Professor, Mechanical Engineering, IIT Palakkad",
                  position: "Member",
                },
                {
                  no: 4,
                  category:
                    "One expert nominated by Vice Chancellor (panel of six recommended by Principal)",
                  name: "To be nominated",
                  designation: "-",
                  position: "Member",
                },
                {
                  no: 5,
                  category:
                    "One representative from industry/corporate sector/allied areas (nominated by Principal)",
                  name: "Dr. Gopalakrishna Pillai",
                  designation:
                    "Director, Sophisticated Test and Instrumentation Centre (KSCSTE-STIC), CUSAT Campus, Cochin",
                  position: "Member",
                },
                {
                  no: 6,
                  category:
                    "One member of the College Alumni (nominated by Principal)",
                  name: "Er. Krishnan Nampoothiri M (2011–15 Batch)",
                  designation:
                    "Scientist/Engineer, VSSC, ISRO, Trivandrum",
                  position: "Member",
                },
                {
                  no: 7,
                  category:
                    "Experts from outside the Autonomous College (for special courses, nominated by Principal)",
                  name: "To be nominated",
                  designation: "-",
                  position: "Member",
                },
              ].map((row, i) => (
                <tr
                  key={i}
                  className="hover:bg-gray-100 transition-colors duration-300"
                >
                  <td className="px-4 py-3">{row.no}</td>
                  <td className="px-4 py-3">{row.category}</td>
                  <td className="px-4 py-3">{row.name}</td>
                  <td className="px-4 py-3">{row.designation}</td>
                  <td className="px-4 py-3 font-semibold text-gray-800">
                    {row.position}
                  </td>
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

export default MechanicalEngineering;
