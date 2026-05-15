import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const CollegeCouncil: React.FC = () => {
  const members = [
    {
      name: "Er. Jose Thomas",
      role: "Patron, Secretary-STC",
      email: "info@stcet.net",
      phone: "9447041216",
    },
    {
      name: "Dr. Ajit Prabhu V",
      role: "Chairman - Principal",
      email: "principal@stthomascollege.ac.in",
      phone: "9446848086",
    },
    {
      name: "Dr. Vipin Gopan",
      role: "Secretary - IQAC Coordinator, Professor-ME",
      email: "vipingopan@stthomascollege.ac.in",
      phone: "8891710248",
    },
    {
      name: "Dr. Suresh",
      role: "Member - HOD- CE",
      email: "drsureshps@stthomascollege.ac.in",
      phone: "9400333197",
    },
    {
      name: "Prof. S. Sarath",
      role: "Member - HOD- ME",
      email: "s.sarath@stthomascollege.ac.in",
      phone: "9746550371",
    },
    {
      name: "Dr. Manoj Kumar",
      role: "Member - HOD- EEE",
      email: "manojkumar@stthomascollege.ac.in",
      phone: "7907623323",
    },
    {
      name: "Prof. Bejoy Antony",
      role: "Member - HOD (i/c) - EC",
      email: "bejoy@stthomascollege.ac.in",
      phone: "9037950568",
    },
    {
      name: "Prof. Rahul Gopal",
      role: "Member – HOD (i/c) – CSE",
      email: "rahulg@stthomascollege.ac.in",
      phone: "9447992491",
    },
    {
      name: "Dr. Raneesh K.Y",
      role: "Member - HOD- AE",
      email: "drraneesh@stthomascollege.ac.in",
      phone: "9447924608",
    },
    {
      name: "Dr. Teena Joseph",
      role: "Member - HOD- AI",
      email: "teenajoseph@stthomascollege.ac.in",
      phone: "9497530357",
    },
    {
      name: "Prof. Rani M Kurup",
      role: "Member - HOD- Basic Science",
      email: "ranimanoj691@stthomascollege.ac.in",
      phone: "9447087066",
    },
    {
      name: "Prof. Rathish Ravindran",
      role: "Member – Exam Cell Superintendent",
      email: "examcellstcet@stthomascollege.ac.in",
      phone: "9947992332",
    },
    {
      name: "Mr. Unnipillai",
      role: "Member - Administrative Officer",
      email: "info@stcet.net",
      phone: "9388896108",
    },
    {
      name: "Dr. Jayaram V",
      role: "Member - Placement Officer",
      email: "placement@stthomascollege.ac.in",
      phone: "9809816191",
    },
  ];

  return (
    <>
      <Header />
      <PageBanner title="College Council" />

      {/* HEADER */}
      <div className="bg-gray-100 py-12 text-center">
        
        <p className="text-lg text-gray-600 mt-3">
          Academic Year 2023 - 2024
        </p>
      </div>

      {/* CONTENT */}
      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-7xl mx-auto bg-white shadow-xl rounded-2xl p-8">

          {/* DESCRIPTION */}
          <p className="text-lg text-gray-700 leading-relaxed mb-8 text-justify">
            The College Council shall consist of the Principal, Heads of Departments,
            and elected members from the teaching staff. The Principal serves as the
            ex-officio President of the Council. A Secretary is appointed from among
            the members for a term of one year and is eligible for re-election.
          </p>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-lg">
              
              <thead>
                <tr className="bg-accent text-white text-left">
                  <th className="p-4">Name</th>
                  <th className="p-4">Position / Designation</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Phone</th>
                </tr>
              </thead>

              <tbody>
                {members.map((m, index) => (
                  <tr
                    key={index}
                    className="border-b hover:bg-gray-100 transition"
                  >
                    <td className="p-4 font-semibold">{m.name}</td>
                    <td className="p-4">{m.role}</td>
                    <td className="p-4 text-blue-600">{m.email}</td>
                    <td className="p-4">{m.phone}</td>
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

export default CollegeCouncil;