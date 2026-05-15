import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

interface Props {
  title: string;
  description: string;
  intake?: string;
  image: string;
}

const ProgrammeLayout: React.FC<Props> = ({
  title,
  description,
  intake,
  image
}) => {
  return (
    <>
      <Header />

      <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen">

        {/* HERO */}
        <div className="bg-accent text-white py-12 text-center shadow-md">
          <h1 className="text-3xl md:text-4xl font-bold">{title}</h1>
        </div>

        {/* CONTENT */}
        <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-10 items-center">

          {/* IMAGE */}
          <div className="overflow-hidden rounded-xl shadow-lg">
            <img
              src={image}
              alt={title}
              className="w-full h-[300px] object-cover transform hover:scale-105 transition duration-500"
            />
          </div>

          {/* TEXT */}
          <div className="space-y-4 text-gray-700">
            <p className="text-justify leading-relaxed">{description}</p>

            {intake && (
              <p className="font-semibold text-accent">
                Annual Intake: {intake}
              </p>
            )}
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default ProgrammeLayout;