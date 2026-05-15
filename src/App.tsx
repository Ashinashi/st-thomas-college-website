import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ContactPage from "./pages/ContactPage";
import AboutPage from "./pages/AboutPage"; // ✅ ADD THIS
import AdmissionPage from "./pages/AdmissionPage";
import UGCDoc from "./pages/UGCDoc";

// MORE PAGES
import Staff from "./pages/more/Staff";
import PTA from "./pages/more/PTA";
import Alumni from "./pages/more/Alumni";
import Career from "./pages/more/Career";
import ClubsAndCommittees from "./pages/more/ClubsAndCommittees";
import Clubs from "./pages/more/Clubs";
import NSS from "./pages/more/NSS";
import SAE_IEEE from "./pages/more/SAE_IEEE";
import Committees from "./pages/more/Committees";
import LiteratureClub from "./pages/more/LiteratureClub";
import DanceClub from "./pages/more/DanceClub";
import MusicClub from "./pages/more/MusicClub";
import CatalystClub from "./pages/more/CatalystClub";
import MagazineClub from "./pages/more/MagazineClub";

import Header from "./components/Header";

import ChatWidget from "./components/ChatWidget";
import SocialSidebar from "./components/SocialSidebar";
import AcademicsPage from "./pages/AcademicsPage";
import AutonomousPage from "./pages/AutonomousPage";
import ExaminationsPage from "./pages/ExaminationsPage";
import DepartmentsPage from "./pages/DepartmentsPage";
import PlacementPage from "./pages/PlacementPage";
import FacilitiesPage from "./pages/FacilitiesPage";
import AccreditationPage from "./pages/AccreditationPage";
import ResearchPage from "./pages/ResearchPage";

import Principal from "./pages/Principal";
import ProfilePage from "./pages/ProfilePage";


import VisionMission from "./pages/VisionMission";
import Management from "./pages/Management";




import Administration from "./pages/Administration";
import BOG from "./pages/BOG";
import Organogram from "./pages/Organogram";
import Disclosure from "./pages/Disclosure";
import IDP from "./pages/IDP";
import AnnualReport from "./pages/AnnualReport";
import Approvals from "./pages/Approvals";
import RTI from "./pages/RTI";




import Programmes from "./pages/Programmes";
import IQAC from "./pages/IQAC";
import UGC from "./pages/UGC";
import UgcInformationPage from "./pages/UgcInformationPage";
import Calendar from "./pages/Calendar";
import Syllabus from "./pages/Syllabus";
import Bodies from "./pages/Bodies";
import Councils from "./pages/Councils";
import MOUs from "./pages/MOUs";



import CoEKTU from "./pages/CoEKTU";
import CoEAuto from "./pages/CoEAuto";
import AutonomousNotifications from "./pages/AutonomousNotifications";
import TimeTable from "./pages/TimeTable";
import Results from "./pages/Results";
import Manual from "./pages/Manual";



import Library from "./pages/Library";
import Halls from "./pages/Halls";
import Amenity from "./pages/Amenity";
import Gallery from "./pages/Gallery";
import Hostel from "./pages/Hostel";
import Health from "./pages/Health";
import Conveyance from "./pages/Conveyance";
import Canteen from "./pages/Canteen";
import Campus from "./pages/Campus";
import Sports from "./pages/Sports";
import Disabled from "./pages/Disabled";
import International from "./pages/International";

// Library Subpages
import LibEvents from "./pages/facilities/library/Events";
import LibManual from "./pages/facilities/library/Manual";
import LibRules from "./pages/facilities/library/Rules";
import LibResources from "./pages/facilities/library/Resources";
import LibLendingPolicy from "./pages/facilities/library/LendingPolicy";
import LibCommittee from "./pages/facilities/library/Committee";


import Civil from "./pages/Civil";
import CSE from "./pages/CSE";
import EEE from "./pages/EEE";
import ECE from "./pages/ECE";
import MECH from "./pages/MECH";   // ✅ correct
import AIML from "./pages/AIML";
import Basic from "./pages/Basic";
import Agri from "./pages/Agri";

