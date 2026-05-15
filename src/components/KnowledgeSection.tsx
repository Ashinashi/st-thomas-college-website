import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import knowledgeStudent from "@/assets/knowledge-student.jpg";
import AnimatedSection from "./AnimatedSection";

const KnowledgeSection = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-1 items-center">
          
          {/* IMAGE */}
          <AnimatedSection direction="left">
            <div className="relative w-full flex justify-center lg:-ml-6"> 
              {/* 🔥 moved image slightly left with -ml-6 */}

              <motion.img
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.4 }}
                src={knowledgeStudent}
                alt="Student in library"
                className="rounded shadow-lg w-[700px] h-auto lg:w-[800px]"
                loading="lazy"
                width={800}
                height={600}
              />

              {/* QUOTE BOX */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                viewport={{ once: true }}
                className="absolute bottom-4 left-4 bg-background rounded shadow-lg p-4 max-w-xs"
              >
                <p className="text-xs text-muted-foreground italic">
                  "Engineering is the closest thing to magic that exists in the world. With Autonomous status, we provide the wand and the wisdom to master it."
                </p>
                <p className="text-xs font-semibold text-primary mt-2">
                  — The STC Academic Council
                </p>
              </motion.div>

            </div>
          </AnimatedSection>

          {/* TEXT */}
          <AnimatedSection direction="right" delay={0.2}>
            {/* 🔥 move text slightly LEFT */}
            <div className="lg:pl-6 w-full lg:-ml-6">

              <p className="text-accent text-sm font-semibold uppercase tracking-wider mb-2">
                Knowledge Hub
              </p>

              <h2 className="font-heading text-3xl font-bold text-primary mb-4">
                Empowering Minds, Engineering the Future at <br />
                <span className="whitespace-nowrap">St. Thomas</span>
              </h2>

              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                As a newly Autonomous Institution, St. Thomas offers a future-ready curriculum designed in collaboration with industry leaders. Experience the freedom to learn, innovate, and excel with our NAAC-accredited programs and world-class campus facilities.
              </p>

              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Our research-driven approach ensures that every student gains practical experience alongside theoretical knowledge, preparing them for real-world challenges.
              </p>

              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-accent text-accent-foreground px-6 py-3 text-sm font-semibold rounded hover:opacity-90 transition-opacity inline-block"
                >
                  DISCOVER MORE
                </motion.button>
              </Link>

            </div>
          </AnimatedSection>

        </div>
      </div>
    </section>
  );
};

export default KnowledgeSection;
