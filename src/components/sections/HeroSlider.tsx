"use client";

import React from "react";
// import Image from "next/image";

// SWIPER
import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination, Autoplay } from "swiper/modules";

// SWIPER CSS
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// BUTTONS
// import NextPrev from "../ui/NextPrev";
import Rounded_CTA from "../ui/Rounded_CTA";

const HeroSlider = () => {
  return (
    <section className="firstslide position-relative">
      <Swiper
        // modules={[Navigation, Pagination, Autoplay]}
        slidesPerView={1}
        loop={true}
      >
        {/* SLIDE 1 */}
        <SwiperSlide className="herofirstslide">
          {/* <video className="w-100" autoPlay muted loop playsInline>
            <source src="/videos/SIT-Hero.mp4" type="video/mp4" />
          </video> */}
          <video className="w-100" autoPlay muted loop playsInline preload="auto" poster="/images/banners/heroBannerNew.webp">
          <source src="/videos/SIT-Hero-New.mp4" type="video/mp4" />
        </video>
          <div className="videobanner_content">
            <h1 className="display-5 text-white">
              Engineering the Future at{" "}    
              <span className="sitpunetext">SIT Pune</span>
            </h1>
            <p className="mt-2 text-white m-0 d-none d-md-block">
              Welcome to Symbiosis Institute of Technology Pune — where
              innovation meets excellence.
            </p>
            <div className="mt-2 d-flex gap-2 gap-sm-3 justify-content-center justify-content-md-start">
              <Rounded_CTA
                label="Apply Now"
                link="/admission-procedure"
                bgColor="#fff"
                textColor="#C4161C"
                borderColor="transparent"
              />
              <Rounded_CTA
                label="Explore More"
                link="/institute-vision-mission"
                bgColor="transparent"
                textColor="#fff"
                borderColor="#fff"
              />
            </div>
            <ul className="herolist">
              <li>Industry-Ready Curriculum</li>
              <li>Expert Faculty</li>
              <li>Innovation Hub</li>
            </ul>
          </div>
        </SwiperSlide>
        <SwiperSlide className="herofirstslide d-none">
          <div className="position-relative">
            <div className="d-flex align-items-center">
              <div className="container">
                <div className="row align-items-center">
                  <div className="col-lg-6 mt-5">
                    <h1 className="display-5 text-white">
                      Engineering the Future at{" "}
                      <span className="sitpunetext">SIT Pune</span>
                    </h1>

                    <p className="mt-3 text-white">
                      Welcome to Symbiosis Institute of Technology — where
                      innovation meets excellence in engineering education.
                    </p>

                    <div className="mt-3 d-flex gap-3">
                      <Rounded_CTA
                        label="Apply Now"
                        link="/"
                        bgColor="#fff"
                        textColor="#C4161C"
                        borderColor="transparent"
                      />

                      <Rounded_CTA
                        label="Explore More"
                        link="/programme"
                        bgColor="transparent"
                        textColor="#fff"
                        borderColor="#fff"
                      />
                    </div>

                    <ul className="herolist">
                      <li>Industry-Ready Curriculum</li>
                      <li>Expert Faculty</li>
                      <li>Innovation Hub</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* SLIDE 2 */}
        <SwiperSlide className="herofirstslide  d-none">
          <div className="position-relative">
            <div className="d-flex align-items-center">
              <div className="container">
                <div className="row align-items-center">
                  <div className="col-lg-6 mt-5">
                    <h1 className="display-5 text-white">
                      Engineering the Future at{" "}
                      <span className="sitpunetext">SIT Pune</span>
                    </h1>

                    <p className="mt-3 text-white">
                      Welcome to Symbiosis Institute of Technology — where
                      innovation meets excellence in engineering education.
                    </p>

                    <div className="mt-3 d-flex gap-3">
                      <Rounded_CTA
                        label="Apply Now"
                        link="/"
                        bgColor="#fff"
                        textColor="#C4161C"
                        borderColor="transparent"
                      />

                      <Rounded_CTA
                        label="Explore More"
                        link="/programme"
                        bgColor="transparent"
                        textColor="#fff"
                        borderColor="#fff"
                      />
                    </div>

                    <ul className="herolist">
                      <li>Industry-Ready Curriculum</li>
                      <li>Expert Faculty</li>
                      <li>Innovation Hub</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* SLIDE 3 */}
        <SwiperSlide className="herofirstslide  d-none">
          <div className="position-relative">
            <div className="d-flex align-items-center">
              <div className="container">
                <div className="row align-items-center">
                  <div className="col-lg-6 mt-5">
                    <h1 className="display-5 text-white">
                      Engineering the Future at{" "}
                      <span className="sitpunetext">SIT Pune</span>
                    </h1>
                    <p className="mt-3 text-white">
                      Welcome to Symbiosis Institute of Technology — where
                      innovation meets excellence in engineering education.
                    </p>
                    <div className="mt-3 d-flex gap-3">
                      <Rounded_CTA
                        label="Apply Now"
                        link="/"
                        bgColor="#fff"
                        textColor="#C4161C"
                        borderColor="transparent"
                      />
                      <Rounded_CTA
                        label="Explore More"
                        link="/programme"
                        bgColor="transparent"
                        textColor="#fff"
                        borderColor="#fff"
                        hoverBgColor="#fff"
                        hoverTextColor="#000"
                        hoverBorderColor="#fff"
                      />
                    </div>
                    <ul className="herolist">
                      <li>Industry-Ready Curriculum</li>
                      <li>Expert Faculty</li>
                      <li>Innovation Hub</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      {/* NAVIGATION BUTTONS */}
      {/* <NextPrev /> */}
    </section>
  );
};

export default HeroSlider;