import PlacementCell from "./pages/PlacementCell";
import Recruiters from "./pages/Recruiters";
import PlacementRecords from "./pages/PlacementRecords";


import ExamTimetable from "./pages/ExamTimetable";
import ExamResults from "./pages/ExamResults";
import ExamNotifications  from "./pages/ExamNotifications";




import CivilProg from "./pages/programmes/Civil";
import CSEProg from "./pages/programmes/CSE";
import EEEProg from "./pages/programmes/EEE";
import ECEProg from "./pages/programmes/ECE";
import MECHProg from "./pages/programmes/MECH";
import AIMLProg from "./pages/programmes/AIML";
import AgriProg from "./pages/programmes/Agri";
import DataScience from "./pages/programmes/DataScience";
import Professional from "./pages/programmes/Professional";




import CollegeCouncil from "./pages/CollegeCouncil";
import AcademicCouncil from "./pages/AcademicCouncil";
import StudentCouncil from "./pages/StudentCouncil";
import IIC from "./pages/IIC";




import UGCOrder from "./pages/UGCOrder";
import KTUOrder from "./pages/KTUOrder";
import GoverningBody from "./pages/GoverningBody";
import AdvisoryBoard from "./pages/AdvisoryBoard";
import AcademicCouncilAuto from "./pages/AcademicCouncilAuto";
import BoardOfStudies from "./pages/BoardOfStudies";
import StcAutonomous from "./pages/StcAutonomous";

// Admission Subpages
import ProcessAndPolicy from "./pages/admission/ProcessAndPolicy";
import FeeStructure from "./pages/admission/FeeStructure";
import FeeRefundPolicy from "./pages/admission/FeeRefundPolicy";
import Prospectus from "./pages/admission/Prospectus";

// BOS Pages
import BOSCivil from "./pages/academics/bos/Civil";
import BOSCSE from "./pages/academics/bos/CSE";
import BOSEEE from "./pages/academics/bos/EEE";
import BOSECE from "./pages/academics/bos/ECE";
import BOSMECH from "./pages/academics/bos/Mech";
import BOSAIML from "./pages/academics/bos/AIML";
import BOSAgri from "./pages/academics/bos/Agriculture";
import BOSBasic from "./pages/academics/bos/Basic";


import RD from "./pages/research/RD";
import IEDC from "./pages/research/IEDC";
import IPR from "./pages/research/IPR";
import Incubation from "./pages/research/Incubation";
import Consultancy from "./pages/research/Consultancy";
import Facilities from "./pages/research/Facilities";

import NBA from "./pages/accreditation/NBA";
import NAAC from "./pages/accreditation/NAAC";
import ISO from "./pages/accreditation/ISO";


import IEDCInizio from "./pages/research/IEDCInizio";




import AnnualAcademicReport from "./pages/AnnualAcademicReport";
import AnnualFinanceReport from "./pages/AnnualFinanceReport";


import ContactUs from "./pages/ContactUs";

import LandingPopup from "./components/LandingPopup";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
   
    <TooltipProvider>
      <Toaster />
      <Sonner />

      <BrowserRouter>
        <LandingPopup />

        {/* ✅ GLOBAL HEADER */}
  

        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<AboutPage />} /> {/* ✅ ADD THIS */}
          <Route path="/admission" element={<AdmissionPage />} />
          <Route path="/ugc-guidelines-doc" element={<UGCDoc />} />

          {/* MORE SECTION */}
          <Route path="/more/staff" element={<Staff />} />
          <Route path="/more/pta" element={<PTA />} />
          <Route path="/more/alumni" element={<Alumni />} />
          <Route path="/more/career" element={<Career />} />
          <Route path="/more/clubs-committees" element={<ClubsAndCommittees />} />
          <Route path="/more/clubs" element={<Clubs />} />
          <Route path="/more/nss" element={<NSS />} />
          <Route path="/more/sae-ieee" element={<SAE_IEEE />} />
          <Route path="/more/committees" element={<Committees />} />
          <Route path="/more/clubs/literature" element={<LiteratureClub />} />
          <Route path="/more/clubs/dance" element={<DanceClub />} />
          <Route path="/more/clubs/music" element={<MusicClub />} />
          <Route path="/more/clubs/catalyst" element={<CatalystClub />} />
          <Route path="/more/clubs/magazine" element={<MagazineClub />} />

          <Route path="*" element={<NotFound />} />
          <Route path="/academics" element={<AcademicsPage />} />
          <Route path="/autonomous" element={<AutonomousPage />} />
          <Route path="/exams" element={<ExaminationsPage />} />
          <Route path="/departments" element={<DepartmentsPage />} />
          <Route path="/placement" element={<PlacementPage />} />
          <Route path="/facilities" element={<FacilitiesPage />} />
          <Route path="/accreditation" element={<AccreditationPage />} />
          <Route path="/research" element={<ResearchPage />} />
          <Route path="/about/principal" element={<Principal />} />
          <Route path="/about/vision-mission" element={<VisionMission />} />
          <Route path="/about/management" element={<Management />} />

          <Route path="/about/administration" element={<Administration />} />
          <Route path="/profile/:id" element={<ProfilePage />} />
          <Route path="/about/bog" element={<BOG />} />
