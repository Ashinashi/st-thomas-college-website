import { motion } from "framer-motion";
import Footer from "../components/Footer";
import Header from "../components/Header";
import AnimatedSection, { staggerContainer, staggerItem } from "../components/AnimatedSection";

import heroImg from "@/assets/campus-tech.jpg";

const notices = [
  { title: "B.Tech S5 Exam Timetable Published", date: "March 10, 2026" },
  { title: "Supplementary Exam Registration Open", date: "March 05, 2026" },
  { title: "Internal Marks Uploaded", date: "February 28, 2026" },
];

const results = [
  "Semester 1 Results",
  "Semester 3 Results",
  "Semester 5 Results",
  "Supplementary Results",
];

const ExaminationsPage = () => {
  return (
    <>
        <Header />
      {/* HERO */}
      <section className="relative h-[55vh] flex items-center justify-center overflow-hidden">
        <motion.img
          src={heroImg}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-primary/80" />

        <div className="relative z-10 text-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Examinations
          </motion.h1>
          <p className="text-sm md:text-base opacity-90">
            Stay updated with exam schedules, results, and academic regulations.
          </p>
        </div>
      </section>

      {/* QUICK LINKS */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">

          <AnimatedSection>
            <h2 className="text-2xl font-bold text-primary mb-8 text-center">
              Quick Access
            </h2>
          </AnimatedSection>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            className="grid sm:grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              "Exam Timetable",
              "Results",
              "Hall Ticket",
              "Exam Notifications",
            ].map((item) => (
              <motion.div
                key={item}
                variants={staggerItem}
                whileHover={{ y: -6 }}
                className="p-6 border rounded text-center cursor-pointer hover:shadow-md transition"
              >
                <h3 className="font-semibold text-primary">{item}</h3>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* TIMETABLE + NOTICES */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10">

          {/* TIMETABLE */}
          <AnimatedSection direction="left">
            <div className="bg-background p-6 rounded shadow-sm">
              <h3 className="text-xl font-semibold text-primary mb-4">
                Latest Timetables
              </h3>

              <ul className="space-y-3 text-sm">
                <li className="flex justify-between border-b pb-2">
                  <span>B.Tech S1 Regular</span>
                  <button onClick={() => alert('Download starting soon!')} className="text-accent hover:underline">Download</button>
                </li>
                <li className="flex justify-between border-b pb-2">
                  <span>B.Tech S3 Regular</span>
                  <button onClick={() => alert('Download starting soon!')} className="text-accent hover:underline">Download</button>
                </li>
                <li className="flex justify-between border-b pb-2">
                  <span>B.Tech S5 Regular</span>
                  <button onClick={() => alert('Download starting soon!')} className="text-accent hover:underline">Download</button>
                </li>
              </ul>
            </div>
          </AnimatedSection>

          {/* NOTICES */}
          <AnimatedSection direction="right">
            <div className="bg-background p-6 rounded shadow-sm">
              <h3 className="text-xl font-semibold text-primary mb-4">
                Latest Notifications
              </h3>

              <ul className="space-y-4 text-sm">
                {notices.map((item) => (
                  <li key={item.title} className="border-b pb-2">
                    <p className="font-medium">{item.title}</p>
                    <span className="text-xs text-muted-foreground">
                      {item.date}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

        </div>
      </section>

      {/* RESULTS */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">

          <AnimatedSection>
            <h2 className="text-3xl font-bold text-primary text-center mb-10">
              Results
            </h2>
          </AnimatedSection>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            className="grid sm:grid-cols-2 md:grid-cols-4 gap-6"
          >
            {results.map((res) => (
              <motion.div
                key={res}
                variants={staggerItem}
                whileHover={{ scale: 1.05 }}
                className="p-6 border rounded text-center hover:shadow-md cursor-pointer"
              >
                <h3 className="font-semibold text-primary mb-2">{res}</h3>
                <button onClick={() => alert('Result portal opening soon!')} className="text-accent text-sm hover:underline">
                  View Result →
                </button>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* GUIDELINES */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 max-w-3xl">

          <AnimatedSection>
            <h2 className="text-3xl font-bold text-primary mb-6 text-center">
              Examination Guidelines
            </h2>
          </AnimatedSection>

          <ul className="space-y-4 text-sm text-muted-foreground">
            <li>✔ Students must carry hall ticket and ID card.</li>
            <li>✔ Reach exam hall 30 minutes before time.</li>
            <li>✔ No electronic devices allowed.</li>
            <li>✔ Follow all university examination rules.</li>
          </ul>

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground text-center">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-4">
              Need Help with Exams?
            </h2>
            <p className="text-sm opacity-80 mb-6">
              Contact the examination cell for assistance.
            </p>

            <motion.a
              whileHover={{ scale: 1.05 }}
              href="/contact"
              className="bg-accent text-accent-foreground px-8 py-3 font-semibold"
            >
              Contact Now
            </motion.a>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ExaminationsPage;