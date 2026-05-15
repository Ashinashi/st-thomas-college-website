import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import campusPanorama from "@/assets/campus-panorama.jpg";
import AnimatedSection from "./AnimatedSection";

const EmpoweringBanner = () => {
  return (
    <section className="relative py-20 bg-primary text-primary-foreground overflow-hidden">
      <motion.div
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
        className="absolute inset-0 opacity-20"
      >
        <img src={campusPanorama} alt="" className="w-full h-full object-cover" loading="lazy" />
      </motion.div>
      <div className="container mx-auto px-4 text-center relative z-10">
        <AnimatedSection>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Inspiring Minds, Building Futures,<br />Creating Leaders
          </h2>
          <p className="text-sm opacity-80 max-w-2xl mx-auto mb-6">
            Built on tradition and academic excellence.
Preparing students to lead with integrity and confidence.
          </p>
          <Link to="/about">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className="bg-accent text-accent-foreground px-6 py-3 text-sm font-semibold rounded hover:opacity-90 transition-opacity inline-block">DISCOVER MORE</motion.button>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default EmpoweringBanner;
