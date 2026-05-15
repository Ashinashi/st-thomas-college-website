import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { Globe, Facebook, Instagram, CheckCircle2 } from "lucide-react";

const VisionMission: React.FC = () => {
  const missions = [
    {
      title: "M1: Infrastructural Relevance",
      desc: "Develop, maintain and manage our campus for our stakeholders.",
    },
    {
      title: "M2: Life Long Learning",
      desc: "Encourage our stakeholders to participate in lifelong learning through industry and academic interactions.",
    },
    {
      title: "M3: Social Connect",
      desc: "Organize socially relevant outreach programs for the benefit of humanity.",
    },
  ];

  return (
    <>
      <Header />

      {/* HELPLINE BLOCK */}
      <div className="bg-white py-3 px-4 shadow-sm flex flex-col md:flex-row items-center justify-center gap-4 text-sm font-semibold border-b border-gray-200">
        <div className="bg-[#1a4a7b] text-white px-5 py-2 rounded shadow shrink-0">
          HELP LINE NO
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 text-gray-800">
          <span className="font-bold">
            +91 91889 52771 | +91 91889 52772 | +91 91889 52773
          </span>

          <span className="hidden md:block text-gray-300">|</span>

          <a
            href="https://www.stthomascollege.ac.in"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 text-slate-600 hover:text-blue-600"
          >
            <Globe className="w-4 h-4 text-sky-400" />
            www.stthomascollege.ac.in
          </a>

          <a
            href="https://www.instagram.com/st.thomascollegechengannur/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 text-slate-600 hover:text-blue-600 ml-2"
          >
            <Facebook className="w-4 h-4 text-sky-500 fill-current border-none" />
            <Instagram className="w-4 h-4 text-pink-500" />
            st.thomascollege
          </a>
        </div>
      </div>

      <PageBanner title="Vision & Mission" />

      <div className="bg-blue-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">

          {/* 🔷 VISION */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative mb-20"
          >
            <div
              className="bg-gradient-to-r from-blue-900 to-blue-700 text-white p-8 md:p-12 flex items-center gap-8 shadow-2xl"
              style={{
                clipPath:
                  "polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%)",
              }}
            >
              {/* IMAGE */}
              <div className="relative group">
                <div className="absolute inset-0 bg-white/20 rounded-full blur-xl opacity-0 group-hover:opacity-60 transition"></div>

                <img
                  src="https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/department-bg-1024x400.jpg"
                  alt="Vision"
                  className="relative w-32 h-32 md:w-40 md:h-40 object-cover rounded-full border-4 border-white shadow-2xl transform group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* TEXT */}
              <div>
                <h2 className="text-3xl font-bold mb-3">Vision</h2>
                <p className="text-base md:text-lg text-blue-100 leading-relaxed max-w-xl">
                  To empower generations through value-based education and
                  scholarly excellence, creating a legacy of integrity,
                  service, and social transformation.
                </p>
              </div>
            </div>
          </motion.div>

          {/* 🔷 MISSION */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div
              className="bg-gradient-to-r from-blue-800 to-blue-600 text-white p-8 md:p-12 flex items-center gap-8 shadow-2xl justify-between"
              style={{
                clipPath:
                  "polygon(12% 0, 100% 0, 100% 100%, 12% 100%, 0 50%)",
              }}
            >
              {/* TEXT */}
              <div className="text-right max-w-xl ml-auto">
                <h2 className="text-3xl font-bold mb-3">Mission</h2>

                <p className="text-base md:text-lg text-blue-100 leading-relaxed mb-6">
                  To cultivate intellectual depth, encourage innovation with
                  integrity, and empower students to lead and create meaningful
                  societal impact.
                </p>

                {/* 3 Mission Points */}
                <div className="space-y-4">
                  {missions.map((item, index) => (
                    <div key={index} className="bg-white/10 p-4 rounded-xl">
                      <div className="flex gap-3 justify-end items-start">
                        <div>
                          <h3 className="font-bold text-lg">{item.title}</h3>
                          <p className="text-blue-100 text-sm leading-relaxed">
                            {item.desc}
                          </p>
                        </div>

                        <CheckCircle2
                          className="text-white mt-1 shrink-0"
                          size={18}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* IMAGE */}
              <div className="relative group shrink-0">
                <div className="absolute inset-0 bg-white/20 rounded-full blur-xl opacity-0 group-hover:opacity-60 transition"></div>

                <img
                  src="https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/vision.jpg"
                  alt="Mission"
                  className="relative w-32 h-32 md:w-40 md:h-40 object-cover rounded-full border-4 border-white shadow-2xl transform group-hover:scale-110 transition duration-500"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default VisionMission;