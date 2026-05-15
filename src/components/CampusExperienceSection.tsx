import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import campusSports from "@/assets/campus-sports.jpg";
import campusCulture from "@/assets/campus-culture.jpg";
import campusTech from "@/assets/campus-tech.jpg";
import bus from "@/assets/bus.png";
import gbas from "@/assets/gbas.jpg";
import ggbas from "@/assets/ggbas.jpg";
import bbas from "@/assets/bbas.jpg";
import AnimatedSection, { staggerContainer, staggerItem } from "./AnimatedSection";
import { Bus } from "lucide-react";

const categories = [
  { title: "Musical Programs", image: campusCulture },
  { title: "Student Activities", image: ggbas},
  { title: "Transportation", image: bus },
  { title: "Arts & Culture", image: gbas },
  { title: "Information Technology", image: campusTech },
  { title: "Health & Wellness", image: campusSports },
];

const CampusExperienceSection = () => {
  return (
    <section className="py-20 bg-primary">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <AnimatedSection direction="left" className="lg:col-span-1">
            <h2 className="font-heading text-3xl font-bold text-primary-foreground mb-4">The Campus Experience</h2>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
              Discover our vibrant campus with world-class facilities, diverse cultural events, and endless opportunities to grow both academically and personally.
            </p>
          </AnimatedSection>
          <div className="lg:col-span-2">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-2 md:grid-cols-3 gap-4"
            >
              {categories.map((cat, idx) => (
                <motion.div
                  key={idx}
                  variants={staggerItem}
                  whileHover={{ scale: 1.05 }}
                  className="relative group overflow-hidden rounded cursor-pointer"
                >
                  <img src={cat.image} alt={cat.title} className="w-full h-36 object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  <div className="absolute inset-0 bg-primary/60 group-hover:bg-primary/40 transition-colors duration-300 flex items-end p-3">
                    <span className="text-primary-foreground text-xs font-semibold">{cat.title}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
        <AnimatedSection delay={0.3}>
          <div className="text-center mt-8">
            <Link to="/facilities/campus">
              <motion.div whileHover={{ x: 6 }} className="text-primary-foreground text-sm font-semibold hover:underline inline-block">Explore more experiences about campus here →</motion.div>
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default CampusExperienceSection;
