import { motion } from "framer-motion";
import { Link } from "react-router-dom"; // ✅ IMPORT LINK
import collegeCampus from "@/assets/college-campus.jpg";
import AnimatedSection, { staggerContainer, staggerItem } from "./AnimatedSection";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Full viewport hero with campus image */}
      <div className="relative h-screen w-full">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          src={collegeCampus}
          alt="St Thomas College of Engineering and Technology Campus"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/50 to-transparent" />

        {/* Content */}
        <div className="relative z-10 flex items-center h-full">
          <div className="container mx-auto px-4">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
              className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4 drop-shadow-lg"
            >
              Discover. Innovate. Lead.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-white/90 mb-8 max-w-md text-base md:text-lg leading-relaxed drop-shadow"
            >
              Welcome to St. Thomas College of Engineering and Technology, Chengannur — where knowledge meets innovation and future leaders are built.
            </motion.p>

            {/* ✅ BUTTONS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex gap-4"
            >
              {/* ✅ APPLY NOW → CONTACT PAGE */}
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-accent text-accent-foreground px-12 py-4 text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  APPLY NOW
                </motion.button>
              </Link>

              {/* LEARN MORE */}
              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="border-2 border-white text-white px-12 py-4 text-sm font-semibold hover:bg-white hover:text-primary transition-colors"
                >
                  LEARN MORE
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Three info cards */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="grid md:grid-cols-[1fr_1fr_1.5fr] w-full"
      >
        {[
          {
            title: "Engineered for Excellence",
            desc: "Experience a vibrant campus community with endless opportunities for growth, friendship, and personal development.",
            bg: "bg-muted",
          },
          {
            title: "Driven by Distinction",
            desc: "Committed to achieving the highest standards in academics, innovation, and character.",
            bg: "bg-[hsl(0_0%_75%)]",
          },
          {
            title: "Built for Brilliance",
            desc: "Nurturing talent and inspiring students to reach their fullest potential.",
            bg: "bg-primary text-primary-foreground",
          },
        ].map((card) => (
          <motion.div
            key={card.title}
            variants={staggerItem}
            whileHover={{
              y: -6,
              boxShadow: "0 12px 30px -8px hsl(var(--primary) / 0.15)",
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`${card.bg} p-8 cursor-pointer`}
          >
            <div className="flex items-start gap-3">
              <span className="mt-1 w-1 h-6 bg-accent rounded-full flex-shrink-0" />
              <div>
                <h3
                  className={`font-heading font-semibold mb-2 ${
                    card.bg.includes("primary")
                      ? "text-primary-foreground"
                      : "text-primary"
                  }`}
                >
                  {card.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    card.bg.includes("primary")
                      ? "text-primary-foreground/80"
                      : "text-muted-foreground"
                  }`}
                >
                  {card.desc}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default HeroSection;