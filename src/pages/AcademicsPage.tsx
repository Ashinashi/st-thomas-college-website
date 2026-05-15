import { motion } from "framer-motion";
import Footer from "../components/Footer";
import AnimatedSection, { staggerContainer, staggerItem } from "../components/AnimatedSection";
import Header from "../components/Header";
import heroImg from "@/assets/college-campus.jpg";
import img1 from "@/assets/campus-tech.jpg";
import img2 from "@/assets/campus-culture.jpg";
import img3 from "@/assets/campus-sports.jpg";


const programs = [
  {
    title: "Civil Engineering",
    desc: "Focus on infrastructure, sustainability, and modern construction techniques.",
    img: img1,
  },
  {
    title: "Computer Science",
    desc: "Build software, AI systems, and solve real-world tech problems.",
    img: img2,
  },
  {
    title: "Mechanical Engineering",
    desc: "Design, analyze, and manufacture advanced mechanical systems.",
    img: img3,
  },
  {
    title: "Electrical Engineering",
    desc: "Master power systems, electronics, and energy solutions.",
    img: img1,
  },
  {
    title: "Electronics & Communication",
    desc: "Learn communication systems, embedded tech, and innovation.",
    img: img2,
  },
  {
    title: "AI & Data Science",
    desc: "Dive into machine learning, big data, and intelligent systems.",
    img: img3,
  },
];

const AcademicsPage = () => {
  return (
    
    <>
      <Header />
      {/* HERO */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <motion.img
          src={heroImg}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/70" />

        <div className="relative z-10 text-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Academics
          </motion.h1>
          <p className="max-w-xl mx-auto text-sm md:text-base opacity-90">
            Explore our diverse academic programs designed to build knowledge,
            skills, and future-ready professionals.
          </p>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          
          <AnimatedSection direction="left">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Academic Excellence
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Our academic programs are carefully structured to combine theory,
              practical learning, and industry exposure.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              We ensure that students graduate with the skills needed to succeed
              in a competitive global environment.
            </p>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <motion.img
              src={img1}
              whileHover={{ scale: 1.03 }}
              className="rounded shadow-lg w-full"
            />
          </AnimatedSection>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-primary text-center mb-10">
              Our Programs
            </h2>
          </AnimatedSection>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            className="grid sm:grid-cols-2 md:grid-cols-3 gap-6"
          >
            {programs.map((prog) => (
              <motion.div
                key={prog.title}
                variants={staggerItem}
                whileHover={{ y: -8 }}
                className="bg-background border rounded overflow-hidden shadow-sm group"
              >
                <img
                  src={prog.img}
                  className="h-48 w-full object-cover group-hover:scale-110 transition"
                />
                <div className="p-5">
                  <h3 className="font-semibold text-primary mb-2">
                    {prog.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {prog.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8 text-center">

          {[
            {
              title: "Experienced Faculty",
              desc: "Learn from highly qualified and dedicated educators.",
            },
            {
              title: "Modern Labs",
              desc: "Hands-on experience with advanced lab facilities.",
            },
            {
              title: "Industry Exposure",
              desc: "Internships, projects, and real-world training.",
            },
          ].map((item) => (
            <AnimatedSection key={item.title}>
              <div className="p-6 border rounded hover:shadow-md transition">
                <h3 className="font-semibold text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            </AnimatedSection>
          ))}

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground text-center">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-4">
              Start Your Academic Journey
            </h2>
            <p className="text-sm opacity-80 mb-6">
              Join our programs and build a strong foundation for your future.
            </p>

            <motion.a
              whileHover={{ scale: 1.05 }}
              href="/admission"
              className="bg-accent text-accent-foreground px-8 py-3 font-semibold"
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

export default AcademicsPage;
