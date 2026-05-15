import { motion } from "framer-motion";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const ECE: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Why STC ECE" />

      <main className="bg-gray-50 pt-32 pb-16">
        <div className="max-w-6xl mx-auto px-4">

          {/* 🔷 TITLE */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold text-center mb-10"
          >
            Electronics and Communication Engineering
          </motion.h1>

          {/* 🔷 INTRO */}
          <div className="bg-white p-8 rounded-2xl shadow mb-10">
            <p className="text-gray-700 leading-relaxed mb-4">
              <strong>Accredited by National Board of Accreditation for the Period 2024–2027.</strong>
            </p>

            <p className="text-gray-700 leading-relaxed">
              The Department of Electronics and Communication Engineering at St. Thomas College of Engineering and Technology, Chengannur was established in 2010 and has consistently maintained excellence in education and research. The department is recognized for delivering high-quality technical education and is accredited by the NBA since 2024.
            </p>
          </div>

          {/* 🔷 WHY STC ECE */}
          <div className="bg-white p-8 rounded-2xl shadow mb-10">
            

            <p className="text-gray-700 mb-4">
              Electronics and Communication Engineering (ECE) is the backbone of modern communication systems.
            </p>

            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Internet of Things (IoT)</li>
              <li>Robotics</li>
              <li>Embedded Systems</li>
            </ul>

            <p className="mt-4 text-gray-700">
              The program equips students with core competencies and focuses on hardware system design and applications in IT, Defence, Telecommunications, Embedded Systems, and Software Development.
            </p>
          </div>

          {/* 🔷 ACCREDITATION */}
          <div className="bg-white p-8 rounded-2xl shadow mb-10">
            <h2 className="text-2xl font-semibold mb-4">Accreditation Status</h2>

            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Effective teaching-learning processes</li>
              <li>Qualified faculty</li>
              <li>Student performance</li>
              <li>Placement records</li>
              <li>Infrastructure & labs</li>
              <li>Research & consultancy</li>
            </ul>
          </div>

          {/* 🔷 FEATURES GRID */}
          <div className="grid md:grid-cols-2 gap-8 mb-10">

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="text-xl font-semibold mb-3">Expert Educators</h3>
              <p className="text-gray-700">
                Highly qualified faculty using Outcome-Based Education (OBE), smart classrooms, and modern teaching techniques.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="text-xl font-semibold mb-3">Mentoring System</h3>
              <p className="text-gray-700">
                Personalized mentoring system ensuring academic success and holistic development.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="text-xl font-semibold mb-3">Infrastructure</h3>
              <p className="text-gray-700">
                Advanced labs, department library, and access to central library resources.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="text-xl font-semibold mb-3">Industry Exposure</h3>
              <p className="text-gray-700">
                Internships, industrial visits, MOUs, and real-world project exposure.
              </p>
            </div>

          </div>

          {/* 🔷 VISION & MISSION */}
          <div className="bg-white p-8 rounded-2xl shadow mb-10">
            <h2 className="text-2xl font-semibold mb-4">Vision</h2>
            <p className="text-gray-700 mb-6">
              To produce skilled and socially responsible Electronics and Communication Engineers.
            </p>

            <h2 className="text-2xl font-semibold mb-4">Mission</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Provide experiential learning for skilled engineers</li>
              <li>Strengthen industry-academic interaction</li>
              <li>Develop ethical and interpersonal skills</li>
            </ul>
          </div>

          {/* 🔷 HOD SECTION */}
          <div className="bg-white p-8 rounded-2xl shadow mb-10">
            <div className="grid md:grid-cols-3 gap-8">

              {/* IMAGE */}
              <div>
                <img
                  src="https://www.stthomascollege.ac.in/wp-content/uploads/2025/01/dr-tintu-mary-john.jpg"
                  alt="HOD"
                  className="w-full h-auto object-contain rounded-xl shadow"
                />
              </div>

              {/* CONTENT */}
              <div className="md:col-span-2">
                <h2 className="text-2xl font-bold mb-1">
                  Dr. Tintu Mary John
                </h2>

                <p className="text-gray-600 font-medium">
                  Head of the Department
                </p>

                <p className="text-blue-600 mb-4">
                  tintumary@stthomascollege.ac.in
                </p>

                <h3 className="text-lg font-semibold mb-2">
                  Message from the HoD
                </h3>

                <p className="text-gray-700 mb-3 leading-relaxed">
                  The Department of Electronics and Communication Engineering was started in 2010. We strive to create a dynamic learning environment where students become future leaders in technology.
                </p>

                <p className="text-gray-700 mb-3 leading-relaxed">
                  With strong focus on innovation, research, and industry collaboration, we ensure students gain both theoretical and practical exposure through projects, internships, and research opportunities.
                </p>

                <p className="text-gray-700 leading-relaxed">
                  Our faculty are experienced professionals dedicated to mentoring students and preparing them for evolving technological challenges.
                </p>
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
};

export default ECE;