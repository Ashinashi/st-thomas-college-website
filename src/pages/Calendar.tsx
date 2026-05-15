import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const Calendar: React.FC = () => {
  const calendars = [
    { title: "AY 2025 - 2026 (Autonomous)", link: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/11/Academic-Calender-AY-25-26-Autonomous.pdf" },
    { title: "AY 2025 - 2026 EVEN", link: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/01/Academic-Calender-AY-25-26-EVEN.pdf" },
    { title: "AY 2025 - 2026 ODD", link: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/01/Academic-Calender-AY-25-26-ODD.pdf" },
    { title: "AY 2024 - 2025", link: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/07/Academic-Calender-AY-24-25.pdf" },
    { title: "AY 2023 - 2024", link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Academic-Calendar-AY-23-24.pdf" },
    { title: "AY 2022 - 2023", link: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Academic-Calendar-AY-22-23.pdf" },
  ];

  return (
    <>
      <Header />
      <PageBanner title="Academic Calendar" />

      {/* HEADER */}
      <div className="bg-gray-100 py-12 text-center">
        
        <p className="text-gray-600 mt-3 text-lg">
          View and download academic schedules for each year
        </p>
      </div>

      {/* CONTENT */}
      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-6xl mx-auto space-y-5">

          {calendars.map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white p-6 rounded-xl shadow-md 
                         text-xl font-semibold text-gray-800
                         hover:bg-accent hover:text-white
                         transition duration-300 transform hover:scale-[1.02]"
            >
              ⬤ {item.title}
            </a>
          ))}

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Calendar;