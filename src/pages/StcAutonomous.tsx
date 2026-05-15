import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageBanner from "../components/PageBanner";

const StcAutonomous: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <Header />
      <PageBanner title="STC Autonomous" />

      <div className="max-w-5xl mx-auto px-4 py-16 space-y-16">
        {/* Intro Section */}
        <div className="bg-[#19618a] text-white p-8 md:p-12 rounded-xl shadow-xl flex flex-col md:flex-row gap-8">
          <div className="space-y-4 flex-1">
            <h2 className="text-3xl md:text-5xl font-bold font-heading leading-tight">Shaping Future-Ready Graduates with Academic Freedom</h2>
            <p className="text-blue-100 italic font-medium pt-4 border-t border-blue-400 mt-4 leading-relaxed">
              "Proud to be an Autonomous College, we have the freedom to design our own curriculum, conduct our own examinations, and adopt innovative teaching methods that make learning more engaging and industry-relevant. Our autonomy allows us to update courses regularly to keep pace with the latest trends, provide hands-on projects and internships, encourage research and innovation, and offer continuous assessment for fair evaluation. This ensures that our students not only excel academically but are also fully prepared for the challenges of the modern world."
            </p>
          </div>
        </div>

        {/* Why Status Matters */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 font-heading">Why Our Autonomous Status Matters</h3>
          <ul className="space-y-3">
            {[
              { title: "Flexible Curriculum", desc: "Updated syllabus with industry aligned curriculum." },
              { title: "Innovative Learning", desc: "Hands-on projects, workshops, and seminars." },
              { title: "Continuous Evaluation", desc: "Fair grading with regular assessments." },
              { title: "Industry Collaboration", desc: "Internships and live projects." },
              { title: "Research & Innovation", desc: "Opportunities for publications and patents." },
            ].map((item, i) => (
              <li key={i} className="flex gap-3 items-start">
                <span className="w-4 h-4 bg-[#6aa2b4] rounded-full mt-1 shrink-0"></span>
                <p className="text-gray-800 font-medium">
                  {item.title} <span className="font-normal text-gray-600">— {item.desc}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Comparison Table */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 font-heading">Why Autonomous Education Sets You Ahead</h3>
          <div className="overflow-x-auto rounded-xl shadow-md border border-gray-200">
            <table className="w-full text-left bg-white border-collapse">
              <thead>
                <tr className="bg-[#146083] text-white">
                  <th className="p-4 font-semibold border border-[#146083]">Aspect</th>
                  <th className="p-4 font-semibold border border-[#146083]">Autonomous Colleges</th>
                  <th className="p-4 font-semibold border border-[#146083]">Non-Autonomous Colleges</th>
                </tr>
              </thead>
              <tbody className="text-sm md:text-base text-gray-700">
                <tr className="bg-blue-50">
                  <td className="p-4 border font-medium">Curriculum</td>
                  <td className="p-4 border">Flexible, updated regularly</td>
                  <td className="p-4 border">Fixed, follows university</td>
                </tr>
                <tr>
                  <td className="p-4 border font-medium">Exams & Evaluation</td>
                  <td className="p-4 border">Exams conducted by College, continuous assessment, allows revaluation & supplementary exams quickly</td>
                  <td className="p-4 border">University exams, limited internal assessment, revaluation & supplementary exams follow university schedule</td>
                </tr>
                <tr className="bg-blue-50">
                  <td className="p-4 border font-medium">Teaching Methods</td>
                  <td className="p-4 border">Innovative, practical learning</td>
                  <td className="p-4 border">Mostly lecture-based</td>
                </tr>
                <tr>
                  <td className="p-4 border font-medium">Industry & Research</td>
                  <td className="p-4 border">Strong focus on internships & research</td>
                  <td className="p-4 border">Limited exposure</td>
                </tr>
                <tr className="bg-blue-50">
                  <td className="p-4 border font-medium">Degree Certificate</td>
                  <td className="p-4 border">Issued by parent University mentioning College name with Autonomous status</td>
                  <td className="p-4 border">Issued by University</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default StcAutonomous;
