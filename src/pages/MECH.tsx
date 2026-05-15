import { motion } from "framer-motion";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const MECH: React.FC = () => {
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
            Mechanical Engineering
          </motion.h1>

          {/* 🔷 DEPARTMENT PROFILE */}
          <div className="bg-white p-8 rounded-2xl shadow mb-10">
            

            <p className="text-gray-700 mb-4 leading-relaxed">
              The Department of Mechanical Engineering was established in 2010 and accredited by NAAC in 2019. It stands as a strong example of the institution’s commitment to quality education aligned with industry needs.
            </p>

            <p className="text-gray-700 mb-4 leading-relaxed">
              The department has a team of well-qualified and experienced faculty with proven expertise in academics, industry, and research. A student-centric learning approach is followed through workshops, lab sessions, assignments, seminars, projects, and independent study.
            </p>

            <p className="text-gray-700 leading-relaxed">
              The department focuses on training competent professionals equipped to meet industry and research demands.
            </p>
          </div>

          {/* 🔷 WHY STC ME */}
          <div className="bg-white p-8 rounded-2xl shadow mb-10">
            <h2 className="text-2xl font-semibold mb-4">Why STC ME</h2>

            <p className="text-gray-700 mb-4">
              The B.Tech Mechanical Engineering program offers strong career opportunities with a focus on high-quality teaching and hands-on learning.
            </p>

            <p className="text-gray-700 mb-4">
              The department bridges the gap between academic learning and real-world engineering applications through research and practical exposure.
            </p>

            <p className="text-gray-700">
              With state-of-the-art infrastructure and advanced laboratories, students gain both intellectual and practical experience to contribute effectively to society.
            </p>
          </div>

          {/* 🔷 FEATURES */}
          <div className="grid md:grid-cols-2 gap-8 mb-10">

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="text-xl font-semibold mb-3">Expert Faculty</h3>
              <p className="text-gray-700">
                Highly qualified faculty with strong academic, research, and industry experience.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="text-xl font-semibold mb-3">Advanced Labs</h3>
              <p className="text-gray-700">
                Well-equipped laboratories for practical learning and innovation.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="text-xl font-semibold mb-3">Industry Exposure</h3>
              <p className="text-gray-700">
                Internships, training programs, and real-world project opportunities.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="text-xl font-semibold mb-3">Research Focus</h3>
              <p className="text-gray-700">
                Active involvement in research and collaboration with industry partners.
              </p>
            </div>

          </div>

          {/* 🔷 VISION & MISSION */}
          <div className="bg-white p-8 rounded-2xl shadow mb-10">
            <h2 className="text-2xl font-semibold mb-4">Vision</h2>
            <p className="text-gray-700 mb-6">
              To produce Mechanical Engineers with technical and moral competence.
            </p>

            <h2 className="text-2xl font-semibold mb-4">Mission</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Implement effective teaching-learning processes</li>
              <li>Promote institute-industry interaction</li>
              <li>Encourage socio-environmental engagement</li>
            </ul>
          </div>

          {/* 🔷 HOD SECTION */}
          <div className="bg-white p-8 rounded-2xl shadow mb-10">
            <div className="grid md:grid-cols-3 gap-8">

              {/* IMAGE */}
              <div>
                <img
                  src="https://www.stthomascollege.ac.in/wp-content/uploads/2024/12/sharath-s.jpg"
                  alt="HOD"
                  className="w-full h-auto object-contain rounded-xl shadow"
                />
              </div>

              {/* CONTENT */}
              <div className="md:col-span-2">
                <h2 className="text-2xl font-bold mb-1">
                  Dr. S. Sarath
                </h2>

                <p className="text-gray-600 font-medium">
                  Professor and Head of the Department
                </p>

                <p className="text-blue-600 mb-4">
                  s.sarath@stthomascollege.ac.in
                </p>

                <h3 className="text-lg font-semibold mb-2">
                  Message from the HoD
                </h3>

                <p className="text-gray-700 mb-3 leading-relaxed">
                  It is my privilege to lead a team of dedicated faculty and motivated students committed to excellence in education, research, and professional development.
                </p>

                <p className="text-gray-700 mb-3 leading-relaxed">
                  Our department provides hands-on experience through well-equipped laboratories and prepares students for real-world engineering challenges.
                </p>

                <p className="text-gray-700 mb-3 leading-relaxed">
                  We offer a dynamic curriculum combining theory and practice, supported by internships, industry exposure, and global perspectives.
                </p>

                <p className="text-gray-700 leading-relaxed">
                  Through innovation, research, and strong industry connections, we ensure our students are ready to excel in their careers and contribute to society.
                </p>
              </div>
            </div>
          </div>

          {/* 🔷 ADD-ON AREAS */}
          <div className="bg-white p-8 rounded-2xl shadow mb-10">
            <h2 className="text-2xl font-semibold mb-4">Key Focus Areas</h2>

            <ul className="grid md:grid-cols-2 gap-3 text-gray-700 list-disc pl-6">
              <li>Advanced Manufacturing</li>
              <li>Renewable Energy Systems</li>
              <li>Robotics and Automation</li>
              <li>Computational Fluid Dynamics</li>
              <li>IoT in Mechanical Engineering</li>
              <li>Industry 4.0</li>
              <li>Finite Element Analysis</li>
              <li>Project Management</li>
              <li>Sustainable Engineering</li>
            </ul>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
};

export default MECH;