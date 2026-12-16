import InnerpageBanner from "@/components/InnerpageBanner";
import Table from "@/components/ui/Table";
import {
  PlacementCommitteeColumns,
  PlacementCommitteeData,
  StudentVolunteerCommitteeColumns,
  StudentVolunteerCommitteeData,
} from "@/data/tableData";
import React from "react";

const page = () => {
  return (
    <div className="placementmain">
      <InnerpageBanner
        title={`Placement Cell`}
        breadcrumbs={[
          // { label: "Programmes", href: "/programmes" },
          { label: "Placements" },

          { label: "Placement Cell" },
        ]}
      />
      <div className="placement_cell_main">
        <div className="Innerpage_main">
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <div className="heading innerpageheading text-center">
                  Placement Team
                </div>
                <Table
                  columns={PlacementCommitteeColumns}
                  data={PlacementCommitteeData}
                  wrapperClassName="table-responsive"
                  tableClassName="student_project_table"
                />
              </div>
            </div>

            <div className="row mt-4 mt-sm-5">
              <div className="col-md-12">
                <div className="heading innerpageheading text-center">
                  Student Volunteer Team (Yr 26-27)	
                </div>
                <Table
                  columns={StudentVolunteerCommitteeColumns}
                  data={StudentVolunteerCommitteeData}
                  wrapperClassName="table-responsive"
                  tableClassName="student_project_table"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
