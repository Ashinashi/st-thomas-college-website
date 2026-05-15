import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import chemistry from "@/assets/chemistry.jpg";
import arts from "@/assets/arts.jpg";
import social from "@/assets/social.jpg";
import health from "@/assets/health.jpg";
import laws from "@/assets/laws.jpg";
import math from "@/assets/math.jpg";
import yo from "@/assets/yo.jpg";
import ro from "@/assets/ro.jpg";
import data from "@/assets/data.png";
import AnimatedSection, { staggerContainer, staggerItem } from "./AnimatedSection";

const programs = [
  {
    title: "B.Tech Civil Engineering ",
    image: chemistry,
    color: "bg-primary",
    desc: "Dedicated to the study of infrastructure development, enabling students to design, construct, and maintain structures with efficiency and responsibility.",
    path: "/departments/civil",
  },
  {
    title: "B.Tech Computer Science and Engineering",
    image: arts,
    color: "bg-primary",
    desc: "Provides comprehensive knowledge of computing systems, preparing students to develop reliable software and address complex technological challenges with discipline.",
    path: "/departments/cse",
  },
  {
    title: "B.Tech Mechanical Engineering",
    image: social,
    color: "bg-primary",
    desc: "Focuses on fundamental engineering principles, equipping students to design, analyze, and improve mechanical systems across various industrial applications.",
    path: "/departments/mech",
  },
  {
    title: "B.Tech Electrical and Electronics Engineering",
    image: yo,
    color: "bg-primary",
    desc: "Offers in-depth understanding of electrical and electronic systems, enabling students to contribute to technological advancement with precision and technical competence.",
    path: "/departments/eee",
  },
  {
    title: "B.Tech Electronics and Communication Engineering",
    image: math,
    color: "bg-primary",
    desc: "Centers on electronic systems and communication technologies, preparing students to support advancements in connectivity and modern information systems.",
    path: "/departments/ece",
  },
  {
    title: "B.Tech Computer Science and Engineering (AI & ML)",
    image: laws,
    color: "bg-primary",
    desc: "Focuses on advanced computing concepts, enabling students to develop intelligent systems and apply data-driven solutions in emerging technological fields.",
    path: "/departments/aiml",
  },
  {
    title: "B.Tech Agriculture Engineering",
    image: health,
    color: "bg-primary",
    desc: "Combines engineering and agricultural sciences, preparing students to improve farming systems through modern techniques and efficient resource utilization.",
    path: "/departments/agri",
  },
  {
    title: "B.Tech Data Science *",
    image: data,
    color: "bg-primary",
    desc: "Bridge the gap between raw data and actionable AI. Gain hands-on expertise in Machine Learning to lead the next generation of digital innovation.",
    path: "/academics/programmes/datascience",
  },
];


const ProgramsSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <p className="text-accent text-sm font-semibold uppercase tracking-wider mb-2">
            Education & Courses
          </p>
          <h2 className="font-heading text-3xl font-bold text-primary mb-4">
            Advancing Knowledge for a <br /> Better Future
          </h2>
          <p className="text-muted-foreground text-sm max-w-2xl mb-10">
            Offering a diverse range of programs that equip students for success in a changing world.
          </p>
        </AnimatedSection>

        {/* UNIFIED GRID */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {programs.map((prog) => (
            <motion.div
              key={prog.title}
              variants={staggerItem}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-background border rounded overflow-hidden shadow-sm group cursor-pointer hover:shadow-lg transition-shadow duration-300 flex flex-col h-full"
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden">
                <img
                  src={prog.image}
                  alt={prog.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className={`absolute top-3 left-3 ${prog.color} text-primary-foreground text-xs font-semibold px-3 py-1 rounded`}>
                  {prog.title}
                </span>
              </div>

              {/* CONTENT */}
              <div className="p-5 flex flex-col flex-grow">
                <p className="text-muted-foreground text-sm leading-relaxed mb-3 flex-grow">
                  {prog.desc}
                </p>

                <Link
                  to={prog.path}
                  className="text-accent text-sm font-semibold hover:underline group-hover:translate-x-1 inline-block transition-transform duration-300 mt-auto"
                >
                  LEARN MORE →
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
    
  );
};

export default ProgramsSection;