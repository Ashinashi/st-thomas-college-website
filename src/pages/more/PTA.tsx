import Header from "@/components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "@/components/Footer";

const PTA = () => {
  return (
    <div className=" bg-slate-50 flex flex-col pt-10">
      <Header />
      <PageBanner title="PTA" />
      <div className="container mx-auto px-4 md:px-8 py-20 flex-grow">
        
        {/* TITLE */}
        
        <p className="text-slate-700 mb-6">
          The Parent Teacher’s Association (PTA) at St. Thomas College of Engineering and Technology serves as a collaborative platform that strengthens the partnership between parents and the institution. It plays an important role in supporting academic excellence, student welfare, and institutional development.

The PTA Executive Committee, chaired by the Principal, oversees and coordinates various initiatives aimed at improving facilities, enhancing communication, and creating a supportive environment for students. Through regular interaction and feedback, the committee ensures that the concerns and suggestions of parents are effectively addressed.




Key Focus Areas

◆ Promoting student welfare and overall development
◆ Strengthening parent–teacher communication
◆ Supporting academic and co-curricular activities
◆ Contributing to institutional improvement through constructive suggestions



This section also provides access to official documents related to the PTA Executive Committee for reference and transparency.
        </p>

        {/* PDF 1: PTA Internal Order */}
        <h2 className="text-2xl font-semibold text-navy mb-4">PTA Internal Order</h2>
        <div className="w-full h-[85vh] rounded-xl overflow-hidden border shadow mb-6">
          <iframe
            src="/pdfs/PTA-internal-order.pdf"
            title="PTA Internal Order"
            className="w-full h-full"
          />
        </div>
        <div className="text-center mb-12">
          <a
            href="/pdfs/PTA-internal-order.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary text-white px-6 py-2 rounded-lg font-medium hover:opacity-90 transition"
          >
            Download PDF
          </a>
        </div>

        {/* PDF 2: PTA Meeting Minutes */}
        <h2 className="text-2xl font-semibold text-navy mb-4">PTA Meeting Minutes</h2>
        <div className="w-full h-[85vh] rounded-xl overflow-hidden border shadow mb-6">
          <iframe
            src="/pdfs/PTA-meeting-minutes.pdf"
            title="PTA Meeting Minutes"
            className="w-full h-full"
          />
        </div>
        <div className="text-center">
          <a
            href="/pdfs/PTA-meeting-minutes.pdf"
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

export default PTA;

