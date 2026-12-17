import InfrastructureGallery, {
  VideoMediaWithPoster,
} from "@/components/InfrastructureGallery";

const AIMLImages: VideoMediaWithPoster[] = [
  {
    id: 1,
    type: "video",
    src: "/videos/CS/alumni-testimonial-cse-2024-28-batch1.mp4",
    poster: "/images/video-posters/cse-testimonial-2020-24.jpg",
    name: "",
  },
  {
    id: 2,
    type: "video",
    src: "/videos/CS/alumni-testimonial-cse-2024-28-batch2.mp4",
    poster: "/images/video-posters/cse-testimonial-2017-21.jpg",
    name: "",
  },
  {
    id: 3,
    type: "video",
    src: "/videos/CS/alumni-testimonial-cse-2024-28-batch3.mp4",
    poster: "/images/video-posters/cse-testimonial-2021-25.jpg",
    name: "",
  },
];

export default function StudentTestimonials() {
  return (
    <div>
        <InfrastructureGallery
          title="Student Testimonials"
          images={AIMLImages}
        />
    </div>

    
  );
}