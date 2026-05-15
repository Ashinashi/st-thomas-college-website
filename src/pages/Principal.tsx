import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const Principal: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Our Principal" />

      <div className="bg-gradient-to-b from-gray-50 to-white">

        {/* CONTENT */}
        <div className="max-w-7xl mx-auto px-4 py-12">

          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 grid md:grid-cols-3 gap-10 items-center hover:shadow-2xl transition duration-300">

            {/* IMAGE */}
            <div className="flex flex-col items-center justify-center">
              <img
                src="/images/IMG_1289 (1).jpg"
                alt="Dr. Ajit Prabhu V."
                className="rounded-xl shadow-lg w-[380px] md:w-[500px] lg:w-[560px] h-auto object-cover transition-transform duration-500 hover:scale-105 mx-auto"
              />

              <h2 className="mt-5 text-2xl font-semibold text-gray-800 text-center">
                Dr. Ajit Prabhu V.
              </h2>

              <p className="text-sm text-gray-500 text-center">
                Director & Principal
              </p>
            </div>

            {/* TEXT */}
            <div className="md:col-span-2 text-gray-700 leading-relaxed text-justify space-y-4">

              <p>
                Dr. Ajit Prabhu V. is a distinguished polymath in the fields of
                science, technology, and higher education. With a career
                spanning over 35 years of excellence, he has seamlessly bridged
                the gap between complex industrial research and transformative
                academic leadership.
              </p>

              <p>
                As a former Chief Scientist (Grade ‘G’) at the Kerala State
                Council for Science, Technology and Environment (KSCSTE),
                Dr. Prabhu has been a cornerstone of the state’s scientific and
                socio-economic advancement.
              </p>

              <p>
                His professional journey is anchored by a foundational tenure at
                the Indian Space Research Organisation (ISRO), where he
                contributed to the design and development of control systems for
                the PSLV, GSLV, and INSAT series.
              </p>

              <p>
                A dedicated academician, Dr. Prabhu possesses over 25 years of
                teaching experience and has guided 12 PhD scholars. He has also
                authored and co-authored several books and research works.
              </p>

              <p>
                Dr. Prabhu represents a rare amalgamation of technical mastery
                and executive acumen, fostering an ecosystem where academic
                theory meets real-world innovation.
              </p>

              {/* QUOTE SECTION */}
              <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg shadow-sm hover:shadow-md transition duration-300">
                <p className="text-lg italic text-gray-800 font-medium leading-relaxed">
                  “Integrating scientific rigor with administrative excellence
                  to engineer a better tomorrow.”
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Principal;