<Route path="/about/organogram" element={<Organogram />} />
<Route path="/about/disclosure" element={<Disclosure />} />
<Route path="/about/idp" element={<IDP />} />
<Route path="/about/annual-report" element={<AnnualReport />} />
<Route path="/about/approvals" element={<Approvals />} />

{/* Admission Link Pages */}
<Route path="/admission/process-policy" element={<ProcessAndPolicy />} />
<Route path="/admission/fee-structure" element={<FeeStructure />} />
<Route path="/admission/fee-refund-policy" element={<FeeRefundPolicy />} />
<Route path="/admission/prospectus" element={<Prospectus />} />

<Route path="/about/rti" element={<RTI />} />
<Route path="/about/bodies" element={<Bodies />} />
<Route path="/about/councils" element={<Councils />} />
<Route path="/about/mous" element={<MOUs />} />


<Route path="/academics/programmes" element={<Programmes />} />
<Route path="/academics/iqac" element={<IQAC />} />
<Route path="/academics/ugc" element={<UGC />} />
<Route path="/ugc-info/:slug" element={<UgcInformationPage />} />
<Route path="/academics/calendar" element={<Calendar />} />
<Route path="/academics/syllabus" element={<Syllabus />} />
<Route path="/academics/bodies" element={<Bodies />} />
<Route path="/academics/councils" element={<Councils />} />
<Route path="/academics/mous" element={<MOUs />} />



<Route path="/autonomous/coe-ktu" element={<CoEKTU />} />
<Route path="/autonomous/coe-auto" element={<CoEAuto />} />
<Route path="/autonomous/notifications" element={<AutonomousNotifications />} />
<Route path="/autonomous/timetable" element={<TimeTable />} />
<Route path="/autonomous/results" element={<Results />} />
<Route path="/autonomous/manual" element={<Manual />} />



<Route path="/facilities/library" element={<Library />} />
<Route path="/facilities/halls" element={<Halls />} />
<Route path="/facilities/amenity" element={<Amenity />} />
<Route path="/facilities/gallery" element={<Gallery />} />
<Route path="/facilities/hostel" element={<Hostel />} />
<Route path="/facilities/health" element={<Health />} />
<Route path="/facilities/conveyance" element={<Conveyance />} />
<Route path="/facilities/canteen" element={<Canteen />} />
<Route path="/facilities/campus" element={<Campus />} />
<Route path="/facilities/sports" element={<Sports />} />
<Route path="/facilities/disabled" element={<Disabled />} />
<Route path="/facilities/international" element={<International />} />

{/* Library Subpages */}
<Route path="/facilities/library/events" element={<LibEvents />} />
<Route path="/facilities/library/manual" element={<LibManual />} />
<Route path="/facilities/library/rules" element={<LibRules />} />
<Route path="/facilities/library/resources" element={<LibResources />} />
<Route path="/facilities/library/lending-policy" element={<LibLendingPolicy />} />
<Route path="/facilities/library/committee" element={<LibCommittee />} />




