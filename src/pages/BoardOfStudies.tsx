import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

const BoardOfStudies = () => {
  const navigate = useNavigate();

  const sections = [
    { title: "BOS - Agriculture Engineering", path: "/academics/bos/agriculture" },
    { title: "BOS - Civil Engineering", path: "/academics/bos/civil" },
    { title: "BOS - Computer Science & Engineering", path: "/academics/bos/cse" },
    { title: "BOS - Electronics and Communication Engineering", path: "/academics/bos/ece" },
    { title: "BOS - Electrical and Electronics Engineering", path: "/academics/bos/eee" },
    { title: "BOS - CSE (AI & ML)", path: "/academics/bos/aiml" },
    { title: "BOS - Mechanical Engineering", path: "/academics/bos/mech" },
    { title: "BOS - Basic Science & Humanities", path: "/academics/bos/basic" },
  ];

  return (
    <>
      <Header />
      <PageBanner title="Board of Studies" />

      {/* HEADER */}
      <div className="bg-gray-100 py-10 text-center">
        
      </div>

      {/* BUTTONS */}
      <div className="bg-gray-50 py-10 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">

          {sections.map((item, index) => (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className="bg-white p-8 rounded-xl shadow-lg 
                         text-xl font-semibold text-gray-800
                         hover:bg-blue-600 hover:text-white
                         transition duration-300 transform hover:scale-105"
            >
              {item.title}
            </button>
          ))}

        </div>
      </div>

      <Footer />
    </>
  );
};

export default BoardOfStudies;