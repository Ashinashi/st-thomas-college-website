import { motion } from "framer-motion";
import Footer from "../components/Footer";
import Header from "../components/Header";

const researchAreas = [
  "Artificial Intelligence",
  "Robotics",
  "Data Science",
  "Renewable Energy",
  "IoT & Embedded Systems",
];

const ResearchPage = () => {
  return (
    <>
        <Header />
      {/* HERO */}
      <section className="relative h-[60vh] flex items-center">
        <img
          src="https://images.unsplash.com/photo-1532094349884-543bc11b234d"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/80" />

        <div className="relative z-10 text-white px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Research & Innovation
          </h1>
          <p className="max-w-lg text-sm opacity-80">
            Driving innovation through cutting-edge research and development.
          </p>
        </div>
      </section>

      {/* AREAS */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-6">

          {researchAreas.map((area) => (
            <motion.div
              key={area}
              whileHover={{ scale: 1.05 }}
              className="border border-white/20 p-6 rounded"
            >
              <h3 className="font-semibold">{area}</h3>
            </motion.div>
          ))}

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-white text-center">
        <h2 className="text-3xl font-bold mb-4">
          Join Our Research Community
        </h2>
        <p className="text-sm opacity-80 mb-6">
          Be part of innovation and discovery.
        </p>
        <a
          href="/contact"
          className="bg-white text-primary px-8 py-3 font-semibold"
        >
          Contact Us
        </a>
      </section>

      <Footer />
    </>
  );
};

export default ResearchPage;