import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const recruiters = [
  "Zion", "Wipro", "Virtusa", "Tech", "TCS",
  "Tata", "Sutherland", "Poornam", "Pivot"
];

const PlacementCell: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Training & Placement Cell" />

      {/* 🔥 HERO WITH 3 IMAGES */}
      <div className="bg-gray-100 py-12">
        

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">

          {/* IMAGE 1 */}
          <div className="bg-white rounded-2xl shadow-md p-3 group overflow-hidden">
            <img
              src="https://www.stthomascollege.ac.in/wp-content/uploads/2025/07/PLACEMENT-1.jpg"
              alt="Placement 1"
              className="w-full h-[220px] object-contain transition duration-500 group-hover:scale-105"
            />
          </div>

          {/* IMAGE 2 */}
          <div className="bg-white rounded-2xl shadow-md p-3 group overflow-hidden">
            <img
              src="https://www.stthomascollege.ac.in/wp-content/uploads/2025/07/PLACEMENT-2.jpg"
              alt="Placement 2"
              className="w-full h-[220px] object-contain transition duration-500 group-hover:scale-105"
            />
          </div>

          {/* IMAGE 3 */}
          <div className="bg-white rounded-2xl shadow-md p-3 group overflow-hidden">
            <img
              src="https://www.stthomascollege.ac.in/wp-content/uploads/2025/07/PLACEMENT-3.jpg"
              alt="Placement 3"
              className="w-full h-[220px] object-contain transition duration-500 group-hover:scale-105"
            />
          </div>

        </div>
      </div>

      {/* CONTENT */}
      <div className="bg-gray-50 py-12 px-4">
        <div className="max-w-6xl mx-auto space-y-10">

          {/* Campus Placement */}
          

          {/* Recruiters */}
         

          {/* Placement Team */}
          <div className="bg-white p-6 rounded-xl shadow overflow-x-auto">
            <h2 className="text-2xl font-bold mb-4">
              Placement Advisory Committee
            </h2>

            <table className="w-full text-sm border">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 border">Sl. No</th>
                  <th className="p-2 border">Name</th>
                  <th className="p-2 border">Department</th>
                  <th className="p-2 border">Mail ID</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["1","Er. Jose Thomas","Secretary","joseadoor1@gmail.com"],
                  ["2","Dr. Ajit Prabhu","Principal","principal@stthomascollege.ac.in"],
                  ["3","Dr. Vipin Gopan","IQAC Coordinator","vipingopan@stthomascollege.ac.in"],
                  ["4","Dr. Jayaram V","Training & Placement Officer","placement@stthomascollege.ac.in"],
                  ["5","Remya Ashok","Placement","remya@stthomascollege.ac.in"],
                  ["6","Prof. Veena P","CSE-AIML","veena@stthomascollege.ac.in"],
                  ["7","Prof. Betty Mary Jacob","CSE","bettymaryjacob@stthomascollege.ac.in"],
                  ["8","Prof. Juby Paul","CE","juby@stthomascollege.ac.in"],
                  ["9","Prof. Joan Mary Jojo","CE","joan@stthomascollege.ac.in"],
                  ["10","Prof. Joju P John","ME","joju@stthomascollege.ac.in"],
                  ["11","Prof. Vidhu Sankar","ME","vidhusankar@stthomascollege.ac.in"],
                  ["12","Prof. Rini T Jacob","ECE","rinijacob@stthomascollege.ac.in"],
                  ["13","Prof. Abidha Abdul Karim R","ECE","abidha@stthomascollege.ac.in"],
                  ["14","Prof. Sreenath S R","EEE","sreenath@stthomascollege.ac.in"],
                  ["15","Prof. Awin Oommen John","EEE","awin@stthomascollege.ac.in"],
                  ["16","Prof. Selvan P","AE","selvan@stthomascollege.ac.in"],
                  ["17","Prof. Merin Mariam John","Basic Science","merinjohn@stthomascollege.ac.in"],
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    {row.map((cell, j) => (
                      <td key={j} className="p-2 border">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Student Coordinators */}
          <div className="bg-white p-6 rounded-xl shadow overflow-x-auto">
            <h2 className="text-2xl font-bold mb-4">
              Student Coordinators
            </h2>

            <table className="w-full text-sm border">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 border">Sl. No</th>
                  <th className="p-2 border">Name</th>
                  <th className="p-2 border">Department</th>
                  <th className="p-2 border">Batch</th>
                  <th className="p-2 border">Mail ID</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["1","Ms. Ardra S Kumar","ECE","2021-2025","ardrasanthoshkumar03@gmail.com"],
                  ["2","Ms. Megha J","ECE","2022-2026","meghajith1729@gmail.com"],
                  ["3","Mr. Aswin Suresh","EEE","2021-2025","aswinsuresh1708@gmail.com"],
                  ["4","Mr. Gautham Krishna R","EEE","2022-2026","gauthamkrishna738@gmail.com"],
                  ["5","Ms. Adheena Susan Brijee","CSE","2021-2025","adheenasusanbrijee@gmail.com"],
                  ["6","Mr. Ben S George","CSE","2022-2026","bensgeorge04@gmail.com"],
                  ["7","Ms. Shiya Davis","AIML","2021-2025","shiyadavis2001@gmail.com"],
                  ["8","Mr. Aadinath R","AIML","2022-2026","aadinath.r2004@gmail.com"],
                  ["9","Ms. Gurubhaktha S","AE","2021-2025","gurubhakthas11@gmail.com"],
                  ["10","Ms. Parvathy I","AE","2022-2026","parvathyi04042@gmail.com"],
                  ["11","Mr. Nishanth Madhu","ME","2021-2025","nishanthmadhu2002@gmail.com"],
                  ["12","Mr. Alan Prasanth","ME","2022-2026","alanprasanthsam5958@gmail.com"],
                  ["13","Mr. Harsh H","CE","2021-2025","harshharidas6@gmail.com"],
                  ["14","Mr. Hashir Hamsa","CE","2022-2026","hashirhamsa641@gmail.com"],
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    {row.map((cell, j) => (
                      <td key={j} className="p-2 border">{cell}</td>
                    ))}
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

export default PlacementCell;