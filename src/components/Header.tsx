import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, Clock, ChevronDown, Bell } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import logo from "../assets/St-thomas-lt.png";
import leftLogo from "../assets/logo.png";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // ✅ FIXED
  const location = useLocation();

  const announcements = [
    "Admissions Open for 2026 Batch – Apply Now!",
    "International Conference on AI & Robotics – Register Today!",
    "Semester Exam Results Published – Check Online Portal",
    "Campus Placement Drive Starts Next Week – Final Year Students Be Ready!"
  ];

  const [currentAnnouncement, setCurrentAnnouncement] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentAnnouncement((prev) => (prev + 1) % announcements.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const navItems = [
    { name: "Home", path: "/" },



    {
      name: "About",
    path: "/about",
      dropdown: [
        { name: "Vision & Mission", path: "/about/vision-mission" },
        { name: "Management Profile", path: "/about/management" },
        { name: "Our Principal", path: "/about/principal" },
        { name: "Administration", path: "/about/administration" },
        { name: "Board of Governance", path: "/about/bog" },
        { name: "Organogram", path: "/about/organogram" },
        { name: "Mandatory Disclosure", path: "/about/disclosure" },
        { name: "Institutional Development Plan", path: "/about/idp" },
        { name: "Annual Report", path: "/about/annual-report" },
        { name: "Approvals", path: "/about/approvals" },

      ]
    },

  {
  name: "Academics",
  path: "/academics",
  dropdown: [
    {
    /*  name: "Programmes",
      path: "/academics/programmes",
      sublinks: [
        { name: "B.Tech Civil Engineering", path: "/academics/programmes/civil" },
        { name: "B.Tech Computer Science & Engineering", path: "/academics/programmes/cse" },
        { name: "B.Tech Electrical & Electronics Engineering", path: "/academics/programmes/eee" },
        { name: "B.Tech Electronics & Communication Engineering", path: "/academics/programmes/ece" },
        { name: "B.Tech Mechanical Engineering", path: "/academics/programmes/mech" },
        { name: "B.Tech CSE (AI & ML)", path: "/academics/programmes/aiml" },
        { name: "B.Tech Agriculture Engineering", path: "/academics/programmes/agri" },
        { name: "B.Tech Data Science", path: "/academics/programmes/datascience" },
        { name: "Professional Courses", path: "/academics/programmes/professional" }
      ]*/
    },
    { name: "IQAC", path: "/academics/iqac" },
    { name: "UGC Guidelines", path: "/academics/ugc" },
    { name: "Academic Calendar", path: "/academics/calendar" },
    {
  name: "Syllabus",
  path: "https://ktu.edu.in/academics/scheme",
  external: true
},
    { name: "Professional Bodies", path: "/academics/bodies" },
    { name: "Councils / Committees", path: "/academics/councils" },
    { name: "MOUs", path: "/academics/mous" }
  ]
},

   {
  name: "Autonomous",
  path: "/autonomous/stc",
  dropdown: [
    { name: "STC Autonomous", path: "/autonomous/stc" },
    { name: "Autonomy Order - UGC", path: "/autonomous/ugc-order" },
    { name: "Autonomy Order - KTU", path: "/autonomous/ktu-order" },
    { name: "Governing Body", path: "/autonomous/governing-body" },
    { name: "Advisory Board", path: "/autonomous/advisory-board" },
    { name: "Academic Council", path: "/autonomous/academic-council" },
    { name: "Board of Studies", path: "/autonomous/board-of-studies" }
  ]
},

    {
       name: "Examinations",
    path: "/exams",
      dropdown: [
        { name: "Controller of Examinations (KTU)", path: "/autonomous/coe-ktu" },
        { name: "Controller of Examinations (Autonomous)", path: "/autonomous/coe-auto" },
        { name: "Notifications", path: "/autonomous/notifications" },
        { name: "Time Table", path: "/autonomous/timetable" },
        { name: "Results", path: "/autonomous/results" },
        { name: "Examination Manual", path: "/autonomous/manual" }
      ]
    },



    {
       name: "Departments",
    path: "/departments",
      dropdown: [
        { name: "Civil Engineering", path: "/departments/civil" },
        { name: "Computer Science Engineering", path: "/departments/cse" },
        { name: "Electrical & Electronics Engineering", path: "/departments/eee" },
        { name: "Electronics & Communication Engineering", path: "/departments/ece" },
        { name: "Mechanical Engineering", path: "/departments/mech" },
        { name: "CSE (AI & ML)", path: "/departments/aiml" },
        { name: "Basic Science & Humanities", path: "/departments/basic" },
        { name: "Computer Science (Data Science)", path: "/departments/datascience" },
        { name: "Agriculture Engineering", path: "/departments/agri" }
      ]
    },

    {
     name: "Placement",
    path: "/placement",
      dropdown: [
        { name: "Placement Details", path: "/placement/cell" },
        { name: "Placement Policy", path: "/placement/records" }
      ]
    },

    {
       name: "Facilities",
    path: "/facilities",
      dropdown: [
        { name: "Central Library", path: "/facilities/library" },
        { name: "Conference & Seminar Halls", path: "/facilities/halls" },
        { name: "Students Amenity Centre", path: "/facilities/amenity" },
        { name: "Academic Gallery", path: "/facilities/gallery" },
        { name: "Hostel", path: "/facilities/hostel" },
        { name: "Health Facilities", path: "/facilities/health" },
        { name: "Transportation", path: "/facilities/conveyance" },
        { name: "Canteen / Cafeteria", path: "/facilities/canteen" },
        { name: "Campus Life", path: "/facilities/campus" },
        { name: "Sports", path: "/facilities/sports" },
        { name: "Differently Abled Facilities", path: "/facilities/disabled" },
        { name: "International Collaboration", path: "/facilities/international" }
      ]
    },

    {
      name: "Accreditation",
    path: "/accreditation",
      dropdown: [
        { name: "NBA", path: "/accreditation/nba" },
        { name: "NAAC", path: "/accreditation/naac" },
        { name: "NIRF", path: "/accreditation/iso" }
      ]
    },

    {
      name: "Research",
    path: "/research",
      dropdown: [
        { name: "R & D Cell", path: "/research/rd" },
        { name: "IEDC", path: "/research/iedc" },
        { name: "IPR", path: "/research/ipr" },
        { name: "Incubation Cell", path: "/research/incubation" },
        { name: "Consultancy", path: "/research/consultancy" },
        { name: "Central Facilities for Research", path: "/research/facilities" }
      ]
    },

    {
      name: "More",
      path: "#",
      dropdown: [
        {
          name: "Clubs and Committees",
          path: "/more/clubs-committees",
          sublinks: [
            {
              name: "Clubs",
              path: "/more/clubs",
              subsublinks: [
                { name: "Literature Club", path: "/more/clubs/literature" },
                { name: "Dance Club", path: "/more/clubs/dance" },
                { name: "Music Club", path: "/more/clubs/music" },
                { name: "Catalyst Club", path: "/more/clubs/catalyst" },
                { name: "Magazine Club", path: "/more/clubs/magazine" }
              ]
            },
            { name: "NSS", path: "/more/nss" },
            { name: "SAE.IEEE", path: "/more/sae-ieee" },
            { name: "Committees@STC", path: "/more/committees" }
          ]
        },
        { name: "Staff", path: "/more/staff" },
        { name: "PTA", path: "/more/pta" },
        { name: "Alumni", path: "/more/alumni" },
        { name: "Career@STC", path: "/more/career" }
      ]
    },

{ name: "Contact Us", path: "/contact-us" },
  ];

  return (
    <header className="w-full">

      

      {/* TOP BAR */}
      <div className="bg-background border-b text-foreground text-sm">
        <div className="w-full flex items-center justify-between h-[80px] px-2 sm:px-4 overflow-hidden">

          <div className="flex items-center mr-auto overflow-hidden">
            <div className="flex items-center h-[80px] sm:scale-[0.75] md:scale-100 md:p-4 origin-left">
              <img 
                src={leftLogo}
                alt="Left Logo"
                className="w-[320px] min-[400px]:w-[360px] sm:w-[480px] object-contain md:w-[620px] max-h-[150px] object-left"
                style={{ width: window.innerWidth > 768 ? "620px" : undefined }}
              />
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <span className="flex items-center gap-1">
              <Phone className="w-3 h-3" /> 0479 - 2369993, 2369994
            </span>

            <span className="hidden lg:flex items-center gap-1">
              <Mail className="w-3 h-3" /> info@stthomas.edu
            </span>

            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
            </span>

            <Link to="/admission">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-accent text-accent-foreground px-5 py-2 text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                Admission
              </motion.div>
            </Link>
          </div>

          <button 
            onClick={() => setMobileOpen(!mobileOpen)} 
            className="lg:hidden ml-2"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* NAVBAR */}
      <nav className="bg-background shadow-sm overflow-visible">
        <div className="w-full max-w-[1440px] mx-auto flex lg:justify-center items-center py-2 lg:py-2.5 px-2 lg:px-0 xl:px-4">

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex items-center justify-center w-full">
            {navItems.map((item, index) => (
              <div key={item.name} className="relative group flex items-center shrink-0">

                {!item.dropdown ? (
                  <Link
                    to={item.path}
                    className={`px-1.5 lg:px-[7px] xl:px-3 2xl:px-4 text-[10px] lg:text-[11px] xl:text-[12px] 2xl:text-[13px] font-bold uppercase whitespace-nowrap tracking-tight transition-colors ${
                      location.pathname === item.path
                        ? "text-accent"
                        : "text-foreground hover:text-accent"
                    }`}
                  >
                    {item.name}
                  </Link>
                ) : (
                  <>
                    <Link
                      to={item.path}
                      className="flex items-center px-1.5 lg:px-[7px] xl:px-3 2xl:px-4 text-[10px] lg:text-[11px] xl:text-[12px] 2xl:text-[13px] font-bold uppercase whitespace-nowrap tracking-tight text-foreground hover:text-accent transition-colors"
                    >
                      {item.name}
                      <ChevronDown className="w-3 h-3 xl:w-3.5 xl:h-3.5 ml-0.5 xl:ml-1" />
                    </Link>

                    {/* 🔥 DROPDOWN */}
                    <div className="absolute left-0 top-full bg-white shadow-lg hidden group-hover:block min-w-[260px] z-50 border border-gray-200">

  {item.dropdown.map((sub) => (
    <div key={sub.name} className="relative group/sub">

      {/* MAIN ITEM */}
      <Link
        to={sub.path}
        className="flex justify-between items-center px-4 py-2 text-sm hover:bg-gray-100"
      >
        {sub.name}
        {sub.sublinks && (
          <ChevronDown className="w-3 h-3 rotate-[-90deg]" />
        )}
      </Link>

      {/* 🔥 SUBLINK DROPDOWN */}
      {sub.sublinks && (
        <div className={`absolute top-0 bg-white shadow-lg hidden group-hover/sub:block min-w-[260px] border border-gray-200 ${item.name === 'More' || item.name === 'Research' || item.name === 'Accreditation' ? 'right-full' : 'left-full'}`}>
          {sub.sublinks.map((child, i) => (
            <div key={child.name} className="relative group/child">
              <Link
                to={child.path}
                className={`flex justify-between items-center px-4 py-2 text-sm hover:bg-gray-100 ${
                  i !== sub.sublinks.length - 1 ? "border-b border-gray-200" : ""
                }`}
              >
                {child.name}
                {child.subsublinks && <ChevronDown className="w-3 h-3 rotate-[-90deg]" />}
              </Link>
              
              {child.subsublinks && (
                <div className={`absolute top-0 bg-white shadow-lg hidden group-hover/child:block min-w-[260px] border border-gray-200 ${item.name === 'More' || item.name === 'Research' || item.name === 'Accreditation' ? 'right-full' : 'left-full'}`}>
                  {child.subsublinks.map((ss) => (
                    <Link
                      key={ss.name}
                      to={ss.path}
                      className="block px-4 py-2 text-sm hover:bg-gray-100 border-b border-gray-200 last:border-0"
                    >
                      {ss.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

    </div>
  ))}

</div>
                  </>
                )}

                {/* 🔥 MAIN MENU SEPARATOR */}
                {index !== navItems.length - 1 && (
                  <div className="h-4 xl:h-5 w-px bg-gray-300 mx-0.5 xl:mx-1 shrink-0 opacity-70"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              className="lg:hidden bg-background border-t px-4 overflow-hidden"
            >
              {navItems.map((item) => (
                <div key={item.name}>
                  
                  {!item.dropdown ? (
                    <Link
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3 text-sm font-semibold uppercase border-b border-gray-300"
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <>
                      <div className="flex justify-between items-center border-b border-gray-300">
  <Link
    to={item.path}
    onClick={() => setMobileOpen(false)}
    className="py-3 text-sm font-semibold uppercase flex-1"
  >
    {item.name}
  </Link>

  <button
    onClick={() =>
      setOpenMenu(openMenu === item.name ? null : item.name)
    }
    className="px-2"
  >
    <ChevronDown className={`w-4 h-4 transition ${
      openMenu === item.name ? "rotate-180" : ""
    }`} />
  </button>
</div>

                      <AnimatePresence>
                        {openMenu === item.name && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: "auto" }}
                            exit={{ height: 0 }}
                            className="overflow-hidden"
                          >
                           {item.dropdown.map((sub) => (
  <div key={sub.name}>

    {/* NORMAL LINK */}
    {!sub.sublinks ? (
      <Link
        to={sub.path}
        onClick={() => setMobileOpen(false)}
        className="block pl-6 py-2 text-sm border-b"
      >
        {sub.name}
      </Link>
    ) : (
      <>
        {/* TITLE */}
        <div className="pl-6 py-2 font-semibold text-sm bg-gray-50">
          {sub.name}
        </div>

        {/* SUBLINKS */}
        {sub.sublinks.map((child) => (
          <div key={child.name}>
            {!child.subsublinks ? (
              <Link
                to={child.path}
                onClick={() => setMobileOpen(false)}
                className="block pl-10 py-2 text-sm border-b hover:bg-gray-100"
              >
                {child.name}
              </Link>
            ) : (
              <>
                <div className="pl-10 py-2 font-semibold text-sm bg-gray-100 border-b flex justify-between">
                  {child.name}
                </div>
                {child.subsublinks.map((ss) => (
                  <Link
                    key={ss.name}
                    to={ss.path}
                    onClick={() => setMobileOpen(false)}
                    className="block pl-14 py-2 text-sm border-b hover:bg-gray-200"
                  >
                     {ss.name}
                  </Link>
                ))}
              </>
            )}
          </div>
        ))}
      </>
    )}

  </div>
))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  )}

                </div>
              ))}

              <Link
                to="/admission"
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-sm font-semibold bg-accent text-center my-2"
              >
                Admission
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

      {/* 🔥 ANNOUNCEMENT BAR (ONLY ON HOME PAGE) */}
      {location.pathname === '/' && (
        <div className="bg-gradient-to-r from-sky-50 to-white overflow-hidden 
                        border-t border-grey 
                        shadow-[inset_0_-1px_20px_rgba(0,0,0,0.2)]">

          <div className="flex items-center h-10 md:h-11 w-full relative overflow-hidden">
            
            {/* LEFT LABEL */}
            <div className="bg-gradient-to-r from-sky-800 to-sky-600 text-white px-2 md:px-6 h-full flex items-center font-bold tracking-widest text-[9px] md:text-[11px] uppercase shadow-[4px_0_15px_rgba(0,0,0,0.15)] z-10 shrink-0">
              <span className="relative flex h-2 w-2 mr-1.5 md:mr-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              Announcement
            </div>

            {/* ANIMATED TEXT */}
            <div className="relative flex-1 h-full pl-2 md:pl-6 pr-2 md:pr-4 overflow-hidden">
              <AnimatePresence>
                <motion.div
                  key={currentAnnouncement}
                  initial={{ y: 25, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -25, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
                  className="absolute inset-y-0 left-2 md:left-6 right-2 md:right-4 flex items-center gap-1.5 md:gap-2.5 text-[10px] sm:text-xs md:text-sm font-semibold text-slate-700"
                >
                  <Bell className="w-3.5 h-3.5 md:w-4 md:h-4 text-sky-600 shrink-0" />
                  <span className="line-clamp-2 md:truncate leading-tight max-w-[200px] sm:max-w-none">{announcements[currentAnnouncement]}</span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* UGC GUIDELINES BUTTON */}
            <a 
              href="/UGC-Undertaking.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white px-2 md:px-6 h-full flex items-center justify-center font-bold text-[9px] md:text-sm shadow-md transition-colors text-center shrink-0 z-10"
            >
              UGC <br className="sm:hidden" />Guidelines
            </a>

          </div>
        </div>
      )}
      </nav>
    </header>
  );
};

export default Header;