import Hero from "@/components/sections/Hero";
import Validation1Bento from "@/components/sections/Validation1Bento";
import ProblemTimeline from "@/components/sections/ProblemTimeline";
import SolutionLayered from "@/components/sections/SolutionLayered";
import Marquee from "@/components/Marquee";
import GalleryZoomScroll from "@/components/sections/GalleryZoomScroll";
import ReservationOffer from "@/components/sections/ReservationOffer";
import Validation2UGC from "@/components/sections/Validation2UGC";
import ConsequencesBlur from "@/components/sections/ConsequencesBlur";
import FAQSearch from "@/components/sections/FAQSearch";
import CTAFinal from "@/components/sections/CTAFinal";

export default function Home() {
  return (
    <main>
      <Hero />
      <Validation1Bento />
      <ProblemTimeline />
      <SolutionLayered />
      <Marquee />
      <GalleryZoomScroll />
      <ReservationOffer />
      <Validation2UGC />
      <ConsequencesBlur />
      <FAQSearch />
      <CTAFinal />
    </main>
  );
}
