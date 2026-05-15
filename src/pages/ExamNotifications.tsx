import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const ExamNotifications: React.FC = () => {
  return (
    <>
      <Header />
      <PageBanner title="Notifications" />

      <div className="bg-gray-100 py-10 text-center">
        
      </div>

      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-xl p-8 text-center">
          <p>All exam notifications will appear here.</p>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default ExamNotifications;