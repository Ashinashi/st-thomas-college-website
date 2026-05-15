import React from "react";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const Recruiters: React.FC = () => (
  <>
    <Header />
      <PageBanner title="Recruiters" />
    <div className="hero"></div>
    <div className="content-card">Companies visiting campus.</div>
    <Footer />
  </>
);
export default Recruiters;