import React from "react";
import Header from "../../../components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "../../../components/Footer";

const bosData = [
  {
    slNo: "1",
    category: "Head of the Department concerned",
    name: "Prof. Rani M Kurup",
    designation: "Associate Professor",
    position: "Chairperson (Ex-Officio)",
  },
  {
    slNo: "2",
    category: "All Faculty Members",
    name: "All Faculty Members of the Department",
    designation: "-",
    position: "Member",
  },
  {
    slNo: "3",
    category:
      "Two subject Experts from outside the parent University are to be nominated by the Academic Council",
    name: "Dr. G. Unnikrishnan",
    designation:
      "Professor, Department of Chemistry, National Institute of Technology Calicut, NITC",
    position: "Member",
  },
  {
    slNo: "3",
    category:
      "Two subject Experts from outside the parent University are to be nominated by the Academic Council",
    name: "Dr. Deena C Scaria",
    designation: "Assistant Professor, St. Aloysius College, Edathua",
    position: "Member",
  },
  {
    slNo: "4",
    category:
      "One expert is to be nominated by the Vice Chancellor from a panel of six recommended by the Autonomous College Principal",
    name: "To be nominated",
    designation: "-",
    position: "Member",
  },
  {
    slNo: "5",
    category:
      "One representative from industry / corporate sector / allied areas to be nominated by the Principal",
    name: "Dr. Venugopal S.",
    designation:
      "General Manager (QST), HLL Lifecare Limited, Trivandrum",
    position: "Member",
  },
  {
    slNo: "6",
    category: "One member of the College Alumni to be nominated by the Principal",
    name: "Ms. Reshma Ravi (2011-15 batch Civil)",
    designation:
      "Civil Engineer, Silverhood Builders and Designers, Aranmula",
    position: "Member",
  },
  {
    slNo: "7",
    category:
      "Experts from outside the Autonomous College, whenever special courses of studies are to be formulated, to be nominated by the Principal",
    name: "-",
    designation: "-",
    position: "Member",
  },
];

const BasicScienceHumanities = () => (
  <>
    <Header />
    <PageBanner title="BOS - Basic Science & Humanities" />

    <div className="bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto bg-white shadow-xl rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-navy mb-3">
          Board of Studies Details
        </h2>

        <p className="text-gray-600 mb-8">
          Composition of the Board of Studies for Basic Science & Humanities.
        </p>

        <div className="overflow-x-auto rounded-xl border shadow-md">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-gradient-to-r from-blue-700 to-blue-500 text-white text-sm md:text-base">
                <th className="px-4 py-4 text-left">Sl No</th>
                <th className="px-4 py-4 text-left">Category</th>
                <th className="px-4 py-4 text-left">Name</th>
                <th className="px-4 py-4 text-left">Designation</th>
                <th className="px-4 py-4 text-left">Position in BOS</th>
              </tr>
            </thead>

            <tbody className="text-sm md:text-base text-gray-700">
              {bosData.map((item, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-blue-50 transition duration-300 align-top"
                >
                  <td className="px-4 py-4 font-semibold">{item.slNo}</td>
                  <td className="px-4 py-4">{item.category}</td>
                  <td className="px-4 py-4 font-medium text-navy">
                    {item.name}
                  </td>
                  <td className="px-4 py-4">{item.designation}</td>
                  <td className="px-4 py-4">{item.position}</td>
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

export default BasicScienceHumanities;
