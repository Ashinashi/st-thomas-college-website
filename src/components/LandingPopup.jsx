import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const LandingPopup = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
        >
          {/* FULL SCREEN BLUR + DARK OVERLAY */}
          <div
            className="fixed inset-0 w-screen h-screen bg-black/80 backdrop-blur-xl"
            style={{
              WebkitBackdropFilter: "blur(18px)",
              backdropFilter: "blur(18px)",
            }}
          ></div>

          {/* POPUP */}
          <motion.div
            initial={{ scale: 0.8, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="relative z-10 w-full max-w-xl md:max-w-2xl lg:max-w-3xl rounded-3xl overflow-hidden shadow-2xl border border-white/20 bg-white/10"
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={closePopup}
              className="absolute top-3 right-3 z-20 bg-white/90 rounded-full p-2 shadow hover:bg-red-600 hover:text-white transition"
            >
              <X size={18} />
            </button>

            {/* IMAGE */}
            <img
              src="/notice.jpg"
              alt="Admission Notice"
              className="w-full h-auto max-h-[75vh] object-cover"
            />

            {/* BOTTOM SECTION */}
            <div className="p-5 flex flex-col items-center bg-white/90">
              {/* HEADLINE */}
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 text-center uppercase font-['Poppins'] tracking-wide">
                ADMISSIONS OPEN
              </h2>

              {/* APPLY BUTTON */}
              <Link to="/admission" onClick={closePopup}>
                <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-semibold shadow-lg transition">
                  Apply Now
                </button>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LandingPopup;