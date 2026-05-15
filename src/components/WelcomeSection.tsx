import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import studentsGroup from "@/assets/students-group.jpg";
import AnimatedSection from "./AnimatedSection";

const WelcomeSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        
        {/* ✅ BALANCED GAP */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* IMAGE */}
          <AnimatedSection direction="left">
            <motion.img
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.4 }}
              src={studentsGroup}
              alt="Students at campus"
              className="rounded shadow-lg w-full"
              loading="lazy"
              width={800}
              height={600}
            />
          </AnimatedSection>

          {/* TEXT */}
          <AnimatedSection direction="right" delay={0.2}>
            <div className="lg:pl-6"> {/* 🔥 extra spacing from image */}

              <p className="text-accent text-sm font-semibold uppercase tracking-wider mb-2">
                About Us
              </p>

              <h2 className="font-heading text-3xl font-bold text-primary mb-4">
                Empowering minds, Transforming future
              </h2>

              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                St. Thomas College of Engineering and Technology, Chengannur stands as a center of excellence, blending academic rigor with practical exposure. Our mission is to shape engineers who think critically, act ethically, and innovate boldly
              </p>

              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                We cultivate an environment where curiosity drives learning and ambition fuels success.
              </p>

              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-accent text-accent-foreground px-6 py-3 text-sm font-semibold rounded hover:opacity-90 transition-opacity inline-block"
                >
                  LEARN MORE
                </motion.button>
              </Link>

            </div>
          </AnimatedSection>

        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;