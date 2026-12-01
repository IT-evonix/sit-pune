import { NavMenu } from "./Types";

export const menuData: NavMenu[] = [
  {
    id: 1,
    title: "About SIT Pune",
    hasMegaMenu: true,
    columns: [
      {
        id: 1,
        heading: "Institute Overview",
        links: [
          {
            id: 1,
            title: "Administration and Governance ",
            href: "https://www.siu.edu.in/about-us/administration",
            target: "_blank",
          },
          {
            id: 2,
            title: "Grievance Redressal / Anti-Ragging ",
            href: "/grievance-redressal-anti-ragging",
          },

        ],
      },

      {
        id: 2,
        heading: "Symbiosis Leadership",
        links: [
          {
            id: 1,
            title: "SIT Pune Leadership",
            href: "/sit-pune-leadership",
          },
          {
            id: 2,
            title: "Leadership Insights",
            href: "/leadership-insight",
          },

        ],
      },

      {
        id: 3,
        heading: "In the Spotlight",
        links: [
          {
            id: 1,
            title: "In the Spotlight",
            href: "/",
          },
        ],
      },

      {
        id: 4,
        heading: "Vision & Mission ",
        links: [
          {
            id: 1,
            title: "SIT Vision & Mission",
            href: "/institute-vision-mission",
          },
          {
            id: 2,
            title: "SIU Vision & Mission",
            href: "https://www.sitpune.edu.in/siu-vision-mission",
            target:"_blank"
          },
        ],
      },
    ],
  },

  {
    id: 2,
    title: "Our Programs",
    hasMegaMenu: true,
    columns: [
      {
        id: 1,
        heading: "Undergraduate",
        links: [
          {
            id: 1,
            title: "Artificial Intelligence and Machine Learning ",
            href: "/programmes/btech/artificial-intelligence-machine-learning",
          },
          {
            id: 2,
            title: "Civil Engineering ",
            href: "/programmes/btech/btech-civil-engineering",
          },
          {
            id: 3,
            title: "Computer Science and Engineering ",
            href: "/programmes/btech/btech-computer-science-engineering",
          },
          {
            id: 4,
            title: "Electronics and Telecommunication Engineering ",
            href: "/programmes/btech/btech-electronic-telecommunications",
          },
          {
            id: 5,
            title: "Mechanical Engineering ",
            href: "/programmes/btech/btech-mechanical-engineering",
          },
          {
            id: 6,
            title: "Robotics and Automation ",
            href: "/programmes/btech/btech-robotics-automation",
          },
          {
            id: 7,
            title: "Robotics and Artificial Intelligence ",
            href: "/programmes/btech/btech-robotics-artificial-intelligence",
          },

        ],
      },

      {
        id: 2,
        heading: "Postgraduate",
        links: [
          {
            id: 1,
            title: "Artificial Intelligence and Machine Learning",
            href: "/programmes/btech/artificial-intelligence-machine-learning",
          },
          {
            id: 2,
            title: "Automotive Technology",
            href: "/programmes/btech/btech-mechanical-engineering",
          },
          {
            id: 3,
            title: "Robotics and Artificial Intelligence",
            href: "/programmes/btech/btech-robotics-artificial-intelligence",
          },
           {
            id: 4,
            title: "Engineering Design ",
            href: "#",
          },
          {
            id: 5,
            title: "Robotics and Automation ",
            href: "/programmes/btech/btech-robotics-automation",
          },
           {
            id: 6,
            title: "Geoinformatics",
            href: "https://sig.ac.in/",
            target: "_blank",
          },
        ],
      },

      {
        id: 3,
        heading: "Dual Degree Programmes",
        links: [
          {
            id: 1,
            title: "Dual Degree Programmes",
            href: "/dual-degree-programs",
          },
          // {
          //   id: 2,
          //   title: "Doctoral Admissions",
          //   href: "/",
          // },
          // {
          //   id: 3,
          //   title: "Library ",
          //   href: "/",
          // },
          //  {
          //   id: 4,
          //   title: "Academic Guidelines ",
          //   href: "/",
          // },
          //  {
          //   id: 5,
          //   title: "Teaching & Learning",
          //   href: "/",
          // },
          //  {
          //   id: 6,
          //   title: "Robotics and Automation ",
          //   href: "/",
          // },
          //  {
          //   id: 7,
          //   title: "Geoinformatics",
          //   href: "/",
          // },
        ],
      },
    ],
  },

  {
    id: 3,
    title: "Admissions",
    hasMegaMenu: true,
    columns: [
      {
        id: 1,
        heading: "Apply",
        links: [
          {
            id: 1,
            title: "Admission Procedure",
            href: "/admission-procedure",
          },
          {
            id: 2,
            title: "Undergraduate Admissions",
            href: "/undergraduate-admissions",
          },
          {
            id: 3,
            title: "Lateral Entry Admissions",
            href: "/lateral-entry-admissions",
          },
          {
            id: 4,
            title: "Postgraduate Admissions",
            href: "/m-tech-addmission",
          },
          {
            id: 5,
            title: "Doctoral Admissions",
            href: "https://scri.siu.edu.in/",
            target: "_blank",
          },
          {
            id: 6,
            title: "International Admissions",
            href: "/dual-degree-programs",
          },

        ],
      },

      {
        id: 2,
        heading: "Resources",
        links: [
          {
            id: 1,
            title: "Fees & Financial Aid",
            href: "/fees-structure",
          },
          {
            id: 2,
            title: "Scholarships",
            href: "/scholarships",
          },
          {
            id: 3,
            title: "Uniform Information ",
            href: "https://symbiuniforms.com/",
            target: "_blank",
          },
           
        ],
      },

    ],
  },

  // {
  //   id: 4,
  //   title: "Research",
  //   href: "/",
  // },

  {
    id: 4,
    title: "Research",
    hasMegaMenu: true,
    columns: [
      {
        id: 1,
        heading: "Research",
        links: [
          {
            id: 1,
            title: "Research Centres",
            href: "/",
          },
          {
            id: 2,
            title: "Research Publications and Patents",
            href: "/",
          },
          {
            id: 3,
            title: "Research Seminars and Conferences Organized",
            href: "/",
          },
        ],
      },
    ],
  },

  // {
  //   id: 5,
  //   title: "Campus Life",
  //   hasMegaMenu: true,
  //   columns: [
  //     {
  //       id: 1,
  //       heading: "Life at SIT",
  //       links: [
  //         {
  //           id: 1,
  //           title: "Labs and Spaces",
  //           href: "/",
  //         },
  //         {
  //           id: 2,
  //           title: "Student Clubs",
  //           href: "/",
  //         },
  //         {
  //           id: 3,
  //           title: "Sports & Recreation",
  //           href: "/",
  //         },
  //         {
  //           id: 4,
  //           title: "Hostel/Accommodation",
  //           href: "/",
  //         },
  //         {
  //           id: 5,
  //           title: "Events & Engagement",
  //           href: "/",
  //         },
  //         {
  //           id: 6,
  //           title: "The SIT Pune Experience",
  //           href: "/",
  //         },

  //       ],
  //     },
  //     {
  //       id: 2,
  //       heading: "The SIT Pune Experience",
  //       links: [
  //         {
  //           id: 1,
  //           title: "Gender Equality / ISR Activities",
  //           href: "/",
  //         },
  //         {
  //           id: 2,
  //           title: "Mentoring",
  //           href: "/",
  //         },
           
  //       ],
  //     },
  //   ],
  // },

  {
    id: 5,
    title: "Campus Life",
    href: "/campus-life",
  },

  {
    id: 6,
    title: "Academics",
    hasMegaMenu: true,
    columns: [
      {
        id: 1,
        heading: "Academics",
        links: [
          {
            id: 1,
            title: "Academic Guidelines",
            href: "/pdf/academics/AcademicPolicy.pdf",
            target: "_blank",
          },
          {
            id: 2,
            title: "Academic Calendar",
            href: "/academic-calendar",
          },
          {
            id: 3,
            title: "Student Handbook",
            href: "/pdf/academics/Student-Handbook.pdf",
            target: "_blank",
          },
          {
            id: 4,
            title: "Examination",
            href: "/notice-attendance",
          },
          {
            id: 5,
            title: "Student Code",
            href: "/pdf/academics/Code-Conduct.pdf",
            target: "_blank",
          },
          {
            id: 6,
            title: "Academic Policy",
            href: "/pdf/academics/AcademicPolicy.pdf",
            target: "_blank",
          },          
          {
            id: 7,
            title: "Uniform Information",
            href: "https://symbiuniforms.com/",
            target: "_blank",
          },
          {
            id: 8,
            title: "Library",
            href: "/library",
          },
        ],
      },      
    ],
  },

  {
    id: 10,
    title: "Placements",
    hasMegaMenu: true,
    columns: [
      {
        id: 1,
        heading: "Placements",
        links: [
          {
            id: 1,
            title: "Placement Brochure",
            href: "/pdf/placement/placement_brochure.pdf",
            target: "_blank",
          },
          {
            id: 2,
            title: "Placement Overview",
            href: "/placement-overview",
          },
          {
            id: 3,
            title: "Placement Cell",
            href: "/placement-cell",
          },
          {
            id: 4,
            title: "Placement Records",
            href: "/pdf/placement/Placement-Record-Graphs.pdf",
            target: "_blank",
          },
          {
            id: 4,
            title: "SITian Voices & Photo Gallery",
            href: "/sitian-voices",
          },
        ],
      },      
    ],
  },

  // {
  //   id: 8,
  //   title: "Founder Stories ",
  //   hasMegaMenu: true,
  //   columns: [
  //     {
  //       id: 1,
  //       heading: "EPIC",
  //       links: [
  //         {
  //           id: 1,
  //           title: "The EPIC Chronicle ",
  //           href: "/epic-chronicle",
  //         },
  //         {
  //           id: 2,
  //           title: "EPIC Moments ",
  //           href: "#",
  //         },
  //         {
  //           id: 3,
  //           title: "SIT EPIC ",
  //           href: "/sit-epic",
  //         },
          

  //       ],
  //     },

  //     {
  //       id: 2,
  //       heading: "AICTE Idea Lab",
  //       links: [
  //         {
  //           id: 1,
  //           title: "AICTE Idea Lab ",
  //           href: "/aicte-Idea-lab",
  //         },
         
  //       ],
  //     },

  //     {
  //       id: 3,
  //       heading: "Makers Lab",
  //       links: [
  //         {
  //           id: 1,
  //           title: "Makers Lab",
  //           href: "/makers-lab",
  //         },
          
  //       ],
  //     },

  //     {
  //       id: 3,
  //       heading: "Founder Stories",
  //       links: [
  //         {
  //           id: 1,
  //           title: "Founder Stories",
  //           href: "/founder-stories",
  //         },
          
  //       ],
  //     },
  //   ],
  // },

  {
    id: 8,
    title: "Founder Stories",
    href: "/sit-epic",
  },

  // {
  //   id: 9,
  //   title: "Going Global",
  //   href: "/",
  // },

  {
    id: 10,
    title: "Career",
    hasMegaMenu: true,
    columns: [
      {
        id: 1,
        heading: "Career",
        links: [
          {
            id: 1,
            title: "Non-Teaching",
            href: "https://forms.gle/YZiLsuAv7pkjMXtz7",
            target: "_blank",
          },
          {
            id: 2,
            title: "Teaching",
            href: "https://forms.gle/SykENLbTAgR7yVuA6",
            target: "_blank",
          },
        ],
      },      
    ],
  },
];
