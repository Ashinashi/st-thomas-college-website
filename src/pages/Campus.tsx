import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const Campus: React.FC = () => {
  const yvidhImages = [
    "/images/campus/yvidh1.jpg",
    "/images/campus/yvidh2.jpg",
    "/images/campus/yvidh3.jpg",
    "/images/campus/yvidh4.jpg",
    "/images/campus/yvidh5.jpg",
    "/images/campus/yvidh6.jpg",
  ];

  const rapidoImages = [
    "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/20231110111234_IMG_6144.jpg",
    "/images/campus/rapido2.jpg",
    "/images/campus/rapido3.jpg",
    "/images/campus/rapido4.jpg",
    "/images/campus/rapido5.jpg",
    "/images/campus/rapido6.jpg",
  ];

  const vismayaImages = [
    "/images/campus/vismaya1.jpg",
    "/images/campus/vismaya2.jpg",
    "/images/campus/vismaya3.jpg",
    "/images/campus/vismaya4.jpg",
    "/images/campus/vismaya5.jpg",
    "/images/campus/vismaya6.jpg",
  ];

  const spikeImages = [
    "/images/campus/spike1.jpg",
    "/images/campus/spike2.jpg",
    "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/DSC_0860.jpg",
    "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/20231110111149_IMG_6137.jpg",
    "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/20231110104146_IMG_6130.jpg",
    "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/DSC_0910.jpg",
  ];

  const fests = [
    {
      id: "yvidh",
      title: "YVIDH - STC\nTECH FEST",
      description:
        "YVIDH is the three day intercollegiate technical festival of STC organized in the campus which is one of the biggest technical festival in Kerala. It is an amalgamation of nearly 30 different events, testing the technical skill of the students.",
      bgClass: "bg-white",
      titleClass: "text-[#3b8c9c]",
      textClass: "text-[#4a778c]",
      borderClass: "border-[#3b8c9c]",
      reverse: false,
      images: yvidhImages,
    },
    {
      id: "rapido",
      title: "RAPIDO - STC\nSPORTS FEST",
      description:
        "RAPIDO is the annual sports meet of STC. Competitions are held in athletics events and conducted in two days. The event highlights the sportsman spirit of the students.",
      bgClass: "bg-white",
      titleClass: "text-[#3b8c9c]",
      textClass: "text-[#4a778c]",
      borderClass: "border-[#3b8c9c]",
      reverse: true,
      images: rapidoImages,
    },
    {
      id: "vismaya",
      title: "VISMAYA - STC\nART FEST",
      description:
        "VISMAYA is the annual arts festival of STC. The talents of students are exhibited in the festival and remain among the most memorable days in campus life.",
      bgClass: "bg-[#2b6b84]",
      titleClass: "text-sky-100",
      textClass: "text-sky-50",
      borderClass: "border-sky-100/40",
      reverse: false,
      images: vismayaImages,
    },
    {
      id: "spike",
      title: "SPIKE - STC\nGAMES FEST",
      description:
        "SPIKE is the two day games meet of STC. Competitions are held in Cricket, Basketball, Volleyball, Football, Badminton, Kabaddi and Throwball.",
      bgClass: "bg-[#2b6b84]",
      titleClass: "text-sky-100",
      textClass: "text-sky-50",
      borderClass: "border-sky-100/40",
      reverse: true,
      images: spikeImages,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageBanner title="Campus Life" />

      <div className="flex-grow">
        {fests.map((fest) => (
          <div key={fest.id} className={`${fest.bgClass} py-16 px-4 md:px-8`}>
            <div className="max-w-6xl mx-auto">

              {/* TOP */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col md:flex-row gap-8 md:gap-16 mb-12 items-start ${
                  fest.reverse ? "md:flex-row-reverse" : ""
                }`}
              >
                <h2
                  className={`w-full md:w-1/3 text-3xl md:text-[2rem] font-bold leading-tight whitespace-pre-line ${
                    fest.titleClass
                  } ${fest.reverse ? "md:text-right" : "md:text-left"}`}
                >
                  {fest.title}
                </h2>

                <p
                  className={`w-full md:w-2/3 text-lg leading-relaxed md:text-justify ${fest.textClass}`}
                >
                  {fest.description}
                </p>
              </motion.div>

              {/* IMAGES */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {fest.images.map((img, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className={`aspect-video overflow-hidden border-[6px] shadow-lg ${fest.borderClass} group`}
                  >
                    <img
                      src={img}
                      alt={`${fest.id}-${i + 1}`}
                      className={`w-full h-full object-cover transition-transform duration-700 ${
                        fest.id === "vismaya"
                          ? "scale-110 group-hover:scale-125"
                          : "group-hover:scale-110"
                      }`}
                    />
                  </motion.div>
                ))}
              </div>

            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default Campus;