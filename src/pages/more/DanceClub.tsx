import Header from "@/components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const DanceClub = () => {
  return (
    <div className="bg-slate-50 flex flex-col">
      <Header />
      <PageBanner title="Dance Club" />

      <div className="container mx-auto px-4 md:px-8 py-20 flex-grow max-w-6xl">

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold text-slate-800 mb-4"
        >
          Express Yourself Through Movement
        </motion.h1>

        <div className="w-20 h-1 bg-red-600 mb-6"></div>

        {/* INTRO */}
        <p className="text-slate-600 leading-relaxed mb-10">
          The Dance Club is a haven for those who love to express themselves through movement. 
          Whether you’re a seasoned dancer or just looking to try something new, our club offers 
          a welcoming environment for all levels. We explore various dance styles, from contemporary 
          and hip-hop to traditional and ballroom.
        </p>

        {/* ACTIVITIES */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">

          {[
            {
              title: "Weekly Practice Sessions",
              desc: "Hone your skills, improve technique, and learn new choreography in regular practice sessions.",
            },
            {
              title: "Workshops with Professionals",
              desc: "Gain valuable insights and advanced techniques from experienced dancers and industry experts.",
            },
            {
              title: "Performances & Competitions",
              desc: "Showcase your talent at college events and represent the institution in intercollegiate competitions.",
            },
            {
              title: "Social Events",
              desc: "Connect with fellow dance enthusiasts through fun social dances and themed cultural nights.",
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
            "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/dance-club-6.jpg",
            "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/dance-club-5.jpg",
            "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/dance-club-4.jpg",
          ].map((img, i) => (
            <motion.img
              key={i}
              src={img}
              alt={`Dance Club ${i + 1}`}
              whileHover={{ scale: 1.05 }}
              className="w-full h-56 object-cover rounded-xl shadow-md hover:shadow-xl transition duration-300"
            />
          ))}
        </div>

        {/* CLOSING */}
        <p className="text-slate-600 leading-relaxed">
          Joining the Dance Club is more than just dancing—it’s about expressing yourself, 
          building confidence, and being part of a supportive and energetic community.
        </p>

      </div>

      <Footer />
    </div>
  );
};

export default DanceClub;
