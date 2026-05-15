import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const Agri: React.FC = () => (
  <>
    <Header />
      <PageBanner title="Agriculture Engineering" />

    {/* 🔵 HERO */}
    <div className="bg-primary text-white py-20 text-center">
      
    </div>

    <div className="container mx-auto px-4 py-12 space-y-10">

      {/* 🔵 DEPARTMENT PROFILE */}
      <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Department Profile</h2>

        <p className="text-gray-700 leading-relaxed mb-4">
          The Agriculture Engineering Department is a dynamic and interdisciplinary
          branch of engineering dedicated to addressing the challenges of modern
          agriculture. It combines principles of engineering, technology, and
          biological sciences to innovate and improve agricultural practices,
          ensuring food security, sustainability, and efficiency in farming operations.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          The department is at the forefront of solving real-world agricultural
          challenges through education, research, and outreach. It aims to develop
          innovative solutions that enhance agricultural productivity and sustainability,
          preparing students to contribute effectively to global food security and
          environmental well-being.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          The department collaborates with industry partners, government agencies,
          and NGOs to translate research into practical applications. Outreach efforts include:
        </p>

        <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
          <li><strong>Extension Services:</strong> Providing farmers with modern technologies</li>
          <li><strong>Workshops & Training:</strong> Skill development programs</li>
          <li><strong>Policy Advocacy:</strong> Supporting sustainable agriculture policies</li>
        </ul>

        <p className="text-gray-700 leading-relaxed">
          The department is equipped with modern facilities including laboratories for
          soil science, water management, machinery, and food processing, along with
          experimental farms for practical learning and research.
        </p>
      </div>

      {/* 🟢 WHY STC AG */}
      <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Why STC Agriculture Engineering</h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>Industry-oriented Agriculture Engineering education</li>
          <li>Highly qualified and experienced faculty</li>
          <li>Well-equipped laboratories</li>
          <li>Industry–academia collaborations</li>
          <li>Internship and practical exposure opportunities</li>
        </ul>
      </div>

      {/* 🟣 VISION & MISSION */}
      <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg grid md:grid-cols-2 gap-8">

        <div>
          <h2 className="text-2xl font-bold mb-3">Vision</h2>
          <p className="text-gray-700 leading-relaxed">
            To emerge as a Department of Excellence in Agriculture Engineering &
            Technology through technical education and research, delivering
            innovation and societal impact in agriculture.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-3">Mission</h2>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>
              Generate and disseminate knowledge through quality education
              and transformative learning.
            </li>
            <li>
              Develop innovative agricultural solutions using advanced
              research and technology.
            </li>
            <li>
              Strengthen academia-industry collaboration for sustainable
              agricultural development.
            </li>
          </ul>
        </div>

      </div>

      {/* 🟡 HOD SECTION */}
      <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg">
        <div className="grid md:grid-cols-3 gap-8 items-start">

          {/* 🔵 IMAGE */}
          <div className="md:col-span-1">
            <img
              src="https://www.stthomascollege.ac.in/wp-content/uploads/2025/07/Aishwarya-L.jpg"
              alt="HOD"
              className="w-full h-auto object-contain rounded-xl shadow-md"
            />
          </div>

          {/* 🟢 CONTENT */}
          <div className="md:col-span-2">

            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Dr. Aiswarya L
            </h2>

            <p className="text-gray-600 font-medium">
              Head of the Department
            </p>

            <p className="text-blue-600 font-medium mb-4">
              draiswaryal@stthomascollege.ac.in
            </p>

            <h3 className="text-lg font-semibold mb-2">
              Message from the HoD
            </h3>

            <p className="text-gray-700 leading-relaxed mb-3">
              The Department of Agriculture Engineering was established in 2021
              with an intake of 30 students, later increased to 60 students
              from 2022 onwards with AICTE approval.
            </p>

            <p className="text-gray-700 leading-relaxed mb-3">
              With dedicated faculty, well-equipped laboratories, and strong
              infrastructure, the department ensures high-quality education
              and prepares students for emerging innovations in agriculture.
            </p>

            <p className="text-gray-700 leading-relaxed mb-3">
              The department actively organizes technical activities,
              industrial visits, and internships, while promoting research,
              startups, and entrepreneurial skills among students.
            </p>

            <p className="text-gray-700 leading-relaxed">
              We aim to nurture students into skilled professionals who
              contribute to sustainable agriculture and economic growth.
            </p>

          </div>
        </div>
      </div>

      {/* 🔴 PEO */}
      <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold mb-4">
          Program Educational Objectives (PEO)
        </h2>

        <ul className="list-disc pl-6 text-gray-700 space-y-3">
          <li>
            <strong>PEO1:</strong> Gain fundamental knowledge in areas like
            irrigation, machinery, food processing, and water management.
          </li>
          <li>
            <strong>PEO2:</strong> Develop entrepreneurial skills using IT, IoT,
            ICT in smart farming and automation.
          </li>
          <li>
            <strong>PEO3:</strong> Build lifelong learning capabilities and
            prepare for competitive exams and professional careers.
          </li>
        </ul>
      </div>

    </div>

    <Footer />
  </>
);

export default Agri;