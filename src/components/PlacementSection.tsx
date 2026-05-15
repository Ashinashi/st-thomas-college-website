import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageSquare } from "lucide-react";

// 20 dummy placement students
const students = [
  { id: 1, name: "Kenz M Saju", dept: "Computer Science (CSE)", company: "Wipro", img: "/images/placements/student1.jpg" },
  { id: 2, name: "Jesna Anna Thomas", dept: "Computer Science (CSE)", company: "Virtusa", img: "/images/placements/student2.jpg" },
  { id: 3, name: "Gayathry K P", dept: "Agriculture Engineering (AE)", company: "Tech Mahindra", img: "/images/placements/student3.jpg" },
  { id: 4, name: "Fayaz P M", dept: "Artificial Intelligence (AI&ML)", company: "TCS", img: "/images/placements/student4.jpg" },
  { id: 5, name: "Emmanuael B", dept: "", company: "Tata Elxsi", img: "/images/placements/student5.jpg" },
  { id: 6, name: "Cheriyan V Sharon", dept: "Computer Science (CSE)", company: "Sutherland", img: "/images/placements/student6.jpg" },
  { id: 7, name: "Babitha Raju", dept: "Computer Science (CSE)", company: "Poornam Info Vision", img: "/images/placements/student7.jpg" },
  { id: 8, name: "Mesmin Shreya Manoj", dept: "Agriculture Engineering (AE)", company: "Pivot Systems", img: "/images/placements/student8.jpg" },
  { id: 9, name: "Alwin Anto", dept: "Computer Science (CSE)", company: "Orion Innovation", img: "/images/placements/student9.jpg" },
  { id: 10, name: "Ashkal Ashraf", dept: "Artificial Intelligence (AI&ML)", company: "Impaqutive", img: "/images/placements/student10.jpg" },
  { id: 11, name: "Ahamed Ashif", dept: "Computer Science (CSE)", company: "Maryamatha", img: "/images/placements/student11.jpg" },
  { id: 12, name: "Mohamed Sinan BA", dept: "Artificial Intelligence (AI&ML)", company: "Infosys", img: "/images/placements/student12.jpg" },
  { id: 13, name: "Nandan R Ajay", dept: "Artificial Intelligence (AI&ML)", company: "IBS Software", img: "/images/placements/student13.jpg" },
  { id: 14, name: "Mohammed Nabeel", dept: "Civil Engineering (CE)", company: "HTC", img: "/images/placements/student14.jpg" },
  { id: 15, name: "Milin Gigy", dept: "Agriculture Engineering (AE)", company: "Hexaware", img: "/images/placements/student15.jpg" },
  { id: 16, name: "Arjun Gopakumar", dept: "Artificial Intelligence (AI&ML)", company: "HEKK", img: "/images/placements/student16.jpg" },
  { id: 17, name: "Nandhu Anil", dept: "Computer Science (CSE)", company: "Experion", img: "/images/placements/student17.jpg" },
  { id: 18, name: "Kevin Simon Koshy", dept: "Artificial Intelligence (AI&ML)", company: "Capgemini", img: "/images/placements/student18.jpg" },
  { id: 19, name: "Joel Anil Chacko", dept: "Computer Science (CSE)", company: "7edge", img: "/images/placements/student19.jpg" },
  { id: 20, name: "Athira Rajan ", dept: "Computer Science (CSE)", company: "6D Technologies", img: "/images/placements/student20.jpg" },
  { id: 21, name: "Aromal Satheesh ", dept: "Computer Science (CSE)", company: "6D Technologies", img: "/images/placements/student21.jpg" },
];


