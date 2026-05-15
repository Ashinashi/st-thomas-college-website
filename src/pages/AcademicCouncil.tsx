import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const AcademicCouncil: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Academic Council" />

      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-8 md:p-10">

          {/* TITLE */}
          

          {/* DESCRIPTION */}
          <p className="text-gray-700 text-lg leading-relaxed mb-8 text-justify">
            The final decision-making body inside the institute for curriculum-related matters is the College Academic Council. 
            The institute has an academic council with representatives from each department, and the Principal acts as the head of the council. 
            With regard to curriculum, the council holds the responsibility to take decisions on college-level components to ensure academic excellence.
            <br /><br />
            The council proposes action plans to bridge gaps in the curriculum through visiting faculty programs, lectures, and quality checks 
            like scrutiny meetings to ensure proper coverage of course outcomes. The governing body provides flexibility to lead all academic activities.
          </p>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
              
              {/* HEADER */}
              <thead className="bg-blue-600 text-white text-lg">
                <tr>
                  <th className="py-3 px-4 text-left">Name</th>
                  <th className="py-3 px-4 text-left">Designation</th>
                  <th className="py-3 px-4 text-left">Role</th>
                </tr>
              </thead>

              {/* BODY */}
              <tbody className="text-gray-700 text-base">
                {[
                  ["Er. Jose Thomas", "Secretary", "Patron"],
                  ["Dr. Ajit Prabhu V", "Principal", "Chairman"],
                  ["Dr. Vipin Gopan", "IQAC Coordinator", "Convenor"],
                  ["Dr. Suresh", "HOD - Civil Engineering", "Member"],
                  ["Prof. S. Sarath", "HOD - Mechanical Engineering", "Member"],
                  ["Dr. Manoj Kumar", "HOD - Electrical & Electronics Engineering", "Member"],
                  ["Prof. Bejoy Antony", "HOD (i/c) - Electronics & Communication Engineering", "Member"],
                  ["Prof. Rahul Gopal", "HOD (i/c) - Computer Science & Engineering", "Member"],
                  ["Dr. Raneesh K.Y", "HOD - Agriculture Engineering", "Member"],
                  ["Dr. Teena Joseph", "HOD - AIML", "Member"],
                  ["Prof. Rani M Kurup", "HOD - Basic Science", "Member"],
                  ["Prof. Bibin Mathew", "First Year Coordinator", "Member"],
                ].map((row, index) => (
                  <tr
                    key={index}
                    className="border-b hover:bg-gray-100 transition"
                  >
                    <td className="py-3 px-4 font-medium">{row[0]}</td>
                    <td className="py-3 px-4">{row[1]}</td>
                    <td className="py-3 px-4">{row[2]}</td>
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

export default AcademicCouncil;