import { motion } from "framer-motion";
import { GraduationCap, Users, Building } from "lucide-react";
import quoteStudents from "@/assets/quote-students.jpg";
import AnimatedSection from "./AnimatedSection";

const QuoteSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection direction="left">
            <h2 className="font-heading text-3xl font-bold text-primary mb-4">
              Don't just earn a degree. build a career that the world notices
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8">
             Start at our serene Chengannur campus and finish on the global stage. We transform graduates into industry game-changers with the edge the modern world demands
            </p>

            <div className="space-y-6">
              {[
                { icon: GraduationCap, title: "Graduation", desc: "An Autonomous degree crafted for global leadership and instant career impact." },
                { icon: Users, title: "Powerful Alumni", desc: "A global 5,000+ member elite network connecting you to the world's top industries." },
              ].map((item) => (
                <motion.div key={item.title} whileHover={{ x: 6 }} className="flex gap-4 cursor-pointer group">
                  <motion.div whileHover={{ rotate: 10, scale: 1.1 }} className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors duration-300">
                    <item.icon className="w-5 h-5 text-accent" />
                  </motion.div>
                  <div>
                    <h3 className="font-heading font-semibold text-primary mb-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))} 
            </div>
          </AnimatedSection>
          <AnimatedSection direction="right" delay={0.2}>
            <div className="relative">
              <motion.img whileHover={{ scale: 1.03 }} transition={{ duration: 0.4 }} src={quoteStudents} alt="Students at university" className="rounded shadow-lg w-full" loading="lazy" width={800} height={600} />
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                viewport={{ once: true }}
                className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground rounded p-6 max-w-xs hidden lg:block"
              >
                <Building className="w-6 h-6 mb-2" />
                <p className="text-xs leading-relaxed">College is the stepping stone to your dreams. Make every moment count and never stop learning.</p>
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;
