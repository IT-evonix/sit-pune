import InfrastructureGallery, {
  VideoMediaWithPoster,
} from "@/components/InfrastructureGallery";

const ENTCImages: VideoMediaWithPoster[] = [
  {
    id: 1,
    type: "video",
    src: "/videos/entc-video/Copy-of-alumni-testimonials-e&tc.mp4",
    poster: "/images/video-posters/entc-testimonial-2015-19.jpg",
    name: "",
  },
  {
    id: 2,
    type: "video",
    src: "/videos/entc-video/Copy-of-alumni-testimonials-e&tc-video.mp4",
    poster: "/images/video-posters/entc-testimonial-2010-14.jpg",
    name: "",
  },
];

export default function StudentTestimonials() {
  return (
    <div>
        <InfrastructureGallery
          title="Student Testimonials"
          images={ENTCImages}
        />
    </div>

    
  );
}