// import React from "react";

// const Eligibility = () => {
//   return (
//     <div>
//       <div className="main_content">
//         <div className="table-responsive">
//           <table className="table table-bordered align-middle">
//             <thead>
//               <tr className="align-middle">
//                 <th>Program Name</th>
//                 <th>Eligibility</th>
//                 <th>Mandatory Courses at 10 +2 level</th>
//                 <th>Other relevant course(s) for this discipline</th>
//               </tr>
//             </thead>

//             <tbody>
//               <tr>
//                 <td style={{ width: "18%" }}>
//                   B.Tech First Year{" "}
//                   <span style={{ color: "#C4161C" }}>
//                     <b>Indian Students</b>
//                   </span>
//                 </td>

//                 <td>
//                   Passed 10+2 examination with Physics and Mathematics as
//                   compulsory subjects along with one of Chemistry/ Computer
//                   Science/ Electronics/ Information Technology/ Biology/
//                   Informatics Practices/ Biotechnology/ Technical Vocational
//                   subject/ Agriculture/ Engineering Graphics/ Business Studies /
//                   Entrepreneurship.
//                   <br />
//                   <br />
//                   Obtained at least 45% marks (40% marks in case of candidates
//                   belonging to reserved category) in the above subjects taken
//                   together.
//                   <br />
//                   OR
//                   <br />
//                   Passed D.Voc. Stream in the same or allied sector.
//                   <br />
//                   <br />
//                   <i>
//                     (The University will offer suitable bridge courses such as
//                     Mathematics, Physics, Engineering Drawing, etc., for the
//                     students coming from diverse backgrounds to prepare level
//                     playing field and desired learning outcomes of the
//                     programme)
//                   </i>
//                 </td>

//                 <td rowSpan={2} style={{ verticalAlign: "middle" }}>
//                   Physics, Maths
//                 </td>

//                 <td rowSpan={2} style={{ verticalAlign: "middle" }}>
//                   Chemistry/ Computer Science/ Electronics/ Information
//                   Technology/ Biology/ Informatics Practices/ Biotechnology/
//                   Technical Vocational subject/ Agriculture/ Engineering
//                   Graphics/ Business Studies / Entrepreneurship
//                 </td>
//               </tr>

//               <tr>
//                 <td>
//                   B.Tech First Year{" "}
//                   <span style={{ color: "#C4161C" }}>
//                     <b>International Students</b>
//                   </span>
//                 </td>

//                 <td>
//                   International Students eligibility as per SCIE norms.
//                   <br />
//                   <br />
//                   Please follow link{" "}
//                   <a
//                     href="https://www.scie.ac.in"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="redtext"
//                   >
//                     www.scie.ac.in
//                   </a>
//                 </td>
//               </tr>

//               <tr>
//                 <td>Lateral Entry</td>

//                 <td>
//                   Passed Minimum THREE years/ TWO year (Lateral Entry) Diploma
//                   examination with at least 45% marks (40% marks in case of
//                   candidates belonging to reserved category) in ANY branch of
//                   Engineering and Technology.
//                   <br />
//                   OR
//                   <br />
//                   Passed B.Sc. Degree from a recognized University as defined by
//                   UGC, with at least 45% marks (40% marks in case of candidates
//                   belonging to reserved category) and passed 10+2 examination
//                   with Mathematics as a subject.
//                   <br />
//                   OR
//                   <br />
//                   Passed B. Voc/3-year D.Voc. Stream in the same or allied
//                   sector.
//                   <br />
//                   <br />
//                   <i>
//                     (The University will offer suitable bridge courses such as
//                     Mathematics, Physics, Engineering Drawing, etc., for the
//                     students coming from diverse backgrounds to achieve desired
//                     learning outcomes of the program)
//                   </i>
//                 </td>

//                 <td colSpan={2}></td>
//               </tr>
//             </tbody>
//           </table>
//         </div>

//         <div className="paddingBoth">
//           <div className="table-responsive custom-table">
//             <table className="table table-bordered mb-0">
//               <thead>
//                 <tr>
//                   <th colSpan={5} className="text-center align-middle">
//                     Reservation Policy for all Program
//                   </th>
//                 </tr>
//               </thead>

//               <tbody>
//                 <tr>
//                   <td className="align-middle">
//                     <b>I. Within the sanctioned intake</b>
//                   </td>

