import InnerpageBanner from "@/components/InnerpageBanner";
import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div className="mainpage-wrapper">
      <InnerpageBanner
        title="Research Publications and Patents"
        breadcrumbs={[{ label: "Research" }, { label: "Research Publications and Patents" }]}
      />
      <div className="reaserchMain">
        <div className="heading innerpageheading text-center">Research Publications and Patents</div>
        <div className="container">
          <div className="chartBoxmain">
            <div className="chartBox">
              <Image
                src="/images/innerpages/reserch/charts/chart1.webp"
                alt="infrastructure"
                width={500}
                height={500}
                className="img-fluid "
              />
            </div>
            <div className="chartBox">
              <Image
                src="/images/innerpages/reserch/charts/chart2.webp"
                alt="infrastructure"
                width={500}
                height={500}
                className="img-fluid "
              />
            </div>
            <div className="chartBox">
              <Image
                src="/images/innerpages/reserch/charts/chart3.webp"
                alt="infrastructure"
                width={500}
                height={500}
                className="img-fluid "
              />
            </div>
            <div className="chartBox">
              <Image
                src="/images/innerpages/reserch/charts/chart4.webp"
                alt="infrastructure"
                width={500}
                height={500}
                className="img-fluid "
              />
            </div>
            <div className="chartBox">
              <Image
                src="/images/innerpages/reserch/charts/chart5.webp"
                alt="infrastructure"
                width={500}
                height={500}
                className="img-fluid "
              />
            </div>
            <div className="chartBox">
              <Image
                src="/images/innerpages/reserch/charts/chart6.webp"
                alt="infrastructure"
                width={500}
                height={500}
                className="img-fluid "
              />
            </div>
            <div className="chartBox">
              <Image
                src="/images/innerpages/reserch/charts/chart7.webp"
                alt="infrastructure"
                width={500}
                height={500}
                className="img-fluid "
              />
            </div>
            <div className="chartBox">
              <Image
                src="/images/innerpages/reserch/charts/chart8.webp"
                alt="infrastructure"
                width={500}
                height={500}
                className="img-fluid "
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
