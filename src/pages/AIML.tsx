import { motion } from "framer-motion";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const AIML: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Department Profile" />

      <main className="bg-gray-50 pt-32 pb-16">
        <div className="max-w-6xl mx-auto px-4">

          {/* 🔷 TITLE */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold text-center mb-10"
          >
            CSE (Artificial Intelligence & Machine Learning)
          </motion.h1>

          {/* 🔷 DEPARTMENT PROFILE */}
          <div className="bg-white p-8 rounded-2xl shadow mb-10">
            

            <p className="text-gray-700 mb-4 leading-relaxed">
              St. Thomas College of Engineering and Technology (STC), Chengannur was established in 2010–2011. The Department of Computer Science and Engineering (Artificial Intelligence & Machine Learning) is the youngest department, formed from the parent CSE department.
            </p>

            <p className="text-gray-700 mb-4 leading-relaxed">
              The department is led by Dr. Teena Joseph and supported by a team of highly qualified faculty with expertise in diverse AI & ML domains.
            </p>

            <p className="text-gray-700 leading-relaxed">
              The department offers B.Tech in CSE (AI & ML) with an intake of 60 students (since 2021), focusing on both foundational and advanced skills in computing, AI, and machine learning.
            </p>
          </div>

          {/* 🔷 WHY STC AIML */}
          <div className="bg-white p-8 rounded-2xl shadow mb-10">
            <h2 className="text-2xl font-semibold mb-4">Why STC CSE (AIML)</h2>

            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>State-of-the-art learning experience</li>
              <li>Expert faculty in AI & ML domains</li>
              <li>Well-equipped modern laboratories</li>
              <li>Add-on courses and skill development</li>
              <li>Strong industry–academia collaboration</li>
              <li>Internships and career-oriented training</li>
            </ul>

            <p className="mt-4 text-gray-700">
              The department empowers students to innovate, solve real-world problems, and build careers in high-tech industries or research.
            </p>
          </div>

          {/* 🔷 VISION & MISSION */}
          <div className="bg-white p-8 rounded-2xl shadow mb-10">
            <h2 className="text-2xl font-semibold mb-4">Vision</h2>
            <p className="text-gray-700 mb-6">
              To excel in technical competence and social commitment within Computer Science, focusing on Computational Intelligence.
            </p>

            <h2 className="text-2xl font-semibold mb-4">Mission</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Develop strong foundations in intelligent automation</li>
              <li>Encourage lifelong learning and industry interaction</li>
              <li>Promote ethical and socially responsible engineers</li>
            </ul>
          </div>

          {/* 🔷 HOD SECTION */}
          <div className="bg-white p-8 rounded-2xl shadow mb-10">
            <div className="grid md:grid-cols-3 gap-8">

              {/* IMAGE */}
              <div>
                <img
                  src="https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/hod-1.jpg"
                  alt="HOD"
                  className="w-full h-auto object-contain rounded-xl shadow"
                />
              </div>

              {/* CONTENT */}
              <div className="md:col-span-2">
                <h2 className="text-2xl font-bold mb-1">
                  Dr. Teena Joseph
                </h2>

                <p className="text-gray-600 font-medium">
                  Professor and Head, CSE (AIML)
                </p>

                <p className="text-blue-600 mb-4">
                  teenajoseph@stthomascollege.ac.in
                </p>

                <h3 className="text-lg font-semibold mb-2">
                  Message from the HoD
                </h3>

                <p className="text-gray-700 mb-3 leading-relaxed">
                  The BTech CSE(AIML) program stands at the forefront of innovation, focusing on artificial intelligence and machine learning—two of the most transformative technologies today.
                </p>

                <p className="text-gray-700 mb-3 leading-relaxed">
                  With growing reliance on automation and intelligent systems, the demand for AIML professionals is rapidly increasing across industries such as healthcare, finance, manufacturing, and entertainment.
                </p>

                <p className="text-gray-700 mb-3 leading-relaxed">
                  The program blends advanced AI concepts like deep learning and NLP with strong computer science fundamentals, ensuring adaptability in evolving technologies.
                </p>

                <p className="text-gray-700 leading-relaxed">
                  We encourage students to actively engage and leverage opportunities to innovate and contribute to building a better future through AI.
                </p>
              </div>
            </div>
          </div>

          {/* 🔷 PROGRAM OUTCOMES */}
          <div className="bg-white p-8 rounded-2xl shadow mb-10">
            <h2 className="text-2xl font-semibold mb-4">Program Outcomes (PO)</h2>

            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Apply engineering knowledge to complex problems</li>
              <li>Analyze and interpret engineering challenges</li>
              <li>Design safe and efficient solutions</li>
              <li>Conduct research-based investigations</li>
              <li>Use modern engineering tools effectively</li>
              <li>Understand societal and ethical responsibilities</li>
              <li>Promote sustainability</li>
              <li>Work effectively in teams</li>
              <li>Communicate professionally</li>
              <li>Manage projects and finances</li>
              <li>Engage in lifelong learning</li>
            </ul>
          </div>

          {/* 🔷 PEO & PSO */}
          <div className="grid md:grid-cols-2 gap-8 mb-10">

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="text-xl font-semibold mb-3">Program Educational Objectives (PEO)</h3>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Develop AI & ML expertise</li>
                <li>Become socially responsible professionals</li>
                <li>Promote ethical and lifelong learning</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="text-xl font-semibold mb-3">Program Specific Outcomes (PSO)</h3>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Analyze problems using AI & computing concepts</li>
                <li>Design real-world solutions using modern tools</li>
              </ul>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
};

export default AIML;