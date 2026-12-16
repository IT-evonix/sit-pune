"use client";
import React from "react";
import Blussitpune from "./Blussitpune";
import Image from "next/image";
import Link from "next/link";
import { Phone, Smartphone, Mail, ArrowRight } from "lucide-react";

const Footer = () => {
  return (
    <footer>
      <Blussitpune />
      <footer className="sit-footer">
        <div className="container-fluid">
          <div className="row gy-4 gy-sm-5">
            <div className="col-lg-4 col-sm-6">
              <div className="footer-logo mb-4">
                <Link href="/">
                  <Image
                  src="/images/common/Logo.webp"
                  alt="sit logo"
                  width={420}
                  height={100}
                  className="img-fluid"
                />
                </Link>
              </div>
              <div className="footer-about">
                <h2>
                  Symbiosis Institute of <span> Technology (SIT)</span>
                </h2>
                <p>
                  Symbiosis Institute of Technology Constituent of Symbiosis
                  International (Deemed University) Near Lupin Research Park,
                  Gram: Lavale, Tal: Mulshi, Pune 412 115
                </p>
              </div>
              <div className="contact-list">
                <div className="contact-item">
                  <div className="icon-box">
                    <Phone size={22} />
                  </div>
                  <Link href="tel:+91-20-61936300">+91-20-61936300</Link>/
                  <Link href="tel:+91-20-61936464">6464</Link> /
                  <Link href="tel:+91-20-61936419">6419</Link>
                </div>
                <div className="contact-item">
                  <div className="icon-box">
                    <Smartphone size={22} />
                  </div>
                  <Link href="tel:+91-7262980404">+91-7262980404</Link>
                </div>
                <div className="contact-item">
                  <div className="icon-box">
                    <Mail size={22} />
                  </div>
                  <Link href="mailto:adminofficer@sitpune.edu.in">
                    adminofficer@sitpune.edu.in
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6">
              <div className="footer-links">
                <h3>
                  About <span>Institute</span>
                </h3>
                <ul>
                  <li className="">
                    <ArrowRight size={18} />
                    <Link href="/institute-vision-mission" className="text-reset text-decoration-none">
                      The Institute
                    </Link>
                  </li>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="/sit-pune-leadership" className="text-reset text-decoration-none">
                      Director&apos;s Message
                    </Link>
                  </li>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="/leadership-insight?leader=chancellor" className="text-reset text-decoration-none">
                      Chancellor&apos;s Message
                    </Link>
                  </li>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="/leadership-insight?leader=vice-chancellor" className="text-reset text-decoration-none">
                      Vice Chancellor&apos;s Message
                    </Link>
                  </li>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="#" className="text-reset text-decoration-none">
                      Privacy Policy
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="footer-links mt-4 mt-sm-5">
                <h3>
                  Women <span>Helpline Number</span>
                </h3>
                <ul>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="tel:8669977044" className="text-reset text-decoration-none">
                      8669977044
                    </Link>
                  </li>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="/pdf/Mandatory-Disclosure-2025-26.pdf" target="_blank" className="text-reset text-decoration-none">
                      Mandatory Disclosure
                    </Link>
                  </li>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="https://www.siu.edu.in/about-us/why-us/health-promoting-university" target="_blank" className="text-reset text-decoration-none">
                      Health Promoting Initiatives
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-2 col-sm-6">
              <div className="footer-links">
                <h3>
                  Information <span>For</span>
                </h3>
                <ul>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="/campus-life" className="text-reset text-decoration-none">
                      Life at SIT
                    </Link>
                  </li>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="/undergraduate-admissions" className="text-reset text-decoration-none">
                      First Year Admission
                    </Link>
                  </li>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="/lateral-entry-admissions" className="text-reset text-decoration-none">
                      Second Year
                    </Link>
                  </li>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="/admission-procedure" className="text-reset text-decoration-none">
                      Admission
                    </Link>
                  </li>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="https://scri.siu.edu.in/" target="_blank" className="text-reset text-decoration-none">
                      Ph.D.
                    </Link>
                  </li>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="/campus-life" className="text-reset text-decoration-none">
                      Campus Tour
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6">
              <div className="footer-links">
                <h3>
                  Important <span>Links</span>
                </h3>
                <ul>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="/contactus" className="text-reset text-decoration-none">
                      Contact Us
                    </Link>
                  </li>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="#" className="text-reset text-decoration-none">
                      Site Map
                    </Link>
                  </li>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="/pdf/placement/Placement-Record-Graphs-new.pdf" className="text-reset text-decoration-none">
                      Training & Placement Cell
                    </Link>
                  </li>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="https://www.siu.edu.in/about-us/why-us/student-wellbeing" target="_blank" className="text-reset text-decoration-none">
                      Grievance Redressal
                    </Link>
                  </li>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="https://www.aicte-india.org/feedback/index.php" target="_blank" className="text-reset text-decoration-none">
                      AICTE Feedback Mechanism
                    </Link>
                  </li>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="/pdf/AICTE-Approvals-2026-27.pdf" target="_blank" className="text-reset text-decoration-none">
                      AICTE Approvals
                    </Link>
                  </li>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="/pdf/OER-letter.pdf" target="_blank" className="text-reset text-decoration-none">
                      OER Letter
                    </Link>
                  </li>
                  <li>
                    <ArrowRight size={18} />
                    <Link href="pdf/A_Handbook_on_Basics_of_Cyber_Hygiene.pdf" target="_blank" className="text-reset text-decoration-none">
                      Handbook on Basics of Cyber Hygiene for Higher Education
                      Institutions
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container-fluid">
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
              <p>
                Copyright ©2026 <span>Symbiosis Institute of Technology. </span>
                All rights reserved.
              </p>
              <Link
                href="https://www.evonix.co/"
                target="_blank"
                rel="noopener noreferrer"
                className="crafted_by"
              >
                Crafted by{" "}
                <span>
                  <Image
                    src="/images/common/footer-logo.webp"
                    alt="Evonix Logo"
                    width={100}
                    height={30}
                  />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </footer>
  );
};

export default Footer;
