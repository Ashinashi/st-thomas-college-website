import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const Management: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Management Profile" />

      <div className="py-12 px-4 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-6xl mx-auto backdrop-blur-lg bg-white/70 shadow-2xl rounded-3xl p-8 md:p-10 border border-white/40">

          {/* MAIN CONTENT */}
          <div className="text-gray-700 leading-relaxed text-justify space-y-4 text-[15px] md:text-[16px]">
            <p>
              Established in 2010, St. Thomas College of Engineering & Technology (STC) has rapidly emerged as a premier center for technical education. Approved by the AICTE and affiliated with APJ Abdul Kalam Technological University, the institute has maintained a steadfast commitment to global standards, achieving ISO 9001:2008 certification as early as 2011. This pursuit of quality led to NAAC accreditation in 2019 and NBA accreditation in 2022. In a landmark achievement in 2025, the college was granted Autonomous status, empowering the institution to design a more agile, industry-aligned curriculum that meets the demands of the modern workforce.
            </p>

            <p>
              The institute is steered by the St. Thomas Educational Society-Adoor, under the experienced governance of Mrs. Gracy Babu (President), Mr. Jose Thomas (Secretary), and Mr. Jacob Thomas (Treasurer). Their collective expertise across diverse sectors provides the strategic direction necessary for STC’s continuous growth, ensuring the college remains at the forefront of educational development.
            </p>

            <p>
              STC is celebrated for its blend of academic rigor and state-of-the-art research infrastructure. By prioritizing a personalized, student-centered approach, the college cultivates a vibrant ecosystem where creativity, collaborative teamwork, and analytical problem-solving flourish. This focus on learning by doing ensures that STC graduates are highly skilled, innovative thinkers who are consistently recruited by top-tier global industries.
            </p>

            <p>
              To address the technological shifts of the 21st century, STC offers eight specialized undergraduate programs including Civil Engineering, Mechanical Engineering, Electrical & Electronics Engineering, Electronics & Communication Engineering, Computer Science & Engineering, Agricultural Engineering, CSE (AI & ML), and CSE (Data Science). By integrating advanced education with a mission of social contribution, St. Thomas College continues to act as a catalyst for change.
            </p>
          </div>

          {/* MANAGEMENT MEMBERS */}
          <div className="mt-14 grid md:grid-cols-3 gap-10">

            {[
              {
                name: "Er. Jose Thomas",
                img: "/images/jose-thomas.jpg",
                points: [
                  "30 Years Industrial Experience in Engineering & Management (Gulf)",
                  "20 years experience in education sector in Kerala",
                  "Vice President - All India Federation of Self Financing Technical Institutions",
                  "Chairman, St. Thomas College of Engineering & Technology, Kannur",
                  "Major Establishments: Travancore International School, Lions Eye Hospital"
                ]
              },
              {
                name: "Dr. Judy Babu Thomas",
                img: "/images/judy-babu-thomas.jpg",
                points: [
                  "15 years experience as medical practitioner",
                  "Experienced in managing service & business establishments",
                  "Managing Director - Wyte Portico Hotels & Resorts",
                  "Consultant - Lifeline Hospital, Adoor"
                ]
              },
              {
                name: "Mr. Jacob Thomas",
                img: "/images/jacob-thomas.jpg",
                points: [
                  "Financial expert with 30 years experience",
                  "Worked in India & abroad",
                  "Chief Accountant & Finance Manager roles",
                  "Director - Capvest Financial Services Ltd."
                ]
              }
            ].map((person, index) => (
              <div
                key={index}
                className="group relative bg-white/70 backdrop-blur-md border border-gray-200 rounded-2xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 hover:bg-white"
              >

                {/* IMAGE FULL VIEW */}
                <div className="w-full h-[320px] overflow-hidden">
                  <img
                    src={person.img}
                    alt={person.name}
                    className="w-full h-full object-contain bg-gray-100 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-6 text-center">
                  <h3 className="font-semibold text-lg text-gray-800 group-hover:text-accent transition">
                    {person.name}
                  </h3>

                  <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto my-3 rounded-full group-hover:w-20 transition-all duration-300"></div>

                  <ul className="text-sm text-gray-600 text-left space-y-2 mt-3">
                    {person.points.map((point, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 hover:text-gray-800 transition"
                      >
                        <span className="text-blue-500 mt-1">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* HOVER EFFECT */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-blue-100/20 to-purple-100/20 pointer-events-none"></div>

              </div>
            ))}

          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Management;