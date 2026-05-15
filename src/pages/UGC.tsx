import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const UGC: React.FC = () => {
  const ugcLinks = [
    { title: "Prospectus (including fee structure for various Programs)", link: "/ugc-info/prospectus" },
    { title: "Details of Student’s Grievance Redressal Committee", link: "/ugc-info/grievance" },
    { title: "Admission Process and Guidelines", link: "/admission" },
    { title: "Fee Refund Policy", link: "/ugc-info/fee-refund" },
    { title: "Internal Complaint Committee", link: "/ugc-info/icc" },
    { title: "Anti–Sexual Harassment Committee", link: "/ugc-info/anti-sexual-harassment" },
    { title: "Anti-Ragging Cell", link: "/ugc-info/anti-ragging" },
    { title: "RTI Details of CPIO & Appellate Authority", link: "/about/rti" },
    { title: "Library", link: "/facilities/library" },
    { title: "Sports Facilities", link: "/facilities/sports" },
    { title: "NCC/NSS Details", link: "/more/nss" },
    { title: "Health Facilities", link: "/facilities/health" },
    { title: "Alumni Association with Details", link: "/more/alumni" },
    { title: "Circulars and Notices", link: "/ugc-info/circulars" },
    { title: "Announcements", link: "/ugc-info/announcements" },
    { title: "News, Recent Events & Achievements", link: "/ugc-info/news" },
    { title: "Job Openings", link: "/more/career" },
    { title: "Reservation Roster", link: "/ugc-info/reservation-roster" },
    { title: "Study in India Programme Status", link: "/ugc-info/study-in-india" },
    { title: "Admission for International Students", link: "/facilities/international" },
    { title: "Picture Gallery", link: "/facilities/gallery" },
    { title: "Contact Details & Location Map", link: "/contact" },
    { title: "Telephone Directory", link: "/ugc-info/directory" },
  ];

  return (
    <>
      <Header />
      <PageBanner title="Compliance of UGC Guidelines" />

      {/* HEADER */}
      <div className="bg-gray-100 py-12 text-center">
        
        <p className="text-gray-600 mt-3 text-lg">
          Public Self Disclosure & Institutional Transparency
        </p>
      </div>

      {/* CONTENT */}
      <div className="bg-gray-50  py-12 px-4">
        <div className="max-w-6xl mx-auto">

          {/* INTRO */}
          <div className="bg-white shadow-lg rounded-xl p-8 mb-8">
            <p className="text-gray-700 text-lg leading-relaxed text-justify">
              St. Thomas College of Engineering & Technology ensures full compliance
              with the guidelines issued by the University Grants Commission (UGC).
              The following documents and information are provided as part of public
              self-disclosure to maintain transparency and quality in academic and
              administrative processes.
            </p>
          </div>

          {/* LINKS LIST */}
          <div className="space-y-4">
            {ugcLinks.map((item, index) => (
              <Link
                key={index}
                to={item.link}
                className="block bg-white p-5 rounded-xl shadow-md 
                           text-lg font-medium text-gray-800
                           hover:bg-blue-600 hover:text-white
                           transition duration-300 transform hover:scale-[1.02]"
              >
                ⬤ {item.title}
              </Link>
            ))}
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default UGC;