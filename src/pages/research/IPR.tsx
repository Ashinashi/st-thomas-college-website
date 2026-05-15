import { motion } from "framer-motion";
import Header from "../../components/Header";
import PageBanner from "../../components/PageBanner";
import Footer from "../../components/Footer";
import {
  ShieldCheck,
  Lightbulb,
  Link2,
  FileCheck,
  Award,
} from "lucide-react";

const usefulLinks = [
  {
    name: "IPR India",
    url: "http://www.ipindia.nic.in/",
  },
  {
    name: "IP Services India",
    url: "http://ipindiaservices.gov.in/",
  },
  {
    name: "Patent Facilitating Centre",
    url: "http://www.pfc.org.in/",
  },
  {
    name: "IP India Public Search",
    url: "https://ipindiaonline.gov.in/tmrpublicsearch/",
  },
  {
    name: "Google Patents",
    url: "https://patents.google.com/",
  },
  {
    name: "WIPO Patentscope",
    url: "https://patentscope.wipo.int/",
  },
  {
    name: "USPTO Patent Search",
    url: "https://www.uspto.gov/",
  },
  {
    name: "European Patent Office",
    url: "https://worldwide.espacenet.com/",
  },
];

const IPR = () => {
  return (
    <div className="flex flex-col bg-background min-h-screen">
      <Header />
      <PageBanner title="Intellectual Property Rights (IPR)" />

      <main className="flex-grow py-16 bg-gray-50">
        <div className="container mx-auto px-4">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-7xl mx-auto space-y-10"
          >

            {/* INTRO */}
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-blue-600 text-white p-3 rounded-xl">
                  <ShieldCheck size={30} />
                </div>

                <h2 className="text-3xl font-bold text-navy">
                  About IPR Cell
                </h2>
              </div>

              <div className="space-y-5 text-gray-700 leading-relaxed text-lg">
                <p>
                  At St. Thomas College of Engineering and Technology,
                  the Intellectual Property Rights (IPR) Cell plays a vital
                  role in fostering innovation and safeguarding the intellectual
                  assets of students and faculty members.
                </p>

                <p>
                  The cell actively conducts workshops, seminars, and training
                  programs to create awareness on Intellectual Property Rights,
                  patent filing, copyrights, and innovation protection.
                </p>

                <p>
                  It also provides guidance for drafting and submitting patent
                  applications and supports inventors in navigating the IPR
                  process effectively.
                </p>

                <p>
                  Through dedicated efforts, the IPR Cell empowers the academic
                  community to protect their creations and contribute
                  responsibly to technological advancement.
                </p>
              </div>
            </div>

            {/* COORDINATOR */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-navy mb-4">
                Staff Co-ordinator
              </h3>

              <p className="text-lg text-gray-700">
                <span className="font-semibold">
                  Dr. Vipin Gopan
                </span>{" "}
                (Dean Innovation & ED)
              </p>
            </div>

            {/* RELATED CELLS */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-navy mb-6">
                Innovation Ecosystem
              </h3>

              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  "R & D Cell",
                  "IEDC",
                  "IPR",
                  "Incubation Cell",
                  "Consultancy",
                  "Central Facilities for Research",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl bg-blue-50 border text-center font-medium text-navy"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* USEFUL LINKS */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center gap-3 mb-6">
                <Link2 className="text-blue-600" size={26} />
                <h3 className="text-2xl font-bold text-navy">
                  Useful Links
                </h3>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {usefulLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl border hover:bg-gray-50 transition"
                  >
                    <p className="font-semibold text-navy">{link.name}</p>
                    <p className="text-sm text-gray-500 break-all">
                      {link.url}
                    </p>
                  </a>
                ))}
              </div>
            </div>

            {/* PATENTS PUBLISHED */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center gap-3 mb-6">
                <Award className="text-green-600" size={26} />
                <h3 className="text-2xl font-bold text-navy">
                  Patents Published
                </h3>
              </div>

              <div className="space-y-4 text-gray-700">
                <p>
                  <b>Dr. Asish B Mathews:</b> A Portable Dongle for Cyber
                  Security and Protection
                </p>

                <p>
                  <b>Dr. Shyjith M B:</b> Intelligent System for Solar Power
                  Generation based IoT and Artificial Intelligence using
                  contemporary Machine Learning
                </p>

                <p>
                  <b>Dr. M. John Robert Prince:</b> Preparation of Food from
                  Creosote Fuel
                </p>

                <p>
                  <b>Dr. Manoj Kumar T:</b> Portable Charging Station for
                  E-Vehicle
                </p>
              </div>
            </div>

            {/* PATENTS FILED */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center gap-3 mb-6">
                <FileCheck className="text-orange-500" size={26} />
                <h3 className="text-2xl font-bold text-navy">
                  Patents Filed
                </h3>
              </div>

              <div className="space-y-4 text-gray-700">
                <p>
                  <b>Dr. Vipin Gopan:</b> A method and device for retrofitting
                  CNC Milling Machine for performing Additive Friction Stir
                  Deposition Process
                </p>

                <p>
                  <b>Shiya Davis, Jerry M, Febin J T:</b> A method and product
                  for packaging using agar based biodegradable plastic
                </p>
              </div>
            </div>

          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default IPR;
