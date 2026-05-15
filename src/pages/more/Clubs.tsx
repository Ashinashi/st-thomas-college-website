import Header from "@/components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "@/components/Footer";

const Clubs = () => {
  return (
    <div className=" bg-slate-50 flex flex-col pt-10">
      <Header />
      <PageBanner title="Clubs" />
      <div className="container mx-auto px-4 md:px-8 py-20 flex-grow">
        
        <p className="text-slate-600">Content for Clubs will be updated soon.</p>
      </div>
      <Footer />
    </div>
  );
};

export default Clubs;
