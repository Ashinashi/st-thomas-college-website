import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const advisoryMembers = [
  "Dr. Unnikrishnan Nair, Distinguished Scientist and Former Director VSSC/ISRO",
  "Dr. Tessy Thomas, Distinguished Scientist and Former Director General - Aeronautical Systems/DRDO",
  "Dr. Seshadri Sekhar, Director, IIT Palakkad",
  "Dr. Prasad Krishna, Director, NIT Calicut",
  "Dr. Byju G, Director, ICAR-CTCRI, Trivandrum",
  "Dr. Suresh Das, Distinguished Scientist and Former Director, CSIR-NIIST and Former Principal Secretary to Government of Kerala, Science & Technology Department",
  "Prof. K.S. Chandrasekar, Sr. Professor, IMK, University of Kerala & Vice Chancellor, Cluster University, Jammu & Kashmir, Srinagar",
  "Dr. Saji Gopinath, Professor, IIM Kozhikode and Former Vice Chancellor, Digital University Kerala",
  "Prof. K V Jayakumar, Distinguished Professor, IIT Dharwad",
  "Prof. P.O.J. Lebba, Former Principal, TKM College of Engineering, Kollam",
  "Dr. Chandrabhas Narayana, Director, RGCB, Govt. of India, Trivandrum",
  "Prof. Babu Alappat, Professor, Civil Engineering Department, IIT Delhi",
  "Sri. Dinesh Thampi, Vice President & TCS Kerala Head",
  "Dr. Sheela S., Former Principal, College of Engineering, Trivandrum",
  "Dr. Selvaraju N., Associate Professor, Dept. of Chemical Engineering, IIT Guwahati",
  "Dr. Leena Mary, Adjunct Professor, IIIT Kottayam & Former Principal, Government Engineering College, Kozhikode",
  "Dr. Vinod V., Professor & HOD, Mechanical Engineering Dept., NSS College of Engineering, Palakkad & Dean, Faculty of Engineering, University of Calicut",
];

const AdvisoryBoard: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Advisory Board" />

      <div className="bg-gray-50 py-12 px-4 ">
        <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-6 md:p-10">

          {/* TITLE */}
          

          {/* SUBTITLE */}
          <p className="text-center text-gray-600 mb-6">
            Advisory Board of the College
          </p>

          {/* CHAIRMAN */}
          <div className="bg-primary/10 text-primary font-semibold text-center py-3 px-4 rounded-lg mb-8">
            Chairman of the Advisory Board – Er. Jose Thomas, Chairman, Governing Body, STC
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full border text-sm md:text-base">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 border w-20">Sl. No</th>
                  <th className="p-3 border text-left">Name</th>
                </tr>
              </thead>

              <tbody>
                {advisoryMembers.map((member, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-50 transition"
                  >
                    <td className="p-3 border text-center font-medium">
                      {index + 1}
                    </td>
                    <td className="p-3 border">{member}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default AdvisoryBoard;