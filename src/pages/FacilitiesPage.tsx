import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AnimatedSection, { staggerContainer, staggerItem } from "../components/AnimatedSection";

const facilities = [
  {
    title: "Library",
    img: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da",
    desc: "A vast collection of books, journals, and digital resources for academic excellence.",
  },
  {
    title: "Laboratories",
    img: "https://images.unsplash.com/photo-1581093588401-12bfc6f6c8b0",
    desc: "Advanced labs equipped with modern technology for hands-on learning.",
  },
  {
    title: "Hostel",
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
    desc: "Comfortable and secure accommodation facilities for students.",
  },
  {
    title: "Sports",
    img: "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf",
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
          src="https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d"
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