import Header from "@/components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const MagazineClub = () => {
  return (
    <div className="bg-slate-50 flex flex-col">
      <Header />
      <PageBanner title="Magazine Club" />

      <div className="container mx-auto px-4 md:px-8 py-20 flex-grow max-w-6xl">

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold text-slate-800 mb-4"
        >
          Your Gateway to Journalism and Creativity
        </motion.h1>

        <div className="w-20 h-1 bg-red-600 mb-6"></div>

        {/* INTRO */}
        <p className="text-slate-600 leading-relaxed mb-10">
          The Magazine Club at our college is a dynamic and engaging space for students 
          who are passionate about journalism, writing, design, and multimedia. If you 
          have an eye for detail, a knack for storytelling, or a flair for creativity, 
          the Magazine Club is the perfect place to hone your skills and showcase your talent.
        </p>

        {/* WHAT WE DO */}
        <h2 className="text-2xl font-semibold text-slate-800 mb-6">
          What We Do
        </h2>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {[
            {
              title: "Editorial Writing",
              desc: "Craft compelling articles, opinion pieces, and feature stories that reflect campus life and creativity.",
            },
            {
              title: "Graphic Design",
              desc: "Design visually engaging layouts, illustrations, and infographics that enhance the magazine’s appeal.",
            },
            {
              title: "Photography",
              desc: "Capture powerful and meaningful images that complement and enrich storytelling.",
            },
            {
              title: "Editing & Proofreading",
              desc: "Ensure all content is polished, accurate, and professionally presented.",
            },
            {
              title: "Digital Media",
              desc: "Create multimedia content and manage online publishing platforms for wider reach.",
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
            "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/magazine-club-2.jpg",
            "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/magazine-club-3.jpg",
            "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/magazine-club1-723x1024.jpg",
          ].map((img, i) => (
            <motion.img
              key={i}
              src={img}
              alt={`Magazine Club ${i + 1}`}
              whileHover={{ scale: 1.05 }}
              className="w-full h-56 object-cover rounded-xl shadow-md hover:shadow-xl transition duration-300"
            />
          ))}
        </div>

        {/* CLOSING */}
        <p className="text-slate-600 leading-relaxed">
          The Magazine Club offers a real-world experience in publishing, helping students 
          develop communication, creativity, and teamwork skills. It’s not just about creating 
          a magazine—it’s about telling stories that matter and leaving a lasting impact.
        </p>

      </div>

      <Footer />
    </div>
  );
};

export default MagazineClub;