"use client";

import Link from "next/link";
import React from "react";

import { useWebsitePopups } from "@/components/WebsitePopups";

type TopLink = {
  title: string;
  link: string;
  highlight?: boolean;
  popup?: boolean;
};

const Topstrip = () => {
  const { openAdmissionPopup } = useWebsitePopups();

  const topLinks: TopLink[] = [
    {
      title: "Admission Registration 2027",
      link: "/",
      highlight: true,
      popup: true,
    },
    // {
    //   title: "SITEEE Exam Result",
    //   link:
    //     "https://set2026.ishinfosys.com/SYMENTSCORE-TC2026/login.aspx",
    // },
    {
      title: "Dual Degree Programs at SIT",
      link: "/dual-degree-programs",
      highlight: true,
    },
    {
      title: "IEEE Conference ICEI 2026 (December 4-5, 2026)",
      link:
        "https://iceiagnei.sitpune.edu.in/?_gl=1*ohvrmu*_gcl_au*MTM5MTQ0Mjc2NS4xNzkzNjIwMTg1#_ga=2.254415816.1593511415.1794986187-376287186.1792130173",
    },
  ];

  // Reusable topstrip link
  const renderTopLink = (item: TopLink, index: number) => {
    const linkClass = `topstrip_link ${
      item.highlight ? "highlight_link" : ""
    }`;

    // Admission link opens popup
    if (item.popup) {
      return (
        <button
          key={index}
          type="button"
          className={linkClass}
          onClick={openAdmissionPopup}
        >
          {item.title}
        </button>
      );
    }

    // Normal links
    return (
      <React.Fragment key={index}>
        <Link
          href={item.link}
          className={linkClass}
          target="_blank"
        >
          {item.title}
        </Link>
      </React.Fragment>
    );
  };

  return (
    <div className="headertop_strip text-white py-1 small">
      <div className="animated_gradient"></div>

      <div className="container-fluid position-relative">
        <div className="d-flex align-items-center justify-content-between">

          {/* Marquee Section */}
          <div className="topstrip_marquee flex-grow-1">

            {/* Desktop */}
            <div className="topstrip_track desktop_track">
              {topLinks.map((item, index) => (
                <React.Fragment key={index}>
                  {renderTopLink(item, index)}

                  {index !== topLinks.length - 1 && (
                    <span className="topstrip_divider">|</span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Mobile */}
            <div className="topstrip_track mobile_track">
              {[...topLinks, ...topLinks].map((item, index) => (
                <React.Fragment key={index}>
                  {renderTopLink(item, index)}

                  <span className="topstrip_divider">|</span>
                </React.Fragment>
              ))}
            </div>

          </div>

          {/* Contact Us Button */}
          <div className="ms-3 flex-shrink-0">
            <Link
              href="/contactus"
              className="contact_btnheader"
            >
              Contact Us
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Topstrip;