import { motion } from "framer-motion";
import Footer from "../components/Footer";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";

const accreditations = [
  { year: "2002", text: "College Established" },
  { year: "2010", text: "Approved by AICTE" },
  { year: "2015", text: "Affiliated to University" },
  { year: "2020", text: "NAAC Accredited" },
];

const AccreditationPage = () => {
  return (
    <>
        <Header />
      <PageBanner title="Accreditation" />
      {/* HERO */}
      <section className="h-[50vh] flex items-center justify-center bg-primary text-white">
        
      </section>

      {/* TIMELINE */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 relative">

          <div className="border-l-4 border-primary ml-4">
            {accreditations.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="mb-10 ml-6"
              >
                <div className="absolute w-4 h-4 bg-primary rounded-full -left-2" />
                <h3 className="font-bold text-primary">{item.year}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default AccreditationPage;