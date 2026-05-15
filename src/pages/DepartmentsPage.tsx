import { motion } from "framer-motion";
import Footer from "../components/Footer";
import AnimatedSection from "../components/AnimatedSection";

import chemistry from "@/assets/chemistry.jpg";
import arts from "@/assets/arts.jpg";
import social from "@/assets/social.jpg";
import math from "@/assets/math.jpg";
import yo from "@/assets/yo.jpg";
import laws from "@/assets/laws.jpg";
import img4 from "@/assets/college-campus.jpg";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";

const departments = [
  {
    name: "Computer Science",
    img: arts,
    desc: "AI, Machine Learning, Software Development",
  },
  {
    name: "Mechanical Engineering",
    img: social,
    desc: "Design, Manufacturing, Robotics",
  },
  {
    name: "Civil Engineering",
    img: chemistry,
    desc: "Infrastructure, Construction, Planning",
  },
  {
    name: "Electrical Engineering",
    img: yo,
    desc: "Power Systems, Electronics, Automation",
  },
  {
    name: "Electronics & Communication",
    img: math,
    desc: "Embedded Systems, Communication Tech",
  },
  {
    name: "Artificial Intelligence & Data Science",
    img: laws,
    desc: "Data, AI, Future Technologies",
  },
];

const DepartmentsPage = () => {
  return (
    <>
      <Header />
      <PageBanner title="Our Departments" />

      {/* HERO - SPLIT STYLE */}
      <section className="grid md:grid-cols-2 h-[70vh]">
        <div className="bg-primary text-white flex items-center justify-center p-10">
          <div>
            <p className="text-sm opacity-80 max-w-md">
              Explore diverse engineering disciplines designed to shape
              innovators, leaders, and problem solvers.
            </p>
          </div>
        </div>

        <div className="relative">
          <img
            src={img4}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* DEPARTMENT GRID - IMAGE OVERLAY STYLE */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-primary mb-10 text-center">
              Explore Departments
            </h2>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {departments.map((dept) => (
              <motion.div
                key={dept.name}
                whileHover={{ scale: 1.03 }}
                className="relative h-72 overflow-hidden rounded-lg group cursor-pointer"
              >
                <img
                  src={dept.img}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/70 transition" />

                {/* Content */}
                <div className="absolute bottom-0 p-5 text-white">
                  <h3 className="text-lg font-semibold">{dept.name}</h3>
                  <p className="text-xs opacity-80">{dept.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HIGHLIGHT STRIP */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between text-center gap-6">
          {[
            { label: "Departments", value: "6+" },
            { label: "Students", value: "2000+" },
            { label: "Faculty", value: "150+" },
            { label: "Labs", value: "50+" },
          ].map((item) => (
            <div key={item.label}>
              <h3 className="text-3xl font-bold">{item.value}</h3>
              <p className="text-sm opacity-80">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURE BLOCKS */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Experienced Faculty",
              desc: "Highly qualified and dedicated teaching staff.",
            },
            {
              title: "Modern Laboratories",
              desc: "Advanced labs with latest equipment.",
            },
            {
              title: "Industry Exposure",
              desc: "Internships, workshops, and real projects.",
            },
          ].map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -6 }}
              className="p-6 bg-background rounded shadow-sm text-center"
            >
              <h3 className="font-semibold text-primary mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-white text-center">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-4">
              Choose Your Path
            </h2>
            <p className="text-sm opacity-80 mb-6">
              Start your journey with the right department.
            </p>

            <motion.a
              whileHover={{ scale: 1.05 }}
              href="/admission"
              className="bg-white text-primary px-8 py-3 font-semibold"
            >
              Apply Now
            </motion.a>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default DepartmentsPage;
