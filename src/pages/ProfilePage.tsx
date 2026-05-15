import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";
import { User, ArrowLeft, Mail, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

const ProfilePage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { person } = location.state || {};

  if (!person) {
    return (
      <>
        <Header />
        <PageBanner title="Profile Not Found" />
        <div className="py-20 text-center">
          <p className="text-xl text-gray-600 mb-6">We couldn't load the profile information.</p>
          <button 
            onClick={() => navigate(-1)}
            className="px-6 py-2 bg-accent text-white rounded hover:opacity-90 transition"
          >
            Go Back
          </button>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <PageBanner title={person.name} />

      <div className="bg-slate-50 py-16 px-4 min-h-[60vh]">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border p-8 md:p-12">
          
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-primary hover:text-accent font-medium mb-8 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          <div className="flex flex-col md:flex-row gap-10 items-start">
            {/* Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full md:w-1/3 shrink-0 flex justify-center"
            >
              {person.img ? (
                <img 
                  src={person.img} 
                  alt={person.name} 
                  className="w-[250px] h-[300px] object-cover rounded-xl shadow-md border-4 border-white"
                />
              ) : (
                <div className="w-[250px] h-[300px] bg-slate-100 rounded-xl shadow-md border-4 border-white flex items-center justify-center">
                  <User className="w-24 h-24 text-slate-400" />
                </div>
              )}
            </motion.div>

            {/* Details */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full md:w-2/3"
            >
              <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
                {person.name}
              </h1>
              
              <div className="w-16 h-1 bg-accent mb-6 rounded"></div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-primary">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium uppercase tracking-wide">Designation</p>
                    <p className="text-lg font-semibold text-slate-800">{person.role}</p>
                  </div>
                </div>

                {person.exp && person.exp !== "-" && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-primary">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 font-medium uppercase tracking-wide">Experience</p>
                      <p className="text-lg font-semibold text-slate-800">{person.exp}</p>
                    </div>
                  </div>
                )}

                {person.email && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-primary">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 font-medium uppercase tracking-wide">Email Address</p>
                      <a href={`mailto:${person.email}`} className="text-lg font-semibold text-accent hover:underline break-all">
                        {person.email}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-10 p-6 bg-slate-50 rounded-xl border">
                <h3 className="font-semibold text-slate-800 mb-2">About {person.name}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {person.name} serves as the {person.role} at St. Thomas College of Engineering & Technology. 
                  With extensive practical and academic experience, they play a crucial role in shaping the educational journey and success of our institution.
                </p>
              </div>

            </motion.div>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default ProfilePage;
