import { useState } from "react";
import {
  Phone,
  Mail,
  Clock,
  ChevronDown,
  Facebook,
  Twitter,
  Instagram,
  MessageCircle,
  Globe
} from "lucide-react";
import { motion } from "framer-motion";

import Header from "../components/Header";
import Footer from "../components/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
};

const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

const ContactUs = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "Why choose us for your projects?",
      a: "We provide high quality education, experienced faculty, and strong placement support ensuring student success."
    },
    {
      q: "How we provide services for you?",
      a: "We follow a structured academic system combined with practical exposure and innovation."
    },
    {
      q: "Can I participate in content creation?",
      a: "Yes, students are encouraged to collaborate, innovate, and participate actively."
    },
    {
      q: "How are we affordable?",
      a: "We ensure best-in-class education at optimized cost without compromising quality."
    }
  ];

  return (
    <div className="w-full bg-white">
      <Header />

      {/* HELPLINE */}
      <div className="bg-white py-3 px-4 shadow-sm flex flex-col md:flex-row items-center justify-center gap-4 text-sm font-semibold border-b border-gray-200">
        <div className="bg-[#1a4a7b] text-white px-5 py-2 rounded shadow">
          HELP LINE NO
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 text-gray-800">
          <span className="font-bold">
            +91 91889 52771 | +91 91889 52772 | +91 91889 52773
          </span>

          <a
            href="https://www.stthomascollege.ac.in"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 hover:text-blue-600"
          >
            <Globe className="w-4 h-4 text-sky-500" />
            www.stthomascollege.ac.in
          </a>
        </div>
      </div>

      {/* HERO */}
      <div
        className="h-[420px] bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('https://www.stthomascollege.ac.in/wp-content/uploads/2025/09/DSC04277.jpg')"
        }}
      >
        <div className="absolute inset-0 bg-black/60 flex items-center px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white max-w-2xl"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Contact Us
            </h1>

            <p className="text-sm md:text-base text-gray-200 leading-relaxed">
              College is where you are shaped according to the person you want
              to become in the future. We guide, support, and empower every
              student.
            </p>
          </motion.div>
        </div>
      </div>

      {/* CONTACT SECTION */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-6xl mx-auto py-20 px-6 grid md:grid-cols-2 gap-12"
      >
        {/* LEFT SIDE */}
        <motion.div variants={fadeUp}>
          <h2 className="text-4xl font-bold">Get in touch</h2>
          <div className="w-28 h-[3px] bg-red-600 my-4"></div>

          <h3 className="font-semibold text-xl mb-3">
            St. Thomas College of Engineering & Technology
          </h3>

          <p className="text-gray-600 text-sm mb-6 leading-relaxed">
            Kozhuvalloor P.O, Chengannur <br />
            Alappuzha District, Kerala – 689521
          </p>

          <div className="space-y-4 text-sm mb-8">
            <div className="flex items-center gap-3">
              <Phone className="text-red-600 w-5 h-5" />
              <span>0479-2369993, 2369994</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="text-red-600 w-5 h-5" />
              <span>info@stthomascollege.ac.in</span>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="text-red-600 w-5 h-5" />
              <span>Mon - Fri: 09:00 AM - 05:00 PM</span>
            </div>
          </div>

          <p className="font-semibold mb-3">Follow Us</p>

          <div className="flex gap-3">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
            >
              <Facebook className="w-9 h-9 p-2 bg-black text-white rounded hover:bg-red-600 transition" />
            </a>

            <a href="https://twitter.com/" target="_blank" rel="noreferrer">
              <Twitter className="w-9 h-9 p-2 bg-black text-white rounded hover:bg-red-600 transition" />
            </a>

            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              <Instagram className="w-9 h-9 p-2 bg-black text-white rounded hover:bg-red-600 transition" />
            </a>

            <a href="https://wa.me/" target="_blank" rel="noreferrer">
              <MessageCircle className="w-9 h-9 p-2 bg-black text-white rounded hover:bg-red-600 transition" />
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE FORM */}
        <motion.div
          variants={fadeUp}
          className="bg-white shadow-2xl p-8 rounded-xl border"
        >
          <h3 className="text-xl font-semibold mb-6">
            Send us a message
          </h3>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Your Name *"
              className="w-full border p-3 rounded text-sm focus:ring-2 focus:ring-red-500 outline-none"
            />

            <input
              type="text"
              placeholder="Phone Number *"
              className="w-full border p-3 rounded text-sm focus:ring-2 focus:ring-red-500 outline-none"
            />

            <input
              type="email"
              placeholder="Email Address *"
              className="w-full border p-3 rounded text-sm focus:ring-2 focus:ring-red-500 outline-none"
            />

            <input
              type="text"
              placeholder="Subject *"
              className="w-full border p-3 rounded text-sm focus:ring-2 focus:ring-red-500 outline-none"
            />

            <textarea
              rows="5"
              placeholder="Message *"
              className="w-full border p-3 rounded text-sm focus:ring-2 focus:ring-red-500 outline-none"
            ></textarea>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full bg-red-600 text-white py-3 rounded font-semibold hover:bg-red-700"
            >
              Submit
            </motion.button>
          </div>
        </motion.div>
      </motion.div>

      {/* MAP */}
      <div className="max-w-6xl mx-auto px-6 mb-20">
        <iframe
          title="map"
          className="w-full h-[350px] rounded-lg shadow"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15750.530362670796!2d76.61470396129717!3d9.277083393639442!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b061799adea3d21%3A0x34086ab09a1f8cb7!2sSt.%20Thomas%20College%20of%20Engineering%20%26%20Technology!5e0!3m2!1sen!2sin!4v1777265504521!5m2!1sen!2sin"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>

      {/* FAQ */}
      <div className="bg-gray-100 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl font-bold">
              Frequently Asked Questions
            </h2>
            <div className="w-24 h-[3px] bg-red-600 my-4"></div>
          </div>

          <div className="bg-white p-6 shadow-xl rounded-xl">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b py-4">
                <div
                  className="flex justify-between cursor-pointer"
                  onClick={() =>
                    setOpenIndex(openIndex === index ? -1 : index)
                  }
                >
                  <p className="font-medium">{faq.q}</p>

                  <motion.div
                    animate={{
                      rotate: openIndex === index ? 180 : 0
                    }}
                  >
                    <ChevronDown />
                  </motion.div>
                </div>

                {openIndex === index && (
                  <p className="text-sm mt-2 text-gray-600">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ContactUs;