import React from 'react'

const AdmissionCancellation = () => {
  return (
    <div className="main_content">
      <div className="heading innerpageheading">
        Admission Cancellation and Refund of Fees:
      </div>
      <div className="siteee-step-card">
        <div className="subheading18 redheading">
          1. What is Procedure for First Year B.Tech. Admission Cancellation for 2026?
        </div>
        <p>
          Login with your SETID and Password . Fill the required admission information and then apply for cancellation.
        </p>
        <div className="subheading18">
          For B. Tech Admission Cancellation following is the link
        </div>
        <a
          className="redlink"
          href="http://siufinance.ishinfo.com/UGStudentAdmission"
          target="_blank"
          rel="noopener noreferrer"
        >
          http://siufinance.ishinfo.com/UGStudentAdmission
        </a>
      </div>

      <div className="siteee-step-card">
        <div className="subheading18 redheading">2.Refund Rules</div>
        <p>
          Please{" "}
          <a
            className="redlink"
            href="/pdf/admission/first-year-admission/refund-policy-pdf.pdf"
            target="_blank"
          >
            click here
          </a>{" "}
          for more details.
        </p>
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
  )
}

export default AdmissionCancellation
