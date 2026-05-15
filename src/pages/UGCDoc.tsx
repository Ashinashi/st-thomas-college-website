import Header from "../components/Header";
import PageBanner from "../components/PageBanner";

const UGCDoc = () => {
  return (
    <div className=" flex flex-col bg-slate-900">
      <Header />
      <PageBanner title="UGCDoc" />
      <div className="flex-grow w-full h-[calc(100vh-80px)]">
        {/* Placeholder PDF. Replace src with your actual UGC Guidelines PDF path */}
        <iframe 
          src="https://www.stthomascollege.ac.in/wp-content/uploads/2026/02/UGC-Undertaking.pdf" 
          title="UGC Guidelines"
          className="w-full h-full border-none"
        />
      </div>
    </div>
  );
};

export default UGCDoc;
