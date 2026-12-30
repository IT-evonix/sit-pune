import "@/app/css/admission.css";
import PDFCard from "@/components/ui/PDFCard";
import {
  BTech12thEligibilityColumns,
  BTech12thEligibilityData,
  // BTech12thEligibilityFootnote,
  BTech12thReservationPolicyData,
  BTech12thReservationPolicyTitle,
} from "@/data/tableData";

const renderEligibilityText = (eligibility: string) =>
  eligibility.split("\n\n").map((paragraph, index, paragraphs) => (
    <span key={index}>
      {paragraph === "OR" ? (
        <strong>OR</strong>
      ) : paragraph.startsWith("(") ? (
        <em>{paragraph}</em>
      ) : (
        paragraph
      )}
      {index < paragraphs.length - 1 && (
        <>
          <br />
          <br />
        </>
      )}
    </span>
  ));

const Eligibility = () => {
  return (
    <div className="main_content">
      <div className="pdf_main">
        <div className="row mb-4 mb-sm-5">
          <div className="col-md-6">
            <PDFCard
              item={{
                id: 1,
                title: "SIU Eligibility Criteria for Indian and International Admissions",
                pdfUrl:
                  "/pdf/admission/dual-degree-programs/Revised_Fee_Sructure_25-26.pdf",
              }}
            />
          </div>
          <div className="col-md-6">
            <PDFCard
              item={{
                id: 1,
                title: "Steps to Complete Eligibility after Fee Payment",
                pdfUrl:
                  "/pdf/admission/dual-degree-programs/Revised_Fee_Sructure_25-26.pdf",
              }}
            />
          </div>
        </div>
      </div>
      <div className="table-wrapper mtechEligibility">
        <div className="table-responsive">
          <table className="student_project_table">
            <thead>
              <tr>
                {BTech12thEligibilityColumns.map((column) => (
                  <th key={column.key}>{column.title}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {BTech12thEligibilityData.map((row) => (
                <tr key={row.program}>
                  <td className="align-middle">
                    <strong>{row.program}</strong>
                    {"programNote" in row && (
                      <>
                        <br />
                        {row.programNote}
                      </>
                    )}
                    <br />
                    <strong>{row.studentType}</strong>
                  </td>
                  <td className="align-middle">
                    {renderEligibilityText(row.eligibility)}
                    {"eligibilityLink" in row && (
                      <>
                        {" "}
                        <a
                          href={row.eligibilityLink}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          www.scie.ac.in
                        </a>
                      </>
                    )}
                  </td>
                  <td className="align-middle">{row.mandatoryCourses}</td>
                  <td className="align-middle">{row.otherCourses}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="siteee-intro mb-3 mt-5">* Subject to AICTE guidelines.</p>

      <div className="table-wrapper mtechEligibility mt-4 mt-md-5">
        <div className="table-responsive">
          <table className="student_project_table">
            <thead>
              <tr>
                <th colSpan={5} className="text-center align-middle">
                  {BTech12thReservationPolicyTitle}
                </th>
              </tr>
            </thead>
            <tbody>
              {BTech12thReservationPolicyData.map((row, rowIndex) => (
                <tr key={row.policy || `reservation-values-${rowIndex}`}>
                  <td className="align-middle">
                    {row.policy && <strong>{row.policy}</strong>}
                  </td>
                  {[
                    row.categoryOne,
                    row.categoryTwo,
                    row.categoryThree,
                    row.categoryFour,
                  ].map((category, categoryIndex) => (
                    <td className="align-middle" key={categoryIndex}>
                      {rowIndex === 1 || rowIndex === 3 ? (
                        <strong>{category}</strong>
                      ) : (
                        category
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="siteee-contact mt-4 mt-md-5">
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
      </div>
    </div>
  );
};

export default Eligibility;