// recruiters.js
// recruiters.js
export const recruiters = [
  { name: "TCS", logo: "https://images.ctfassets.net/7xz1x21beds9/4cTq1jt8uh8jnBgvWbpKOV/663b48744791bd4e5ca178ae503d4916/Tata_Consultancy_Services_Logo.svg.png?w=1029&h=1029&q=90&fm=png" },
  { name: "Infosys", logo: "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg" },
  { name: "Wipro", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg" },
  { name: "Virtusa", logo: "https://4.bp.blogspot.com/_cj-AVUzQ3b0/TT_gB9E3_PI/AAAAAAAABnc/FEMlIfgVMNs/s1600/Virtusa_Logo-750398.jpg" },
  { name: "IBM", logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" },
  { name: "Marymatha", logo: "https://marymathagroup.com/assets/img/logo-w.png" },
  { name: "Muthoot Homez", logo: "https://www.muthootrealestate.com/builders-in-trivandrum/images/Homez-Logo.png" },
  { name: "Poornam Info Vision", logo: "https://poornam.com/wp-content/uploads/2021/10/poornam-lg1-1-1.png" },
  { name: "Virima", logo: "https://itassetmanagement.net/wp-content/uploads/2020/06/virima.png" },
  { name: "Impaqtive", logo: "https://cdn.prod.website-files.com/646e09f7466d263962e8107a/669e417b1f73f9f74b626ea6_logo-impaqtive.png" },
  { name: "6D Technologies", logo: "https://www.6dtechnologies.com/wp-content/uploads/2023/08/6d-logo-color.png" },
  { name: "Speridian Technologies", logo: "https://cdn.brandfetch.io/ideSxFS2a_/w/100/h/100/theme/dark/logo.png?c=1bxid64Mup7aczewSAYMX&t=1774723489550" },
  { name: "Stanadyne", logo: "data:image/webp;base64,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" },
  { name: "Sutherland", logo: "https://logodix.com/logo/1854448.png" },
  { name: "Tech Mahindra", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Tech_Mahindra_New_Logo.svg/1280px-Tech_Mahindra_New_Logo.svg.png" },
  { name: "Hexaware", logo: "https://seeklogo.com/images/H/hexaware-technologies-logo-7B3964C6E5-seeklogo.com.png" },
  { name: "Experion Technologies", logo: "https://www.topdevelopers.co/upload/20161109110813617866914.png" },
  { name: "Orion Innovation", logo: "https://tse1.mm.bing.net/th/id/OIP.1fFG0eW3hs8BmsBmYNct4wHaDG?w=1000&h=419&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "FACE Prep", logo: "https://www.facultyplus.com/wp-content/uploads/2022/07/face.png" },
  { name: "Quest Global", logo: "https://seekvectorlogo.com/wp-content/uploads/2018/11/quest-software-vector-logo.png" },
  { name: "TuringMinds.Ai", logo: "https://www.turingmind.ai/assets/TuringMind-B52tsP19.png" },
  { name: "Maveric Systems", logo: "data:image/webp;base64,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" },
  { name: "7EDGE", logo: "https://d22l44zwcewv59.cloudfront.net/pprofile-a73wnqsv4zwpu/en-US/image.png" },
  { name: "IBS Software", logo: "https://th.bing.com/th/id/OIP.EvGSOx9BfJ0MmRsurvVRbwAAAA?w=273&h=90&c=7&r=0&o=7&pid=1.7&rm=3" },
  { name: "EKK", logo: "https://tse2.mm.bing.net/th/id/OIP.m4uUA7p8rss8YmMYA6jWUQHaCx?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "VVDN Technologies", logo: "https://www.ti.com/content/dam/ticom/images/identities/third-party/u-w/vvdn-logo.png" },
  { name: "CareStack", logo: "https://carestack.zendesk.com/hc/theming_assets/01HZP67Q5CEZK6YSW0BMWN2FC3" },
  { name: "Electrifex", logo: "https://talents.electrifex.com/static/assets/img/logo.png" },
  { name: "Kaynes Technology", logo: "https://www.kaynestechnology.co.in/img/KaynesLogoNew.png" },
  { name: "Amrita Technologies", logo: "https://rhtapps.redhat.com//media/partners/3488d34c3390be2c2bd268c295927973-Amrita_logo.png" },
  { name: "Mitsogo", logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvZTMwODQxNGQtZTI2Zi00MWFlLWE5NzYtZDUyMTVkNWMzMTI2LzE0NWE0NTk1LTYzOGUtNGY2Zi05ZWY1LWI5ZjUwZmI3NzM2ZS5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjEyMDAsImhlaWdodCI6NjI3LCJmaXQiOiJjb250YWluIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MH19fX0=" },
  { name: "Litmus7", logo: "https://intranet.litmus7.com/img/litmus7-logo.png" },
  { name: "White Track Technologies", logo: "https://tse2.mm.bing.net/th/id/OIP.foQIQ6aonyPhE00sUK_XewHaBz?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "Turbolab", logo: "https://turbolab.in/wp-content/uploads/2024/07/Artboard-1-100-1.jpg" },
  { name: "Tenneco", logo: "https://theshopmag.com/wp-content/uploads/2020/01/tenneco-2019-storelogo-450x100.png" },
  { name: "Brakes India", logo: "https://autocomponentsindia.com/wp-content/uploads/2021/06/Brakes-India.png" },
  { name: "Tata Elxsi", logo: "https://companieslogo.com/img/orig/TATAELXSI.NS-a2e870d8.png?t=1720244494" },
  { name: "Pivot Systems", logo: "https://pivotsystems.io/wp-content/uploads/2025/07/main-logo.png" },
  { name: "HTC", logo: "https://1000logos.net/wp-content/uploads/2021/05/HTC-logo.png" },
  { name: "Capgemini", logo: "data:image/webp;base64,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" }
];



const getCompanyLogo = (companyName: string) => {
  const recruiter = recruiters.find((r) => r.name === companyName);
  return recruiter ? recruiter.logo : null;
};

const StudentCard = ({ student }: { student: any }) => (
  <div className="w-[240px] md:w-[280px] mx-3 flex flex-col rounded-[24px] overflow-hidden bg-[#288195] shrink-0 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
    <div className="h-[240px] md:h-[280px] w-full bg-white relative p-4">
      <div className="w-full h-full rounded-[16px] overflow-hidden shadow-sm">
        <img
          src={student.img}
          alt={student.name}
          className="w-full h-full object-cover hover:scale-105 transition duration-700 ease-out"
        />
      </div>
    </div>
    <div className="p-5 flex flex-col text-left relative bg-[#288195] z-10">
      <div className="flex items-center space-x-2 text-[#fde047] text-[12px] md:text-sm font-semibold mb-2 tracking-wide opacity-95">
        <span className="w-2 h-2 rounded-full bg-[#fde047] shadow-[0_0_8px_rgba(253,224,71,0.6)]"></span>
        <span className="truncate">Placed in {student.company}</span>
      </div>
      <div className="pr-12">
        <h3 className="font-bold text-white text-lg md:text-xl leading-tight truncate tracking-wide">{student.name}</h3>
        <p className="text-white/80 text-[12px] md:text-[13px] mt-1 truncate font-medium tracking-wider">{student.dept}</p>
      </div>
      
      {(() => {
        const logo = getCompanyLogo(student.company);
        return logo ? (
          <div className="absolute right-4 bottom-5 w-12 h-12 md:w-14 md:h-14 rounded-[14px] bg-white p-2.5 flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.15)] ring-4 ring-[#288195] transition-transform hover:scale-110 duration-300">
            <img src={logo} alt={student.company} className="max-w-full max-h-full object-contain" />
          </div>
        ) : (
          <div className="absolute right-4 bottom-5 w-12 h-12 md:w-14 md:h-14 rounded-[14px] bg-white p-2.5 flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.15)] ring-4 ring-[#288195] text-[#288195] transition-transform hover:scale-110 duration-300">
            <MessageSquare size={24} />
          </div>
        );
      })()}
    </div>
  </div>
);

const PlacementSection = () => {
  const inViewRef = useRef(null);
  const isInView = useInView(inViewRef, { once: true });

  const halfLen = Math.ceil(recruiters.length / 2);
  const row1Recruiters = recruiters.slice(0, halfLen);
  const row2Recruiters = recruiters.slice(halfLen);

  const RecruiterCard = ({ recruiter }: { recruiter: any }) => (
    <div className="mx-3 md:mx-4 px-3 md:px-5 py-3 md:py-4 bg-white shrink-0 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center min-w-[160px] h-[80px] md:min-w-[200px] md:h-[100px] hover:shadow-md transition-all duration-300 grayscale hover:grayscale-0">
      {recruiter.logo && (
        <img
          src={recruiter.logo}
          alt={`${recruiter.name} logo`}
          className="w-full h-full max-h-[80px] object-contain scale-110"
          onError={(e) => {
            e.currentTarget.style.display = "none";
            const text = e.currentTarget.parentElement.querySelector(".fallback-text");
            if (text) text.classList.remove("hidden");
          }}
        />
      )}
      <span className="fallback-text hidden text-sm font-bold text-center text-slate-800">
        {recruiter.name}
      </span>
    </div>
  );

  return (
    <section className="pt-16 md:pt-24 pb-8 md:pb-12 bg-slate-50 overflow-hidden" ref={inViewRef}>
      
{/* Replace your animation CSS inside <style> with this */}

<style>
{`
@keyframes marquee-left {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

@keyframes marquee-right {
  0% {
    transform: translateX(-50%);
  }
  100% {
    transform: translateX(0);
  }
}

.animate-left {
  animation: marquee-left 60s linear infinite;
}

.animate-right {
  animation: marquee-right 60s linear infinite;
}

.mask-horizontal-fade {
  mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
  -webkit-mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
}
`}
</style>
{/* Campus Placements Section Only */}
<div className="mb-24 w-full">
  <div className="container mx-auto px-4 md:px-8 text-center mb-12">
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="text-3xl md:text-5xl font-bold text-slate-900"
    >
      Campus Placements 2025
    </motion.h2>
  </div>

  <div className="relative w-full overflow-hidden flex mask-horizontal-fade py-4">

    {/* ROW 1 */}
    <div className="flex animate-left whitespace-nowrap shrink-0 py-10">
      {students.map((student) => (
    <div
  key={`p1-${student.id}`}
  className="w-[210px] md:w-[240px] mx-2 flex flex-col rounded-[24px] overflow-hidden bg-[#288195] shrink-0 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
>
      {/* IMAGE */}
  <div className="h-[220px] md:h-[250px] w-full bg-white p-3">
    <div className="w-full h-full rounded-[16px] overflow-hidden shadow-sm">
      <img
        src={student.img}
        alt={student.name}
        className="w-full h-full object-cover hover:scale-105 transition duration-700"
      />
    </div>
  </div>

        {/* TEXT ONLY */}
  <div className="p-4 text-center bg-[#288195]">
    <h3 className="font-bold text-white text-base md:text-lg leading-tight">
      {student.name}
    </h3>
    <p className="text-white/80 text-xs md:text-sm mt-1 font-medium">
      {student.dept}
    </p>
  </div>
</div>
      ))}
    </div>

    {/* DUPLICATE LOOP */}
    <div className="flex animate-left whitespace-nowrap shrink-0 py-4">
      {students.map((student) => (
        <div
          key={`p2-${student.id}`}
          className="w-[240px] md:w-[280px] mx-3 flex flex-col rounded-[24px] overflow-hidden bg-[#288195] shrink-0 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          {/* IMAGE */}
          <div className="h-[240px] md:h-[280px] w-full bg-white p-4">
            <div className="w-full h-full rounded-[16px] overflow-hidden shadow-sm">
              <img
                src={student.img}
                alt={student.name}
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>
          </div>

          {/* TEXT ONLY */}
          <div className="p-5 text-center bg-[#288195]">
            <h3 className="font-bold text-white text-lg md:text-xl leading-tight">
              {student.name}
            </h3>
            <p className="text-white/80 text-sm md:text-base mt-2 font-medium">
              {student.dept}
            </p>
          </div>
        </div>
      ))}
    </div>

  </div>
</div>
{/* Replace ONLY Top Recruiters section with this */}

{/* Recruiters */}
<div className="w-full">
  <div className="text-center mb-10">
    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
      Top Recruiters
    </h2>
  </div>

  <div className="overflow-hidden space-y-6 mask-horizontal-fade">

    {/* ROW 1 */}
    <div className="relative w-full overflow-hidden">
      <div className="flex w-max animate-left">
        {[...row1Recruiters, ...row1Recruiters, ...row1Recruiters, ...row1Recruiters].map(
          (r, i) => (
            <RecruiterCard key={`r1-${i}`} recruiter={r} />
          )
        )}
      </div>
    </div>

    {/* ROW 2 */}
    <div className="relative w-full overflow-hidden">
      <div className="flex w-max animate-right">
        {[...row2Recruiters, ...row2Recruiters, ...row2Recruiters, ...row2Recruiters].map(
          (r, i) => (
            <RecruiterCard key={`r2-${i}`} recruiter={r} />
          )
        )}
      </div>
    </div>

  </div>
</div>

    </section>
  );
};

export default PlacementSection;