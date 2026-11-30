import InfrastructureGallery, {  MediaItem, } from "@/components/InfrastructureGallery";

const ENTCImages: MediaItem[] = [
{
  id: 1,
  type: "image",
  src: "/images/innerpages/programe/entc/industry-insight-series/Industryinsight-1.webp",
},
{
  id: 2,
  type: "image",
  src: "/images/innerpages/programe/entc/industry-insight-series/industryinsight2nd.webp",
},
{
  id: 3,
  type: "image",
  src: "/images/innerpages/programe/entc/industry-insight-series/Industryinsight-2.webp",
},
{
  id: 4,
  type: "image",
  src: "/images/innerpages/programe/entc/industry-insight-series/Industryinsight-5.webp",
},
{
  id: 5,
  type: "image",
  src: "/images/innerpages/programe/entc/industry-insight-series/Industryinsight-6.webp",
},
{
  id: 6,
  type: "image",
  src: "/images/innerpages/programe/entc/industry-insight-series/Industryinsight-7.webp",
},
{
  id: 7,
  type: "image",
  src: "/images/innerpages/programe/entc/industry-insight-series/industry-insight-series-2.webp",
},
{
  id: 8,
  type: "image",
  src: "/images/innerpages/programe/entc/industry-insight-series/industry-insight-series-3.webp",
},
{
  id: 9,
  type: "image",
  src: "/images/innerpages/programe/entc/industry-insight-series/industry-insight-series-4.webp",
},
{
  id: 10,
  type: "image",
  src: "/images/innerpages/programe/entc/industry-insight-series/industry-insight-series-5.webp",
},
{
  id: 11,
  type: "image",
  src: "/images/innerpages/programe/entc/industry-insight-series/industry-insight-series-6.webp",
},
{
  id: 12,
  type: "image",
  src: "/images/innerpages/programe/entc/industry-insight-series/industry-insight-series-7.webp",
},
{
  id: 13,
  type: "image",
  src: "/images/innerpages/programe/entc/industry-insight-series/industry-insight-series-9.webp",
},

];


export default function Page() {
  return (

    <InfrastructureGallery
      title="Industry Insight Series"
      images={ENTCImages}
    />
  );
}