import { motion } from "framer-motion";
import { FileText, ClipboardList, BookOpen, User, CreditCard, Search } from "lucide-react";
import { staggerContainer, staggerItem } from "./AnimatedSection";

const steps = [
  { icon: Search, title: "How to Apply ", desc: "Visit our website and explore the available programs, requirements, and admission criteria." },
  { icon: ClipboardList, title: "Complete Application Form", desc: "Register Online Visit our official portal to start your application and register for the upcoming academic session." },
  { icon: FileText, title: "Self-report your courses and complete CGPA", desc: " Submit Credentials Upload your 10th/12th mark sheets and KEAM entrance scores for the merit-based selection process." },
  { icon: BookOpen, title: "Choose your program", desc: "Submit Credentials Upload your 10th/12th mark sheets and KEAM entrance scores for the merit-based selection process." },
  { icon: User, title: "Additional info about yourself or your circumstances", desc: "Counseling & Interview Attend our campus interaction session to discuss your career goals with our expert academic advisors." },
  { icon: CreditCard, title: "Payment of Fees", desc: " Secure Your Seat Complete the document verification and initial fee payment to officially join the STC family." },
];

const HowToApplySection = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {steps.map((step, idx) => (
            <motion.div key={step.title} variants={staggerItem} whileHover={{ y: -4 }} className="flex gap-4 cursor-pointer group">
              <motion.div whileHover={{ rotate: 10, scale: 1.1 }} className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 relative group-hover:bg-accent/20 transition-colors duration-300">
                <step.icon className="w-5 h-5 text-accent" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground rounded-full text-xs flex items-center justify-center font-bold">{idx + 1}</span>
              </motion.div>
              <div>
                <h3 className="font-heading font-semibold text-primary text-sm mb-1">{step.title}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HowToApplySection;
