import Header from "@/components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const nssEvents = [
  {
    title: "NSS Housing Scheme for Needy",
    date: "November 18, 2024",
    desc: "STC is always in the forefront for its unwavering societal contributions...",
  },
  {
    title: "Dyuthi 2023 – Debate Competition",
    date: "June 3, 2024",
    desc: "A debate competition was organized at the college to enhance student participation...",
  },
  {
    title: "Kalarippayattu @ STC",
    date: "October 20, 2023",
    desc: "NSS volunteers conducted a Kalarippayattu awareness and training program...",
  },
  {
    title: "Meri Mati Mera Desh Program",
    date: "October 20, 2023",
    desc: "Chengannur Block level program organized with active NSS participation...",
  },
  {
    title: "Jeevan Rakshak 1.0",
    date: "October 6, 2023",
    desc: "Community blood donation camp conducted successfully by NSS volunteers...",
  },
  {
    title: "Dyuthi 2023 – Orientation Session",
    date: "October 4, 2023",
    desc: "Agni NSS alumni team organized a general orientation session...",
  },
  {
    title: "Teacher’s Day 2023",
    date: "September 5, 2023",
    desc: "NSS volunteers conducted a special Teacher’s Day celebration...",
  },
  {
    title: "Onathin Oru Oon Distribution 2023",
    date: "August 24, 2023",
    desc: "Food distribution initiative organized by NSS volunteers...",
  },
  {
    title: "Yoga Day Programme",
    date: "June 21, 2023",
    desc: "Mass yoga sessions conducted as part of International Yoga Day...",
  },
];

const NSS = () => {
  return (
    <div className=" bg-slate-50 flex flex-col pt-10">
      <Header />
      <PageBanner title="NSS" />

      <div className="container mx-auto px-4 md:px-8 py-16 flex-grow">

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-6"
        >
          NSS (National Service Scheme)
        </motion.h1>

        {/* SUBTEXT */}
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-10">
          NSS Unit No: <span className="font-semibold">318</span>. 
          The National Service Scheme at STC focuses on community service,
          social responsibility, and holistic student development through
          impactful initiatives.
        </p>

        {/* EVENTS GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {nssEvents.map((event, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition duration-300 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {event.title}
                </h3>

                <p className="text-xs text-gray-500 mb-3">
                  {event.date}
                </p>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {event.desc}
                </p>
              </div>

              {/* READ MORE */}
              <button className="mt-4 text-primary font-semibold text-sm hover:underline">
                Read More →
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default NSS;