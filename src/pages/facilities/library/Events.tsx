import React from "react";
import Header from "../../../components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "../../../components/Footer";
import { motion } from "framer-motion";

const events = [
  {
    title: "Book Talk",
    image:
      "https://www.stthomascollege.ac.in/wp-content/uploads/2024/12/book-talk-1.png",
    content:
      "Book talks make listeners familiar with the content of books they may want to read. The speaker gives a glimpse of the setting, characters, and major conflict without revealing the ending. It encourages reading, writing, and speaking skills through self-directed learning. A Book Talk was conducted on 21st April 2023.",
  },
  {
    title: "Book Exhibition",
    image:
      "https://www.stthomascollege.ac.in/wp-content/uploads/2024/12/book-exhibition-3.png",
    content:
      "A Book Exhibition was organized from 20th June to 23rd June 2023 in connection with National Reading Week celebrations. Local and national publishers and book sellers participated. Teachers, students, and visitors from nearby schools and colleges attended and purchased books of interest.",
  },
  {
    title: "Orientation Classes",
    image:
      "https://www.stthomascollege.ac.in/wp-content/uploads/2024/12/orientation-class-2.png",
    content:
      "Orientation classes are conducted during every academic session to motivate students to use library resources effectively. Students are introduced to library rules, regulations, services, and different learning resources available.",
  },
  {
    title: "Quiz Competitions",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",
    content:
      "The STCET Central Library conducted Quiz Competitions during Library Week 2024 on March 15th and 25th. Forty-two students participated in the preliminary round, with twenty students selected for finals. Winners: Muhammed Suhail & Nithin K (S6 ME), Praveena S & Gopika Gopi (S8 EEE).",
  },
  {
    title: "English Essay Competition",
    image:
      "https://www.stthomascollege.ac.in/wp-content/uploads/2024/12/presentation-2.png",
    content:
      "Conducted on 15th March 2024 as part of Library Week. Topic: 'Changing Horizon on the Modern Era'. Winners included Albee C John (1st Prize) and Bibin M Binu (2nd Prize).",
  },
  {
    title: "PPT Presentation Competition",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    content:
      "Held on 15th March 2024. Team Gopika Gopi & Stella Mary Binil (S8 EEE) won first prize, while Nandan R Ajay & Aswin Anil Kumar (S6 AI) won second prize.",
  },
  {
    title: "Malayalam Essay Competition",
    image:
      "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=1200&q=80",
    content:
      "Conducted on 15th March 2024 as part of Library Week. Topic: 'Valarunna Sankethikavidhya'. Winners: Blesseon Mathew (1st Prize) and Vrinda T Vinod (2nd Prize).",
  },
  {
    title: "Reading Week Celebration",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
    content:
      "Reading Week was celebrated from June 19–26, 2024 with inauguration at Shalom UPS Venmony. Quiz competitions were conducted at VHSS Chathiyara and HSS Padanilam. The event concluded with a closing ceremony led by management, faculty, librarian, and student representatives.",
  },
  {
    title: "Library Extension Activities",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80",
    content:
      "Library undertook the VAYANAKALARI project to inculcate reading habits among children at Children's Home Nooranad by providing inspiring story books with moral values and motivational thoughts.",
  },
  {
    title: "Suggestion Box",
    image:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80",
    content:
      "A Suggestion Box is maintained in the library for anonymous feedback, requests, and opinions. It helps create effective communication between library users and management.",
  },
  {
    title: "Best User Award",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    content:
      "Best Library User Awards are given annually based on borrowing records, reading aptitude, use of resources, and discipline. 2023–24 winners: Best User Faculty – Dr. John Robert Prince; Best User Student – Archana (S3 Agriculture Engineering).",
  },
];

const LibraryEvents = () => {
  return (
    <>
      <Header />
      <PageBanner title="Library Events" />

      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-navy mb-4">
              Library Activities & Events
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              The Central Library regularly organizes academic, literary, and
              knowledge-enriching programs that inspire students and faculty.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-56 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-navy mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {item.content}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default LibraryEvents;