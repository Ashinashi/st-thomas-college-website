import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const Organogram: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Organogram" />

      <div className="bg-gray-50 py-10 px-4">
        <div className="max-w-6xl mx-auto bg-white shadow-xl rounded-2xl p-6 md:p-8 text-center">


          {/* DESCRIPTION */}
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto leading-relaxed">
            The new Organogram of our college illustrates the completely updated hierarchical structure
            and functional flow of the institution. It highlights the modern roles and
            relationships between the new Management, Governing Body, Principal,
            Deans, Departments, Administrative Office, and Finance Department.
            This revised framework ensures effective coordination, clear
            communication, and efficient decision-making across all levels of
            the institution, supporting smooth academic and administrative
            operations.
          </p>

          {/* PDF VIEWER */}
          <div className="w-full h-[80vh] rounded-xl overflow-hidden border">
            <iframe
              src="/organogram-new.pdf"
              title="Organogram PDF"
              className="w-full h-full"
            />
          </div>

          {/* OPEN IN NEW TAB */}
          <div className="mt-4">
            <a
              href="/organogram-new.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold underline"
            >
              Open PDF in new tab
            </a>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Organogram;