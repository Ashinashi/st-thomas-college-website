import React from "react";
import Header from "../../../components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "../../../components/Footer";
import { motion } from "framer-motion";
import { Users, ShieldCheck, GraduationCap } from "lucide-react";

const committeeMembers = [
  {
    sl: 1,
    name: "Dr. Ajith Prabhu V",
    position: "Chairman",
    department: "Principal",
  },
  {
    sl: 2,
    name: "Dr. Raneesh K Y",
    position: "Vice Chairman",
    department: "Dean",
  },
  {
    sl: 3,
    name: "Ms. Amrutha B. Nair",
    position: "Convenor",
    department: "Librarian",
  },
  {
    sl: 4,
    name: "Mr. Rahul Gopal",
    position: "Member",
    department: "HOD Incharge – CSE",
  },
  {
    sl: 5,
    name: "Mr. Bejoy Antony",
    position: "Member",
    department: "Associate Professor – ECE",
  },
  {
    sl: 6,
    name: "Ms. Rani M. Kurup",
    position: "Member",
    department: "HOD – BS",
  },
  {
    sl: 7,
    name: "Dr. Manoj Kumar T",
    position: "Member",
    department: "HOD – EEE",
  },
  {
    sl: 8,
    name: "Dr. Suresh P. S",
    position: "Member",
    department: "HOD – CE",
  },
  {
    sl: 9,
    name: "Dr. Vipin Gopan",
    position: "Member",
    department: "Dean",
  },
  {
    sl: 10,
    name: "Ms. Rini T Jacob",
    position: "Member",
    department: "Assistant Professor – ECE",
  },
  {
    sl: 11,
    name: "Dr. Teena Joseph",
    position: "Member",
    department: "HOD – AI & ML",
  },
  {
    sl: 12,
    name: "Mr. Fayaz P M",
    position: "Student Member",
    department: "4th Year AI",
  },
  {
    sl: 13,
    name: "Ms. Archana",
    position: "Student Member",
    department: "3rd Year AE",
  },
];

const LibraryCommittee = () => {
  return (
    <>
      <Header />
      <PageBanner title="Library Committee" />

      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto space-y-12">

          {/* HEADER CARD */}
          <div className="bg-white shadow-xl rounded-2xl p-8 md:p-10 text-center">
            <Users className="mx-auto text-blue-600 mb-4" size={42} />

            <h2 className="text-3xl font-bold text-navy mb-4">
              Library Committee
            </h2>

            <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
              The Library Committee guides the effective functioning,
              development, planning, and administration of library resources,
              services, policies, and academic support activities.
            </p>
          </div>

          {/* HIGHLIGHT CARDS */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <ShieldCheck className="mx-auto text-green-600 mb-3" size={34} />
              <h3 className="font-bold text-lg text-navy">Leadership</h3>
              <p className="text-sm text-gray-600 mt-2">
                Principal and Deans oversee policy decisions.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <Users className="mx-auto text-blue-600 mb-3" size={34} />
              <h3 className="font-bold text-lg text-navy">Faculty Members</h3>
              <p className="text-sm text-gray-600 mt-2">
                Department representatives support coordination.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <GraduationCap
                className="mx-auto text-orange-500 mb-3"
                size={34}
              />
              <h3 className="font-bold text-lg text-navy">Student Members</h3>
              <p className="text-sm text-gray-600 mt-2">
                Students help improve user experience and feedback.
              </p>
            </div>
          </div>

          {/* TABLE */}
          <div className="bg-white shadow-xl rounded-2xl p-8 overflow-x-auto">
            <h2 className="text-3xl font-bold text-navy mb-8 text-center">
              Committee Members
            </h2>

            <table className="w-full min-w-[850px] border-collapse">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="p-4 text-left">Sl No.</th>
                  <th className="p-4 text-left">Name</th>
                  <th className="p-4 text-left">Position</th>
                  <th className="p-4 text-left">Department</th>
                </tr>
              </thead>

              <tbody>
                {committeeMembers.map((member, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="p-4 font-medium">{member.sl}</td>
                    <td className="p-4 font-semibold text-navy">
                      {member.name}
                    </td>
                    <td className="p-4">{member.position}</td>
                    <td className="p-4">{member.department}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default LibraryCommittee;