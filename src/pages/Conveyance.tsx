import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import bus from "@/assets/bus.png";
import busPhoto from "@/assets/_DSC0055.jpg.jpeg";

const services = [
  {
    title: "Route no: 1",
    desc: "Alappuzha - Changanacherry - Kavumbhagom - Chengannur - College",
  },
  {
    title: "Route no: 2",
    desc: "Harippad - Mavelikara - College",
  },
  {
    title: "Route no: 3",
    desc: "Kayamkulam - Chettikulangara - Thattarambalam - Mavelikara - College",
  },
  {
    title: "Route no: 4",
    desc: "Chavara - Karunagapally - Oachira - Charummood - College",
  },
  {
    title: "Route No: 5",
    desc: "Kottarakara - Enathu - Adoor - Pazhakulam - Edappon - College",
  },
  {
    title: "Route No: 6",
    desc: "Pathanapuram - Adoor - Pandalam - College",
  },
  {
    title: "Route no: 7",
    desc: "Pathanamthitta - Thumpamon - Pandalam - Kulanada - College",
  },
  {
    title: "Route no: 8",
    desc: "Ranni - Vazhakunnam - Kozhencherry - Aranmula - College",
  },
  {
    title: "Route no: 9",
    desc: "Mallapally - Kunnamthanam - Thiruvalla - Nellad - Othera-Chengannur- College",
  },
  {
    title: "Route no: 10",
    desc: "Edathua - Chakulathukavu - Podiyadi - Mannar - Mavelikara - College",
  },
  {
    title: "Route no: 11",
    desc: "Charummoodu - Kollakadavu - College",
  },
  {
    title: "Route no: 12",
    desc: "Nangiarkulangara - Muttom - Mavelikara - College",
  },
];

const Conveyance: React.FC = () => {
  return (
    <>
      <Header />

      {/* VIDEO BANNER */}
      <section className="relative w-full h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden bg-black">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        >
          <source src="/videos/transport.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-navy/50 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-20"></div>

        <div className="relative z-30 text-center px-4 mt-16 md:mt-24">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-wide"
          >
            Transportation
          </motion.h1>

          <div className="w-20 h-1 bg-red-600 mx-auto mt-6 rounded-full"></div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/90 text-lg md:text-xl mt-6 max-w-2xl mx-auto"
          >
            Smart Campus Mobility for Safe and Convenient Commuting
          </motion.p>
        </div>
      </section>

      <div className="bg-gray-50 py-16 px-4">
        <div className="max-w-6xl mx-auto space-y-10">

          {/* INTRO */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-4xl mx-auto"
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              Welcome to STCET, where we prioritize convenient and efficient
              transportation options for students, faculty, and staff.
            </p>
          </motion.div>

          {/* ROUTES */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 border-b pb-4">
              Transport Routes - Smart Campus Mobility
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {services.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: (index % 6) * 0.1 }}
                  className="flex gap-4 p-5 rounded-xl bg-slate-50 border hover:shadow-md transition-all"
                >
                  <div className="bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shrink-0">
                    {index + 1}
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-800 text-lg mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* BUS IMAGES */}
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {[bus, busPhoto].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                className="rounded-2xl overflow-hidden shadow-xl aspect-video group"
              >
                <img
                  src={img}
                  alt="College Bus"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                />
              </motion.div>
            ))}
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Conveyance;