<Route path="/exams/timetable" element={<ExamTimetable />} />
<Route path="/exams/results" element={<ExamResults />} />
<Route path="/exams/notifications" element={<ExamNotifications />} />

<Route path="/departments/civil" element={<Civil />} />
<Route path="/departments/cse" element={<CSE />} />
<Route path="/departments/eee" element={<EEE />} />
<Route path="/departments/ece" element={<ECE />} />
<Route path="/departments/mech" element={<MECH />} />
<Route path="/departments/aiml" element={<AIML />} />
<Route path="/departments/basic" element={<Basic />} />
<Route path="/departments/datascience" element={<DataScience />} />
<Route path="/departments/agri" element={<Agri />} />

<Route path="/placement/cell" element={<PlacementCell />} />
<Route path="/placement/recruiters" element={<Recruiters />} />
<Route path="/placement/records" element={<PlacementRecords />} />



<Route path="/academics/programmes/civil" element={<Civil />} />
<Route path="/academics/programmes/cse" element={<CSEProg />} />
<Route path="/academics/programmes/eee" element={<EEEProg />} />
<Route path="/academics/programmes/ece" element={<ECEProg />} />
<Route path="/academics/programmes/mech" element={<MECHProg />} />
<Route path="/academics/programmes/aiml" element={<AIMLProg />} />
<Route path="/academics/programmes/agri" element={<AgriProg />} />
<Route path="/academics/programmes/datascience" element={<DataScience />} />
<Route path="/academics/programmes/professional" element={<Professional />} />


 <Route path="/hostel" element={<Hostel />} />
 <Route path="/Campus" element={<Campus />} />
  <Route path="/DepartmentsPage" element={<DepartmentsPage />} />
 <Route path="/ContactPage" element={<ContactPage />} />



  <Route path="/academics/councils" element={<Councils />} />
  <Route path="/academics/councils/college" element={<CollegeCouncil />} />
  <Route path="/academics/councils/academic" element={<AcademicCouncil />} />
  <Route path="/academics/councils/student" element={<StudentCouncil />} />
  <Route path="/academics/councils/iic" element={<IIC />} />





<Route path="/autonomous/ugc-order" element={<UGCOrder />} />
<Route path="/autonomous/ktu-order" element={<KTUOrder />} />
<Route path="/autonomous/stc" element={<StcAutonomous />} />
<Route path="/autonomous/governing-body" element={<GoverningBody />} />
<Route path="/autonomous/advisory-board" element={<AdvisoryBoard />} />
<Route path="/autonomous/academic-council" element={<AcademicCouncilAuto />} />
<Route path="/autonomous/board-of-studies" element={<BoardOfStudies />} />

{/* BOS Subpages */}
<Route path="/academics/bos/civil" element={<BOSCivil />} />
<Route path="/academics/bos/cse" element={<BOSCSE />} />
<Route path="/academics/bos/eee" element={<BOSEEE />} />
<Route path="/academics/bos/ece" element={<BOSECE />} />
<Route path="/academics/bos/mech" element={<BOSMECH />} />
<Route path="/academics/bos/aiml" element={<BOSAIML />} />
<Route path="/academics/bos/agriculture" element={<BOSAgri />} />
<Route path="/academics/bos/basic" element={<BOSBasic />} />

<Route path="/research/rd" element={<RD />} />
<Route path="/research/iedc" element={<IEDC />} />
<Route path="/research/ipr" element={<IPR />} />
<Route path="/research/incubation" element={<Incubation />} />
<Route path="/research/consultancy" element={<Consultancy />} />
<Route path="/research/facilities" element={<Facilities />} />

<Route path="/accreditation/nba" element={<NBA />} />
<Route path="/accreditation/naac" element={<NAAC />} />
<Route path="/accreditation/iso" element={<ISO />} />

<Route path="/research/iedc/inizio" element={<IEDCInizio />} />


<Route path="/contact-us" element={<ContactUs />} />

<Route path="/annual-academic-report" element={<AnnualAcademicReport />} />
<Route path="/annual-finance-report" element={<AnnualFinanceReport />} />
        </Routes>

        <ChatWidget />
        <SocialSidebar />

      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;