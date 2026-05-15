import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const Syllabus: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Syllabus" />

      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-xl p-8">

          

          <p className="text-gray-700">
            Download syllabus for all departments and courses.
          </p>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Syllabus;