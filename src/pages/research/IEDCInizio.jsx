import { motion } from "framer-motion";
import Header from "../../components/Header";
import PageBanner from "../../components/PageBanner";
import Footer from "../../components/Footer";
import {
  Cpu,
  Printer,
  MonitorCog,
  FlaskConical,
  Wifi,
  BookOpen,
  Rocket,
  Lightbulb,
  Users,
  ShieldCheck,
} from "lucide-react";

const Facilities = () => {
  return (
    <div className="flex flex-col bg-background min-h-screen">
      <Header />
      <PageBanner title="Central Facilities for Research" />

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
              <h2 className="text-3xl font-bold text-navy mb-6">
                Central Facilities for Research
              </h2>

              <p className="text-gray-700 text-lg leading-relaxed">
                St. Thomas College of Engineering and Technology is committed
                to fostering a robust research ecosystem by providing
                state-of-the-art central facilities that cater to the needs of
                researchers, faculty members, and students.
              </p>

              <p className="text-gray-700 text-lg leading-relaxed mt-4">
                Our comprehensive infrastructure is designed to support
                innovation, experimentation, advanced learning, and
                interdisciplinary collaboration across multiple domains.
              </p>
            </div>

            {/* KEY FACILITIES */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-navy mb-8">
                Key Facilities
              </h3>

              <div className="grid md:grid-cols-2 gap-6">

                <div className="border rounded-2xl p-6 hover:shadow-md transition">
                  <div className="bg-blue-600 text-white w-fit p-3 rounded-xl mb-4">
                    <Cpu size={28} />
                  </div>

                  <h4 className="text-xl font-semibold text-navy mb-3">
                    CNC Machines
                  </h4>

                  <p className="text-gray-700 leading-relaxed">
                    The campus houses two advanced CNC machines offering
                    precise and automated manufacturing capabilities.
                    These machines support research in manufacturing
                    processes, prototyping, and development of complex
                    engineering components.
                  </p>
                </div>

                <div className="border rounded-2xl p-6 hover:shadow-md transition">
                  <div className="bg-green-600 text-white w-fit p-3 rounded-xl mb-4">
                    <Printer size={28} />
                  </div>

                  <h4 className="text-xl font-semibold text-navy mb-3">
                    3D Printing Facility
                  </h4>

                  <p className="text-gray-700 leading-relaxed">
                    A modern 3D printer is available for rapid prototyping,
                    additive manufacturing, product development, and
                    fabrication research.
                  </p>
                </div>

              </div>
            </div>

            {/* SOFTWARE */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center gap-3 mb-6">
                <MonitorCog className="text-purple-600" size={28} />
                <h3 className="text-2xl font-bold text-navy">
                  Software Packages for Research
                </h3>
              </div>

              <div className="grid md:grid-cols-2 gap-4">

                {[
                  {
                    title: "MATLAB",
                    desc: "Numerical computing, algorithm development, data analysis, modelling, and simulation.",
                  },
                  {
                    title: "ANSYS",
                    desc: "Advanced engineering simulation, structural analysis, fluid flow, and thermal studies.",
                  },
                  {
                    title: "CAD / CAM Tools",
                    desc: "Design, drafting, manufacturing workflow, and production planning applications.",
                  },
                  {
                    title: "Specialized Research Software",
                    desc: "Additional domain-specific tools supporting diverse academic and industrial research.",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 border rounded-xl p-5"
                  >
                    <h4 className="font-semibold text-navy mb-2">
                      {item.title}
                    </h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}

              </div>
            </div>

            {/* ADDITIONAL RESOURCES */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-navy mb-6">
                Additional Resources
              </h3>

              <div className="space-y-5">

                <div className="flex gap-4">
                  <FlaskConical className="text-orange-500 mt-1" size={22} />
                  <p className="text-gray-700 text-lg">
                    Well-equipped laboratories with advanced instrumentation.
                  </p>
                </div>

                <div className="flex gap-4">
                  <BookOpen className="text-blue-600 mt-1" size={22} />
                  <p className="text-gray-700 text-lg">
                    Dedicated research spaces for interdisciplinary
                    collaboration and innovation.
                  </p>
                </div>

                <div className="flex gap-4">
                  <Wifi className="text-green-600 mt-1" size={22} />
                  <p className="text-gray-700 text-lg">
                    High-speed internet connectivity and access to research
                    journals, databases, and global learning resources.
                  </p>
                </div>

              </div>
            </div>

            {/* INIZIO 1.0 */}
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10">
              <div className="flex items-center gap-3 mb-6">
                <Rocket className="text-pink-600" size={28} />
                <h3 className="text-3xl font-bold text-navy">
                  INIZIO 1.0 Boot Camp
                </h3>
              </div>

              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                INIZIO 1.0 was a dynamic two-day entrepreneurial boot camp
                designed to empower aspiring innovators with the skills,
                mindset, and tools required to launch successful startups.
                The sessions were led by{" "}
                <span className="font-semibold">
                  Mr. Ajay Basil Vargheese
                </span>
                , CEO of TBI at Adi Shankara Institute of Engineering and
                Technology.
              </p>

              {/* DAY 1 */}
              <div className="mb-8">
                <h4 className="text-2xl font-bold text-blue-600 mb-5">
                  Day 1
                </h4>

                <div className="grid md:grid-cols-2 gap-5">

                  {[
                    "Ideation – identifying problems, opportunities, and market needs.",
                    "Innovation – understanding startup innovation strategies.",
                    "Problem Canvas Preparation – defining root causes and clear problem statements.",
                    "One-to-One Mentoring – personalized guidance on startup ideas.",
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="bg-blue-50 border rounded-xl p-5"
                    >
                      <Lightbulb className="text-blue-600 mb-3" size={22} />
                      <p className="text-gray-700">{item}</p>
                    </div>
                  ))}

                </div>
              </div>

              {/* DAY 2 */}
              <div className="mb-8">
                <h4 className="text-2xl font-bold text-green-600 mb-5">
                  Day 2
                </h4>

                <div className="grid md:grid-cols-2 gap-5">

                  {[
                    "Pitch Deck Preparation – presenting business ideas effectively.",
                    "Elevator Pitch – concise communication to investors and partners.",
                    "Concept Video Preparation – showcasing startup ideas visually.",
                    "Patent Procedure – IPR awareness and patent filing guidance.",
                    "Startup Registration – legal process and documentation.",
                    "Startup to Scale-Up Valuation – understanding valuation methods.",
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="bg-green-50 border rounded-xl p-5"
                    >
                      <Users className="text-green-600 mb-3" size={22} />
                      <p className="text-gray-700">{item}</p>
                    </div>
                  ))}

                </div>
              </div>

              {/* CONCLUSION */}
              <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <ShieldCheck size={24} />
                  <h4 className="text-2xl font-bold">
                    Outcome & Impact
                  </h4>
                </div>

                <p className="leading-relaxed text-white/95 text-lg">
                  INIZIO 1.0 proved to be an invaluable learning experience
                  that equipped participants with practical knowledge in
                  ideation, innovation, pitching, intellectual property,
                  startup registration, and business growth strategies. The
                  program inspired the next generation of entrepreneurs to
                  transform ideas into impactful ventures.
                </p>
              </div>
            </div>

            {/* CLOSING */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-4">
                Driving Innovation Through Infrastructure
              </h3>

              <p className="text-lg leading-relaxed text-white/95">
                By integrating advanced technology with a supportive research
                environment, St. Thomas College of Engineering and Technology
                empowers researchers to push the boundaries of innovation and
                contribute meaningfully to societal advancement.
              </p>
            </div>

          </motion.div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Facilities;