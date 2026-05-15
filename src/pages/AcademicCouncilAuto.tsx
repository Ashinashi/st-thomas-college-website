import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const members = [
  ["1","Dr. Ajit Prabhu V., Principal (Ex-officio)","Chairman"],
  ["2","Dr. Suresh P.S., HOD, CE, STC","Member"],
  ["3","Dr. S. Sarath, HOD, ME, STC","Member"],
  ["4","Dr. Manoj Kumar T, HOD, EEE, STC","Member"],
  ["5","Dr. Tintu Mary John, HOD, ECE, STC","Member"],
  ["6","Dr. Ram Mohan N R, HOD, CSE, STC","Member"],
  ["7","Dr. Teena Joseph, HOD, AI/ML, STC","Member"],
  ["8","Dr. Aiswarya L., HOD, Agriculture Engg., STC","Member"],
  ["9","Prof. Rani M Kurup, HOD, BS & H, STC","Member"],
  ["10","Dr. Manjith Kumar B., Dean (Academics), STC","Member"],
  ["11","Dr. Bibin Vincent, Professor, CSE (IQAC Coordinator)","Member"],
  ["12","Prof. Chris Merin Varghese, Asso. Professor, CE, STC","Member"],
  ["13","Prof. Anand V J, Asst. Professor, AI/ML, STC","Member"],
  ["14","Prof. (Dr.) Santhakumar Mohan, IIT Palakkad","Member"],
  ["15","Prof. (Dr.) B. S. Manoj, IIST","Member"],
  ["16","Sri. Dinesh P Thampi, Vice President TCS","Member"],
  ["17","Prof. Vivek Chaturvedi, IIT Palakkad","Member"],
  ["18","Prof. (Dr.) K P Sudheer, KAU","Member"],
  ["19","Dr. Vipin Gopan, Controller of Examinations","Member"],
  ["20","Prof. Saritha V, CE, STC","Member"],
  ["21","Prof. Joju P John, ME, STC","Member"],
  ["22","Dr. Renisha P Salim, CSE-AI/ML","Member Secretary"],
];

const AcademicCouncilAuto: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Academic Council" />

      <div className="bg-gray-50 py-12 px-4 ">
        <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-6 md:p-10">

          {/* TITLE */}
          

          {/* DESCRIPTION */}
          <p className="text-gray-700 text-justify leading-relaxed mb-8">
            The Academic Council is the apex academic body of the Institution constituted 
            under the Autonomous framework. It is responsible for maintaining the highest 
            standards of teaching, learning, research, and academic administration. The 
            Council functions in accordance with the regulations of the UGC, State Government, 
            and the affiliating University (KTU).
          </p>

          {/* OBJECTIVES */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-3 text-gray-800">
              Objectives of the Academic Council
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>To formulate and approve curriculum structure, course syllabi, and academic regulations.</li>
              <li>To ensure implementation of Outcome-Based Education (OBE).</li>
              <li>To approve proposals from Boards of Studies.</li>
              <li>To enhance quality education, research, and industry collaboration.</li>
              <li>To ensure academic integrity in assessments and examinations.</li>
            </ul>
          </div>

          {/* FUNCTIONS */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-3 text-gray-800">
              Functions of the Academic Council
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Approval of new courses and revisions.</li>
              <li>Prescription of academic calendar and credits.</li>
              <li>Oversight of examinations and evaluation systems.</li>
              <li>Faculty recruitment and development recommendations.</li>
              <li>Review of student performance and improvements.</li>
              <li>Policies for research, internships, and innovation.</li>
            </ul>
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full border text-sm md:text-base">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 border">Sl No</th>
                  <th className="p-3 border">Name</th>
                  <th className="p-3 border">Position</th>
                </tr>
              </thead>
              <tbody>
                {members.map((row, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    {row.map((cell, j) => (
                      <td key={j} className="p-3 border">{cell}</td>
                    ))}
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

export default AcademicCouncilAuto;