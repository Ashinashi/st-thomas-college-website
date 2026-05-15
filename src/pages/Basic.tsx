import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const Basic: React.FC = () => (
  <>
    <Header />
      <PageBanner title="Basic Science & Humanities" />

    {/* 🔵 HERO */}
    <div className="bg-primary text-white py-20 text-center">
      
    </div>

    <div className="container mx-auto px-4 py-12 space-y-10">

      {/* 🔵 DEPARTMENT PROFILE */}
      <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Department Profile</h2>

        <p className="text-gray-700 leading-relaxed mb-4">
          A strong foundation in basic science and humanities provides students
          with a solid platform for developing analytical skills and achieving
          professional competence. Under the leadership of Ms. Rani M Kurup,
          the Department of Basic Science & Humanities offers students exposure
          to various disciplines such as Engineering Mathematics, Engineering
          Physics, Engineering Chemistry, Soft Skills, Economics, and Ethics.
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          The department strives to inculcate a natural flair for engineering
          and technology among students. It also coordinates various activities
          aimed at nurturing humane values through moral classes, counseling
          sessions, yoga, and meditation.
        </p>

        <p className="text-gray-700 leading-relaxed">
          Students are encouraged to participate in sports and games, while
          communication and language skills are enhanced through a modern
          multimedia language lab. The experienced faculty play a vital role in
          shaping students into competent and responsible engineers.
        </p>
      </div>

      {/* 🟢 HOD SECTION */}
      <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg">
        <div className="grid md:grid-cols-3 gap-8 items-start">

          {/* 🔵 IMAGE */}
          <div className="md:col-span-1">
            <img
              src="https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/ranimiss.jpg"
              alt="HOD"
              className="w-full h-auto object-contain rounded-xl shadow-md"
            />
          </div>

          {/* 🟢 CONTENT */}
          <div className="md:col-span-2">

            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Prof. Rani M Kurup
            </h2>

            <p className="text-gray-600 font-medium">
              Professor and Head Department
            </p>

            <p className="text-blue-600 font-medium mb-4">
              ranimanoj691@stthomascollege.ac.in
            </p>

            <h3 className="text-lg font-semibold mb-2">
              Message from the HoD
            </h3>

            <p className="text-gray-700 leading-relaxed mb-3">
              Our department is dedicated to providing a strong foundation in
              the Basic Sciences and Humanities, which are essential for the
              holistic development of engineering students.
            </p>

            <p className="text-gray-700 leading-relaxed mb-3">
              We are proud to have a team of highly qualified and passionate
              faculty members committed to excellence in teaching, research,
              and service. Our courses are designed to enhance critical
              thinking, creativity, and communication skills.
            </p>

            <p className="text-gray-700 leading-relaxed">
              We strive to create a dynamic and supportive learning environment,
              encouraging students to actively engage in their learning journey,
              participate in interdisciplinary research, and take advantage of
              opportunities for personal and professional growth.
            </p>

          </div>
        </div>
      </div>

    </div>

    <Footer />
  </>
);

export default Basic;