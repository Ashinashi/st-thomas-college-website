import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../../components/Header";
import PageBanner from "../../components/PageBanner";
import Footer from "../../components/Footer";

const IEDC = () => {
  return (
    <div className=" flex flex-col bg-background">
      <Header />
      <PageBanner title="Innovation and Entrepreneurship Development Cell (IEDC)" />

      <main className="flex-grow pt-32 pb-16">
        <div className="container mx-auto px-4">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-6xl mx-auto"
          >

            {/* TITLE */}
            

            <div className="bg-white p-8 rounded-xl shadow-md border space-y-8">

              {/* ABOUT */}
              <section>
                <p className="text-muted-foreground leading-relaxed">
                  Innovation and Entrepreneurship Development Cell (IEDC) is a leading initiative of Kerala Startup Mission to promote innovation and entrepreneurship among students and the academic community in Kerala. It acts as an umbrella program that fosters an innovation culture in educational institutions.
                </p>

                <p className="text-muted-foreground leading-relaxed mt-3">
                  The purpose of IEDC is to act as an aspirational platform for student entrepreneurs and innovators to sharpen their entrepreneurial skills. The mission is to create a strong innovation ecosystem and nurture future founders.
                </p>

                <p className="text-muted-foreground leading-relaxed mt-3">
                  STC-IEDC was established in 2015 and has since conducted numerous activities to promote innovation and entrepreneurship among students and faculty, helping transform ideas into reality.
                </p>
              </section>

              {/* OBJECTIVES */}
              <section>
                <h2 className="text-xl font-semibold text-sky-600 mb-3">
                  Objectives
                </h2>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Promote Innovation and Creativity</li>
                  <li>Support Startups and New Ventures</li>
                  <li>Build Entrepreneurial Skills</li>
                  <li>Enhance Industry-Academia Linkage</li>
                  <li>Facilitate Intellectual Property Management</li>
                </ul>
              </section>

              {/* TABLE */}
              <section>
                <h2 className="text-xl font-semibold text-sky-600 mb-4">
                  Executive Committee Members
                </h2>

                <div className="overflow-x-auto">
                  <table className="w-full border border-gray-200 text-sm">
                    <thead className="bg-sky-600 text-white">
                      <tr>
                        <th className="px-4 py-2 text-left">Name</th>
                        <th className="px-4 py-2 text-left">IEDC Position</th>
                        <th className="px-4 py-2 text-left">Gender</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Dr. Vipin Gopan", "Nodal Officer", "Male"],
                        ["Ms. Abidha Abdul Karim Rawther", "Nodal Officer", "Female"],
                        ["Fayaz PM", "Student Lead", "Male"],
                        ["Nandhu Anil", "Student Lead", "Male"],
                        ["Shilin Babu", "Technical Lead", "Male"],
                        ["Sidharth T V", "Technical Lead", "Male"],
                        ["Gurubhaktha S", "Operational Lead", "Female"],
                        ["Shon P Sunil", "Marketing Lead 1", "Male"],
                        ["Asma Naureen", "Marketing Lead 2", "Female"],
                        ["Adheena Susan Brijee", "Women’s Innovation Lead", "Female"],
                        ["Joel Anil Chacko", "Financial Lead", "Male"],
                        ["Ben S George", "Creative Lead", "Male"],
                        ["Collins Shibi Kurian", "IPR & Research Lead", "Male"],
                        ["Sreehari S", "Community Lead", "Male"]
                      ].map((member, i) => (
                        <tr key={i} className="border-t hover:bg-gray-50">
                          <td className="px-4 py-2">{member[0]}</td>
                          <td className="px-4 py-2">{member[1]}</td>
                          <td className="px-4 py-2">{member[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* EVENT */}
              <section>
                <h2 className="text-xl font-semibold text-sky-600 mb-3">
                  Event Details
                </h2>

                <div className="border rounded-lg p-5 hover:shadow-md transition">
                  <h3 className="text-lg font-semibold mb-2">
                    INIZIO 1.0
                  </h3>

                  <p className="text-muted-foreground text-sm leading-relaxed">
                    INIZIO 1.0 was a dynamic 2-day boot camp focused on empowering aspiring entrepreneurs with the knowledge, skills, and tools to kickstart their journey. Led by Mr. Ajay Basil Vargheese, CEO of TBI at Adi Shankara Institute of Engineering and Technology.
                  </p>

                  {/* READ MORE BUTTON */}
                  <Link to="/research/iedc/inizio">
                    <button className="mt-4 px-4 py-2 bg-sky-600 text-white text-sm rounded hover:bg-sky-700 transition">
                      Read More →
                    </button>
                  </Link>
                </div>
              </section>

            </div>

          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default IEDC;
