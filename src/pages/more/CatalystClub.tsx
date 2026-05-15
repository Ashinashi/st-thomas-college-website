import Header from "@/components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const CatalystClub = () => {
  return (
    <div className="bg-slate-50 flex flex-col">
      <Header />
      <PageBanner title="Catalyst Club" />

      <div className="container mx-auto px-4 md:px-8 py-20 flex-grow max-w-6xl">

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold text-slate-800 mb-4"
        >
          Inspiring Ideas. Creating Impact.
        </motion.h1>

        <div className="w-20 h-1 bg-red-600 mb-6"></div>

        {/* INTRO */}
        <p className="text-slate-600 leading-relaxed mb-10">
          The Catalyst Club is a lively and dynamic social initiative focused on 
          creating meaningful impact. It brings together students who are passionate 
          about discussions, innovative ideas, and driving positive change within society.
        </p>

        {/* ACTIVITIES */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">

          {[
            {
              title: "Debates & Discussions",
              desc: "Engage in thought-provoking debates and discussions on social, cultural, and global issues.",
            },
            {
              title: "Competitions",
              desc: "Participate in various competitions that challenge creativity, critical thinking, and communication skills.",
            },
            {
              title: "Interactive Sessions",
              desc: "Take part in workshops and interactive sessions that foster awareness and leadership.",
            },
            {
              title: "Social Initiatives",
              desc: "Collaborate on projects aimed at making a real difference in society.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border"
            >
              <h3 className="font-semibold text-lg text-slate-800 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600">
                {item.desc}
              </p>
            </motion.div>
          ))}

        </div>

        {/* IMAGE GALLERY */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/1710473886947.jpg",
            "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/1710473886965.jpg",
            "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/debate-poster-1.jpg",
          ].map((img, i) => (
            <motion.img
              key={i}
              src={img}
              alt={`Catalyst Club ${i + 1}`}
              whileHover={{ scale: 1.05 }}
              className="w-full h-56 object-cover rounded-xl shadow-md hover:shadow-xl transition duration-300"
            />
          ))}
        </div>

        {/* CLOSING */}
        <p className="text-slate-600 leading-relaxed">
          Through its diverse activities, the Catalyst Club empowers students to think 
          critically, communicate effectively, and take initiative in addressing real-world 
          challenges. It’s more than a club—it’s a platform for ideas to grow and change to begin.
        </p>

      </div>

      <Footer />
    </div>
  );
};

export default CatalystClub;
