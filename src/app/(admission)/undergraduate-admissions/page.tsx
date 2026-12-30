import Eligibility from "@/components/admission/first-year-admission/Eligibility";
import FAQ from "@/components/admission/first-year-admission/FAQ";
import IMPDates from "@/components/admission/first-year-admission/IMPDates";
import ProgramOverview from "@/components/admission/first-year-admission/ProgramOverview";
import RulesRefundfees from "@/components/admission/first-year-admission/RulesRefundfees";
import RegistrationLink from "@/components/admission/first-year-admission/RegistrationLink";
import InnerpageBanner from "@/components/InnerpageBanner";
import TabbingSidebar from "@/components/TabbingSidebar";

const Page = () => {
  const tabs = [
    {
      id: "program-overview",
      title: " Program Overview",
      content: <ProgramOverview />,
    },
    {
      id: "eligibility",
      title: " Eligibility",
      content: <Eligibility />,
    },
    {
      id: "B-tech-Admission",
      title: " B.Tech Admission Process",
      href: "/b-tech",
    },
     {
      id: "registration-link",
      title: " Registration Link",
      content: <RegistrationLink />,
    },
    {
      id: "important-dates",
      title: " Important Dates",
      content: <IMPDates />,
    },
    {
      id: "B-tech-fee",
      title: "B.Tech Fee Structure",
      href: "/fees-structure",
    },
    {
      id: "faq",
      title: " FAQ",
      content: <FAQ />,
    },
    {
      id: "RulesRefundfees",
      title: "Rules for Refund of Fees",
      content: <RulesRefundfees />,
    },
  ];

  return (
    <div className="mainpage-wrapper">
      <InnerpageBanner
        title={`B.Tech First Year Admission Procedure`}
        breadcrumbs={[
          // { label: "Programmes", href: "/programmes" },
          { label: "Admissions" },

          { label: "First Year Admission" },
        ]}
      />

      <div className="container-fluid py-5">
        <TabbingSidebar
          heading="B.Tech First Year Admission"
          tabs={tabs}
          defaultActiveTabId="mtech-admission"
        />
      </div>
    </div>
  );
};

export default Page;
