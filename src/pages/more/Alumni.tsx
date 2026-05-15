import Header from "@/components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "@/components/Footer";

const Alumni = () => {
  return (
    <div className=" bg-slate-50 flex flex-col pt-10">
      <Header />
      <PageBanner title="Alumni" />
      <div className="container mx-auto px-4 md:px-8 py-20 flex-grow">
        
        {/* TITLE */}
        

        {/* INTRODUCTORY CONTENT */}
        <p className="text-slate-700 mb-6">
          The Alumni Association at St. Thomas College of Engineering and Technology fosters a lifelong bond between the institution and its graduates. Our alumni community is a vital part of our institution’s growth, serving as mentors, industry guides, and partners in various academic and professional initiatives. Through engagement activities, reunions, and professional networking opportunities, we aim to keep our alumni connected with each other and with their alma mater.
        </p>

        <h2 className="text-2xl font-semibold text-navy mb-4">Objectives of the Alumni Association</h2>
        <ul className="list-disc list-inside text-slate-700 mb-6 space-y-2">
          <li>Promote Networking: Facilitate networking among alumni to support career growth, professional collaboration, and personal development.</li>
          <li>Mentorship and Guidance: Encourage alumni to mentor current students, guiding them in career choices, internships, and entrepreneurship.</li>
          <li>Strengthen Institutional Bonds: Enhance the connection between alumni and the college, fostering pride and engagement in college initiatives and achievements.</li>
          <li>Resource Mobilization: Mobilize resources and support for the college, contributing to scholarships, research, and infrastructure development.</li>
          <li>Support Lifelong Learning: Organize seminars, workshops, and knowledge-sharing events to support alumni and student learning beyond the classroom.</li>
          <li>Encourage Social Responsibility: Promote activities that enable alumni to contribute to society and uphold the values instilled during their education.</li>
        </ul>

        <p className="text-slate-700 mb-6">
          We invite all our alumni to stay engaged, participate actively, and be an integral part of our ongoing journey toward excellence. Through the Alumni Association, we are building a future that celebrates the achievements of our past while inspiring new generations.
        </p>

        {/* Alumni Enrollment */}
        <h2 className="text-2xl font-semibold text-navy mb-4">Alumni Enrollment</h2>
        <p className="text-slate-700 mb-6">Click here</p>

        {/* Committee Members */}
        <h2 className="text-2xl font-semibold text-navy mb-4">Committee Members</h2>
        <div className="overflow-x-auto mb-8">
          <table className="min-w-full border border-slate-300 rounded-lg">
            <thead className="bg-slate-200">
              <tr>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Position/Designation</th>
                <th className="px-4 py-2 text-left">Contact Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-300">
              <tr><td className="px-4 py-2">Dr. Ajit Prabhu V</td><td>Chairman - Principal</td><td>principal@stthomascollege.ac.in</td></tr>
              <tr><td className="px-4 py-2">Prof. Bejoy Antony</td><td>Vice President, Associate Professor- ECE</td><td>bejoy@stthomascollege.ac.in</td></tr>
              <tr><td className="px-4 py-2">Prof. Rathish Ravindran</td><td>Member – Associate Professor - ME</td><td>rathish@stthomascollege.ac.in</td></tr>
              <tr><td className="px-4 py-2">Prof. Saritha V</td><td>Member - Assistant Professor- CE</td><td>saritha@stthomascollege.ac.in</td></tr>
              <tr><td className="px-4 py-2">Prof. Rahul Gopal</td><td>Member – Assistant Professor - CSE</td><td>rahulg@stthomascollege.ac.in</td></tr>
              <tr><td className="px-4 py-2">Prof. Renjith V.K. P</td><td>Treasurer – Assistant Professor – EEE</td><td>vkprenjith@stthomascollege.ac.in</td></tr>
              <tr><td className="px-4 py-2">Prof. Sunu Suresh</td><td>Member – Assistant Professor – Basic Science</td><td>sunusandeep089@gmail.com</td></tr>
              <tr><td className="px-4 py-2">Prof. Ansuya A</td><td>Member – Assistant Professor – ECE</td><td>ansuya@stthomascollege.ac.in</td></tr>
              <tr><td className="px-4 py-2">Mr. Aswin Krishna</td><td>Member – Alumni</td><td>aswinkrishna64@gmail.com</td></tr>
              <tr><td className="px-4 py-2">Mr. Vishal Raman</td><td>Member – Alumni</td><td>vishalraman140895@gmail.com</td></tr>
              <tr><td className="px-4 py-2">Mr. Aswin M Nair</td><td>Member – Alumni</td><td>Ashwinnair2k@gmail.com</td></tr>
            </tbody>
          </table>
        </div>

        {/* PDF Viewer */}
        <div className="w-full h-[85vh] rounded-xl overflow-hidden border shadow">
          <iframe
            src="/pdfs/Alumni-Registration.pdf"
            title="Alumni Registration"
            className="w-full h-full"
          />
        </div>

        {/* Download Button */}
        <div className="text-center mt-6">
          <a
            href="/pdfs/Alumni-Registration.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary text-white px-6 py-2 rounded-lg font-medium hover:opacity-90 transition"
          >
            Download PDF
          </a>
        </div>

      </div>
      <Footer />
    </div>
  );
};

export default Alumni;
