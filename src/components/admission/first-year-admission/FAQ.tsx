"use client";

import { useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { Accordion } from "react-bootstrap";
import Table from "@/components/ui/Table";
import "@/app/css/admission.css";

interface FAQItem {
  question: string;
  answer: string;
  schedule?: {
    schedule: string;
    date: string;
  }[];
}

const scheduleColumns = [
  { key: "schedule", title: "Schedule" },
  { key: "date", title: "Date" },
];

const admissionFAQs: FAQItem[] = [
  {
    question:
      "1) What are the available B.Tech. streams and their respective intake capacities for SIT First Year Engineering admissions?",
    answer:
      "The available B.Tech. streams and their respective intake capacities for SIT First Year Engineering admissions are as follows:\n\n• B.Tech. Artificial Intelligence and Machine Learning: 180 seats\n• B.Tech. Civil Engineering: 60 seats\n• B.Tech. Computer Science and Engineering: 180 seats\n• B.Tech. Electronics and Telecommunication Engineering: 180\n• B.Tech. Mechanical Engineering: 60 seats\n• B.Tech. Robotics and Automation: 60 seats\n• B.Tech. Robotics and Artificial Intelligence: 60 seats\n\nCandidates can choose their preferred stream based on their choice.",
  },
  {
    question:
      "2) What are the important dates for the admission process, including registration, test dates, and the start of the B.Tech program at Symbiosis Institute of Technology?",
    answer: "",
    schedule: [
      {
        schedule: "SITEEE Registration commences on",
        date: "12th December 2025",
      },
      {
        schedule: "SET/SITEEE Registration and Payment Closes",
        date: "April 15, 2026 (Wednesday)",
      },
      {
        schedule: "Admit Card Live on (www.set-test.org)",
        date: "SET/SITEEE Test 01: April 24, 2026 (Friday); Test 02: April 30, 2026 (Thursday)",
      },
      {
        schedule: "SITEEE Computer Based Test (CBT)",
        date: "Test 01: 2nd May 2026 (Saturday) - 11:30 am to 12:30 pm; Test 02: 10th May 2026 (Sunday) - 11:30 am to 12:30 pm",
      },
      {
        schedule: "Announcement of SITEEE Exam Result",
        date: "20th May 2026",
      },
      {
        schedule:
          "Last Date of Institute Registration Fee for Merit Listing (Rs. 1000/-)",
        date: "21st May, 2026",
      },
      {
        schedule: "Declaration of First merit list of SITEEE",
        date: "25th May 2026",
      },
      {
        schedule: "Declaration of Second merit list of SITEEE",
        date: "3rd June 2026",
      },
      {
        schedule: "Declaration of Third merit list of SITEEE",
        date: "15th June 2026",
      },
      {
        schedule: "Declaration of Fourth merit list of SITEEE",
        date: "21st July 2026 (tentative)",
      },
      {
        schedule: "JEE(Main)/Any State Registration commenced on",
        date: "3rd November 2025",
      },
      {
        schedule: "Last date of online Registration",
        date: "14th August 2026",
      },
      {
        schedule:
          "Last Date of Online Document Uploading for JEE(Main) 1st Merit List",
        date: "22nd April 2026",
      },
      {
        schedule: "Declaration of first merit list of JEE (Main)",
        date: "24th April 2026",
      },
      {
        schedule:
          "Last Date of Online Document Uploading for JEE(Main) 2nd Merit List",
        date: "8th May 2026",
      },
      {
        schedule: "Declaration of 2nd merit list of JEE (Main)",
        date: "11th May 2026",
      },
      {
        schedule:
          "Last Date of Online Document Uploading for JEE(Main) 3rd Merit List",
        date: "22nd May 2026",
      },
      {
        schedule: "Declaration of 3rd merit list of JEE (Main)",
        date: "25th May 2026",
      },
      {
        schedule:
          "Last Date of Online Document Uploading for JEE (Main) 4th Merit List",
        date: "2 June 2026, up to 5:00 PM",
      },
      {
        schedule: "Declaration of 4th Merit List of JEE (Main)",
        date: "3 June 2026",
      },
      {
        schedule:
          "Last Date of Online Document Uploading for JEE (Main) 5th Merit List",
        date: "13th June 2026",
      },
      {
        schedule: "Declaration of 5th Merit List of JEE (Main)",
        date: "15th June 2026",
      },
      {
        schedule:
          "Last Date of Online Document Uploading for JEE (Main) 6th Merit List",
        date: "25th June 2026",
      },
      {
        schedule: "Declaration of 6th Merit List of JEE (Main)",
        date: "21st July 2026 (tentative)",
      },
      {
        schedule: "Declaration of first merit list of ASGEEE",
        date: "3rd Week of June 2026",
      },
      {
        schedule: "Programme Commencement",
        date: "20th July 2026",
      },
      {
        schedule:
          "Last Date of Online Document Uploading for ASGEEE 1st Merit List",
        date: "25th June 2026",
      },
      {
        schedule: "Declaration of 1st Merit List of ASGEEE",
        date: "27th June 2026",
      },
      {
        schedule: "Declaration of 2nd Merit List of ASGEEE",
        date: "21st July 2026 (tentative)",
      },
    ],
  },
  {
    question:
      "3) How can candidates apply for SIT First Year Engineering admissions through different entrance exams?",
    answer:
      "Candidates can apply for SIT First Year Engineering admissions through the following methods:\n\n• SITEEE: Candidates need to register on the provided link and appear for the SIT Engineering Entrance Exam (SITEEE).\n• JEE (Main): Register using the link. Admissions will be based on their 2026 JEE (Main) scores.\n• Any State Government Exam: Register at the designated portal. Admissions will be based on their 2026 State Government Engineering Entrance Exam scores.\n\nFor updates on registration links, candidates are advised to check the official SIT website regularly.",
  },
  {
    question:
      "4) What is the syllabus for the Symbiosis Entrance Test (SET) for Engineering programs?",
    answer:
      "The syllabus for the Symbiosis Entrance Test (SET) for Engineering programs is based on the CBSE Class 11 and Class 12 curriculum for Physics, Mathematics, and Chemistry.\n\nFor detailed topics, a link to the syllabus will be provided on the official website soon. Candidates are advised to refer to the CBSE curriculum for preparation in the meantime.",
  },
  {
    question: "5) Will the admission rounds be conducted online?",
    answer:
      "Yes, the admission rounds will be conducted online. Candidates will get an offered branch letter on mail after the merit is generated.",
  },
  {
    question:
      "6) What are the registration instructions and fee details for SITEEE candidates applying to Symbiosis Institute of Technology?",
    answer:
      "The registration process and fee details for SITEEE candidates are as follows:\n\n• SITEEE Entrance Test Registration Fee: INR 2250/- per test (Non-refundable and non-transferable).\n• Institute Registration Fee (SIT Pune): INR 1000/- (Non-refundable and non-transferable).\n• Important Note: Both SITEEE test registration and SIT Pune institute registration are mandatory for admission to first-year B.Tech programs at SIT Pune.\n\nBoth registrations must be completed to secure eligibility for the admission process.",
  },
  {
    question:
      "7) What are the registration instructions and fee details for JEE (Main)/Any State Government Engineering Entrance Exam candidates applying to Symbiosis Institute of Technology?",
    answer:
      "The registration process and fee details are as follows:\n\n• Registration Link: [Online Registration - SIT2026](https://ezapp26.ishinfo.com/SIT2026/register/)\n• Registration Fee: INR 1500/-.\n• Fee waiver: The registration fee is waived for candidates who have already paid the SITEEE and SIT Pune registration fees (INR 2250 + INR 1000).\n\nEnsure you complete the registration process on time to be considered for admission through JEE (Main) or Any State Government Engineering Entrance Exam scores.",
  },
  {
    question:
      "8) Do candidates need to register separately for SITEEE and JEE (Main) / State Government Entrance Examination-based admissions, and is there an additional registration fee required?",
    answer:
      "Yes, candidates are required to register separately for both SITEEE and JEE (Main) / Any State Government Engineering Entrance Examination-based admissions.\n\nHowever, there is no additional registration fee for JEE (Main) or Any State Government Engineering Entrance Examination if the candidate has already paid the registration fee for SITEEE.",
  },
  {
    question:
      "9) Is registration mandatory for the 2026 SIT admissions, and what happens if a candidate does not complete it?",
    answer:
      "Yes, registration is mandatory for the 2026 SIT admissions. Candidates who do not complete the registration process will not be considered for the admission process and will not be eligible for counselling or seat allotment. It is essential to complete the registration to participate in the admission procedure.",
  },
  {
    question:
      "10) Can a candidate with a PCM aggregate below 45% (General category) or 40% (Reserved category) in the 12th standard secure admission at SIT if they have a good competitive exam score?",
    answer:
      "No, candidates must meet the minimum PCM aggregate requirement of 45% for the General category and 40% for the Reserved category in the 12th standard. Admission is not possible at SIT if the aggregate percentage in the defined subjects falls below these thresholds, regardless of their competitive exam score.\n\nEngineering Streams specific 12th Eligibility criteria as per AICTE guideline [click here](https://www.sitpune.edu.in/b-tech-first-year-admission-procedure).",
  },
  {
    question:
      "11) What are the specific documents required to be uploaded for the Symbiosis Institute of Technology (SIT) B.Tech admissions, and where should candidates submit them?",
    answer:
      "The following documents are required for SIT B.Tech admissions:\n\n• Entrance Examination Score Card 2026: SITEEE / JEE(Main) / Any State Government Engineering Entrance Examination (Compulsory).\n• 12th Mark List: Not compulsory for admission rounds due to delayed board results. E-mark sheets may be uploaded when available on the examination board's website. Minimum PCM % (45% for General, 40% for Reserved category) is a mandatory eligibility requirement.\n• Address Proof (Compulsory).\n• Caste Certificate (Compulsory if applicable).\n• Gap Certificate (Compulsory if applicable).\n• Change of Name Certificate (if applicable).\n• Persons with Disabilities (PwD) Certificate: Issued by the Symbiosis Centre for Health Care (Compulsory if applicable).\n• Soft Copy of Candidate Photograph (Compulsory).\n\nSubmission Process:\nCandidates should email the documents to [btechadmissions@sitpune.edu.in](mailto:btechadmissions@sitpune.edu.in) and [btechdocuments@sitpune.edu.in](mailto:btechdocuments@sitpune.edu.in). Ensure all required documents are submitted correctly to avoid delays in the admission process.",
  },
  {
    question:
      "12) Which web browsers are compatible for registering on the SIT Pune 2026 application portal?",
    answer:
      "The SIT Pune 2026 application portal is compatible with the following web browsers:\n\n• Internet Explorer: Version 6.0 or above.\n• Other Browsers: Mozilla Firefox, Google Chrome, and similar browsers also support the application portal.\n\nCandidates are advised to use updated versions of their preferred browsers for a smooth registration process.",
  },
  {
    question:
      "13) How can I enable JavaScript in my browser to complete the registration for SIT Pune?",
    answer:
      "To enable JavaScript and complete the registration for SIT Pune, follow these steps:\n\n1. Open your browser and navigate to Tools > Internet Options.\n2. Go to the Security tab and click on Custom Level.\n3. Scroll down to the section labeled Scripting.\n4. Under Active Scripting, select Enable and click OK.\n5. Refresh the page and proceed with the registration again.\n\nEnsure JavaScript is enabled for a smooth registration process.",
  },
  {
    question:
      "14) How can candidates use their SIT SITEEE/JEE/ASGEEE 2026 ID or email and password in the admission process?",
    answer:
      "Candidates can use their SIT SITEEE/JEE/ASGEEE 2026 ID or registered email and password for the following purposes during the SIT admission process:\n\n• Filling the Application Form: Log in to complete and submit the SIT application form.\n• Checking \"My Mail\": Access important updates and notifications regarding the admission process.\n• Modifying Personal Details: Update or correct personal information if needed.\n\nEnsure you keep your login credentials secure and readily available for all admission-related activities.",
  },
  {
    question:
      "15) What should candidates do if they do not receive a confirmation email within 24 hours of registration?",
    answer:
      "Candidates should receive a confirmation email within 24 hours of registration. If they do not, they are advised to:\n\n• Contact via Email: Send an email to [btechadmissions@sitpune.edu.in](mailto:btechadmissions@sitpune.edu.in) and [siusupport@ishinfo.com](mailto:siusupport@ishinfo.com) for assistance.\n• Check Spam/Junk Folder: Ensure the email hasn't been filtered into spam or junk folders.\n\nThis will help resolve the issue promptly and ensure smooth processing of their application.",
  },
  {
    question:
      "16) Is it mandatory to complete both Part-1 and Part-2 of the registration form for JEE(Main)/ASGEEE to participate in the admission process for SIT Pune?",
    answer:
      "Yes, it is mandatory to complete and submit both Part-1 and Part-2 of the registration form to participate in the SIT Pune admission process. Candidates who fail to submit both parts of the registration form will not be eligible to participate in the admission counselling rounds. Ensure that both sections are completed before the deadline to avoid disqualification.",
  },
  {
    question:
      "17) Where should candidates send payment-related queries for SIT admissions registration, and what information should they include?",
    answer:
      "Candidates should send payment-related queries to [siusupport@ishinfo.com](mailto:siusupport@ishinfo.com).\n\nWhen sending the query, they must include the following information:\n\n• A screenshot of the transaction as proof of payment.\n• Additional details such as registration number and payment date (if applicable).\n\nThis will help resolve the issue promptly.",
  },
  {
    question:
      "18) Do candidates need to upload all required documents in Part-2 of the registration form for JEE(Main)/ASGEEE admission process?",
    answer:
      "Yes, it is compulsory for candidates to upload all required documents in Part-2 of the registration form to complete the admission process. Failure to upload the necessary documents may result in not being considered for the admission process.",
  },
  {
    question:
      "19) What email address should I contact if I am facing issues with document uploading during the SIT Pune registration process?",
    answer:
      "If you encounter issues with document uploading during the SIT Pune registration process, you can send an email to [btechadmissions@sitpune.edu.in](mailto:btechadmissions@sitpune.edu.in) and [btechdocuments@sitpune.edu.in](mailto:btechdocuments@sitpune.edu.in) for assistance. Make sure to include details of the issue and any relevant screenshots to help resolve the problem quickly.",
  },
  {
    question:
      "20) How will branch allocation be handled for registered candidates, and what happens if a candidate does not get their preferred branch?",
    answer:
      "Candidates can select their preferred order of branches while filling the registration form. Branch allocation will be based on merit and seat availability.\n\nIf a candidate does not get their preferred branch and chooses not to pay for the currently allotted seat, they will be automatically added to the waiting list for their higher branch preferences. Notifications will be sent as and when the respective waiting lists are updated.\n\nThis process applies to all admission rounds, including those based on SITEEE, JEE (Main), or Any State Government Engineering Entrance Examination.",
  },
  {
    question:
      "21) Is there a specific cut-off score required for qualifying in the SITEEE/JEE/ASGEEE entrance exam?",
    answer:
      "No, there is no specific cut-off for the SITEEE/JEE/ASGEEE entrance exam. Candidates are evaluated based on their performance, and the selection is done according to the overall merit and seat availability.",
  },
  {
    question: "22) Where can I find the detailed fee structure for 2026 at SIT Pune?",
    answer:
      "For the detailed fee structure for 2026, please [click here](https://www.sitpune.edu.in/fees-structure). This will give you comprehensive information regarding the fees for the various programs.",
  },
  {
    question:
      "23) Is the branch allocation confirmed only after paying the first installment of academic fees and the refundable institute deposit?",
    answer:
      "Yes, the branch allocation is confirmed only after the payment of the first installment of academic fees and the refundable institute deposit. Candidates must complete these payments for their branch to be officially allocated.",
  },
  {
    question:
      "24) Is it possible for a candidate to apply online for a branch change after paying the fees for the allocated branch?",
    answer:
      "Yes, candidates can apply online through Candidate Portal for a branch change after paying the fees for the currently allocated branch. The request will be considered based on seat availability and merit.",
  },
  {
    question:
      "25) Are hostel facilities available for first-year B.Tech students, and how are they allocated?",
    answer:
      "Yes, hostel facilities are available for first-year B.Tech students at Symbiosis Institute of Technology. Hostel accommodation is provided on a first-come, first-served basis, so students are advised to apply early to secure a seat.",
  },
  {
    question:
      "26) What is the procedure for applying for hostel accommodation at Symbiosis Institute of Technology, and when should candidates pay the hostel and mess fees?",
    answer:
      "To apply for hostel accommodation at Symbiosis Institute of Technology, candidates must follow these steps:\n\n• Apply Online: While paying the 1st installment of academic fees, candidates should apply for hostel requirements in the finance module of the portal.\n• Approval and Fee Payment: Once the hostel accommodation is approved, candidates must pay the Hostel/Mess fees as per the instructions.\n\nFor further details, candidates can email [hostelallotment@sitpune.edu.in](mailto:hostelallotment@sitpune.edu.in). For information on hostel fees, please [click here](https://www.sitpune.edu.in/fees-structure).",
  },
  {
    question:
      "27) How should candidates submit their original documents for the admission process?",
    answer:
      "Candidates must upload soft copies of their original documents (ensuring they are clear and readable) on the online document uploading portal using their registration login credentials.",
  },
  {
    question:
      "28) Where can I find the rules for admission cancellation and refunds?",
    answer:
      "For the admission cancellation and refund rules, please refer to the University Refund Rules. You can find the detailed information by [click here](https://www.sitpune.edu.in/assets/pdf/brochure2024/Circular%206%20of%202024%20(1).pdf).",
  },
  {
    question:
      "29) What is the procedure to cancel a confirmed seat for Symbiosis Institute of Technology admissions?",
    answer:
      "To cancel a confirmed seat at Symbiosis Institute of Technology, follow these steps:\n\n1. For B. Tech Admission Cancellation, use the [admission cancellation link](http://siufinance.ishinfo.com/UGStudentAdmission).\n2. Log in to the Admission Finance Portal using your SET/JEE(Main)/ASGEEE ID and password to access the student module.\n3. Submit an Online Cancellation Request: Fill in the required admission information on the portal, then complete and submit the cancellation request form.\n4. Confirmation of Cancellation: The seat cancellation process will be finalized after submission.",
  },
  {
    question:
      "30) Are students required to purchase their own books and stationery for Symbiosis Institute of Technology, and what resources are available on campus?",
    answer:
      "Yes, students are required to purchase their own books and stationery. To assist with this, a bookseller will be arranged on campus by the institute.\n\nAdditionally, students are encouraged to utilize the institute's well-equipped library and online resources for access to relevant books, journals, periodicals, and other academic materials. These resources provide comprehensive support for their studies.",
  },
  {
    question:
      "31) Will the institute provide uniforms for students, and are there specific days when wearing the uniform is mandatory?",
    answer:
      "Yes, the institute will arrange uniforms for all students. Wearing the uniform is mandatory on specific weekdays, as determined by the institute. Students will be informed about the designated uniform days at the start of the academic session.",
  },
  {
    question:
      "32) What amenities and facilities are provided in the hostel rooms at Symbiosis Institute of Technology?",
    answer:
      "The hostel rooms at Symbiosis Institute of Technology are equipped with the following amenities:\n\n• Wi-Fi connectivity\n• Bed\n• Mattress\n• Table and Chair\n• Cupboard\n• Bucket and Mug\n\nThese facilities ensure a comfortable and convenient stay for students.",
  },
  {
    question:
      "33) What qualifications and backgrounds do the faculty members at Symbiosis Institute of Technology have?",
    answer:
      "The faculty members at Symbiosis Institute of Technology are highly qualified, with several holding doctorates or fellowships from prestigious universities worldwide, including:\n\n• Carnegie Mellon University, USA\n• RMIT University, Australia\n• Pennsylvania State University, USA\n\nFor more details about the faculty and their academic achievements, please [click here](https://www.sitpune.edu.in/).",
  },
  {
    question: "34) How can I reach the institute?",
    answer:
      "You can refer to the following Google Map location for directions to the institute: [Google Map](https://www.sitpune.edu.in/contactus).",
  },
];

const internationalFAQs: FAQItem[] = [
  {
    question:
      "1) How can candidates apply for SIT First Year Engineering admissions under the international category?",
    answer:
      "Candidates can apply for SIT First Year Engineering admissions under the international category through the Symbiosis Centre of International Education (SCIE).\n\nThe admission process for international students is managed by SCIE, and candidates must follow the specific guidelines and procedures provided by them. For more details, candidates are advised to visit the SCIE website ([http://scie.ac.in/](http://scie.ac.in/)) or contact the SCIE office.",
  },
  {
    question:
      "2) What is the admission process for international students at Symbiosis Institute of Technology?",
    answer:
      "International students can apply under the international category. Their admissions are managed through the Symbiosis Centre of International Education (SCIE). For more details, visit [http://www.scie.ac.in](http://www.scie.ac.in).",
  },
  {
    question:
      "3) What is the difference between Foreign Nationals and NRIs at Symbiosis Institute of Technology?",
    answer:
      "Foreign Nationals are individuals who hold a non-Indian passport, whereas NRIs (Non-Resident Indians) are Indian passport holders. Both NRI and Foreign Nationals are considered subsets of International Students.",
  },
  {
    question:
      "4) I have completed my education abroad (e.g., O'Level from London and A'Level from Bangladesh). How should I proceed with the admission process?",
    answer:
      "You can apply for admission under the category of International students. For further assistance, contact the International Office of Symbiosis or the Symbiosis Centre for International Education (SCIE) at [http://www.scie.ac.in](http://www.scie.ac.in).",
  },
  {
    question:
      "5) Is it necessary to be in Pune to apply for admission to Symbiosis Institute of Technology?",
    answer: "No, it is not necessary to be in Pune. The entire admission process is conducted online.",
  },
  {
    question:
      "6) How are seats allotted to international students at Symbiosis Institute of Technology?",
    answer:
      "Seats for international students are allotted on a first-come, first-serve basis.",
  },
  {
    question:
      "7) Is the hostel fee different for international students at Symbiosis Institute of Technology?",
    answer:
      "No, the hostel fee is the same for both international students and regular students.",
  },
  {
    question:
      "8) What activities are organized for international students at Symbiosis Institute of Technology?",
    answer:
      "The Symbiosis Centre of International Education (SCIE) organizes events for international and foreign students from time to time. Some of these events are also held at the institute level.",
  },
  {
    question:
      "9) How far is the Symbiosis Institute of Technology campus from the nearest airport?",
    answer: "The campus is approximately 25 kilometers from the airport by car.",
  },
  {
    question: "10) How can I reach the institute?",
    answer:
      "You can refer to the following Google Map location for directions to the institute: [Google Map](https://www.sitpune.edu.in/contactus).",
  },
];

const renderInlineText = (text: string): ReactNode[] =>
  text
    .split(/(\[[^\]]+\]\((?:https?:\/\/|mailto:)[^)]+\)|\*\*[^*]+\*\*)/g)
    .map((part, index) => {
      const link = part.match(/^\[([^\]]+)\]\(((?:https?:\/\/|mailto:)[^)]+)\)$/);
      if (link) {
        return (
          <a
            className="redlink"
            href={link[2]}
            key={index}
            target={link[2].startsWith("mailto:") ? undefined : "_blank"}
            rel={link[2].startsWith("mailto:") ? undefined : "noopener noreferrer"}
          >
            {link[1]}
          </a>
        );
      }

      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }

      return part;
    });

