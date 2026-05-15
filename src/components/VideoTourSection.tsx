import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import universityBuilding from "@/assets/university-building.jpg";
import AnimatedSection from "./AnimatedSection";

const videos = [
  "eVkuhusJ16o",
  "BAHMGuhk5BI",
  "totFCHLQFm8",
  "J2LQrw3kGxE",
  "8aTOyl1xUIg",
  "4RNPmG4L4eE",
  "aWMHryFJ_7Y",
  "3JZ_D3ELwOQ",
];

// 🎥 First Section: Video Scroller
const VideoScrollerSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let scrollAmount = 0;

    const autoScroll = () => {
      // Pause automatic scrolling if hovering
      if (isHovered) return;

      scrollAmount += 0.4;
      container.scrollLeft = scrollAmount;

      if (scrollAmount >= container.scrollWidth / 2) {
        scrollAmount = 0;
      }
    };

    const interval = setInterval(autoScroll, 20);
    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <section className="py-20 bg-gradient-to-b from-[#f8fafc] to-[#eef2f5]">
      <div className="container mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight"
        >
          Campus Life Videos
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-4 max-w-2xl mx-auto text-gray-600 text-sm md:text-base leading-relaxed font-medium"
        >
          Take a virtual walk through our{" "}
          <span className="text-primary font-semibold">15-acre lush green campus</span>. 
          From our <span className="text-primary font-semibold">high-tech laboratories</span> 
          and <span className="text-primary font-semibold">multi-story digital library</span> 
          to our vibrant student amenity centers, see where your future begins.
        </motion.p>

        <div
          ref={scrollRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="mt-12 flex gap-6 overflow-x-auto py-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
        {/* Replace only your video card map section with this code */}

{[...videos, ...videos].map((videoId, i) => (
  <motion.div
    key={`${videoId}-${i}`}
    className="relative min-w-[260px] md:min-w-[320px] h-[170px] md:h-[200px] rounded-2xl overflow-hidden shadow-md bg-black"
    onMouseEnter={() => setActiveVideo(videoId)}
    onMouseLeave={() => setActiveVideo(null)}
  >
    {/* Hover = play inside same card */}
    {activeVideo === videoId ? (
     <iframe
  src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&mute=1&rel=0&modestbranding=1&origin=${window.location.origin}`}
  title="YouTube video player"
  className="w-full h-full"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  referrerPolicy="strict-origin-when-cross-origin"
  allowFullScreen
/>
    ) : (
      <>
        <img
          src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
          alt="thumbnail"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
          <div className="bg-white/90 rounded-full p-4 shadow-lg">
            <Play className="w-6 h-6 text-red-600 fill-red-600 ml-1" />
          </div>
        </div>
      </>
    )}

    {/* YouTube Button */}
    <a
      href={`https://www.youtube.com/watch?v=${videoId}`}
      target="_blank"
      rel="noopener noreferrer"
      className="absolute top-3 right-3 bg-red-600 text-white text-[10px] px-3 py-1 rounded-full z-10"
      onClick={(e) => e.stopPropagation()}
    >
      YouTube
    </a>
  </motion.div>
))}
        </div>
      </div>
    </section>
  );
};


// 🎥 Second Section: Hero Video Background
const HeroVideoSection = () => {
  return (
    <section className="relative py-24 bg-primary overflow-hidden">
      {/* 🎥 Background Video */}
      <motion.div
        initial={{ scale: 1.15 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 1.8 }}
        viewport={{ once: true }}
        className="absolute inset-0 opacity-40"
      >
        <video
          src="/videos/campus-tour.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Content */}
      <div className="container mx-auto px-4 text-center relative z-10">
        <AnimatedSection>
          <h2 className="font-heading text-3xl font-bold text-primary-foreground mb-4">
            Experience Life at St. Thomas
          </h2>
          <p className="text-primary-foreground/80 text-sm max-w-xl mx-auto mb-8">
            Take a virtual walk through our 15-acre lush green campus. From our high-tech laboratories 
            and multi-story digital library to our vibrant student amenity centers, see where your future begins.
          </p>
          <motion.button
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                "0 0 0 0 hsl(var(--accent) / 0.4)",
                "0 0 0 20px hsl(var(--accent) / 0)",
                "0 0 0 0 hsl(var(--accent) / 0)"
              ]
            }}
            transition={{
              boxShadow: { duration: 2, repeat: Infinity },
              scale: { type: "spring", stiffness: 300 }
            }}
            className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto"
          >
            <Play className="w-6 h-6 text-accent-foreground ml-1" />
          </motion.button>
        </AnimatedSection>
      </div>
    </section>
  );
};

// ✅ Combined Export
const VideoTourPage = () => {
  return (
    <>
      <VideoScrollerSection />
      <HeroVideoSection />
    </>
  );
};

export default VideoTourPage; 
