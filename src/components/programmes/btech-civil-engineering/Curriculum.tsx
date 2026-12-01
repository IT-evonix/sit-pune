"use client";

import React from "react";
import { Row, Col, Badge } from "react-bootstrap";
import { FileText, Hourglass, ChevronRight } from "lucide-react";

interface ProgrammeItem {
  id: number;
  title: string;
  batch: string;
  pdfUrl: string;
  pending?: boolean;
}

const programmeData: ProgrammeItem[] = [
  {
    id: 1,
    title: "B.Tech CE Program Structure",
    batch: "2026-30",
    pdfUrl:
      "/pdf/programmes/btech-civil-engineering/curriculum/BTech-CE_2026-2030.pdf",
  },
  {
    id: 2,
    title: "B.Tech CE Program Structure",
    batch: "2025-2029",
    pdfUrl:
      "/pdf/programmes/btech-civil-engineering/curriculum/BTech-Civil-Engineering_25-2029.pdf",
  },
  {
    id: 3,
    title: "B.Tech CE Program Structure",
    batch: "2024-2028",
    pdfUrl:
      "/pdf/programmes/btech-civil-engineering/curriculum/BTech-Civil-Engineering_24-2028.pdf",
  },
  {
    id: 4,
    title: "B.Tech CE Program Structure",
    batch: "2023-2027",
    pdfUrl:
      "/pdf/programmes/btech-civil-engineering/curriculum/BTech-Civil-Engineering_23-2027.pdf",
  },
  {
    id: 5,
    title: "B.Tech CE Program Structure",
    batch: "2022-2026",
    pdfUrl:
      "/pdf/programmes/btech-civil-engineering/curriculum/BTech-Civil-Engineering_22-2026.pdf",
  },
  {
    id: 6,
    title: "B.Tech CE Program Structure",
    batch: "2021-2025",
    pdfUrl:
      "/pdf/programmes/btech-civil-engineering/curriculum/BTech-Civil-Engineering_21-2025.pdf",
  },
  {
    id: 7,
    title: "B.Tech CE Program Structure",
    batch: "2020-2024",
    pdfUrl:
      "/pdf/programmes/btech-civil-engineering/curriculum/BTech-Civil-Engineering_20-2024.pdf",
  },
  {
    id: 8,
    title: "B.Tech CE Program Structure",
    batch: "2019-2023",
    pdfUrl:
      "/pdf/programmes/btech-civil-engineering/curriculum/BTech-Civil-Engineering_19-2023.pdf",
  },
  {
    id: 9,
    title: "B.Tech CE Program Structure",
    batch: "2018-2022",
    pdfUrl:
      "/pdf/programmes/btech-civil-engineering/curriculum/BTech-Civil-Engineering_18-2022.pdf",
  },
];

export default function ProgrammeStructurePage() {
  const handleOpenPDF = (url?: string) => {
    if (!url) return;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div>
      <div className="main_content">
        <div className="programme-wrapper">
          <div className="heading innerpageheading">Curriculum</div>
          {/* <p>Coming Soon</p> */}
          {/* List */}
          <div className="programme-list">
            {programmeData.map((item) => (
              <div
                key={item.id}
                className="programme-card"
                onClick={() => handleOpenPDF(item.pdfUrl)}
                style={{ cursor: "pointer" }}
              >
                <Row className="align-items-center">
                  {/* Left */}
                  <Col xs={10} md={11}>
                    <div className="d-flex align-items-center gap-2 gap-sm-3">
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
                  {/* Right */}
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
  );
}
