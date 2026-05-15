import Header from "@/components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "@/components/Footer";

const Career = () => {
  return (
    <div className=" bg-slate-50 flex flex-col pt-10">
      <Header />
      <PageBanner title="Career@STC" />
      <div className="container mx-auto px-4 md:px-8 py-20 flex-grow">
        
        {/* TITLE */}
        
        <p className="text-slate-700 mb-6">
         At St. Thomas College of Engineering and Technology, we are committed to building a dynamic academic community driven by excellence, innovation, and integrity. Career@STC offers passionate educators and professionals an opportunity to be part of an institution that values knowledge, growth, and meaningful impact.

We welcome applications from dedicated individuals who aspire to contribute to teaching, research, and institutional development while shaping the future of students.




Why Join Us

◆ Supportive and collaborative academic environment
◆ Opportunities for research, innovation, and consultancy
◆ Access to modern infrastructure and facilities
◆ Continuous professional development and growth
◆ Commitment to academic excellence and ethical values



How to Apply

Interested candidates can apply through the Faculty Application Form or send their updated resume to:
📩 career@stthomascollege.ac.in
        </p>

        {/* PDF Viewer */}
        <div className="w-full h-[85vh] rounded-xl overflow-hidden border shadow">
          <iframe
            src="/pdfs/tyfyfyfffyf.pdf"
            title="Career Policy Document"
            className="w-full h-full"
          />
        </div>

        {/* Download Button */}
        <div className="text-center mt-6">
          <a
            href="/pdfs/tyfyfyfffyf.pdf"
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

export default Career;
