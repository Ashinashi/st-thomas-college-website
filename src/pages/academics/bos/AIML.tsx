import React from "react";
import Header from "../../../components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "../../../components/Footer";

const CSE_AI_ML = () => (
  <>
    <Header />
      <PageBanner title="BOS - Computer Science & Engineering (AI/ML)" />

    <div className="bg-gray-50 py-12 px-4 ">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl p-8">

        

        {/* BOS TABLE */}
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse rounded-lg overflow-hidden shadow-md">
            <thead>
              <tr className="bg-gradient-to-r from-indigo-600 to-indigo-400 text-white text-sm md:text-base">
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
                  name: "Dr. Teena Joseph",
                  designation: "Professor",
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
                  name: "Dr. U. Srinivasulu Reddy",
                  designation:
                    "Associate Professor, Dept. of Computer Applications, Machine Learning & Data Analytics Lab, Centre of Excellence in AI, NIT Tiruchirappalli",
                  position: "Member",
                },
                {
                  no: 3,
                  category:
                    "Two subject Experts from outside the parent University (nominated by Academic Council)",
                  name: "Dr. Alex James",
                  designation:
                    "Dean & Professor of AI Hardware, School of Electronic Systems and Automation, Digital University Kerala, Trivandrum",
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
                  name: "Mr. Rojin Varghese",
                  designation:
                    "Data Scientist Architect, Lam Research; Liverpool John Moores University, Bengaluru",
                  position: "Member",
                },
                {
                  no: 6,
                  category:
                    "One member of the College Alumni (nominated by Principal)",
                  name: "Mr. Reginold K Binoy",
                  designation:
                    "Applied AI Engineer, CareStack, Technopark, Trivandrum",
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
                  className="hover:bg-indigo-50 transition-colors duration-300"
                >
                  <td className="px-4 py-3">{row.no}</td>
                  <td className="px-4 py-3">{row.category}</td>
                  <td className="px-4 py-3">{row.name}</td>
                  <td className="px-4 py-3">{row.designation}</td>
                  <td className="px-4 py-3 font-semibold text-indigo-700">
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

export default CSE_AI_ML;
