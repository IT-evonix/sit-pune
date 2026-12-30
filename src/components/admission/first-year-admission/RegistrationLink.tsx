const RegistrationLink = () => {
  return (
    <div className="main_content">
      <div className="siteee-step-card">
        <div className="subheading18 redheading">
          Registration instructions for SITEEE candidates
        </div>
        <ul className="listingbox">
          <li>
            The entrance test registration fee is <strong>INR 2250/-</strong>{" "}
            per test - <strong>SITEEE/SET.</strong>
          </li>
          <li>
            <strong>
              The entrance test registration fee for SITEEE is INR 2250/- per
              test. (Non-refundable and non-transferable).
            </strong>
          </li>
          <li>
            The institute registration fee for admission to SIT Pune is{" "}
            <strong>INR 1000/-</strong>
          </li>
          <li>
            <strong>
              SITEEE registration fee and programme(s) registration fee of the
              institute(s) are non-refundable and non-transferable.
            </strong>
            <br />
            <strong>Note:</strong> Both registrations (entrance test + institute)
            are compulsory for admissions to B.Tech. first-year programs at SIT
            Pune.
          </li>
        </ul>
      </div>

      <div className="siteee-step-card">
        <div className="subheading18 redheading">
          Registration instructions for JEE (Main)/ Any State Govt. Engg/MHT-CET
          Entrance Exam candidates
        </div>
        <ul className="listingbox">
          <li>
            Registration fees is <strong>INR 1500/-</strong>
          </li>
          <li>
            JEE (Main)/ASGEEE registration fee is waived off for the candidates
            who have paid registration fees for{" "}
            <strong>SITEEE + SIT Pune (INR 2250 + INR 1000).</strong>
          </li>
        </ul>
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

export default RegistrationLink
