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
    title: "B.Tech AIML Program Structure (Provisional)",
    batch: "2026-30",
    pdfUrl:
      "/pdf/programmes/btech-AI/program-structure/B.Tech-AIML-2026-30-Program-Structure-Provisional.pdf",
  },
  {
    id: 2,
    title: "B.Tech AIML Program Structure",
    batch: "2025-2029",
    pdfUrl:
      "/pdf/programmes/btech-AI/program-structure/B.Tech-AIML-2025-29-Program-Structure.pdf",
  },
  {
    id: 3,
    title: "B.Tech AIML Program Structure",
    batch: "2024-2028",
    pdfUrl:
      "/pdf/programmes/btech-AI/program-structure/B.Tech-AIML-2024-28-Program-Structure.pdf",
  },
  {
    id: 4,
    title: "B.Tech AIML Program Structure",
    batch: "2023-2027",
    pdfUrl:
      "/pdf/programmes/btech-AI/program-structure/B.Tech-AIML-2023-27-Program-Structure.pdf",
  },
  {
    id: 5,
    title: "B.Tech AIML Program Structure",
    batch: "2022-2026",
    pdfUrl:
      "/pdf/programmes/btech-AI/program-structure/B.Tech-AIML-2022-26-Program-Structure.pdf",
  },
];

const mtechProgrammeData: ProgrammeItem[] = [
  {
    id: 1,
    title: "M.Tech AIML Program Structure",
    batch: "2026-28",
    pdfUrl:
      "/pdf/programmes/btech-AI/program-structure/mtech/M-Tech-AIML-2026-28-SIU-Approved.pdf",
  },
  {
    id: 2,
    title: "M.Tech AIML Program Structure",
    batch: "2025-2027",
    pdfUrl:
      "/pdf/programmes/btech-AI/program-structure/mtech/M-Tech-AIML_2025-27_R02.pdf",
  },
  {
    id: 3,
    title: "M.Tech AIML Program Structure",
    batch: "2024-2026",
    pdfUrl:
      "/pdf/programmes/btech-AI/program-structure/mtech/M-Tech AIML_2024-26.pdf",
  },
  {
    id: 4,
    title: "M.Tech AIML Program Structure",
    batch: "2023-2025",
    pdfUrl:
      "/pdf/programmes/btech-AI/program-structure/mtech/M-Tech.AIML-2023-25-R02.pdf",
  },
  {
    id: 5,
    title: "M.Tech AIML Program Structure",
    batch: "2022-2024",
    pdfUrl:
      "/pdf/programmes/btech-AI/program-structure/mtech/M-Tech_AIML_22-24_R02_4Aug2023.pdf",
  },
  {
    id: 6,
    title: "M.Tech AIML Program Structure",
    batch: "2021-2023",
    pdfUrl:
      "/pdf/programmes/btech-AI/program-structure/mtech/M-Tech-AI&ML-2021-23_Approved R02_24-Aug-22.pdf",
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
