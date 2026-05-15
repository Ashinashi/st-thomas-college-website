import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const Bodies: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Professional Bodies" />

      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-xl p-8">
          

          {/* IEEE Section */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              IEEE STC Student Branch
            </h2>
            <p className="text-gray-700 mb-2">Branch Code: STB11470</p>
            <p className="text-gray-700 mb-4">
              The Institute of Electrical and Electronics Engineers (IEEE) is an
              American professional association for electronics engineering,
              electrical engineering, and related disciplines. IEEE is the
              world’s leading professional association for the advancement of
              technology, with more than 375,000 members, including 80,000
              student members.
            </p>
            <p className="text-gray-700 mb-4">
              The IEEE STC SB is a technical organization under India Council in
              Kerala Chapter that actively conducts events to benefit students.
              It provides seminars, talks, quizzes, and competitions to enhance
              awareness and technological aptitude.
            </p>
            <p className="text-gray-700 mb-4">
              IEEE publishes nearly a third of the world’s technical literature
              in electrical engineering, computer science, and electronics. Its
              flagship magazine, IEEE Spectrum, keeps members updated on
              advancements and trends in engineering and technology.
            </p>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Office Bearers 2024 – 2025
            </h3>
            <ul className="list-disc list-inside text-gray-700">
              <li>IEEE Branch Counselor – Mr. Shinu James, Dept. of ECE</li>
              <li>IEEE Chairperson – Mr. Sreehari S. – S4 CSE</li>
              <li>IEEE Secretary – Ms. Rachel Nelson – S2 AG</li>
              <li>IEEE Treasurer – Mr. Athul Sathyan – S4 CSE</li>
            </ul>
          </section>

          {/* SAE Section */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Society of Automotive Engineers (SAE)
            </h2>
            <p className="text-gray-700 mb-4">
              The SAE Student Chapter at St. Thomas College of Engineering and
              Technology empowers students passionate about automotive and
              mobility sectors. As part of SAE India, it connects students to a
              global network of professionals and offers exposure to the latest
              trends in automotive engineering.
            </p>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Objectives
            </h3>
            <ul className="list-disc list-inside text-gray-700 mb-4">
              <li>Foster engineering excellence and bridge theory with practice.</li>
              <li>Promote innovation in electric vehicles and intelligent transport.</li>
              <li>Develop skills in design, prototyping, and manufacturing.</li>
              <li>Provide industry exposure through visits, internships, and lectures.</li>
              <li>Encourage teamwork, leadership, and participation in competitions.</li>
            </ul>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Office Bearers 2024 – 2025
            </h3>
            <ul className="list-disc list-inside text-gray-700">
              <li>Faculty Co-ordinator: Dr. Reneesh K Y</li>
              <li>Faculty Co-ordinator: Dr. S Sarath</li>
              <li>
                Student Chairman: Swetha Sankar (3rd year Agriculture
                Engineering)
              </li>
            </ul>
          </section>

          {/* IIC Section */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Institutions Innovation Council (IIC)
            </h2>
            <p className="text-gray-700 mb-4">
              The Institution’s Innovation Council (IIC) at St. Thomas College
              of Engineering and Technology fosters innovation and
              entrepreneurship among students and faculty. Established under the
              Ministry of Education’s Innovation Cell, it cultivates creativity,
              critical thinking, and problem-solving skills.
            </p>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Objectives
            </h3>
            <ul className="list-disc list-inside text-gray-700 mb-4">
              <li>Promote innovation culture and practical problem-solving.</li>
              <li>Support entrepreneurial development and sustainable startups.</li>
              <li>Encourage research and prototyping projects.</li>
              <li>Organize workshops, hackathons, and seminars.</li>
              <li>Collaborate with industry and academia.</li>
              <li>Support patenting and intellectual property rights.</li>
            </ul>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Key Activities
            </h3>
            <ul className="list-disc list-inside text-gray-700 mb-4">
              <li>Innovation challenges and hackathons.</li>
              <li>Prototype development programs.</li>
              <li>Mentorship sessions with industry experts.</li>
              <li>Industry-driven internships and projects.</li>
            </ul>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Office Bearers 2024 – 2025
            </h3>
            <ul className="list-disc list-inside text-gray-700">
              <li>Convener: Dr. M John Robert Prince</li>
            </ul>
          </section>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Bodies;
