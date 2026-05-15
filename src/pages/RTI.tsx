import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const RTI: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Institution Overview" />

      <div className="bg-gradient-to-b from-gray-50 to-white ">

        {/* HERO */}
        <div className="bg-accent text-white py-12 text-center shadow-md">
          
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">

          {/* PROGRAMS */}
          <section>
            <h2 className="text-2xl font-bold mb-6 text-gray-800 border-l-4 border-accent pl-3">
              B.Tech Programs
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { name: "Civil Engineering", seats: 30 },
                { name: "Computer Science & Engineering", seats: 120 },
                { name: "Mechanical Engineering", seats: 30 },
                { name: "Electrical & Electronics Engineering", seats: 30 },
                { name: "Electronics & Communication Engineering", seats: 30 },
                { name: "CSE (AI & ML)", seats: 60 },
                { name: "Agriculture Engineering", seats: 60 }
              ].map((prog, i) => (
                <div
                  key={i}
                  className="bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition hover:-translate-y-1"
                >
                  <h3 className="font-semibold text-lg text-gray-800">
                    {prog.name}
                  </h3>
                  <p className="text-gray-500 mt-2">
                    Annual Intake: {prog.seats} seats
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* TOP RECRUITERS */}
{/* TOP RECRUITERS */}
<section>
  <h2 className="text-2xl font-bold mb-6 text-gray-800 border-l-4 border-accent pl-3">
    Top Recruiters
  </h2>

  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8">

    {[
      { name: "Infosys", logo: "https://www.vhv.rs/dpng/d/467-4677949_infosys-logo-png-transparent-png.png" },
      { name: "Wipro", logo: "https://logo.clearbit.com/wipro.com" },
      { name: "TCS", logo: "https://logo.clearbit.com/tcs.com" },
      { name: "Tech Mahindra", logo: "https://logo.clearbit.com/techmahindra.com" },
      { name: "Capgemini", logo: "https://logo.clearbit.com/capgemini.com" },
      { name: "Virtusa", logo: "https://logo.clearbit.com/virtusa.com" },
      { name: "Hexaware", logo: "https://logo.clearbit.com/hexaware.com" },
      { name: "Experion", logo: "https://logo.clearbit.com/experionglobal.com" },
      { name: "IBS Software", logo: "https://logo.clearbit.com/ibssoftware.com" },
      { name: "Tata", logo: "https://logo.clearbit.com/tata.com" },
      { name: "Tata Elxsi", logo: "https://logo.clearbit.com/tataelxsi.com" },
      { name: "7Edge", logo: "https://logo.clearbit.com/7edge.com" },
      { name: "6D Technologies", logo: "https://logo.clearbit.com/6dtechnologies.com" },
      { name: "Impactive", logo: "https://logo.clearbit.com/impactive.io" },
      { name: "Orion Innovation", logo: "https://logo.clearbit.com/orioninc.com" },
      { name: "Pivot Systems", logo: "https://logo.clearbit.com/pivot-systems.com" }
    ].map((company, i) => (
      <div
        key={i}
        className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 flex items-center justify-center"
      >
        <img
          src={company.logo}
          alt={company.name}
          className="h-14 md:h-16 object-contain transition duration-300 hover:scale-110"
        />
      </div>
    ))}

  </div>
</section>

          {/* ABOUT */}
          <section>
            <h2 className="text-2xl font-bold mb-6 text-gray-800 border-l-4 border-accent pl-3">
              About Institution
            </h2>

            <p className="text-gray-700 leading-relaxed text-justify">
              St. Thomas College of Engineering & Technology was established by
              St. Thomas Educational Society, Adoor with an aim of providing
              quality higher education at par with international standards.
              The society comprises experienced professionals from education,
              engineering, medicine, and business sectors.
            </p>
          </section>

          {/* NEWS */}
          <section>
            <h2 className="text-2xl font-bold mb-6 text-gray-800 border-l-4 border-accent pl-3">
              News & Events
            </h2>

            <ul className="space-y-3">
              {[
                "13 Mechanical students placed at Brakes India",
                "CSE student placed in Carestack (11 LPA)",
                "Jeevan Raksha 3.0 Blood Donation Camp",
                "Civil Dept FDP on Resilient Infrastructure"
              ].map((item, i) => (
                <li
                  key={i}
                  className="bg-white p-4 rounded-lg shadow hover:bg-accent hover:text-white transition"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* VISION & MISSION */}
          <section className="grid md:grid-cols-2 gap-8">
            
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
              <h3 className="text-xl font-semibold text-accent mb-2">
                Vision
              </h3>
              <p className="text-gray-700">
                To be an Institute of repute recognised for excellence in
                education, innovation and social contribution.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
              <h3 className="text-xl font-semibold text-accent mb-2">
                Mission
              </h3>
              <ul className="list-disc pl-5 text-gray-700 space-y-2">
                <li>Develop and maintain infrastructure</li>
                <li>Encourage lifelong learning</li>
                <li>Promote social outreach programs</li>
              </ul>
            </div>

          </section>

          {/* PRINCIPAL MESSAGE */}
          <section>
            <h2 className="text-2xl font-bold mb-6 text-gray-800 border-l-4 border-accent pl-3">
              Principal’s Message
            </h2>

            <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
              <p className="text-gray-700 leading-relaxed text-justify">
                At St. Thomas College of Engineering & Technology, we are committed
                to creating an inspiring environment for students, researchers, and
                educators. We focus on bridging education with real-world challenges
                through innovation, industry collaboration, and modern technology.
              </p>
            </div>
          </section>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default RTI;