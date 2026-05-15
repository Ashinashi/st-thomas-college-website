import Header from "@/components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "@/components/Footer";

const Staff = () => {
  return (
    <div className=" bg-slate-50 flex flex-col pt-10">
      <Header />
      <PageBanner title="Staff" />
      <div className="container mx-auto px-4 md:px-8 py-20 flex-grow">
        
        <p className="text-slate-600 mb-6">
          The staff at St. Thomas College of Engineering and Technology form the backbone of the institution, contributing to its academic excellence, administrative efficiency, and overall development. The college is committed to maintaining a professional, supportive, and growth-oriented work environment that enables staff members to perform their roles effectively.

The institution ensures that all staff-related processes are governed by well-defined policies and guidelines. The HR Policy outlines the rules, responsibilities, and benefits applicable to staff, promoting transparency, discipline, and fairness in all administrative matters.




Key Aspects

◆ Clear guidelines for roles, responsibilities, and professional conduct
◆ Transparent leave, attendance, and service regulations
◆ Support for professional development and career growth
◆ Fair and structured grievance and disciplinary procedures



This page also provides access to important staff resources, including the HR Policy document, to ensure clarity and consistency in institutional practices.
        </p>

        {/* PDF Viewer */}
        <div className="w-full h-[85vh] rounded-xl overflow-hidden border shadow">
          <iframe
            src="/pdfs/HR-policy.pdf"
            title="HR Policy"
            className="w-full h-full"
          />
        </div>

        {/* Download Button */}
        <div className="text-center mt-6">
          <a
            href="/pdfs/HR-policy.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary text-white px-6 py-2 rounded-lg font-medium hover:opacity-90 transition"
          >
            Download PDF
          </a>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Staff;
