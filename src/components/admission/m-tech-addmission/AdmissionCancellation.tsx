import React from 'react'

const AdmissionCancellation = () => {
  return (
    <div className="main_content">
      <div className="heading innerpageheading">
        Admission Cancellation and Refund of Fees:
      </div>
      <div className="siteee-step-card">
        <div className="subheading18 redheading">
          1. What is Procedure for M.Tech First Year Admission Cancellation for
          2027?
        </div>
        <p>
          Login with your M.Tech ID and Password . Fill the required admission
          information and then apply for cancellation.
        </p>
        <div className="subheading18">
          For M. Tech Admission Cancellation following is the link
        </div>
        <a
          className="redlink"
          href="http://siufinance.ishinfo.com/UGStudentAdmission"
          target="_blank"
          rel="noopener noreferrer"
        >
          click Here
        </a>
      </div>

      <div className="siteee-step-card">
        <div className="subheading18 redheading">2.Refund Rules</div>
        <p>
          Please{" "}
          <a
            className="redlink"
            href="/pdf/admission/m-tech-addmission/mtech-refund-policy.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            click here
          </a>{" "}
          for more details.
        </p>
      </div>
    </div>
  )
}

export default AdmissionCancellation
