import React from "react";
import Table from "@/components/ui/Table";
import { BTechadmissionProgrammeProfile, BTechadmissionProgrammeProfileData } from "@/data/tableData";

const ProgramOverview = () => {
  return (
    <div className="main_content programe_overview_main">
      <div className="div">
        <div className="heading innerpageheading">B.Tech Available Branch and Intake</div>
        <Table
          columns={BTechadmissionProgrammeProfile}
          data={BTechadmissionProgrammeProfileData}
          wrapperClassName="table-responsive"
          tableClassName="student_project_table"
        />
      </div>

      <section
        className="siteee-contact mt-4 mt-md-5"
        aria-labelledby="jeemain-contact-title"
      >
        <h3 id="jeemain-contact-title">Write to Us</h3>
        <div className="siteee-contact-grid">
          <div>
            <h4>General inquiries</h4>
            <a
              href="mailto:btechadmissions@sitpune.edu.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              btechadmissions@sitpune.edu.in
            </a>
          </div>
          <div>
            <h4>Documents uploading related inquiries</h4>
            <a
              href="mailto:btechdocuments@sitpune.edu.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              btechdocuments@sitpune.edu.in
            </a>
          </div>
          <div>
            <h4>Hostel inquiries</h4>
            <a
              href="mailto:hostelallotment@sitpune.edu.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              hostelallotment@sitpune.edu.in
            </a>
          </div>
          <div>
            <h4>Eligibility inquiries</h4>
            <a
              href="mailto:eligibility@sitpune.edu.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              eligibility@sitpune.edu.in
            </a>
          </div>
          <div>
            <h4>Fees related inquiries</h4>
            <a
              href="mailto:fees@sitpune.edu.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              fees@sitpune.edu.in
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProgramOverview;
