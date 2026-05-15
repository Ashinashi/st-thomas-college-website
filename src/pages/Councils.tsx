import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

const Councils: React.FC = () => {
  const navigate = useNavigate();

  const sections = [
    { title: "College Council", path: "/academics/councils/college" },
    { title: "Academic Council", path: "/academics/councils/academic" },
    { title: "Student Council", path: "/academics/councils/student" },
    { title: "Institution's Innovation Council", path: "/academics/councils/iic" },
  ];

  return (
    <div className="flex flex-col ">
      
      <Header />
      <PageBanner title="Councils / Committees" />

      {/* MAIN CONTENT */}
      <main className="flex-grow">
        
        {/* HEADER */}
        <div className="bg-gray-100 py-10 text-center">
          
        </div>

        {/* BUTTON SECTION */}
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

      </main>

      <Footer />

    </div>
  );
};

export default Councils;