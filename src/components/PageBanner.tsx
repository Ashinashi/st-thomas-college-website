import { motion } from "framer-motion";
import collegeCampus from "@/assets/college-campus.jpg";
import AnimatedSection from "./AnimatedSection";

const PageBanner = ({ title }: { title: string }) => {
  return (
    <section className="relative w-full h-[40vh] md:h-[50vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-navy/80 z-10"></div>
      <img
        src={collegeCampus}
        alt="Campus BG"
        className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale-[30%]"
      />
      <div className="relative z-20 text-center px-4 mt-16 md:mt-24">
        <AnimatedSection>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white font-heading tracking-wide"
          >
            {title}
          </motion.h1>
          <div className="w-20 h-1 bg-red-600 mx-auto mt-6 rounded-full" />
        </AnimatedSection>
      </div>
    </section>
  );
};

export default PageBanner;
