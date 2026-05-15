import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import ctaStudent from "@/assets/cta-student.jpg";
import AnimatedSection from "./AnimatedSection";

const CTASection = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      <motion.div
        initial={{ scale: 1.15 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
        className="absolute inset-0"
      >
        <img src={ctaStudent} alt="" className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-primary/70" />
      </motion.div>
      <div className="container mx-auto px-4 text-center relative z-10">
        <AnimatedSection>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Learning today,<br />Leading tomorrow
          </h2>
          <p className="text-primary-foreground/80 text-sm max-w-xl mx-auto mb-8">
            Start Here Lead AnyWhere
          </p>
          <Link to="/admission">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className="bg-accent text-accent-foreground px-8 py-3 text-sm font-semibold rounded hover:opacity-90 transition-opacity inline-block">APPLY NOW</motion.button>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default CTASection;
