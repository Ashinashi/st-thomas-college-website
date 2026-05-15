import { motion } from "framer-motion";
import Header from "../../components/Header";
import PageBanner from "../../components/PageBanner";
import Footer from "../../components/Footer";
import { ArrowRight, Lightbulb, Users } from "lucide-react";

const startups = [
  {
    title: "SJF Technology",
    subtitle: "SJF Technology Pvt Ltd",
    members: [
      "Fayaz PM (S6 AIML)",
      "Joe Paul (S6 AIML)",
      "Sidharth TV (S6 AIML)",
    ],
    description:
      "SJF TECHNOLOGY PRIVATE LIMITED specializes in the development of Artificial Intelligence based software and tools. The company focuses on customized solutions tailored to client requirements, helping organizations improve efficiency, automation, and productivity through innovative AI systems.",
    images: [
      "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/SJF-logo.jpg",
      "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/WhatsApp-Image-2024-05-17-at-3.24.jpg",
      "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/SJF-1.jpg",
      "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/5.jpg",
      "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/4.jpg",
      "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/3.jpg",
      "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/2.jpg",
      "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/1.jpg",
      "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/St-3.jpg",
    ],
    link: "#",
  },

  {
    title: "Green Heaven Technology",
    subtitle: "Sustainable Packaging Innovation",
    members: [
      "Shiya Davis (S6 AIML)",
      "Jerry Mathew (S6 CSE)",
      "Febin Jacob Thomas (S6 CSE)",
      "Allen Yohanan (S6 AIML)",
      "Joe Paul (S6 AIML)",
      "Steffin Sam Varghese (S6 CSE)",
    ],
    description:
      "A novel biodegradable plastic innovation derived from seaweed agar offers a sustainable solution to plastic pollution. The material mimics conventional plastic properties while naturally decomposing. Special compositions for wet and dry packaging improve durability and water resistance.",
    images: [
      "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/green-heaven.jpg",
      "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/green-heaven1.jpg",
      "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/20240416_31536PM_ByGPSMapCamera.jpg",
    ],
    link: "#",
  },

  {
    title: "Zyncrypt",
    subtitle: "Synchronising and Encrypting the Cyber World",
    members: [
      "Aswan KS (S6 CSE)",
      "Joel Anil Chacko (S6 CSE)",
      "Kewin Pawathu Thankachan (S6 CSE)",
      "Nandu Anil (S6 CSE)",
    ],
    description:
      "ZynCrypt Cybertechnologies Pvt Ltd is dedicated to protecting individuals and organizations from evolving cyber threats. The startup develops advanced cybersecurity software solutions and industry-oriented digital protection services.",
    projects: [
      "Wi-Fi Jammer",
      "Integrated website for cybersecurity tools",
      "Internships and workshops on cybersecurity",
      "Outsourced projects from Qatar",
    ],
    images: [
      "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/Zyncrypt-logo-1-1.jpg",
      "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/ZYNCRYPT-2.jpg",
    ],
    link: "#",
  },
];

const Incubation = () => {
  return (
    <div className="flex flex-col bg-background min-h-screen">
      <Header />
      <PageBanner title="Incubation Cell" />

      <main className="flex-grow py-16 bg-gray-50">
        <div className="container mx-auto px-4">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-7xl mx-auto"
          >

            {/* TOP INTRO */}
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10 mb-10">
              <div className="flex items-center gap-4 mb-5">
                <div className="bg-blue-600 text-white p-3 rounded-xl">
                  <Lightbulb size={30} />
                </div>

                <h2 className="text-3xl font-bold text-navy">
                  Innovation & Startup Ecosystem
                </h2>
              </div>

              <p className="text-gray-700 text-lg leading-relaxed">
                The Incubation Cell supports student innovators,
                entrepreneurs, and startup founders by providing mentorship,
                project guidance, networking opportunities, and access to
                innovation resources.
              </p>
            </div>

            {/* STARTUPS */}
            <div className="space-y-10">
              {startups.map((startup, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden"
                >
                  {/* CONTENT */}
                  <div className="p-8">
                    <h2 className="text-3xl font-bold text-navy mb-2">
                      {startup.title}
                    </h2>

                    <p className="text-blue-600 font-semibold mb-5">
                      {startup.subtitle}
                    </p>

                    <div className="flex items-center gap-2 mb-4">
                      <Users size={18} className="text-gray-500" />
                      <span className="font-semibold text-gray-700">
                        Team Members
                      </span>
                    </div>

                    <ul className="grid md:grid-cols-2 gap-2 mb-6 text-gray-700">
                      {startup.members.map((member, i) => (
                        <li key={i}>• {member}</li>
                      ))}
                    </ul>

                    <p className="text-gray-700 leading-relaxed mb-6">
                      {startup.description}
                    </p>

                    {startup.projects && (
                      <div className="mb-6">
                        <h4 className="font-bold text-navy mb-3">
                          Projects
                        </h4>

                        <ul className="space-y-2 text-gray-700">
                          {startup.projects.map((project, i) => (
                            <li key={i}>• {project}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* READ MORE */}
                    <a
                      href={startup.link}
                      className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
                    >
                      Read More
                      <ArrowRight size={18} />
                    </a>
                  </div>

                  {/* IMAGES */}
                  <div className="grid md:grid-cols-3 gap-2 p-4 bg-gray-50">
                    {startup.images.map((img, i) => (
                      <img
                        key={i}
                        src={img}
                        alt={startup.title}
                        className="w-full h-56 object-cover rounded-xl"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </motion.div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Incubation;
