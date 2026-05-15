import { motion } from "framer-motion";
import Footer from "../components/Footer";
import Header from "../components/Header";
import AnimatedSection, { staggerContainer, staggerItem } from "../components/AnimatedSection";

const stats = [
  { label: "Placement Rate", value: "95%" },
  { label: "Highest Package", value: "12 LPA" },
  { label: "Companies", value: "150+" },
  { label: "Students Placed", value: "1200+" },
];

const companies = [
  "https://upload.wikimedia.org/wikipedia/commons/0/08/Infosys_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/5/5f/Wipro_Primary_Logo_Color_RGB.svg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2f/TCS_New_Logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/4/44/Accenture.svg",
];

const PlacementPage = () => {
  return (
    <>
      <Header />
      {/* HERO */}
      <section className="relative h-[70vh] flex items-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />

        <div className="relative z-10 text-white px-6 max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            Placements
          </motion.h1>

          <p className="text-sm md:text-base opacity-80">
            Empowering students with career opportunities through top recruiters,
            training programs, and industry exposure.
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 text-center gap-6">
          {stats.map((item) => (
            <div key={item.label}>
              <h2 className="text-3xl font-bold">{item.value}</h2>
              <p className="text-sm opacity-80">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TRAINING */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">

          <AnimatedSection direction="left">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Training & Career Development
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              We provide continuous training programs including aptitude,
              technical skills, soft skills, and interview preparation.
            </p>
            <p className="text-sm text-muted-foreground">
              Students are groomed to meet global industry standards and
              excel in competitive environments.
            </p>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <motion.img
              src="https://images.unsplash.com/photo-1551836022-d5d88e9218df"
              whileHover={{ scale: 1.05 }}
              className="rounded-lg shadow-lg"
            />
          </AnimatedSection>

        </div>
      </section>

      {/* RECRUITERS */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">

          <AnimatedSection>
            <h2 className="text-3xl font-bold text-primary text-center mb-10">
              Top Recruiters
            </h2>
          </AnimatedSection>

          <div className="flex flex-wrap justify-center gap-10">
            {companies.map((logo, i) => (
              <motion.img
                key={i}
                src={logo}
                whileHover={{ scale: 1.1 }}
                className="h-14 object-contain grayscale hover:grayscale-0 transition"
              />
            ))}
          </div>

        </div>
      </section>

      {/* SUCCESS STORIES */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">

          <AnimatedSection>
            <h2 className="text-3xl font-bold text-primary text-center mb-10">
              Success Stories
            </h2>
          </AnimatedSection>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            className="grid md:grid-cols-3 gap-6"
          >
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                whileHover={{ y: -6 }}
                className="bg-background border rounded shadow-sm overflow-hidden"
              >
                <img
                  src="https://images.unsplash.com/photo-1573496799515-eebbb63814f2"
                  className="h-48 w-full object-cover"
                />
                <div className="p-5">
                  <h3 className="font-semibold text-primary">
                    Student Name
                  </h3>
                  <p className="text-xs text-muted-foreground mb-2">
                    Placed at Infosys
                  </p>
                  <p className="text-sm text-muted-foreground">
                    “The college training helped me crack interviews confidently.”
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-white text-center">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-4">
              Start Your Career Journey
            </h2>
            <p className="text-sm opacity-80 mb-6">
              Join our placement program and achieve your dream career.
            </p>

            <motion.a
              whileHover={{ scale: 1.05 }}
              href="/admission"
              className="bg-white text-primary px-8 py-3 font-semibold"
            >
              Apply Now
            </motion.a>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default PlacementPage;
