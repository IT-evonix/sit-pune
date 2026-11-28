"use client";

import React, { useState } from "react";
import { Row, Col, Badge } from "react-bootstrap";
import { FileText, Hourglass, ChevronRight } from "lucide-react";
import "@/app/css/admission.css";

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
    title: "B.Tech Mechanical Engineering Program Structure",
    batch: "2026-30",
    pdfUrl: "/pdf/programmes/btech-mechanical-engineering/program-structure/PS-SIT-Engineering-2026-2030.pdf",
  },
  {
    id: 2,
    title: "B.Tech Mechanical Engineering Program Structure",
    batch: "2025-29",
    pdfUrl: "/pdf/programmes/btech-mechanical-engineering/program-structure/CatStructSIT-PuneBTech-Mechanical-Engineering-2025-2029.pdf",
  },
  {
    id: 3,
    title: "B.Tech Mechanical Engineering Program Structure Mechanical (Dual Degree in collaboration with UEA, UK)",
    batch: "2025-29",
    pdfUrl: "/pdf/programmes/btech-mechanical-engineering/program-structure/PS-SIT-PuneB-Engineering-2025-2029.pdf",
  },
  {
    id: 4,
    title: "B.Tech Mechanical Engineering Program Structure",
    batch: "2024-28",
    pdfUrl: "/pdf/programmes/btech-mechanical-engineering/program-structure/PS_SIT-PuneBTech-Mechanical-Engineering_070125_2024-2028_R06.pdf",
  },
  {
    id: 5,
    title: "B.Tech Mechanical Engineering Program Structure",
    batch: "2023-27",
    pdfUrl: "/pdf/programmes/btech-mechanical-engineering/program-structure/PS_SIT-PuneBTech-Mechanical-Engineering_070125_2023-2027_R07.pdf",
  },
  {
    id: 6,
    title: "B.Tech Mechanical Engineering Program Structure",
    batch: "2022-26",
    pdfUrl: "/pdf/programmes/btech-mechanical-engineering/program-structure/SIT-PuneB-Tech-Mechanical-Engineering_2022-26.pdf",
  },
  {
    id: 7,
    title: "B.Tech Mechanical Engineering Program Structure",
    batch: "2021-25",
    pdfUrl: "/pdf/programmes/btech-mechanical-engineering/program-structure/bech-mech-2021-25.pdf",
  },
  {
    id: 8,
    title: "B.Tech Mechanical Engineering Program Structure",
    batch: "2020-24",
    pdfUrl: "/pdf/programmes/btech-mechanical-engineering/program-structure/PSSIT_Pune_10202006-2020-24.pdf",
  },
  {
    id: 9,
    title: "B.Tech Mechanical Engineering Program Structure",
    batch: "2019-23",
    pdfUrl: "/pdf/programmes/btech-mechanical-engineering/program-structure/syllabus-structure-batch2019-2023.pdf",
  },
  {
    id: 10,
    title: "B.Tech Mechanical Engineering Program Structure",
    batch: "2018-22",
    pdfUrl: "/pdf/programmes/btech-mechanical-engineering/program-structure/Syllabus-structure-Batch-2018-2022.pdf",
  },
];

const mtechProgrammeData: ProgrammeItem[] = [
  {
    id: 1,
    title: "M.Tech Automotive Technology Program Structure",
    batch: "2026-28",
    pdfUrl:
      "/pdf/programmes/btech-mechanical-engineering/program-structure/mtech/PS-SIT-Pune-MTech-Automotive-Technology-2026-2028.pdf",
  },
  {
    id: 2,
    title: "M.Tech Automotive Technology Program Structure",
    batch: "2025-27",
    pdfUrl:
      "/pdf/programmes/btech-mechanical-engineering/program-structure/mtech/SIT-Pune-MTech-Automotive-Technology-2025-27.pdf",
  },
  {
    id: 3,
    title: "M.Tech Automotive Technology Program Structure",
    batch: "2024-26",
    pdfUrl:
      "/pdf/programmes/btech-mechanical-engineering/program-structure/mtech/SITM-Tech-Automotive-Technology-2024-26.pdf",
  },
  {
    id: 4,
    title: "M.Tech Automotive Technology Program Structure",
    batch: "2023-25",
    pdfUrl:
      "/pdf/programmes/btech-mechanical-engineering/program-structure/mtech/M-Tech-Automotive-Technology-2023-25-R02.pdf",
  },
];

export default function ProgrammeStructurePage() {
  const [activeTab, setActiveTab] = useState("btech");

  const handleOpenPDF = (url?: string) => {
    if (!url) return;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div>
      <div className="main_content">
        <div className="programme-wrapper">
          <div className="heading innerpageheading">Curriculum</div>

          <div className="admission-tabs">
            <ul className="nav nav-tabs" role="tablist" aria-label="Curriculum">
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link${activeTab === "btech" ? " active" : ""}`}
                  id="curriculum-btech-tab"
                  type="button"
                  role="tab"
                  aria-controls="curriculum-btech-panel"
                  aria-selected={activeTab === "btech"}
                  onClick={() => setActiveTab("btech")}
                >
                  B.Tech
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link${activeTab === "mtech" ? " active" : ""}`}
                  id="curriculum-mtech-tab"
                  type="button"
                  role="tab"
                  aria-controls="curriculum-mtech-panel"
                  aria-selected={activeTab === "mtech"}
                  onClick={() => setActiveTab("mtech")}
                >
                  M.Tech
                </button>
              </li>
            </ul>

            <div className="tab-content admission-tabs-content">
              <div
                className={`tab-pane fade${activeTab === "btech" ? " show active" : ""}`}
                id="curriculum-btech-panel"
                role="tabpanel"
                aria-labelledby="curriculum-btech-tab"
                hidden={activeTab !== "btech"}
                tabIndex={0}
              >
                <div className="programme-list">
                  {btechProgrammeData.map((item) => (
                    <div
                      key={item.id}
                      className="programme-card"
                      onClick={() => handleOpenPDF(item.pdfUrl)}
                      style={{ cursor: "pointer" }}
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
              </div>

              <div
                className={`tab-pane fade${activeTab === "mtech" ? " show active" : ""}`}
                id="curriculum-mtech-panel"
                role="tabpanel"
                aria-labelledby="curriculum-mtech-tab"
                hidden={activeTab !== "mtech"}
                tabIndex={0}
              >
                <div className="programme-list">
                  {mtechProgrammeData.map((item) => (
                    <div
                      key={item.id}
                      className="programme-card"
                      onClick={() => handleOpenPDF(item.pdfUrl)}
                      style={{ cursor: "pointer" }}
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
