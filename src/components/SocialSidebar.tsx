import React from "react";
import { FaInstagram, FaFacebookF, FaTwitter, FaWhatsapp, FaTelegramPlane } from "react-icons/fa";

const SocialSidebar: React.FC = () => {
  const items = [
    { icon: <FaInstagram />, color: "#E4405F", link: "https://www.instagram.com/st.thomascollegechengannur/" },
    { icon: <FaFacebookF />, color: "#1877F2", link: "https://www.facebook.com/stthomascollege.ac.in/" },
    { icon: <FaTwitter />, color: "#1DA1F2", link: "https://twitter.com/st_thomascollege" },
    { icon: <FaWhatsapp />, color: "#25D366", link: "https://wa.me/919840000000" },
    { icon: <FaTelegramPlane />, color: "#0088cc", link: "https://t.me/st_thomascollege" },
  ];

  return (
    <div
      style={{
        position: "fixed",
        left: "0",
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 9999,
      }}
    >
      {items.map((item, index) => (
        <a
          key={index}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "45px",
            height: "45px",
            margin: "5px 0",
            background: item.color,
            color: "#fff",
            fontSize: "18px",
            borderTopRightRadius: "8px",
            borderBottomRightRadius: "8px",
            textDecoration: "none",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => {
            e.currentTarget.style.width = "55px";
          }}
          onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => {
            e.currentTarget.style.width = "45px";
          }}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
};

export default SocialSidebar;