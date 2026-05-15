import Header from "@/components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const MusicClub = () => {
  return (
    <div className="bg-slate-50 flex flex-col">
      <Header />
      <PageBanner title="Music Club" />

      <div className="container mx-auto px-4 md:px-8 py-20 flex-grow max-w-6xl">

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold text-slate-800 mb-4"
        >
          Harmonize Your Passion
        </motion.h1>

        <div className="w-20 h-1 bg-red-600 mb-6"></div>

        {/* INTRO */}
        <p className="text-slate-600 leading-relaxed mb-10">
          The Music Club is the perfect place for anyone with a love for music, 
          whether you’re an instrumentalist, vocalist, or simply a music enthusiast. 
          Our club encourages musical exploration and collaboration, offering numerous 
          opportunities to engage with music in various forms.
        </p>

        {/* ACTIVITIES */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">

          {[
            {
              title: "Jam Sessions",
              desc: "Regular meet-ups where members can improvise, collaborate, and play music together in a relaxed environment.",
            },
            {
              title: "Workshops & Masterclasses",
              desc: "Learn techniques and insights from experienced musicians and industry professionals.",
            },
            {
              title: "Performances",
              desc: "Showcase your talent in concerts, open mic nights, and college festivals.",
            },
            {
              title: "Collaborative Projects",
              desc: "Work with fellow artists to create unique musical compositions and performances.",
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
            "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/music-club2.jpg",
            "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/music-club6.jpg",
            "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/music-club5.jpg",
          ].map((img, i) => (
            <motion.img
              key={i}
              src={img}
              alt={`Music Club ${i + 1}`}
              whileHover={{ scale: 1.05 }}
              className="w-full h-56 object-cover rounded-xl shadow-md hover:shadow-xl transition duration-300"
            />
          ))}
        </div>

        {/* CLOSING */}
        <p className="text-slate-600 leading-relaxed">
          The Music Club is a vibrant and inclusive community where creativity flourishes. 
          It provides a platform for students to develop their musical talents, collaborate 
          with like-minded individuals, and build meaningful connections through the universal 
          language of music.
        </p>

      </div>

      <Footer />
    </div>
  );
};

export default MusicClub;
