"use client";

import Tabs, { TabItem } from "@/components/ui/Tabs";
// import PDFList from "@/components/ui/PDFList";
import PDFPreview from "@/components/ui/PDFPreview";

import { CEBrochurePDF, CEMagazinePDF, CESNewsletterPDF } from "@/data/pdfData";

const AIMLDispatch = () => {
  const tabsData: TabItem[] = [
    {
      id: "Brochure",
      title: "Brochure",
      content: <PDFPreview data={CEBrochurePDF} />,
    },

    {
      id: "Magazine",
      title: "Magazine",
      content: <PDFPreview data={CEMagazinePDF} />,
    },

    {
      id: "Newsletter",
      title: "Newsletter",
      content: <PDFPreview data={CESNewsletterPDF} />,
    },
  ];

  return (
    <div className="main_content">
      <Tabs tabs={tabsData} />
    </div>
  );
};

export default AIMLDispatch;
