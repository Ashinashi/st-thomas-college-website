import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AnimatedSection, { staggerContainer, staggerItem } from "../components/AnimatedSection";

import aboutHero from "@/assets/college-campus.jpg";
import aboutImg1 from "@/assets/about.png";
import aboutImg2 from "@/assets/campus-tech.jpg";
import aboutImg3 from "@/assets/campus-sports.jpg";

const AboutPage = () => {
  return (
    <>
      <Header />

      {/* HERO SECTION */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <motion.img
          src={aboutHero}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-primary/70" />

        <div className="relative z-10 text-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            About Our College
          </motion.h1>
          <p className="max-w-2xl mx-auto text-sm md:text-base opacity-90">
            A place where innovation meets excellence, shaping future leaders with knowledge, values, and vision.
          </p>
        </div>
      </section>

      {/* ABOUT INTRO */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          
          <AnimatedSection direction="left">
            <h2 className="text-3xl font-bold text-primary mb-4">
             About Us
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              St. Thomas College of Engineering & Technology is committed to academic excellence, innovation, and holistic student development. 
              Our institution nurtures talent and prepares students for global challenges.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              With modern infrastructure and experienced faculty, we provide an environment where students grow intellectually and personally.
            </p>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <motion.img
              src={aboutImg1}
              whileHover={{ scale: 1.03 }}
              className="rounded shadow-lg w-full"
            />
          </AnimatedSection>
        </div>
      </section>

{/* VISION MISSION */}
<section className="py-24 bg-primary text-primary-foreground">
  <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10">

    {/* VISION */}
    <AnimatedSection direction="left">
      <motion.div
        whileHover={{ scale: 1.03, y: -8 }}
        transition={{ duration: 0.3 }}
        className="p-10 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 hover:shadow-2xl transition-all duration-300"
      >
        <h3 className="text-3xl md:text-4xl font-bold mb-5">
          Our Vision
        </h3>

        <p className="text-sm md:text-base opacity-90 leading-relaxed mb-4">
          Our vision is to emerge as a center of excellence in engineering and technological education, fostering innovation, research, and academic brilliance. We strive to create an environment that nurtures creativity, critical thinking, and leadership among students.
        </p>

        <p className="text-sm md:text-base opacity-80 leading-relaxed">
          By embracing global standards and continuous improvement, we aim to develop professionals who are not only technically competent but also socially responsible, contributing meaningfully to the advancement of society and industry.
        </p>
      </motion.div>
    </AnimatedSection>

    {/* MISSION */}
    <AnimatedSection direction="right">
      <motion.div
        whileHover={{ scale: 1.03, y: -8 }}
        transition={{ duration: 0.3 }}
        className="p-10 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 hover:shadow-2xl transition-all duration-300"
      >
        <h3 className="text-3xl md:text-4xl font-bold mb-5">
          Our Mission
        </h3>

        <p className="text-sm md:text-base opacity-90 leading-relaxed mb-4">
          Our mission is to provide high-quality education that equips students with strong technical knowledge, ethical values, and practical skills required to excel in their careers. We are committed to delivering a balanced blend of academic rigor and real-world exposure.
        </p>

        <p className="text-sm md:text-base opacity-80 leading-relaxed">
          We focus on fostering innovation, encouraging research, and building industry connections that enhance employability and entrepreneurship. Our goal is to empower students to become lifelong learners and responsible citizens.
        </p>
      </motion.div>
    </AnimatedSection>

  </div>
</section>

      {/* FEATURES GRID */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">

          <AnimatedSection>
            <h2 className="text-3xl font-bold text-primary mb-10 text-center">
              Why Choose Us
            </h2>
          </AnimatedSection>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            className="grid sm:grid-cols-2 md:grid-cols-3 gap-6"
          >
            {[
              {
                title: "Modern Campus",
                img: aboutImg2,
                desc: "State-of-the-art infrastructure and labs.",
              },
              {
                title: "Student Life",
                img: aboutImg3,
                desc: "Vibrant campus life with activities.",
              },
              {
                title: "Industry Exposure",
                img: aboutImg1,
                desc: "Strong industry connections and training.",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={staggerItem}
                whileHover={{ y: -8 }}
                className="bg-background border rounded shadow-sm overflow-hidden group"
              >
                <img
                  src={item.img}
                  className="h-48 w-full object-cover group-hover:scale-110 transition"
                />
                <div className="p-5">
                  <h3 className="font-semibold text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* IMAGE STRIP */}
      <section className="py-16 bg-muted overflow-hidden relative">
        <style>
          {`
            @keyframes slide-left {
              from { transform: translateX(0); }
              to { transform: translateX(-50%); }
            }
            .animate-slide-left {
              animation: slide-left 35s linear infinite;
              width: max-content;
            }
          `}
        </style>

        <div className="flex animate-slide-left gap-4 hover:[animation-play-state:paused] px-4 w-max">
          {[
            aboutImg1, 
            aboutImg2, 
            aboutImg3, 
            aboutHero,
            "https://www.stthomascollege.ac.in/wp-content/uploads/2025/09/DSC03364.jpg",
            "https://www.stthomascollege.ac.in/wp-content/uploads/2025/09/0D8A9296.jpg",
            "https://www.stthomascollege.ac.in/wp-content/uploads/2025/09/0D8A0693.jpg",
            "https://www.stthomascollege.ac.in/wp-content/uploads/2025/09/1E5A1482.jpg",
            "https://www.stthomascollege.ac.in/wp-content/uploads/2025/09/0D8A0741.jpg",
            "https://www.stthomascollege.ac.in/wp-content/uploads/2025/09/0D8A9296.jpg",
            "https://www.stthomascollege.ac.in/wp-content/uploads/2025/09/1E5A1808.jpg",
            "https://www.stthomascollege.ac.in/wp-content/uploads/2025/09/DSC03972.jpg",
            
            // Duplicated to create seamless loop
            aboutImg1, 
            aboutImg2, 
            aboutImg3, 
            aboutHero,
            "https://www.stthomascollege.ac.in/wp-content/uploads/2025/09/DSC03364.jpg",
            "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1470&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1525921429624-4f9b6710052d?q=80&w=1469&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1606761568499-6d2451b08c66?q=80&w=1374&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1470&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1470&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1470&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1470&auto=format&fit=crop"
          ].map((img, i) => (
            <img
              key={i}
              src={img}
              className="w-[280px] md:w-[360px] h-[200px] md:h-[240px] shrink-0 object-cover rounded-xl shadow-lg border-[3px] border-white cursor-pointer"
            />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground text-center">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-4">
              Ready to Shape Your Future?
            </h2>
            <p className="text-sm opacity-80 mb-6">
              Join us and become part of a community that inspires excellence.
            </p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              href="/admission"
              className="bg-accent text-accent-foreground px-8 py-3 font-semibold"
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

export default AboutPage;
