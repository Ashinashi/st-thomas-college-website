import Header from "@/components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "@/components/Footer";

const SAE_IEEE = () => {
  return (
    <div className=" bg-slate-50 flex flex-col pt-10">
      <Header />
      <PageBanner title="SAE – Society of Automotive Engineers" />

      <div className="container mx-auto px-4 md:px-8 py-16 flex-grow max-w-6xl">

        {/* TITLE */}
        

        {/* INTRO */}
        <div className="bg-white p-6 rounded-xl shadow mb-10">
          <p className="text-slate-700 leading-relaxed">
            The SAE (Society of Automotive Engineers) Student Chapter at St. Thomas College 
            of Engineering and Technology is a vibrant platform that empowers students 
            passionate about the automotive and mobility sectors. The chapter encourages 
            technical skills, innovative thinking, and hands-on experience in vehicle design, 
            manufacturing, and automation.
          </p>

          <p className="text-slate-700 leading-relaxed mt-4">
            As part of SAE India, the chapter connects students to a global network of 
            professionals, offering them exposure to the latest trends and developments 
            in automotive engineering. Students participate in workshops, technical talks, 
            design competitions, and national events like SAE BAJA and Supra, where they 
            apply engineering theories in real-world scenarios.
          </p>
        </div>

        {/* OBJECTIVES */}
        <div className="bg-white p-6 rounded-xl shadow mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            Objectives of the SAE Student Chapter
          </h2>

          <ul className="list-disc pl-6 space-y-3 text-slate-700">
            <li>
              <strong>Foster Engineering Excellence:</strong> Develop strong understanding of 
              automotive engineering and bridge theory with industry practice.
            </li>
            <li>
              <strong>Promote Innovation and Research:</strong> Encourage exploration in electric 
              vehicles, alternative energy, and intelligent transport systems.
            </li>
            <li>
              <strong>Skill Development:</strong> Build expertise in design, prototyping, simulation, 
              and manufacturing.
            </li>
            <li>
              <strong>Provide Industry Exposure:</strong> Organize industrial visits, internships, 
              and expert talks.
            </li>
            <li>
              <strong>Encourage Teamwork and Leadership:</strong> Improve collaboration, project 
              management, and leadership skills.
            </li>
            <li>
              <strong>Support Competitions:</strong> Enable participation in SAE BAJA, Supra, and 
              other national/international competitions.
            </li>
          </ul>
        </div>

        {/* IMPACT */}
        <div className="bg-white p-6 rounded-xl shadow mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            About the Chapter
          </h2>

          <p className="text-slate-700 leading-relaxed">
            The SAE Student Chapter at St. Thomas College of Engineering and Technology 
            is committed to nurturing the next generation of automotive engineers. 
            It provides students with opportunities to transform ideas into real-world 
            solutions and prepares them to thrive in a rapidly evolving automotive industry.
          </p>
        </div>

        {/* OFFICE BEARERS */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-semibold mb-4">
            Office Bearers (2024 – 2025)
          </h2>

          <div className="space-y-2 text-slate-700">
            <p><strong>Faculty Co-ordinator:</strong> Dr. Reneesh K Y</p>
            <p><strong>Faculty Co-ordinator:</strong> Dr. S Sarath</p>
            <p>
              <strong>Student Chairman:</strong> Swetha Sankar 
              (3rd Year Agriculture Engineering)
            </p>
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
};

export default SAE_IEEE;