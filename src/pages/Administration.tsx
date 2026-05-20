import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { User } from "lucide-react";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
};

const cardHover = {
  whileHover: { y: -8, scale: 1.02 }
};

const Administration: React.FC = () => {

const people = [
  {
    section: "Principal",
    data: [
      {
        name: "Dr. Ajit Prabhu V.",
        role: "Director & Principal",
        qualification: "",
        exp: "35 years of R&D and Teaching",
        email: "principal@stthomascollege.ac.in",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/dr-ajit-prabhu.jpg"
      }
    ]
  },

  {
    section: "Deans",
    data: [
      {
        name: "Dr. Manjith Kumar B",
        role: "Dean (Academics)",
        qualification: "Ph.D.",
        exp: "33 years",
        email: "deanacademics@stthomascollege.ac.in",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/09/Dr.-Manjith-B.jpg"
      },
      {
        name: "Dr. S. Sarath",
        role: "Dean (Students Development)",
        qualification: "PhD",
        exp: "12 years",
        email: "s.sarath@stthomascollege.ac.in",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/12/sharath-s.jpg"
      }
    ]
  },

  {
    section: "IQAC Coordinator",
    data: [
      {
        name: "Dr. Bibin Vincent",
        role: "Professor",
        qualification: "PhD",
        exp: "15 years",
        email: "bibinvincent@stthomascollege.ac.in",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/03/0W6A0986_cropped_processed_by_imagy.jpg"
      }
    ]
  },

  {
    section: "R & D Coordinator",
    data: [
      {
        name: "Dr. Renisha P Salim",
        role: "Professor",
        qualification: "PhD",
        exp: "18 years",
        email: "renisha.s@stthomascollege.ac.in",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/07/Renisha.jpg"
      }
    ]
  },

  {
    section: "KTU Exam Controller",
    data: [
      {
        name: "Prof. Rathish Ravindran",
        role: "Assistant Professor",
        qualification: "M.Tech",
        exp: "13 years",
        email: "rathish@stthomascollege.ac.in",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/01/rathish.jpg"
      }
    ]
  },

  {
    section: "HODs",
    data: [
      {
        name: "Dr. Suresh P.S.",
        role: "Professor & HOD",
        qualification: "Ph.D",
        exp: "32 years",
        email: "drsureshps@stthomascollege.ac.in",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/faculty-1.jpg"
      },
      {
        name: "Dr. Bibin Vincent",
        role: "Professor & HOD",
        qualification: "Ph.D",
        exp: "15 years",
        email: "bibinvincent@stthomascollege.ac.in",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2026/03/0W6A0986_cropped_processed_by_imagy.jpg"
      },
      {
        name: "Dr. Manoj Kumar T",
        role: "Professor & HOD",
        qualification: "PhD",
        exp: "21 years",
        email: "manojkumar@stthomascollege.ac.in",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/manoj.jpg"
      },
      {
        name: "Dr. Tintu Mary John",
        role: "Professor and HOD",
        qualification: "Ph.D",
        exp: "13 years",
        email: "tintumary@stthomascollege.ac.in",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/01/dr-tintu-mary-john.jpg"
      },
      {
        name: "Dr. S. Sarath",
        role: "Professor & HOD",
        qualification: "PhD",
        exp: "12 years",
        email: "s.sarath@stthomascollege.ac.in",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/12/sharath-s.jpg"
      },
      {
        name: "Dr. Teena Joseph",
        role: "Professor and HOD",
        qualification: "PhD",
        exp: "17 years",
        email: "drteenajo@stthomascollege.ac.in",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/teena.jpg"
      },
      {
        name: "Dr. Aiswarya L",
        role: "Professor & HOD",
        qualification: "Ph.D",
        exp: "2 years",
        email: "draiswaryal@stthomascollege.ac.in",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2025/07/Aishwarya-L.jpg"
      },
      {
        name: "Prof. Rani M Kurup",
        role: "Professor & HOD",
        qualification: "MSc., BEd",
        exp: "18 years",
        email: "Ranimanoj691@stthomascollege.ac.in",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/ranimiss.jpg"
      }
    ]
  },

  {
    section: "Administrative Office",
    data: [
      {
        name: "Mr. Unni Pillai A.M",
        role: "Administrative Officer",
        qualification: "",
        exp: "23 yrs",
        email: "administrator@stthomascollege.ac.in",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/mr-unni-pillai-a-m.jpg"
      },
      {
        name: "Mr. Abey A. Mathew",
        role: "Accountant",
        qualification: "",
        exp: "",
        email: "",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/AbeyAMathew.jpg"
      },
      {
        name: "Mr. Praveen P Mathew",
        role: "PRO",
        qualification: "",
        exp: "",
        email: "",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/praveen-p-mathew-pro.jpg"
      },
      {
        name: "Mr. Sibu George Varghese",
        role: "HR Assistant",
        qualification: "",
        exp: "",
        email: "",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/mr-sibu-george-varghese.jpg"
      },
      {
        name: "Mr. Vinoy Varghese",
        role: "Junior Accountant",
        qualification: "",
        exp: "",
        email: "",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/vinoy.jpg"
      },
      {
        name: "Mrs. Syamala Kumari.B",
        role: "Receptionist",
        qualification: "",
        exp: "",
        email: "",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/LS20241031103557.jpg"
      },
      {
        name: "Ms. Gisha Elizabeth George",
        role: "Office Clerk",
        qualification: "",
        exp: "",
        email: "",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/ms-gisha-elizabeth-george.jpg"
      },
      {
        name: "Mr. Baby Jacob",
        role: "Office Assistant (Main Block)",
        qualification: "",
        exp: "",
        email: "",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/babyJacob.jpg"
      },
      {
        name: "Mr. Jomon",
        role: "Admission Co-Ordinator",
        qualification: "",
        exp: "",
        email: "",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/jomon.jpg"
      },
      {
        name: "Mr. Ramanan C K",
        role: "Office Assistant (ME/CE Block)",
        qualification: "",
        exp: "",
        email: "",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/06/mr-ramanan-c-k.jpg"
      },
      {
        name: "Mr. Mohanan P.P",
        role: "Office Assistant (CSE Block)",
        qualification: "",
        exp: "",
        email: "",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/mohananpp.jpg"
      },
      {
        name: "Ms. Divya V",
        role: "Office Assistant",
        qualification: "",
        exp: "",
        email: "",
        img: "https://www.stthomascollege.ac.in/wp-content/uploads/2024/11/divyav.jpg"
      }
    ]
  }
];

  return (
    <>
      <Header />
      <PageBanner title="Administration" />

      <div className="bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
        <div className="max-w-7xl mx-auto">

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800"
          >
            Administration
          </motion.h1>

          {people.map((section, idx) => (
            <div key={idx} className="mb-16">

              <h2 className="text-2xl font-semibold text-accent mb-6 border-l-4 border-accent pl-3">
                {section.section}
              </h2>

              <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

                {section.data.map((person, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    {...cardHover}
                    className="group bg-white rounded-2xl shadow-lg p-5 text-center transition-all duration-300 hover:shadow-2xl relative overflow-hidden"
                  >

                    {/* IMAGE OR PLACEHOLDER */}
                    <div className="mb-4 flex justify-center">
                      {person.img ? (
                       <img
  src={person.img}
  alt={person.name}
  className="w-full h-[220px] object-contain bg-gradient-to-b from-gray-50 to-gray-100 p-3 rounded-xl transition-all duration-500 group-hover:scale-105"
/>
                      ) : (
                        <div className="w-[160px] h-[180px] flex items-center justify-center bg-gray-200 rounded-xl">
                          <User className="w-12 h-12 text-gray-500" />
                        </div>
                      )}
                    </div>

                    <h3 className="font-semibold text-lg text-gray-800 group-hover:text-accent">
                      {person.name}
                    </h3>

                    <p className="text-sm text-gray-500">{person.role}</p>

                    <p className="text-xs text-gray-400 mt-1">
                      Experience: {person.exp}
                    </p>

                    <p className="text-xs text-blue-600 mt-2 break-all">
                      {person.email}
                    </p>

                    <Link 
                      to={`/profile/${person.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                      state={{ person }}
                    >
                      <button className="mt-4 text-sm font-semibold text-white bg-accent px-4 py-2 rounded-md hover:bg-accent/90 transition w-full">
                        View Profile
                      </button>
                    </Link>

                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-blue-100/30 to-purple-100/30"></div>

                  </motion.div>
                ))}

              </div>
            </div>
          ))}

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Administration;