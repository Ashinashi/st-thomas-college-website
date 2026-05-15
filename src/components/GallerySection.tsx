import { motion } from "framer-motion";

const galleryItems = [
  {
    id: 1,
    title: "College Day",
    date: "10 Feb 2026",
    image: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/09/1E5A3629.jpg", // A crowd at an event
    className: "md:col-span-2 md:row-span-1",
  },
  {
    id: 2,
    title: "Youth Festival",
    date: "24 Dec 2025",
    image: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/09/1E5A4277.jpg",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    id: 3,
    title: "Auto Show",
    date: "18 Mar 2026",
    image: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/09/1E5A1808.jpg", // Event/Stage
    className: "md:col-span-1 md:row-span-1",
  },
  {
    id: 4,
    title: "DJ ",
    date: "18 Mar 2026",
    image: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/09/0D8A0693.jpg",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    id: 5,
    title: "Celebrity talk shows",
    date: "18 Mar 2026",
    image: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/09/0D8A0374.jpg", // Interview/Talk
    className: "md:col-span-1 md:row-span-1",
  },
  {
    id: 6,
    title: "Graduation",
    date: "14 Oct 2025",
    image: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/09/DSC04277.jpg", // Group of people / conference
    className: "md:col-span-2 md:row-span-1",
  },
];

const GallerySection = () => {
  return (
    <section className="pt-8 pb-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight">
            Inside STC
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px] md:auto-rows-[300px]">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer ${item.className}`}
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300 z-10" />
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 p-6 z-20">
                <h3 className="text-white font-semibold text-xl mb-1">{item.title}</h3>
                <p className="text-white/80 text-sm font-medium">{item.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
