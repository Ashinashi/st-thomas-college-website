import { motion, useInView } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { staggerContainer, staggerItem } from "./AnimatedSection";

const stats = [
  { value: 100, suffix: "%", label: "Autonomous" },
  { value: 100, suffix: "%", label: "Placement and Startup Guidance" },
  { value: 20, suffix: "+", label: "Acres Ecofriendly Green Campus" },
  { value: 42, suffix: "+", label: "Global Recruiters" },
];

const Counter = ({ end, suffix, start }: { end: number; suffix: string; start: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return; // ❗ Only start when visible

    let current = 0;
    const duration = 2000;
    const increment = end / (duration / 16);

    const counter = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(counter);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(counter);
  }, [end, start]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

const StatsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" }); // 🔥 triggers when scrolled into view

  return (
    <section ref={ref} className="py-16 bg-secondary">
      <div className="container mx-auto px-4">

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"} // 🔥 controlled animation
          className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 250 }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
            >
              {/* 🔥 Animated Number */}
              <div className="font-heading text-4xl font-bold text-accent mb-2">
                <Counter end={stat.value} suffix={stat.suffix} start={isInView} />
              </div>

              <p className="text-muted-foreground text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default StatsSection;