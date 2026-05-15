import React, { useState } from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Briefcase, GraduationCap, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const programs = [
  {
    title: "Civil Engineering",
    desc1: "Civil Engineering focuses on the design, construction, and maintenance of infrastructure such as roads, bridges, dams, and buildings.",
    desc2: "Choosing Civil Engineering offers strong career stability and the opportunity to contribute directly to nation-building.",
  },
  {
    title: "Mechanical Engineering",
    desc1: "Deals with the design, analysis, manufacturing, and maintenance of mechanical systems, covering engines, robotics, and thermal systems.",
    desc2: "Ideal for those who enjoy problem-solving and innovation, offering diverse career opportunities in automotive, aerospace, and energy.",
  },
  {
    title: "Electrical & Electronics Engineering",
    desc1: "Focuses on electricity, electronics, and electromagnetism. It involves power generation and the development of electrical systems.",
    desc2: "Opens doors to careers in power plants, renewable energy, and automation. EEE offers strong future growth and relevance.",
  },
  {
    title: "Electronics & Communication Engineering",
    desc1: "Deals with electronic circuits, communication systems, and signal processing. Crucial for mobile networks and satellites.",
    desc2: "Perfect for students interested in communication technologies, offering dynamic opportunities in telecom and embedded systems.",
  },
  {
    title: "Computer Science Engineering",
    desc1: "Focuses on computing technologies, software development, and algorithms. The backbone of the digital world.",
    desc2: "Provides excellent career prospects, high salaries, and global opportunities in the rapid growth of the IT industry.",
  },
  {
    title: "Agriculture Engineering",
    desc1: "Combines engineering principles with agricultural practices to improve farming efficiency, sustainability, and productivity.",
    desc2: "Crucial for food security. Allows you to contribute to rural development using modern farming technologies.",
  },
  {
    title: "CSE (AI & ML)",
    desc1: "Artificial Intelligence and Machine Learning focus on creating intelligent systems that can learn, adapt, and make decisions.",
    desc2: "High-demand, innovation-driven careers in a cutting-edge field with applications in robotics, healthcare, and finance.",
  },
  {
    title: "Data Science",
    desc1: "Involves collecting, analyzing, and interpreting large sets of data to extract meaningful insights using statistics and programming.",
    desc2: "Ideal for analytical thinkers. With businesses relying heavily on data, it offers excellent global career opportunities.",
  },
];

const workingProPrograms = programs.filter(
  (p) => p.title === "Civil Engineering" || p.title === "Computer Science Engineering"
);

const Programmes: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"regular" | "working">("regular");

  const currentPrograms = activeTab === "regular" ? programs : workingProPrograms;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      <PageBanner title="Our Programmes" />

      <div className="flex-grow py-16 px-4">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 font-heading mb-4">
              Explore Our Academic Pathways
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed">
              We offer comprehensive undergraduate engineering degrees designed to build theoretical knowledge, practical skills, and professional readiness.
            </p>
          </div>

          {/* TABS */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16 px-4">
            <button
              onClick={() => setActiveTab("regular")}
              className={`flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold transition-all duration-300 shadow-sm border ${
                activeTab === "regular"
                  ? "bg-sky-700 text-white border-sky-700 shadow-sky-200"
                  : "bg-white text-slate-600 border-slate-200 hover:border-sky-300 hover:text-sky-700"
              }`}
            >
              <GraduationCap className="w-6 h-6" />
              B.Tech Regular
            </button>
            <button
              onClick={() => setActiveTab("working")}
              className={`flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold transition-all duration-300 shadow-sm border ${
                activeTab === "working"
                  ? "bg-sky-700 text-white border-sky-700 shadow-sky-200"
                  : "bg-white text-slate-600 border-slate-200 hover:border-sky-300 hover:text-sky-700"
              }`}
            >
              <Briefcase className="w-6 h-6" />
              B.Tech for Working Professionals
            </button>
          </div>

          {/* CONTENT GRID */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid lg:grid-cols-3 md:grid-cols-2 gap-8"
          >
            {currentPrograms.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl border border-slate-100 flex flex-col overflow-hidden group transition-all duration-300"
              >
                {/* Header Section */}
                <div className="bg-slate-50 p-6 border-b border-slate-100 group-hover:bg-sky-50 transition-colors">
                  <div className="w-12 h-12 bg-white flex items-center justify-center rounded-xl shadow-sm mb-4 text-sky-600 group-hover:scale-110 transition-transform">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 leading-snug group-hover:text-sky-800 transition-colors">
                    {program.title}
                  </h3>
                </div>
                
                {/* Body Section */}
                <div className="p-6 flex-grow flex flex-col gap-4">
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {program.desc1}
                  </p>
                  <div className="w-8 h-[2px] bg-sky-200"></div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {program.desc2}
                  </p>
                </div>
                
                {/* Footer Section */}
                <div className="px-6 pb-6 mt-auto">
                  <Link
                    to="/admission"
                    className="inline-flex items-center gap-2 text-sm font-bold text-sky-600 hover:text-red-600 transition-colors group/btn"
                  >
                    Apply Now
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          {/* CTA IF WORKING PROF */}
          <AnimatePresence>
            {activeTab === "working" && (
              <motion.div 
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: "auto", marginTop: 48 }}
                className="bg-sky-50 rounded-2xl p-8 border border-sky-100 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6"
              >
                <div>
                  <h4 className="text-xl font-bold text-sky-900 mb-2">Designed for your career growth</h4>
                  <p className="text-sky-700 max-w-xl text-sm leading-relaxed">
                    Our Working Professional programs offer flexible timings and specialized curriculum designed for individuals already employed in the industry who wish to upgrade their qualifications.
                  </p>
                </div>
                <Link to="/contact" className="bg-sky-700 hover:bg-sky-800 text-white font-bold py-3 px-8 rounded-lg shadow whitespace-nowrap transition-colors">
                  Contact Counselor
                </Link>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Programmes;