//                   <td className="align-middle">a) SC (In Percentage)</td>

//                   <td className="align-middle">b) ST (In Percentage)</td>

//                   <td className="align-middle">
//                     c) Person with Disability (PwD) (In Percentage)
//                   </td>

//                   <td className="align-middle">d) NRI (In Percentage)</td>
//                 </tr>

//                 <tr>
//                   <td>&nbsp;</td>
//                   <td className="align-middle">15</td>
//                   <td className="align-middle">7.5</td>
//                   <td className="align-middle">3</td>
//                   <td className="align-middle">5</td>
//                 </tr>

//                 <tr>
//                   <td className="align-middle">
//                     <b>II. Over and above the sanctioned intake</b>
//                   </td>

//                   <td className="align-middle">
//                     a) Kashmiri Migrants (In Seats with a maximum of 10 seats in
//                     the Institute)
//                   </td>

//                   <td className="align-middle">
//                     b) Foreign National / Overseas Citizen of India / children
//                     of the Indian Workers in the Gulf countries (In percentage
//                     per course)
//                   </td>

//                   <td>&nbsp;</td>
//                   <td>&nbsp;</td>
//                 </tr>

//                 <tr>
//                   <td>&nbsp;</td>
//                   <td className="align-middle">2</td>
//                   <td className="align-middle">15</td>
//                   <td>&nbsp;</td>
//                   <td>&nbsp;</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </div>

//         <div className="redtext">
//           * Subject to AICTE guidelines.
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Eligibility;



'use client';

import React, { useState } from 'react';
import { Row, Col, Badge } from 'react-bootstrap';
import { FileText, Hourglass, ChevronRight } from 'lucide-react';
import '@/app/css/admission.css';

interface ProgrammeItem {
  id: number;
  title: string;
  batch: string;
  pdfUrl: string;
  pending?: boolean;
}

const btechProgrammeData: ProgrammeItem[] = [
  {
    id: 1,
    title: 'Provisional Programme Structure ',
    batch: '2026-2030',
    pdfUrl: '/pdf/programmes/btech-robot-auto/program-structure/B-Tech-2026-30-RA-Prosvional-PS-1.pdf',
  },
    {
    id: 2,
    title: 'Programme Structure ',
    batch: '2025-2029',
    pdfUrl: '/pdf/programmes/btech-robot-auto/program-structure/BTech-RA-2025-29-PS.pdf',
  },
     {
    id: 3,
    title: 'Programme Structure ',
    batch: ' 2023-2027',
    pdfUrl: '/pdf/programmes/btech-robot-auto/program-structure/PS_SIT-PuneBTech.pdf',
  },
     {
    id: 4,
    title: 'Programme Structure ',
    batch: ' 2021-2025',
    pdfUrl: '/pdf/programmes/btech-robot-auto/program-structure/Robotics-and-Automation-2021-25-1.pdf',
  },
     {
    id: 5,
    title: 'Programme Structure ',
    batch: '2024-2028',
    pdfUrl: '/pdf/programmes/btech-robot-auto/program-structure/SITPBTRnA_2024_2028-1.pdf',
  },
      {
    id: 6,
    title: 'Programme Structure ',
    batch: '2022-2026',
    pdfUrl: '/pdf/programmes/btech-robot-auto/program-structure/SITPuneBTechRnA202226.pdf',
  },
 
];

const mtechProgrammeData: ProgrammeItem[] = [
  {
    id: 1,
    title: 'M.Tech Robotics and Automation Program Structure',
    batch: '2026-28',
    pdfUrl:
      '/pdf/programmes/btech-robot-auto/program-structure/mtech/PS-SIT-Intelligence-2026-2028.pdf',
  },
  {
    id: 2,
    title: 'M.Tech Robotics and Automation Program Structure',
    batch: '2025-27',
    pdfUrl:
      '/pdf/programmes/btech-robot-auto/program-structure/mtech/MTech-RA-2025-2027-R02.pdf',
  },
  {
    id: 3,
    title: 'M.Tech Robotics and Automation Program Structure',
    batch: '2024-26',
    pdfUrl:
      '/pdf/programmes/btech-robot-auto/program-structure/mtech/mtech-2024-26.pdf',
  },
  {
    id: 4,
    title: 'M.Tech Robotics and Automation Program Structure',
    batch: '2023-25',
    pdfUrl:
      '/pdf/programmes/btech-robot-auto/program-structure/mtech/M-Tech-RA-2023-25-R02.pdf',
  },
  {
    id: 5,
    title: 'M.Tech Robotics and Automation Program Structure',
    batch: '2022-24',
    pdfUrl:
      '/pdf/programmes/btech-robot-auto/program-structure/mtech/PSSIT-Pune-2022-24.pdf',
  },
  {
    id: 6,
    title: 'M.Tech Robotics and Automation Program Structure',
    batch: '2021-23',
    pdfUrl:
      '/pdf/programmes/btech-robot-auto/program-structure/mtech/PSSIT-2021-23.pdf',
  },
];

