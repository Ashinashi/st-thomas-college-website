import { motion } from "framer-motion";
import { GraduationCap, Users, Building2, Briefcase, Sparkles, Cpu } from "lucide-react";
import AnimatedSection, { staggerContainer, staggerItem } from "./AnimatedSection";

const features = [
  {
    icon: GraduationCap,
    title: "Academic Excellence",
    desc: "A strong foundation in engineering education supported by a well-structured curriculum and consistent academic standards.",
  },
  {
    icon: Users,
    title: "Experienced Faculty",
    desc: "Dedicated and qualified faculty committed to guiding students with knowledge, discipline, and academic mentorship.",
  },
  {
    icon: Building2,
    title: "Modern Infrastructure",
    desc: "Well-equipped laboratories, classrooms, and facilities that create an effective and focused learning environment.",
  },
  {
    icon: Briefcase,
    title: "Career Guidance & Placement",
    desc: "Structured training and placement support to prepare students for successful professional careers.",
  },
  {
    icon: Sparkles,
    title: "Holistic Development",
    desc: "Encouraging overall growth through academics, co-curricular activities, and value-based learning.",
  },
  {
    icon: Cpu,
    title: "Industry-Relevant Learning",
    desc: "Programs designed to align with current industry needs, ensuring practical knowledge and career readiness.",
  },
];

const WhyChooseSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 text-center">
        <AnimatedSection>
          <p className="text-accent text-sm font-semibold uppercase tracking-wider mb-2">
            Why Study Here
          </p>
          <h2 className="font-heading text-3xl font-bold text-primary mb-4">
            Why Students Choose us?
          </h2>
          <p className="text-muted-foreground text-sm max-w-2xl mx-auto mb-12">
            We provide an exceptional educational experience that combines academic excellence with practical skills development.
          </p>
        </AnimatedSection>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={staggerItem}
              whileHover={{ y: -4, transition: { type: "spring", stiffness: 300 } }}
              className="flex gap-4 text-left cursor-pointer group"
            >
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors duration-300"
              >
                <f.icon className="w-5 h-5 text-accent" />
              </motion.div>
              <div>
                <h3 className="font-heading font-semibold text-primary mb-1">
                  {f.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseSection;