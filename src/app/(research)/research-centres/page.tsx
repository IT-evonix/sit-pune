"use client";

import { useState } from "react";
import InnerpageBanner from "@/components/InnerpageBanner";
import "@/app/css/admission.css";
import Image from "next/image";
import Link from "next/link";

const researchTabs = [
  { id: "SCWRM", label: "SCWRM" },
  { id: "SCNN", label: "SCNN" },
  { id: "SCAAI", label: "SCAAI" },
] as const;

export default function ResearchCentresPage() {
  const [activeTab, setActiveTab] = useState<
    (typeof researchTabs)[number]["id"]
  >(researchTabs[0].id);

  return (
    <div className="mainpage-wrapper">
      <InnerpageBanner
        title="Research Centres"
        breadcrumbs={[{ label: "Research" }, { label: "Research Centres" }]}
      />
      <div className="reaserchMain">
        <div className="container">
          <div className="admission-tabs">
            <ul
              className="nav nav-tabs"
              role="tablist"
              aria-label="Research centres"
            >
              {researchTabs.map((tab) => (
                <li className="nav-item" key={tab.id} role="presentation">
                  <button
                    className={`nav-link${activeTab === tab.id ? " active" : ""}`}
                    id={`${tab.id}-tab`}
                    type="button"
                    role="tab"
                    aria-controls={`${tab.id}-panel`}
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="tab-content admission-tabs-content ">
              <div
                className={`tab-pane fade${activeTab === "SCWRM" ? " show active" : ""}`}
                id="SCWRM-panel"
                role="tabpanel"
                aria-labelledby="SCWRM-tab"
                hidden={activeTab !== "SCWRM"}
                tabIndex={0}
              >
                <div className="Researchinner">
                  <div className="row flex-column-reverse flex-lg-row">
                    <div className="col-lg-7">
                      <div className="heading innerpageheading">
                        Symbiosis Centre for Waste Resource Management{" "}
                        <span>(SCWRM)</span>
                      </div>
                      <p>
                        The centre promotes inter- and multi-disciplinary
                        approach for basic and need-based applied research. Its
                        efforts are in bridging the gap between lab and society.
                        SCWRM works in the areas of research and service with a
                        focus on developing need-based applied research for
                      </p>
                      <div className="wastemanagement">
                        <div className="wastemanagementBox">
                          <span>
                            <Image
                              src="/images/innerpages/reserch/waste.webp"
                              alt="knowledge"
                              width={60}
                              height={60}
                              className="img-fluid"
                            />
                          </span>
                          <p className="m-0 wastemanagementtext">
                            Waste management and sustainability
                          </p>
                        </div>
                        <div className="wastemanagementBox">
                          <span>
                            <Image
                              src="/images/innerpages/reserch/knowledge.webp"
                              alt="waste"
                              width={60}
                              height={60}
                              className="img-fluid"
                            />
                          </span>
                          <p className="m-0 wastemanagementtext">
                            Application of knowledge for the benefit of society
                          </p>
                        </div>
                        <Link
                          target="_blank"
                          rel="noopener noreferrer"
                          href="http://www.scwrm.edu.in/"
                          className="ExploreMore sitExperienceButton rounded-pill transition rounded_cta mt-3 m-0"
                        >
                          Explore <span> More</span>
                        </Link>
                      </div>
                    </div>
                    <div className="col-lg-5">
                      <Image
                        src="/images/innerpages/reserch/Recycling-Ecosystem-Infographic-Photoroom.png"
                        alt="infrastructure"
                        width={1400}
                        height={522}
                        className="img-fluid "
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={`tab-pane fade${activeTab === "SCNN" ? " show active" : ""}`}
                id="SCNN-panel"
                role="tabpanel"
                aria-labelledby="SCNN-tab"
                hidden={activeTab !== "SCNN"}
                tabIndex={0}
              >
                <div className="Researchinner">
                  <div className="row flex-column-reverse flex-lg-row">
                    <div className="col-lg-7">
                      <div className="heading innerpageheading">
                        Symbiosis Center for Nanoscience and Nanotechnology{" "}
                        <span>(SCNN)</span>
                      </div>
                      <p>
                        In order to promote basic and applied research in the
                        fields of nanoscience and nanotechnology, Symbiosis
                        International (Deemed University) established a Centre
                        for Nanoscience and Nanotechnology (SCNN) that could
                        ultimately innovate and develop new-generation
                        materials/devices for societal benefits.
                      </p>
                      <div className="wastemanagement">
                        <Link
                          target="_blank"
                          rel="noopener noreferrer"
                          href="https://www.scnn.edu.in/"
                          className="ExploreMore sitExperienceButton rounded-pill transition rounded_cta mt-3 m-0"
                        >
                          Explore <span> More</span>
                        </Link>
                      </div>
                    </div>
                    <div className="col-lg-5">
                      <Image
                        src="/images/innerpages/reserch/nanotechnology.webp"
                        alt="infrastructure"
                        width={1400}
                        height={522}
                        className="img-fluid "
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={`tab-pane fade${activeTab === "SCAAI" ? " show active" : ""}`}
                id="SCAAI-panel"
                role="tabpanel"
                aria-labelledby="SCAAI-tab"
                hidden={activeTab !== "SCAAI"}
                tabIndex={0}
              >
                <div className="Researchinner">
                  <div className="row flex-column-reverse flex-lg-row">
                    <div className="col-lg-7">
                      <div className="heading innerpageheading">
                        Symbiosis Centre for Applied Artificial Intelligence{" "}
                        <span>(SCAAI)</span>
                      </div>
                      <p>
                        Symbiosis Centre for Applied AI ( SCAAI) is established
                        in May 2019 and is affiliated to Symbiosis Centre for
                        Research and Innovation (SCRI). The primary aim of this
                        centre is to spearhead the advancement and novel
                        developments in various application areas and promotion
                        of the advanced research and education in the field of
                        AI. Along with this SCAAI engages in interdisciplinary
                        research to address pertinent issues that could involve
                        a huge spectrum such as finance and banking to
                        healthcare.{" "}
                      </p>
                      <div className="wastemanagement">
                        <Link
                          target="_blank"
                          rel="noopener noreferrer"
                          href="http://scaai.edu.in/"
                          className="ExploreMore sitExperienceButton rounded-pill transition rounded_cta mt-3 m-0"
                        >
                          Explore <span> More</span>
                        </Link>
                      </div>
                    </div>
                    <div className="col-lg-5">
                      <Image
                        src="/images/innerpages/reserch/SCAAI.webp"
                        alt="infrastructure"
                        width={1400}
                        height={522}
                        className="img-fluid "
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
