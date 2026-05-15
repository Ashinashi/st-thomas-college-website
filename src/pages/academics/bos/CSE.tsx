import React from "react";
import Header from "../../../components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "../../../components/Footer";

const ComputerScience = () => (
  <>
    <Header />
      <PageBanner title="BOS - Computer Science & Engineering" />

    <div className="bg-gray-50 py-12 px-4 ">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl p-8">

        

        {/* BOS TABLE */}
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse rounded-lg overflow-hidden shadow-md">
            <thead>
              <tr className="bg-gradient-to-r from-purple-600 to-purple-400 text-white text-sm md:text-base">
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
                  name: "Dr. Ram Mohan N R",
                  designation: "Professor",
                  position: "Chairman (Ex-Officio)",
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
                  name: "Dr. Saidalavi Kalady",
                  designation:
                    "Associate Professor and Head, Department of Computer Science & Engineering, NIT Calicut",
                  position: "Member",
                },
                {
                  no: 3,
                  category:
                    "Two subject Experts from outside the parent University (nominated by Academic Council)",
                  name: "Dr. S. Janakiraman",
                  designation:
                    "Professor, Department of Banking Technology (Inter-disciplinary of Computer Science & Engineering and Management), Pondicherry University",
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
                  name: "Dr. Padmadas M",
                  designation:
                    "Assistant General Manager (FTTH NOC), BSNL, Bengaluru",
                  position: "Member",
                },
                {
                  no: 6,
                  category:
                    "One member of the College Alumni (nominated by Principal)",
                  name: "Mr. Denny Santhosh (CSE 2020-2024)",
                  designation: "Software Engineer, TCS, Mumbai",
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
                  className="hover:bg-purple-50 transition-colors duration-300"
                >
                  <td className="px-4 py-3">{row.no}</td>
                  <td className="px-4 py-3">{row.category}</td>
                  <td className="px-4 py-3">{row.name}</td>
                  <td className="px-4 py-3">{row.designation}</td>
                  <td className="px-4 py-3 font-semibold text-purple-700">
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

export default ComputerScience;
