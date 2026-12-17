import InfrastructureGallery, {
  VideoMediaWithPoster,
} from "@/components/InfrastructureGallery";

const MEImages: VideoMediaWithPoster[] = [
 {
    id: 1,
    type: "video",
    src: "/videos/mechanical-engineering/mechanical-engineering-2.mp4",
    poster: "/images/video-posters/mechanical-testimonial-1.jpg",
    name: "",
  },
  {
    id: 2,
    type: "video",
    src: "/videos/mechanical-engineering/soham-gajare-testionial-video.mp4",
    poster: "/images/video-posters/mechanical-testimonial-2.jpg",
    name: "",
  },
];

export default function StudentTestimonials() {
  return (
    <div>
        <InfrastructureGallery
          title="Student Testimonials"
          images={MEImages}
        />
    </div>

    
  );
}