import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const IIC: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Institution’s Innovation Council (IIC)" />

      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-7xl mx-auto bg-white shadow-xl rounded-2xl p-8 md:p-10">

          {/* TITLE */}
          

          {/* INTRO */}
          <p className="text-lg text-gray-700 leading-relaxed mb-8 text-justify">
            Ministry of Education (MoE), Government of India has established 
            <strong> MoE’s Innovation Cell (MIC)</strong> to foster a culture of innovation 
            across Higher Education Institutions (HEIs). As part of this initiative, 
            Institution’s Innovation Councils (IICs) are formed to promote innovation, 
            entrepreneurship, and startup culture within campuses.
          </p>

          {/* MAJOR FOCUS */}
          <h2 className="text-2xl font-semibold mb-4 text-blue-600">
            Major Focus
          </h2>

          <ul className="list-disc pl-6 text-lg text-gray-700 space-y-2 mb-8">
            <li>Create a vibrant local innovation ecosystem</li>
            <li>Support startup and entrepreneurship initiatives</li>
            <li>Enable idea scouting and pre-incubation activities</li>
            <li>Enhance students’ cognitive and problem-solving abilities</li>
          </ul>

          {/* FUNCTIONS */}
          <h2 className="text-2xl font-semibold mb-4 text-blue-600">
            Functions of IIC
          </h2>

          <ul className="list-disc pl-6 text-lg text-gray-700 space-y-2 mb-10">
            <li>Conduct innovation, IPR, and entrepreneurship activities</li>
            <li>Identify and reward innovative ideas</li>
            <li>Organize workshops, seminars, and expert interactions</li>
            <li>Build a mentor network for student innovators</li>
            <li>Collaborate with national entrepreneurship organizations</li>
            <li>Create innovation portals for showcasing projects</li>
            <li>Organize hackathons, idea competitions, and challenges</li>
          </ul>

          {/* TABLE TITLE */}
          <h2 className="text-2xl font-semibold mb-4 text-blue-600">
            IIC Members (2023–2024)
          </h2>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-200 rounded-lg overflow-hidden">

              {/* HEADER */}
              <thead className="bg-blue-600 text-white text-lg">
                <tr>
                  <th className="py-3 px-4 text-left">Sl No</th>
                  <th className="py-3 px-4 text-left">Role</th>
                  <th className="py-3 px-4 text-left">Name</th>
                  <th className="py-3 px-4 text-left">Designation</th>
                  <th className="py-3 px-4 text-left">Contact</th>
                </tr>
              </thead>

              {/* BODY */}
              <tbody className="text-gray-700 text-base">
                {[
                  ["1", "President", "Dr. Ajit Prabhu V", "Principal STCET", "principal@stthomascollege.ac.in"],
                  ["2", "Convener", "Dr. M. John Robert Prince", "Professor - Civil Engineering", "prince@stthomascollege.ac.in"],
                  ["3", "Innovation & Startup Coordinator", "Mr. Vishal Raman", "Assistant Professor - Mechanical", "vishal@stthomascollege.ac.in"],
                  ["4", "Internship Coordinator", "Mr. Dhanoop K Dhanapal", "Assistant Professor - ECE", "dhanoop@stthomascollege.ac.in"],
                  ["5", "IPR Coordinator", "Dr. Vipin Gopan", "Associate Professor - Mechanical", "vipingopan@stthomascollege.ac.in"],
                  ["6", "Social Media", "Mr. Sharath E P", "Lab Instructor", "sharathep@stthomascollege.ac.in"],
                  ["7", "ARIIA/NIRF Coordinator", "Dr. Raneesh K Y", "Professor - Agriculture Engineering", "drraneesh@stthomascollege.ac.in"],
                  ["8", "Innovation Coordinator", "Mr. Ben S George", "Student - CSE", "bensgeorge04@gmail.com"],
                  ["9", "Startup Coordinator", "Mr. Collins Shibi Kurian", "Student - CSE", "shibicollins@gmail.com"],
                  ["10", "Internship Coordinator", "Mr. Even Thomas", "Student - ECE", "eventhomas3@gmail.com"],
                  ["11", "Social Media Coordinator", "Mr. Jonathan Thomas Jacob", "Student - CSE (AI & ML)", "personal.jonathanthomas@gmail.com"],
                  ["12", "IPR Coordinator", "Mr. Sreehari S", "Student - CSE", "sreehari839@gmail.com"],
                  ["13", "Vice President", "Mr. Vishal S G", "Project Manager - Genrobotics", "vishalsg@genrobotics.com"],
                  ["14", "Member", "Mr. Krishnanunni J S", "CEO - Acutro Technologies", "krishnanunnijs365@gmail.com"],
                  ["15", "Member", "Mr. Jithin Jacob Issac", "CEO - Techius Solutions", "jithin3098@gmail.com"],
                  ["16", "Member", "Mr. Aden S George", "Founder - Silver Wood Builders", "adensgeorge63@gmail.com"],
                ].map((row, index) => (
                  <tr key={index} className="border-b hover:bg-gray-100 transition">
                    <td className="py-3 px-4 font-medium">{row[0]}</td>
                    <td className="py-3 px-4">{row[1]}</td>
                    <td className="py-3 px-4">{row[2]}</td>
                    <td className="py-3 px-4">{row[3]}</td>
                    <td className="py-3 px-4 text-blue-600">{row[4]}</td>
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

export default IIC;