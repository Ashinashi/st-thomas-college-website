import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import {
  Dumbbell,
  HeartPulse,
  Brain,
  GraduationCap,
  Trophy,
} from "lucide-react";

const sections = [
  {
    title: "Building a Healthy Lifestyle",
    icon: <HeartPulse size={28} />,
    content:
      "Sports are an essential part of college life, helping students stay active, energetic, and physically fit. Regular participation in games and athletics improves stamina, strengthens muscles, supports heart health, and promotes a disciplined fitness routine.",
  },
  {
    title: "Mental Wellness & Confidence",
    icon: <Brain size={28} />,
    content:
      "Engaging in sports helps reduce stress, anxiety, and academic pressure. Physical activity releases positive energy, improves mood, and builds confidence. Team sports also create friendships, belongingness, and emotional support among students.",
  },
  {
    title: "Academic Growth",
    icon: <GraduationCap size={28} />,
    content:
      "Students who participate in sports often develop better concentration, memory, and time-management skills. Balancing studies and sports teaches discipline, responsibility, and focus, which can positively influence academic performance.",
  },
  {
    title: "Leadership & Team Spirit",
    icon: <Trophy size={28} />,
    content:
      "Sports cultivate leadership qualities, teamwork, communication, and decision-making abilities. Students learn to work together, respect others, and handle both success and failure with maturity.",
  },
];

const Sports: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Sports" />

      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto">

          {/* HERO */}
          <div className="bg-white shadow-xl rounded-2xl p-8 md:p-12 text-center mb-12">
            <Dumbbell className="mx-auto text-blue-600 mb-4" size={42} />

            <h2 className="text-4xl font-bold text-navy mb-5">
              Sports & Student Development
            </h2>

            <p className="text-gray-700 max-w-4xl mx-auto leading-relaxed text-lg">
              Sports play a vital role in shaping student life by combining
              physical fitness, mental wellness, discipline, and teamwork.
              Participation in sports enriches the college experience and
              prepares students for future challenges both personally and
              professionally.
            </p>
          </div>

          {/* CONTENT SECTIONS */}
          <div className="grid md:grid-cols-2 gap-8">
            {sections.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-5">
                  {item.icon}
                </div>

                <h3 className="text-2xl font-bold text-navy mb-4">
                  {item.title}
                </h3>

                <p className="text-gray-700 leading-relaxed">
                  {item.content}
                </p>
              </motion.div>
            ))}
          </div>

          {/* FOOTER MESSAGE */}
          <div className="mt-12 bg-blue-600 text-white rounded-2xl p-8 text-center shadow-lg">
            <h3 className="text-2xl font-bold mb-3">
              Empowering Students Through Sports
            </h3>
            <p className="max-w-3xl mx-auto leading-relaxed">
              Through indoor and outdoor sports activities, students gain the
              strength, confidence, and character needed to succeed in every
              aspect of life.
            </p>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Sports;