export default function ProgrammeStructurePage() {
  const [activeTab, setActiveTab] = useState('btech');

  const handleOpenPDF = (url?: string) => {
    if (!url) return;

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div>
      <div className="main_content">
        <div className="programme-wrapper">
            
            <div className="heading innerpageheading">
              Curriculum
            </div>

            <div className="admission-tabs">
              <ul className="nav nav-tabs" role="tablist" aria-label="Curriculum">
                <li className="nav-item" role="presentation">
                  <button
                    className={`nav-link${activeTab === 'btech' ? ' active' : ''}`}
                    id="curriculum-btech-tab"
                    type="button"
                    role="tab"
                    aria-controls="curriculum-btech-panel"
                    aria-selected={activeTab === 'btech'}
                    onClick={() => setActiveTab('btech')}
                  >
                    B.Tech
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className={`nav-link${activeTab === 'mtech' ? ' active' : ''}`}
                    id="curriculum-mtech-tab"
                    type="button"
                    role="tab"
                    aria-controls="curriculum-mtech-panel"
                    aria-selected={activeTab === 'mtech'}
                    onClick={() => setActiveTab('mtech')}
                  >
                    M.Tech
                  </button>
                </li>
              </ul>

              <div className="tab-content admission-tabs-content">
                <div
                  className={`tab-pane fade${activeTab === 'btech' ? ' show active' : ''}`}
                  id="curriculum-btech-panel"
                  role="tabpanel"
                  aria-labelledby="curriculum-btech-tab"
                  hidden={activeTab !== 'btech'}
                  tabIndex={0}
                >
                  <ProgrammeList items={btechProgrammeData} onOpenPDF={handleOpenPDF} />
                </div>
                <div
                  className={`tab-pane fade${activeTab === 'mtech' ? ' show active' : ''}`}
                  id="curriculum-mtech-panel"
                  role="tabpanel"
                  aria-labelledby="curriculum-mtech-tab"
                  hidden={activeTab !== 'mtech'}
                  tabIndex={0}
                >
                  <ProgrammeList items={mtechProgrammeData} onOpenPDF={handleOpenPDF} />
                </div>
              </div>
            </div>
          </div>
      </div>
    </div>
  );
}

function ProgrammeList({
  items,
  onOpenPDF,
}: {
  items: ProgrammeItem[];
  onOpenPDF: (url?: string) => void;
}) {
  return (
    <div className="programme-list">
      {items.map((item) => (
        <div
          key={item.id}
          className="programme-card"
          onClick={() => onOpenPDF(item.pdfUrl)}
          style={{ cursor: 'pointer' }}
        >
          <Row className="align-items-center">
            <Col xs={10} md={11}>
              <div className="d-flex align-items-center gap-3">
                <div className="small-icon-box">
                  {item.pending ? (
                    <Hourglass size={28} strokeWidth={2} />
                  ) : (
                    <FileText size={28} strokeWidth={2} />
                  )}
                </div>
                <div className="flex-grow-1">
                  <div className="d-flex flex-wrap flex-column flex-md-row align-items-md-center gap-2">
                    <h5 className="programme-title mb-0">
                      {item.title} {item.batch}
                    </h5>
                    {item.pending && (
                      <Badge className="pending-badge">
                        <Hourglass size={14} className="me-1" />
                        Approval is pending
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </Col>
            <Col xs={2} md={1} className="text-end">
              <ChevronRight size={30} className="arrow-icon" />
            </Col>
          </Row>
        </div>
      ))}
    </div>
  );
}
