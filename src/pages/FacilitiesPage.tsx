import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AnimatedSection, { staggerContainer, staggerItem } from "../components/AnimatedSection";

const facilities = [
  {
    title: "Library",
    img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/Library.jpg",
    desc: "A vast collection of books, journals, and digital resources for academic excellence.",
  },
  {
    title: "Laboratories",
    img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/20231110122514__MG_6284.jpg",
    desc: "Advanced labs equipped with modern technology for hands-on learning.",
  },
  {
    title: "Hostel",
    img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/Hostel-1.jpg",
    desc: "Comfortable and secure accommodation facilities for students.",
  },
  {
    title: "Sports",
    img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/spike-1.jpg",
    desc: "Indoor and outdoor sports facilities to promote physical well-being.",
  },
];

const FacilitiesPage = () => {
  return (
    <>
        <Header />
      {/* HERO */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <img
          src="https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/academic-gallery8.jpg"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <h1 className="relative text-white text-4xl md:text-5xl font-bold">
          Campus Facilities
        </h1>
      </section>

      {/* GRID */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {facilities.map((item) => (
              <motion.div
                key={item.title}
                variants={staggerItem}
                whileHover={{ y: -10 }}
                className="bg-white rounded shadow overflow-hidden"
              >
                <img src={item.img} className="h-48 w-full object-cover" />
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

      <Footer />
    </>
  );
};

export default FacilitiesPage;