import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const StudentCouncil: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Student Council" />

      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-8 md:p-10">

          {/* TITLE */}
          

          {/* DESCRIPTION */}
          <p className="text-gray-700 text-lg leading-relaxed mb-8 text-justify">
            A Students Council in a college is a group of elected and volunteer students working together 
            with faculty members to represent student interests and contribute to college activities. It 
            provides a platform for student expression, leadership development, and collaboration with faculty.
            <br /><br />
            The council encourages participation in academic, cultural, and social initiatives while helping 
            students develop leadership skills, responsibility, and active citizenship within the college and community.
          </p>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-200 rounded-lg overflow-hidden">

              {/* HEADER */}
              <thead className="bg-blue-600 text-white text-lg">
                <tr>
                  <th className="py-3 px-4 text-left">Role</th>
                  <th className="py-3 px-4 text-left">Name</th>
                  <th className="py-3 px-4 text-left">Designation</th>
                </tr>
              </thead>

              {/* BODY */}
              <tbody className="text-gray-700 text-base">
                {[
                  ["Chairman", "Mr. Safwan Sidhik", "Chairman"],
                  ["Vice Chair Person", "Ms. Diya Elizabeth Joshua", "Vice Chair"],
                  ["General Secretary", "Ms. Shiya Davis", "General Secretary"],
                  ["Councilor - University Union", "Mr. Ebin Thomas Abraham", "Councillor"],
                  ["Arts Club Secretary", "Mr. Sudhi PS", "Arts Club Secretary"],
                  ["Magazine Editor", "Mr. Milan P Benny", "Second Year Student"],
                  ["UG Rep - Final Year", "Mr. Deepak Krishnan", "Fourth Year Student"],
                  ["UG Rep - Third Year", "Mr. Muhammed", "Third Year Student"],
                  ["UG Rep - Second Year", "Mr. Sreehari S", "Second Year Student"],
                  ["UG Rep - First Year", "Mr. Krishneswar Potty", "First Year Student"],
                  ["Female Representative", "Ms. Bilsa Elizabeth Shaijan", "Fourth Year Student"],
                  ["Female Representative", "Ms. Nita Prakash", "Second Year Student"],
                  ["Sports Secretary", "Mr. Muhammed Shiyas", "Third Year Student"],
                  ["Staff Advisor", "Mr. Bejoy Antony", "Associate Professor - ECE"],
                  ["Staff Advisor", "Mr. Sarath S", "HOD Mechanical Engineering"],
                  ["Patron Cum Treasurer", "Dr. Shajan Kuriakose", "Principal"],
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

export default StudentCouncil;