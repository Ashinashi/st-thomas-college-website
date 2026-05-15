import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  Facebook,
  Twitter,
  Instagram,
  MessageCircle
} from "lucide-react";

import { motion } from "framer-motion";

import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";
import { Globe } from "lucide-react";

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

const ContactPage = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [programLevel, setProgramLevel] = useState("");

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

      {/* HELPLINE BLOCK */}
      <div className="bg-white py-3 px-4 shadow-sm flex flex-col md:flex-row items-center justify-center gap-4 text-sm font-semibold border-b border-gray-200">
        <div className="bg-[#1a4a7b] text-white px-5 py-2 rounded shadow shrink-0">
          HELP LINE NO
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 text-gray-800">
          <span className="font-bold">+91 91889 52771 | +91 91889 52772 | +91 91889 52773</span>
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

      {/* HERO */}
      <div
        className="h-[420px] bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('https://www.stthomascollege.ac.in/wp-content/uploads/2024/05/department-bg-1024x400.jpg')"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40 flex items-center px-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white max-w-xl"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Contact Us</h1>

            <div className="flex gap-4">
              <div className="w-1 bg-red-600"></div>
              <p className="text-sm leading-relaxed text-gray-200">
                College is where you are shaped according to the person you want
                to become in the future. We guide, support, and empower every student.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* CONTACT */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-6xl mx-auto py-20 px-6 grid md:grid-cols-2 gap-12"
      >
        {/* LEFT */}
        {/* LEFT */}
