import React from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";

const pageConfig: Record<string, { title: string, p1: string, p2: string, points: string[] }> = {
  "prospectus": {
    title: "Prospectus & Fee Structure",
    p1: "Welcome to our institution's prospectus. We are committed to providing transparent and comprehensive information regarding our academic programs, fee structures, and campus policies to all prospective and current students.",
    p2: "The fee structure is designed to be affordable while ensuring the highest quality of education, modern facilities, and an enriching campus experience. We also offer various scholarships and financial aid programs to support meritorious and needy students.",
    points: [
      "Detailed breakdown of tuition, hostel, and miscellaneous fees.",
      "Information on available scholarships and financial assistance.",
      "Clear guidelines on payment schedules and deadlines.",
      "Policies regarding late fees and payment methods.",
      "Transparency in all financial transactions and charges."
    ]
  },
  "grievance": {
    title: "Student’s Grievance Redressal Committee",
    p1: "Our institution strongly believes in providing a safe, fair, and harmonious environment for all students. The Student's Grievance Redressal Committee is established to address and resolve any complaints or grievances students may face during their academic journey.",
    p2: "We encourage students to confidently express their concerns without fear of victimization. All grievances are handled with utmost confidentiality, fairness, and promptness to ensure a swift and satisfactory resolution.",
    points: [
      "Accessible platform for submitting formal grievances.",
      "Strict confidentiality maintained throughout the redressal process.",
      "Time-bound resolution of all registered complaints.",
      "A dedicated hearing mechanism ensuring fair representation.",
      "Regular review of institutional policies based on student feedback."
    ]
  },
  "fee-refund": {
    title: "Fee Refund Policy",
    p1: "Our fee refund policy is structured in strict accordance with the guidelines prescribed by the University Grants Commission (UGC) and relevant statutory bodies. We believe in complete transparency when it comes to student withdrawals and financial reimbursements.",
    p2: "Students who choose to withdraw their admission within the stipulated timeframe are eligible for appropriate refunds. The administrative processes are streamlined to ensure that refunds are processed smoothly without unnecessary delays.",
    points: [
      "100% refund (minus processing fees) for withdrawals before the designated cutoff.",
      "Pro-rata refunds applicable for specific withdrawal periods.",
      "Clear documentation required for initiating the refund process.",
      "Maximum processing time of 15-30 days for successful refund claims.",
      "No refund policy applies after the final admission closure date."
    ]
  },
  "icc": {
    title: "Internal Complaint Committee",
    p1: "The Internal Complaint Committee (ICC) is an active body dedicated to maintaining a safe and respectful campus environment for all employees and students. It functions proactively to ensure that the institution remains completely free from any form of harassment.",
    p2: "The committee is mandated to conduct impartial investigations into all complaints, offer counseling, and recommend appropriate disciplinary actions. Regular awareness programs are also conducted to educate the college community about appropriate workplace behavior.",
    points: [
      "Zero-tolerance policy towards any form of harassment or discrimination.",
      "Secure and confidential grievance reporting mechanisms.",
      "Committee comprises experienced faculty, legal experts, and student representatives.",
      "Mandatory induction sessions to create awareness among freshers.",
      "Prompt initiation of inquiries within 48 hours of complaint registration."
    ]
  },
  "anti-sexual-harassment": {
    title: "Anti–Sexual Harassment Committee",
    p1: "We are deeply committed to providing an inclusive, secure, and dignified environment for all women on campus. The Anti-Sexual Harassment Committee is established to enforce guidelines that prevent and address issues related to sexual harassment effectively.",
    p2: "Any grievance brought to the committee is reviewed strictly under the statutory framework. The committee not only redresses complaints but also actively fosters an atmosphere of mutual respect, equality, and safety across all departments.",
    points: [
      "Strict enforcement of the POSH (Prevention of Sexual Harassment) Act.",
      "Counseling and psychological support for affected individuals.",
      "Anonymous reporting options to ensure complainant safety.",
      "Severe disciplinary actions, including expulsion or legal proceedings, for the guilty.",
      "Regular workshops promoting gender sensitization and respectful interactions."
    ]
  },
  "anti-ragging": {
    title: "Anti-Ragging Cell",
    p1: "Ragging is a criminal offense and is strictly prohibited in our institution, both within the campus and in the hostels. The Anti-Ragging Cell monitors the campus round the clock to ensure a welcoming and threat-free environment for all incoming students.",
    p2: "Any student found indulging in ragging faces severe penal consequences as per the directives of the Supreme Court of India. The institution guarantees complete anonymity and protection for anyone reporting such incidents.",
    points: [
      "24/7 anti-ragging helpline and active vigilance squads on campus.",
      "Immediate suspension and FIR registration against offenders.",
      "Mandatory anti-ragging undertakings signed by all students and parents.",
      "Regular surprise checks in hostels and common areas.",
      "Counseling and orientation programs promoting senior-junior harmony."
    ]
  },
  "circulars": {
    title: "Circulars and Notices",
    p1: "This section serves as the central repository for all official communications, circulars, and administrative notices released by the college management and university authorities. Timely dissemination of information is crucial for smooth academic operations.",
    p2: "Students, faculty, and staff are requested to regularly check this page to stay updated on impending deadlines, holiday schedules, examination notices, and important institutional policy updates.",
    points: [
      "Real-time updates on academic schedules and policy changes.",
      "Downloadable PDFs of all official signed circulars.",
      "Archived notices for future reference and administrative compliance.",
      "Urgent notifications highlighted for immediate attention.",
      "Direct integration with student and faculty email alerts."
    ]
  },
  "announcements": {
    title: "Announcements",
    p1: "Stay updated with the latest happenings, upcoming events, and urgent broadcasts from St. Thomas College of Engineering & Technology. We believe in keeping our entire community well-informed and connected.",
    p2: "From academic milestones to extracurricular achievements, essential announcements regarding college life will be published here dynamically. Keep an eye out for updates that might require immediate action or participation.",
    points: [
      "Latest updates regarding semester registrations and exams.",
      "Announcements for upcoming technical fests and cultural events.",
      "Important deadlines for scholarship and fee submissions.",
      "Campus drive and placement-related urgent bulletins.",
      "Emergency notifications and holiday declarations."
    ]
  },
  "news": {
    title: "News, Recent Events & Achievements",
    p1: "Celebrate the vibrant life and achievements of our college community here. This section highlights the brilliant accomplishments of our students, faculty, and alumni across academics, sports, and technical competitions.",
    p2: "We take immense pride in fostering an environment where talent thrives. Explore the recaps of our recent seminars, workshops, hackathons, and cultural extravaganzas that make our campus a dynamic hub of learning.",
    points: [
      "Comprehensive coverage of all major campus events and fests.",
      "Highlights of student awards, innovations, and entrepreneurial successes.",
      "Faculty achievements in research, publications, and patents.",
      "Insights from recent guest lectures and industry interactions.",
      "Monthly campus newsletters available for digital download."
    ]
  },
  "reservation-roster": {
    title: "Reservation Roster",
    p1: "Our institution strictly adheres to the reservation policies mandated by the State and Central Government. We ensure equitable access to quality education for all sections of society, fostering a diverse and inclusive learning environment.",
    p2: "The reservation roster is meticulously maintained and updated during every admission cycle to ensure transparency and fairness in the allocation of seats, ensuring compliance with all constitutional provisions.",
    points: [
      "Strict adherence to AICTE and state government reservation norms.",
      "Transparent breakdown of seat matrices during counseling sessions.",
      "Dedicated grievance mechanisms for reservation-related discrepancies.",
      "Support systems in place for all reserved category candidates.",
      "Regular audits of admission records to ensure total compliance."
    ]
  },
  "study-in-india": {
    title: "Study in India Programme Status",
    p1: "As a premier educational institution, we are proud participants in the 'Study in India' initiative. We actively welcome international students from across the globe, offering them world-class infrastructure and a multicultural academic environment.",
    p2: "Our campus is equipped with specialized support systems to assist foreign nationals with their academic journey, visa processes, and cultural assimilation, making us a preferred destination for global education.",
    points: [
      "Dedicated international student support desk and nodal officers.",
      "Assistance with FRRO registration and visa compliance.",
      "Curriculum aligned with global technology and engineering standards.",
      "Cultural exchange programs and localized orientation sessions.",
      "Comfortable and secure residential facilities tailored for international students."
    ]
  },
  "directory": {
    title: "Telephone Directory",
    p1: "For seamless communication and rapid response, we provide this comprehensive telephone directory containing the contact details of all key departments, administrative offices, and academic heads.",
    p2: "Whether you need academic support, hostel assistance, or administrative guidance, the relevant contacts are just a call away. Please ensure you reach out during standard working hours for prompt assistance.",
    points: [
      "Direct extensions for the Principal's and Management offices.",
      "Contact details for all Heads of Departments (HODs) and Deans.",
      "Emergency numbers for campus security and the health center.",
      "Helpdesk numbers for admission and examination queries.",
      "Contact information for hostel wardens and anti-ragging squads."
    ]
  }
};

const UgcInformationPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const data = slug && pageConfig[slug] ? pageConfig[slug] : null;

  if (!data) {
    return (
      <>
        <Header />
        <PageBanner title="Information Not Found" />
        <div className="py-20 text-center">
          <p className="text-xl text-gray-600">The requested information document could not be found.</p>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <PageBanner title={data.title} />
      
      <div className="bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-xl p-8 md:p-12 border border-gray-100">
          
          <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-4 border-gray-200">
            {data.title}
          </h2>

          <div className="prose prose-lg max-w-none text-gray-600 mb-8">
            <p className="mb-4 leading-relaxed text-justify">{data.p1}</p>
            <p className="leading-relaxed text-justify">{data.p2}</p>
          </div>

          <div className="bg-blue-50/50 rounded-lg p-6 border border-blue-100">
            <h3 className="text-xl font-semibold text-blue-900 mb-4">Key Highlights & Procedures</h3>
            <ul className="space-y-3">
              {data.points.map((point, index) => (
                <li key={index} className="flex gap-3 text-gray-700">
                  <span className="text-blue-500 font-bold mt-1">✓</span>
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
      <Footer />
    </>
  );
};

export default UgcInformationPage;
