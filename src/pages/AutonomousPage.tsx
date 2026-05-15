import { motion } from "framer-motion";
import Footer from "../components/Footer";
import AnimatedSection, { staggerContainer, staggerItem } from "../components/AnimatedSection";

import heroImg from "@/assets/campus-tech.jpg";
import img1 from "@/assets/campus-culture.jpg";
import img2 from "@/assets/campus-sports.jpg";
import img3 from "@/assets/college-campus.jpg";
import Header from "../components/Header";

const features = [
  {
    title: "Academic Freedom",
    desc: "Design flexible and industry-relevant curriculum tailored for modern education.",
  },
  {
    title: "Advanced Evaluation",
    desc: "Continuous assessment with transparent grading and performance tracking.",
  },
  {
    title: "Industry Integration",
    desc: "Curriculum aligned with real-world industry demands and innovation.",
  },
  {
    title: "Research Focus",
    desc: "Encouraging innovation, projects, and interdisciplinary research.",
  },
];

const AutonomousPage = () => {
  return (
    <>
        <Header />
      {/* HERO - DARK THEME */}
      <section className="relative h-[65vh] flex items-center justify-center overflow-hidden bg-black">
        <motion.img
          src={heroImg}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

        <div className="relative z-10 text-white px-4 max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            Autonomous Institution
          </motion.h1>

          <p className="text-sm md:text-base opacity-80 leading-relaxed">
            Empowering education through academic independence, innovation,
            and excellence. Our autonomous status allows us to design future-ready
            programs aligned with global standards.
          </p>
        </div>
      </section>

      {/* ABOUT AUTONOMY */}
      <section className="py-20 bg-gradient-to-br from-background to-muted">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">

          <AnimatedSection direction="left">
            <h2 className="text-3xl font-bold text-primary mb-4">
              What Does Autonomous Mean?
            </h2>
            <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
              Autonomous institutions have the freedom to design their own syllabus,
              conduct examinations, and evaluate students independently while maintaining
              academic excellence.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              This ensures updated curriculum, faster academic processes, and better
              alignment with industry needs.
            </p>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <motion.img
              src={img1}
              whileHover={{ scale: 1.04 }}
              className="rounded-xl shadow-xl"
            />
          </AnimatedSection>

        </div>
      </section>

      {/* KEY FEATURES (GLASS CARDS) */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">

          <AnimatedSection>
            <h2 className="text-3xl font-bold text-center mb-12">
              Why Autonomous is Better
            </h2>
          </AnimatedSection>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            className="grid sm:grid-cols-2 md:grid-cols-4 gap-6"
          >
            {features.map((item) => (
              <motion.div
                key={item.title}
                variants={staggerItem}
                whileHover={{ y: -10 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl"
              >
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm opacity-80">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* COLLEGE DETAILS */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">

          <AnimatedSection direction="left">
            <motion.img
              src={img3}
              whileHover={{ scale: 1.03 }}
              className="rounded-lg shadow-lg"
            />
          </AnimatedSection>

          <AnimatedSection direction="right">
            <h2 className="text-3xl font-bold text-primary mb-4">
              St. Thomas College of Engineering & Technology
            </h2>

            <ul className="text-sm text-muted-foreground space-y-3">
              <li>📍 Chengannur, Kerala</li>
              <li>🎓 Approved by AICTE</li>
              <li>🏫 Affiliated to APJ Abdul Kalam Technological University</li>
              <li>⭐ NAAC Accredited Institution</li>
              <li>📚 Offers UG & PG Programs</li>
              <li>🌐 Strong placement and industry network</li>
            </ul>
          </AnimatedSection>

        </div>
      </section>

      {/* IMAGE STRIP */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-3 gap-4">
          {[img1, img2, img3].map((img, i) => (
            <motion.img
              key={i}
              src={img}
              whileHover={{ scale: 1.05 }}
              className="w-full h-48 object-cover rounded-lg"
            />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-white text-center">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-4">
              Experience Autonomous Excellence
            </h2>
            <p className="text-sm opacity-90 mb-6">
              Join a system that adapts, evolves, and prepares you for the future.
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

export default AutonomousPage;