<motion.div variants={fadeUp}>
  <h2 className="text-4xl font-bold">Get in touch</h2>
  <div className="w-28 h-[3px] bg-red-600 my-4"></div>

  {/* COLLEGE NAME */}
  <h3 className="font-semibold text-xl mb-3">
    St. Thomas College of Engineering & Technology
  </h3>

  {/* ADDRESS */}
  <p className="text-gray-600 text-sm mb-6 leading-relaxed">
    Kozhuvalloor P.O, Chengannur <br />
    Alappuzha District, Kerala – 689 521
  </p>

  {/* CONTACT DETAILS */}
  <div className="space-y-4 text-sm mb-8">
    
    <div className="flex items-center gap-3">
      <Phone className="text-red-600 w-5 h-5" />
      <span className="text-gray-700">
        0479-2369993, 2369994
      </span>
    </div>

    <div className="flex items-center gap-3">
      <Mail className="text-red-600 w-5 h-5" />
      <span className="text-gray-700">
        info@stthomascollege.ac.in
      </span>
    </div>

    <div className="flex items-center gap-3">
      <Clock className="text-red-600 w-5 h-5" />
      <span className="text-gray-700">
        Mon - Fri: 09:00 AM - 05:00 PM
      </span>
    </div>
  </div>

  {/* SOCIAL MEDIA */}
  <div>
    <p className="font-semibold mb-3">Follow Us</p>

    <div className="flex gap-3">
      <a href="https://www.facebook.com/stthomascollege.ac.in/" target="_blank" rel="noreferrer">
        <Facebook className="w-9 h-9 p-2 bg-black text-white rounded hover:bg-red-600 transition" />
      </a>

      <a href="https://twitter.com/st_thomascollege" target="_blank" rel="noreferrer">
        <Twitter className="w-9 h-9 p-2 bg-black text-white rounded hover:bg-red-600 transition" />
      </a>

      <a href="https://www.instagram.com/st.thomascollegechengannur/" target="_blank" rel="noreferrer">
        <Instagram className="w-9 h-9 p-2 bg-black text-white rounded hover:bg-red-600 transition" />
      </a>

      <a href="https://wa.me/919840000000" target="_blank" rel="noreferrer">
        <MessageCircle className="w-9 h-9 p-2 bg-black text-white rounded hover:bg-red-600 transition" />
      </a>
    </div>
  </div>


          <div className="grid grid-cols-2 gap-8 text-sm">
            {[
              [MapPin, "Headquarters", "Kerala, India"],
              [Phone, "Phone", "+91 9876543210"],
              [Mail, "Email Address", "info@stthomas.edu"],
              [Clock, "Working Hours", "Mon - Fri: 09:00 - 17:00"]
            ].map(([Icon, title, value]: any, i) => (
              <motion.div key={i} variants={fadeUp} className="flex gap-3">
                <Icon className="text-red-600" />
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-gray-600">{value}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* SOCIAL */}
          <motion.div variants={fadeUp} className="mt-10">
            <p className="font-semibold mb-3">Our Social Media</p>
            <div className="flex gap-3">
              {[
                { Icon: Facebook, href: "https://www.facebook.com/stthomascollege.ac.in/" },
                { Icon: Twitter, href: "https://twitter.com/st_thomascollege" },
                { Icon: Instagram, href: "https://www.instagram.com/st.thomascollegechengannur/" },
                { Icon: MessageCircle, href: "https://wa.me/919840000000" }
              ].map(({ Icon, href }, i) => (
                <a href={href} target="_blank" rel="noreferrer" key={i}>
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    className="cursor-pointer"
                  >
                    <Icon className="w-9 h-9 p-2 bg-black text-white rounded hover:bg-red-600 transition" />
                  </motion.div>
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* FORM */}
        <motion.div
          variants={fadeUp}
          className="bg-white shadow-2xl p-8 rounded-xl border"
        >
          <h3 className="text-xl font-semibold mb-6">
            Send us a message
          </h3>
 <div className="space-y-4">

            <input
              placeholder="Full Name *"
              className="w-full border p-3 rounded text-sm focus:ring-2 focus:ring-red-500 outline-none"
            />

            <input
              placeholder="Email Address *"
              className="w-full border p-3 rounded text-sm focus:ring-2 focus:ring-red-500 outline-none"
            />

            <input
              placeholder="Phone Number *"
              className="w-full border p-3 rounded text-sm focus:ring-2 focus:ring-red-500 outline-none"
            />

            <select 
              className="w-full border p-3 rounded text-sm outline-none focus:ring-2 focus:ring-red-500"
              value={programLevel}
              onChange={(e) => setProgramLevel(e.target.value)}
            >
              <option value="">Select Program Level *</option>
              <option value="BTech Regular">B Tech Regular</option>
              <option value="BTech for Working Professionals">B Tech for working professionals</option>
            </select>

            {programLevel === "BTech Regular" && (
              <select className="w-full border p-3 rounded text-sm outline-none focus:ring-2 focus:ring-red-500">
                <option value="">Select B Tech Regular Program *</option>
                <option>Data Science* </option>
                <option>Civil Engineering</option>
                <option>Mechanical Engineering</option>
                <option>Electrical & Electronics Engineering</option>
                <option>Agriculture Engineering</option>
                <option>Electronics & Communication Engineering</option>
                <option>Computer Science and Engineering</option>
                <option>Computer Science & Engineering (AI & ML)</option>
              </select>
            )}

            {programLevel === "BTech for Working Professionals" && (
              <select className="w-full border p-3 rounded text-sm outline-none focus:ring-2 focus:ring-red-500">
                <option value="">Select B Tech for Working Professionals Program *</option>
                <option>Civil Engineering</option>
                <option>Computer Science and Engineering</option>
              </select>
            )}

            <select className="w-full border p-3 rounded text-sm">
              <option>Select Current Qualification *</option>
              <option>+2</option>
              <option>Diploma</option>
              <option>Degree</option>
            </select>

            <select className="w-full border p-3 rounded text-sm">
              <option>Year Of Completion</option>
              <option>2026</option>
              <option>2025</option>
              <option>2024</option>
            </select>


            <select className="w-full border p-3 rounded text-sm">
              <option>Select State / Union Territory *</option>
              {[
                "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", 
                "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", 
                "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", 
                "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", 
                "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", 
                "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", 
                "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", 
                "Lakshadweep", "Puducherry", "GCC", "Other Countries"
              ].map(state => <option key={state}>{state}</option>)}
            </select>

            {/* Fake Captcha UI */}
            <div className="border p-3 flex items-center gap-3 rounded bg-gray-50">
              <input type="checkbox" />
              <span className="text-sm">I'm not a robot</span>
            </div>
<textarea className="border p-2 w-full text-sm mb-5 focus:ring-2 focus:ring-red-500 outline-none" rows={4} placeholder="Message"></textarea>
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="w-full bg-red-600 text-white py-3 rounded font-semibold hover:bg-red-700"
            >

              
              Submit
            </motion.button>
          </div>
        </motion.div>
      </motion.div>

      {/* MAP */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        className="max-w-6xl mx-auto px-6 mb-20"
      >
        <iframe
          className="w-full h-[320px] rounded-lg shadow"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15750.530362670796!2d76.61470396129717!3d9.277083393639442!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b061799adea3d21%3A0x34086ab09a1f8cb7!2sSt.%20Thomas%20College%20of%20Engineering%20%26%20Technology!5e0!3m2!1sen!2sin!4v1777265504521!5m2!1sen!2sin"
        ></iframe>
      </motion.div>

      {/* FAQ */}
      <div className="bg-gray-100 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible">
            <h2 className="text-4xl font-bold">
              Frequently Asked Questions
            </h2>
            <div className="w-24 h-[3px] bg-red-600 my-4"></div>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            className="bg-white p-6 shadow-xl rounded-xl"
          >
            {faqs.map((faq, index) => (
              <motion.div key={index} variants={fadeUp} className="border-b py-4">
                <div
                  className="flex justify-between cursor-pointer"
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                >
                  <p className="font-medium">{faq.q}</p>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                  >
                    <ChevronDown />
                  </motion.div>
                </div>

                <motion.div
                  initial={false}
                  animate={{
                    height: openIndex === index ? "auto" : 0,
                    opacity: openIndex === index ? 1 : 0
                  }}
                  className="overflow-hidden"
                >
                  <p className="text-sm mt-2 text-gray-600">
                    {faq.a}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ContactPage;