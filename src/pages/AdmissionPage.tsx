import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CheckCircle2, FileText, UserCheck, GraduationCap, ArrowRight, Facebook, Instagram, Globe } from "lucide-react";
import { Link } from "react-router-dom";

const AdmissionPage = () => {
  const steps = [
    {
      title: "Submit Application",
      description: "Fill out the online application form with your personal and academic details.",
      icon: <FileText className="w-8 h-8 text-navy" />
    },
    {
      title: "Document Verification",
      description: "Upload necessary documents including mark lists, transfer certificate, and ID proof.",
      icon: <CheckCircle2 className="w-8 h-8 text-navy" />
    },
    {
      title: "Counseling & Interview",
      description: "Attend the counseling session scheduled by the admission committee.",
      icon: <UserCheck className="w-8 h-8 text-navy" />
    },
    {
      title: "Enrollment",
      description: "Pay the required fee to confirm your admission and complete the enrollment.",
      icon: <GraduationCap className="w-8 h-8 text-navy" />
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />

      {/* HELPLINE BLOCK */}
      <div className="bg-white py-3 px-4 shadow-sm flex flex-col md:flex-row items-center justify-center gap-4 text-sm font-semibold border-b border-gray-200">
        <div className="bg-[#1a4a7b] text-white px-5 py-2 rounded shadow shrink-0">
          HELP LINE NO
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 text-gray-800">
          <span className="font-bold text-base">+91 91889 52771 | +91 91889 52772 | +91 91889 52773</span>
          <span className="hidden md:block text-gray-300">|</span>
          <a href="https://www.stthomascollege.ac.in" target="_blank" rel="noreferrer" className="flex items-center gap-1 text-slate-600 hover:text-blue-600">
            <Globe className="w-4 h-4 text-sky-400" /> www.stthomascollege.ac.in
          </a>
          <a href="https://www.instagram.com/st.thomascollegechengannur/" target="_blank" rel="noreferrer" className="flex items-center gap-1 text-slate-600 hover:text-blue-600 ml-2">
            <Facebook className="w-4 h-4 text-sky-500 fill-current border-none" />
            <Instagram className="w-4 h-4 text-pink-500" /> st.thomascollege
          </a>
        </div>
      </div>
      
      {/* Hero Section */}
      <section className="relative w-full h-[40vh] md:h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-navy/80 z-10"></div>
        <img 
          src="https://www.stthomascollege.ac.in/wp-content/uploads/2025/09/DSC04277.jpg" 
          alt="Admissions Background" 
          className="absolute inset-0 w-full h-full object-cover grayscale opacity-60"
        />
        <div className="relative z-20 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-extrabold text-white font-heading mb-4"
          >
            Admissions 2026
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-white/90 font-medium max-w-2xl mx-auto"
          >
            Shape your future with world-class education, advanced facilities, and a thriving campus ecosystem.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 w-full container mx-auto px-4 md:px-8 flex-grow">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          
          {/* Left Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-10"
          >
            <div>
              <h2 className="text-3xl font-bold text-navy mb-6 font-heading border-b-2 border-red-500 pb-2 inline-block">Eligibility Criteria</h2>
              <ul className="space-y-4 text-slate-700">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
                  <span>Candidates must have passed 10+2 (Higher Secondary) with Mathematics, Physics, and Chemistry.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
                  <span>Minimum of 50% aggregate marks in the qualifying examination.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
                  <span>Valid score in KEAM / NRI / Management quota selection process.</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-navy mb-6 font-heading border-b-2 border-red-500 pb-2 inline-block">Admission Process</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {steps.map((step, index) => (
                  <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <div className="w-14 h-14 rounded-full bg-slate-50 flex items-center justify-center mb-4 border border-slate-100">
                      {step.icon}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      Step {index + 1}: <br/>
                      <span className="text-navy">{step.title}</span>
                    </h3>
                    <p className="text-slate-600 text-sm">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white rounded-3xl shadow-xl p-8 md:p-10 border border-slate-100 sticky top-32"
          >
            <h3 className="text-2xl font-bold text-navy mb-2 font-heading">Ready to Apply?</h3>
            <p className="text-slate-600 mb-8 max-w-sm">
              Our admission officers are standing by to help you through the process. Start your application today.
            </p>

            <div className="flex flex-col gap-4">
              <Link 
                to="/contact" 
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 hover:gap-4 hover:-translate-y-1"
              >
                Apply Now <ArrowRight className="w-5 h-5" />
              </Link>
              
              <Link 
                to="/academics/programmes" 
                className="w-full bg-slate-100 hover:bg-slate-200 text-navy font-bold py-4 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 text-center"
              >
                View Btech Programmes
              </Link>
            </div>

            <div className="mt-10 pt-8 border-t border-slate-100 text-center">
              <p className="text-sm text-slate-500 mb-2">Need assistance?</p>
              <p className="font-bold text-base text-slate-800">Call: +91-9188952771, +91-9188952772, +91-9188952773</p>
              <p className="text-sm text-slate-500">admissions@stthomascollege.ac.in</p>
            </div>
          </motion.div>

        </div>

        {/* 4 Action Buttons Section */}
        <div className="mt-20 pt-16 border-t border-slate-200 w-full">
          <h2 className="text-3xl font-bold text-navy mb-10 font-heading text-center">Important Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link 
              to="/admission/process-policy" 
              className="bg-white border hover:border-red-500 border-slate-200 shadow-sm hover:shadow-lg rounded-2xl p-6 flex flex-col items-center text-center justify-center gap-3 transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-blue-50 text-navy flex items-center justify-center group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <span className="font-bold text-slate-800 group-hover:text-red-600 transition-colors">Admission Process & Policy</span>
            </Link>

            <Link 
              to="/admission/fee-structure" 
              className="bg-white border hover:border-red-500 border-slate-200 shadow-sm hover:shadow-lg rounded-2xl p-6 flex flex-col items-center text-center justify-center gap-3 transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-blue-50 text-navy flex items-center justify-center group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <span className="font-bold text-slate-800 group-hover:text-red-600 transition-colors">Fee Structure</span>
            </Link>

            <Link 
              to="/admission/fee-refund-policy" 
              className="bg-white border hover:border-red-500 border-slate-200 shadow-sm hover:shadow-lg rounded-2xl p-6 flex flex-col items-center text-center justify-center gap-3 transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-blue-50 text-navy flex items-center justify-center group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <span className="font-bold text-slate-800 group-hover:text-red-600 transition-colors">Fee Refund Policy</span>
            </Link>

            <Link 
              to="/admission/prospectus" 
              className="bg-white border hover:border-red-500 border-slate-200 shadow-sm hover:shadow-lg rounded-2xl p-6 flex flex-col items-center text-center justify-center gap-3 transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-blue-50 text-navy flex items-center justify-center group-hover:scale-110 transition-transform">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="font-bold text-slate-800 group-hover:text-red-600 transition-colors">Prospectus</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AdmissionPage;