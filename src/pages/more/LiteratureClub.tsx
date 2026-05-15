import Header from "@/components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const LiteratureClub = () => {
  return (
    <div className="bg-slate-50 flex flex-col">
      <Header />
      <PageBanner title="Literature Club" />

      <div className="container mx-auto px-4 md:px-8 py-20 flex-grow max-w-5xl">

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold text-slate-800 mb-4"
        >
          Dive into the World of Words
        </motion.h1>

        <div className="w-20 h-1 bg-red-600 mb-6"></div>

        {/* INTRO */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-slate-600 leading-relaxed mb-8"
        >
          For those who find joy in the written word, the Literature Club is a
          literary paradise. This club brings together avid readers, aspiring
          writers, and literature lovers to explore and celebrate the power of
          storytelling.
        </motion.p>

        {/* ACTIVITIES */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">

          {[
            {
              title: "Book Discussions",
              desc: "Engage in thoughtful discussions about a wide range of literary works, from classic novels to contemporary writings.",
            },
            {
              title: "Writing Workshops",
              desc: "Improve your writing skills through peer feedback, guided sessions, and professional mentoring.",
            },
            {
              title: "Literary Events",
              desc: "Participate in poetry slams, author readings, storytelling sessions, and themed writing contests.",
            },
            {
              title: "Publication Opportunities",
              desc: "Showcase your creativity by contributing to the college’s literary magazine, newsletters, or blog.",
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

        {/* CLOSING */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-slate-600 leading-relaxed"
        >
          The Literature Club is a space where imagination and intellect come
          together, allowing members to share their passion for reading and
          writing while developing their literary talents.
        </motion.p>

      </div>

      <Footer />
    </div>
  );
};

export default LiteratureClub;