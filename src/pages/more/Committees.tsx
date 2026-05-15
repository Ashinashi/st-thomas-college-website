import Header from "@/components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "@/components/Footer";

const committees = [
  "Anti Ragging Committee",
  "Ethics Committee",
  "Internal Complaints Committee (ICC)",
  "Planning and Monitoring Committee",
  "Students Grievance Redressal Committee",
  "Institution’s Innovation Council (IICs)",
  "College Sports Council",
  "Equal Opportunity Cell",
  "Socio-Economically Disadvantaged Group (SEDG) Cell",
  "SC/ST Committee",
  "OBC Cell",
  "Minority Cell",
  "PTA Executive Committee",
  "Career Guidance and Placement Cell",
  "Women Grievance Redressal Cell",
  "Anti-Sexual Harassment Committee"
];

const Committees = () => {
  return (
    <div className=" bg-slate-50 flex flex-col pt-10">
      <Header />
      <PageBanner title="Committees @ STC" />

      <div className="container mx-auto px-4 md:px-8 py-16 flex-grow max-w-6xl">

        {/* TITLE */}
        

        {/* DESCRIPTION */}
        <div className="bg-white p-6 rounded-xl shadow mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            List of Committees
          </h2>

          <p className="text-slate-700 leading-relaxed mb-4">
            The institute has a Head of Department for each department and a 
            class tutor for every class. A course committee is formed with two 
            faculty members and four students, which meets every semester to 
            review academic progress.
          </p>

          <p className="text-slate-700 leading-relaxed mb-4">
            Non-teaching staff assist in laboratory work, examinations, and 
            documentation. The Training & Placement division handles student 
            training and placement activities. Faculty members actively 
            participate in academic, administrative, and non-statutory committees.
          </p>

          <p className="text-slate-700 leading-relaxed mb-4">
            Regular training programs are conducted to prepare faculty for 
            leadership roles. Mentorship is implemented across all departments 
            and monitored by the Principal. The Governing Body provides autonomy 
            to the Academic Council to lead academic initiatives effectively.
          </p>

          <p className="text-slate-700 leading-relaxed">
            Each committee meets at least once every semester to evaluate 
            progress, review policies, and implement improvements to enhance 
            institutional performance.
          </p>
        </div>

        {/* COMMITTEE LIST */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-semibold mb-6">
            Committees at a Glance
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {committees.map((item, index) => (
              <div
                key={index}
                className="p-4 border rounded-lg hover:shadow-md hover:bg-primary/5 transition duration-300 text-sm font-medium"
              >
                {index + 1}. {item}
              </div>
            ))}
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
};

export default Committees;