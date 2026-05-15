import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const GoverningBody: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Governing Body" />

      <div className="bg-gray-50 py-12 px-4 ">
        <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-6 md:p-10">

          {/* TITLE */}
          

          {/* DESCRIPTION */}
          <p className="text-gray-700 leading-relaxed text-justify mb-10">
            The Governing Body is the apex statutory body responsible for policy formulation, 
            long-term planning, and overall governance of St. Thomas College of Engineering & Technology 
            under the Autonomous framework. The BoG ensures that academic, administrative, 
            and financial decisions of the institution align with the standards prescribed by the State 
            Government, UGC, the Affiliating University, and relevant regulatory councils. The Board plays 
            a crucial role in strengthening institutional autonomy, promoting academic excellence, 
            enhancing quality assurance processes, and driving continuous improvement across all academic programmes.
          </p>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full border text-sm md:text-base">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 border">Category</th>
                  <th className="p-3 border">Members</th>
                  <th className="p-3 border">Position</th>
                </tr>
              </thead>

              <tbody>

                {/* MANAGEMENT */}
                <tr>
                  <td className="p-3 border font-semibold" rowSpan={5}>
                    Management (5 Members)
                  </td>
                  <td className="p-3 border">
                    Er. Jose P Thomas (Secretary, St. Thomas Educational Society)
                  </td>
                  <td className="p-3 border">Chairman</td>
                </tr>
                <tr>
                  <td className="p-3 border">
                    Mr. Jacob Thomas (Treasurer, St. Thomas Educational Society)
                  </td>
                  <td className="p-3 border">Member</td>
                </tr>
                <tr>
                  <td className="p-3 border">
                    Dr. Judy Babu Thomas (President, St. Thomas Educational Society)
                  </td>
                  <td className="p-3 border">Member</td>
                </tr>
                <tr>
                  <td className="p-3 border">
                    Er. Rijo Thomas Jose (Member, St. Thomas Educational Society)
                  </td>
                  <td className="p-3 border">Member</td>
                </tr>
                <tr>
                  <td className="p-3 border">
                    Mrs. Reena Jose (Member, St. Thomas Educational Society)
                  </td>
                  <td className="p-3 border">Member</td>
                </tr>

                {/* TEACHERS */}
                <tr>
                  <td className="p-3 border font-semibold" rowSpan={2}>
                    Teachers of the College (2 Members)
                  </td>
                  <td className="p-3 border">
                    Dr. Manjith Kumar B (Dean - Academics)
                  </td>
                  <td className="p-3 border">Member</td>
                </tr>
                <tr>
                  <td className="p-3 border">
                    Dr. Vipin Gopan (Professor, Mechanical Engineering)
                  </td>
                  <td className="p-3 border">Member</td>
                </tr>

                {/* ADMIN STAFF */}
                <tr>
                  <td className="p-3 border font-semibold">
                    Administrative Staff (1 Member)
                  </td>
                  <td className="p-3 border">
                    Mr. Unni Pillai A.M (Administrative Officer)
                  </td>
                  <td className="p-3 border">Member</td>
                </tr>

                {/* EDUCATIONIST */}
                <tr>
                  <td className="p-3 border font-semibold">
                    Educationist / Industrialist (1 Member)
                  </td>
                  <td className="p-3 border">
                    Dr. Shajan Kuriakose (Former Principal & HOD)
                  </td>
                  <td className="p-3 border">Member</td>
                </tr>

                {/* STATE GOVT */}
                <tr>
                  <td className="p-3 border font-semibold">
                    State Government Nominee
                  </td>
                  <td className="p-3 border">Nomination Awaited</td>
                  <td className="p-3 border">Member</td>
                </tr>

                {/* UNIVERSITY */}
                <tr>
                  <td className="p-3 border font-semibold">
                    University Nominee
                  </td>
                  <td className="p-3 border">Nomination Awaited</td>
                  <td className="p-3 border">Member</td>
                </tr>

                {/* PRINCIPAL */}
                <tr>
                  <td className="p-3 border font-semibold">
                    Principal of College
                  </td>
                  <td className="p-3 border">
                    Dr. Ajit Prabhu V (Director & Principal)
                  </td>
                  <td className="p-3 border">Member Secretary</td>
                </tr>

              </tbody>
            </table>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default GoverningBody;