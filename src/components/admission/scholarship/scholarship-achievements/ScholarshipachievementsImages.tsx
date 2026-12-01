import InfrastructureGallery, {
  MediaItem,
} from "@/components/InfrastructureGallery";
import React from "react";

const AIMLImages: MediaItem[] = [
  {
    id: 1,
    type: "image",
    src: "/images/innerpages/admissions/scholarship-achievements/Scholarship-2025_2026-1.webp",
  },
  {
    id: 2,
    type: "image",
    src: "/images/innerpages/admissions/scholarship-achievements/Scholarship-2025_2026-2.webp",
  },
  {
    id: 3,
    type: "image",
    src: "/images/innerpages/admissions/scholarship-achievements/Scholarship-2025_2026-3.webp",
  },
  {
    id: 4,
    type: "image",
    src: "/images/innerpages/admissions/scholarship-achievements/Scholarship-2025_2026-4.webp",
  },
  {
    id: 5,
    type: "image",
    src: "/images/innerpages/admissions/scholarship-achievements/Scholarship-2025_2026-5.webp",
  },
  {
    id: 6,
    type: "image",
    src: "/images/innerpages/admissions/scholarship-achievements/Scholarship-2025_2026-6.webp",
  },
  {
    id: 7,
    type: "image",
    src: "/images/innerpages/admissions/scholarship-achievements/Scholarship-2025_2026-7.webp",
  },
  {
    id: 8,
    type: "image",
    src: "/images/innerpages/admissions/scholarship-achievements/Scholarship-2025_2026-8.webp",
  },
];

const ScholarshipachievementsImages = () => {
  return (
    <InfrastructureGallery
      title="Scholarship Achievements Photos"
      images={AIMLImages}
    />
  );
};

export default ScholarshipachievementsImages;