const renderAnswer = (answer: string) =>
  answer.split("\n\n").map((paragraph, index) => {
    const lines = paragraph.split("\n");
    const isBulletList = lines.every((line) => line.startsWith("• "));

    if (isBulletList) {
      return (
        <ul className="listingbox" key={index}>
          {lines.map((line) => (
            <li key={line}>{renderInlineText(line.slice(2))}</li>
          ))}
        </ul>
      );
    }

    return (
      <p key={index} style={{ whiteSpace: "pre-line" }}>
        {renderInlineText(paragraph)}
      </p>
    );
  });

const FAQ = () => {
  const [activeTab, setActiveTab] = useState<"admissions" | "international">(
    "admissions",
  );
  const [activeAdmissionKey, setActiveAdmissionKey] = useState<string | null>("0");
  const [activeInternationalKey, setActiveInternationalKey] =
    useState<string | null>("0");

  const renderFAQAccordion = (
    items: FAQItem[],
    activeKey: string | null,
    setActiveKey: Dispatch<SetStateAction<string | null>>,
  ) => (
    <Accordion
      activeKey={activeKey}
      onSelect={(eventKey) => setActiveKey(eventKey as string | null)}
    >
      {items.map((faq, index) => (
        <Accordion.Item
          eventKey={index.toString()}
          key={faq.question}
          className="faq_item"
        >
          <Accordion.Header>
            <div className="faq_header">{faq.question}</div>
          </Accordion.Header>
          <Accordion.Body>
            {faq.answer && renderAnswer(faq.answer)}
            {faq.schedule && (
              <Table
                columns={scheduleColumns}
                data={faq.schedule}
                wrapperClassName="table-responsive"
                tableClassName="student_project_table"
              />
            )}
          </Accordion.Body>
        </Accordion.Item>
      ))}
    </Accordion>
  );

  return (
    <section className="main_content">
      <div className="faq_section">
        <div className="heading innerpageheading">
          Frequently Asked Questions
        </div>

        <div className="admission-tabs">
          <ul
            className="nav nav-tabs"
            role="tablist"
            aria-label="First-year admission FAQs"
          >
            <li className="nav-item" role="presentation">
              <button
                className={`nav-link${activeTab === "admissions" ? " active" : ""}`}
                id="first-year-admissions-faq-tab"
                type="button"
                role="tab"
                aria-controls="first-year-admissions-faq-panel"
                aria-selected={activeTab === "admissions"}
                onClick={() => setActiveTab("admissions")}
              >
                Admissions Related FAQs
              </button>
            </li>
            <li className="nav-item" role="presentation">
              <button
                className={`nav-link${activeTab === "international" ? " active" : ""}`}
                id="first-year-international-faq-tab"
                type="button"
                role="tab"
                aria-controls="first-year-international-faq-panel"
                aria-selected={activeTab === "international"}
                onClick={() => setActiveTab("international")}
              >
                International Students
              </button>
            </li>
          </ul>
        </div>

        <div
          className="mt-4"
          id="first-year-admissions-faq-panel"
          role="tabpanel"
          aria-labelledby="first-year-admissions-faq-tab"
          hidden={activeTab !== "admissions"}
        >
          {renderFAQAccordion(
            admissionFAQs,
            activeAdmissionKey,
            setActiveAdmissionKey,
          )}
        </div>

        <div
          className="mt-4"
          id="first-year-international-faq-panel"
          role="tabpanel"
          aria-labelledby="first-year-international-faq-tab"
          hidden={activeTab !== "international"}
        >
          {renderFAQAccordion(
            internationalFAQs,
            activeInternationalKey,
            setActiveInternationalKey,
          )}
        </div>
      </div>

      <div className="siteee-contact mt-4 mt-md-5">
        <h3 id="jeemain-contact-title">Write to Us</h3>
        <div className="siteee-contact-grid">
          <div>
            <h4>General inquiries</h4>
            <a
              href="mailto:btechadmissions@sitpune.edu.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              btechadmissions@sitpune.edu.in
            </a>
          </div>
          <div>
            <h4>Documents uploading related inquiries</h4>
            <a
              href="mailto:btechdocuments@sitpune.edu.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              btechdocuments@sitpune.edu.in
            </a>
          </div>
          <div>
            <h4>Hostel inquiries</h4>
            <a
              href="mailto:hostelallotment@sitpune.edu.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              hostelallotment@sitpune.edu.in
            </a>
          </div>
          <div>
            <h4>Eligibility inquiries</h4>
            <a
              href="mailto:eligibility@sitpune.edu.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              eligibility@sitpune.edu.in
            </a>
          </div>
          <div>
            <h4>Fees related inquiries</h4>
            <a
              href="mailto:fees@sitpune.edu.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              fees@sitpune.edu.in
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
