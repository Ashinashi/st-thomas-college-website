import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";

type Message = {
  text: string;
  sender: "bot" | "user";
  options?: string[];
  actions?: { label: string; action: "home" | "link"; href?: string }[];
};


const ChatWidget = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const mainOptions = [
  "Admissions open for 2026",
  "Selection Process 2026",
  "Check Eligibility",
  "Our Departments",
  "Application Status",
  "Hostel",
  "Campuses",
  "Frequently Asked Questions",
];
const [messages, setMessages] = useState<Message[]>([
  {
    text: "Welcome! Session - 1 Applications are open. How can I help you today?",
    sender: "bot",
    options: mainOptions, // ✅ attach buttons here
  },
]);
  const [showFAQ, setShowFAQ] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, showFAQ]);



  const faqQuestions = [
    "Am I eligible if I have a 12th-grade aggregate of 45%?",
    "What documents are required for the admission interview?",
    "What are the benefits of studying in an Autonomous engineering college?",
    "Do autonomous colleges provide faster results and certificates?",
    "Are there scholarships for high marks in 12th or top KEAM ranks?",
    "Does the campus have specialized labs for AI, ML, and Robotics?",
    "Are there separate hostels for boys and girls on campus?",
    "What is the total fee structure for a 4-year B.Tech course?",
    "Which MNCs visit the campus for recruitment?",
    "Is there an option to pay the fees in installments?",
  ];

  const QA: Record<string, string> = {
    "Admissions open for 2026": "Admissions for the 2026 batch are now open! You can apply online through our Admission portal.",
    "Selection Process 2026": "Selection is based on 12th-grade marks and KEAM ranks. Shortlisted candidates will be called for counseling.",
    "Check Eligibility": "Candidates need a minimum of 45% aggregate in their 12th-grade Physics, Chemistry, and Math.",
    "Our Departments": "We have Civil, CSE, EEE, ECE, Mechanical, AI&ML, Agriculture Engineering, and Data Science.",
    "Application Status": "Please visit the '/contact' page to verify your application status directly.",
    "Hostel": "Separate secure hostels are available for boys and girls with modern amenities.",
    "Campuses": "Our campus features state-of-the-art facilities, WiFi, central library, and excellent sports grounds.",
  };

  const faqQA: Record<string, string> = {
    "Am I eligible if I have a 12th-grade aggregate of 45%?": "Yes, a minimum of 45% is required to be eligible for our B.Tech admission.",
    "What documents are required for the admission interview?": "You need your 10th & 12th mark sheets, transfer certificate, ID proof, and passport size photos.",
    "What are the benefits of studying in an Autonomous engineering college?": "Autonomous colleges have updated syllabuses, timely exams, modern evaluation schemes, and faster publication of results.",
    "Do autonomous colleges provide faster results and certificates?": "Yes, autonomous colleges have their own Controller of Examinations, ensuring strict adherence to academic calendars and prompt results.",
    "Are there scholarships for high marks in 12th or top KEAM ranks?": "Yes, we offer attractive fee waivers and scholarships for top KEAM rank holders and students with exceptional 12th-grade marks.",
    "Does the campus have specialized labs for AI, ML, and Robotics?": "Absolutely. We have dedicated centers of excellence and modernized labs specifically for AI, Data Science, and Robotics.",
    "Are there separate hostels for boys and girls on campus?": "Yes, separate and fully secure hostel facilities are provided for boys and girls within the campus.",
    "What is the total fee structure for a 4-year B.Tech course?": "The fee structure varies by quota. Please refer to our UGC Guidelines or contact the admission desk at 0479-2369993 for exact details.",
    "Which MNCs visit the campus for recruitment?": "Top companies like TCS, Infosys, Wipro, Tech Mahindra, and Experion frequently conduct campus recruitment drives.",
    "Is there an option to pay the fees in installments?": "Yes, fee payment can be structured into semester-wise installments."
  };

  const QA_LINKS: Record<string, string> = {
    "Admissions open for 2026": "/admission",
    "Selection Process 2026": "/admission",
    "Check Eligibility": "/admission",
    "Our Departments": "/departments",
    "Application Status": "/contact",
    "Hostel": "/facilities/hostel",
    "Campuses": "/facilities/campus",
    "Am I eligible if I have a 12th-grade aggregate of 45%?": "/admission",
    "What documents are required for the admission interview?": "/admission",
    "What are the benefits of studying in an Autonomous engineering college?": "/autonomous",
    "Do autonomous colleges provide faster results and certificates?": "/autonomous",
    "Are there scholarships for high marks in 12th or top KEAM ranks?": "/admission",
    "Does the campus have specialized labs for AI, ML, and Robotics?": "/research/rd",
    "Are there separate hostels for boys and girls on campus?": "/facilities/hostel",
    "What is the total fee structure for a 4-year B.Tech course?": "/admission",
    "Which MNCs visit the campus for recruitment?": "/placement/recruiters",
    "Is there an option to pay the fees in installments?": "/admission"
  };

  const handleHome = () => {
    setMessages((prev) => [
      ...prev,
      {
        text: "Here are the main options again:",
        sender: "bot",
        options: mainOptions,
      },
    ]);
  };

  const handleOptionClick = (option: string) => {
    // Add user message
    setMessages((prev) => [...prev, { text: option, sender: "user" }]);

    if (option === "Frequently Asked Questions") {
      setShowFAQ(true);
      setTimeout(() => {
        setMessages((prev) => [...prev, { text: "Here are some commonly asked questions. Click on any to get the answer:", sender: "bot", options: faqQuestions }]);
      }, 500);
      return;
    }

    // Determine answer
    const answer = QA[option] || faqQA[option] || "I'll connect you with someone who can answer that. Please contact +91 9497444888.";
    const link = QA_LINKS[option] || "/contact";
    
    // Simulate typing delay
    setTimeout(() => {
      setMessages((prev) => [
        ...prev, 
        { 
          text: answer, 
          sender: "bot",
          actions: [
            { label: "Home", action: "home" },
            { 
              label: option === "Admissions open for 2026" ? "Apply Now" : "Go to Page ↗",
              action: "link", 
              href: link 
            }
          ]
        }
      ]);
    }, 600);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    
    setMessages((prev) => [...prev, { text: inputValue, sender: "user" }]);
    setInputValue("");

    setTimeout(() => {
setMessages((prev) => [
  ...prev,
{
  text: "Thank you for your message! Our admission officers aren't available right now, but please contact +91 9497444888 during working hours for direct assistance.",
  sender: "bot",
  options: mainOptions,
},
]);
    }, 800);
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed right-6 bottom-6 w-14 h-14 bg-sky-600 text-white rounded-full flex items-center justify-center hover:bg-sky-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 z-[9999]"
      >
        <MessageSquare className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div className="fixed right-4 bottom-4 md:right-8 md:bottom-8 w-[320px] md:w-[360px] bg-white rounded-2xl shadow-2xl overflow-hidden font-sans border border-slate-200 z-[9999] flex flex-col h-[500px] max-h-[80vh]">
      
      {/* Header */}
      <div className="bg-sky-600 text-white px-5 py-4 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-green-400 relative">
            <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-75"></span>
          </div>
          <span className="font-bold text-[15px]">Admission Assistant</span>
        </div>
        <button
          onClick={() => setOpen(false)}
           className="text-white hover:text-red-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Chat History & Options */}
      <div className="flex-1 p-4 overflow-y-auto bg-slate-50 flex flex-col gap-3">
{messages.map((msg, idx) => (
  <div key={idx}>

    {/* MESSAGE */}
    <div
      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[13.5px] ${
        msg.sender === "user"
          ? "bg-sky-600 text-white self-end"
          : "bg-white text-slate-700"
      }`}
    >
      {msg.text}
    </div>

    {/* ✅ OPTIONS BELOW MESSAGE */}
    {msg.options && (
      <div className="flex flex-col gap-2 mt-2">
        {msg.options.map((item) => (
          <button
            key={item}
            onClick={() => handleOptionClick(item)}
            className="text-left bg-white border px-3 py-2 rounded-lg text-sm hover:bg-sky-50 transition"
          >
            {item}
          </button>
        ))}
      </div>
    )}

    {/* ✅ BUTTONS (HOME / PAGE LINK) BELOW ANSWER */}
    {msg.actions && (
      <div className="flex gap-2 mt-2">
        {msg.actions.map((act, i) => {
          if (act.action === "home") {
            return (
              <button
                key={i}
                onClick={handleHome}
                className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold py-2 px-3 rounded-lg transition text-center"
              >
                {act.label}
              </button>
            );
          }
          if (act.action === "link" && act.href) {
            return (
              <button
                key={i}
                onClick={() => navigate(act.href as string)}
                className="flex-1 bg-sky-100 hover:bg-sky-200 text-sky-700 text-xs font-bold py-2 px-3 rounded-lg transition text-center"
              >
                {act.label}
              </button>
            );
          }
          return null;
        })}
      </div>
    )}

  </div>
))}
        

        <div ref={chatEndRef} />
      </div>

      {/* Input Box Footer */}
      <div className="border-t border-slate-200 p-3 bg-white shrink-0">
        <form 
          className="relative flex items-center"
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type a message..."
            className="w-full bg-slate-100 border-none outline-none text-sm px-4 py-3 rounded-full text-slate-700 pr-12 focus:ring-2 focus:ring-sky-200"
          />
          <button 
            type="submit"
            className="absolute right-2 w-8 h-8 flex items-center justify-center bg-sky-600 hover:bg-sky-700 rounded-full text-white transition-colors"
          >
            <Send className="w-4 h-4 translate-x-[-1px] translate-y-[1px]" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatWidget;