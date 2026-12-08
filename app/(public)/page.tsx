import HeroSection from '@/components/home/HeroSection'
import StatsBar from '@/components/home/StatsBar'
import WallOfGraduates from '@/components/home/WallOfGraduates'
import MentorActivity from '@/components/home/MentorActivity'
import ProblemSection from '@/components/home/ProblemSection'
import TigaPrinsip from '@/components/home/TigaPrinsip'
import RoadmapSection from '@/components/home/RoadmapSection'
import ProductCards from '@/components/home/ProductCards'
import KamuYangNulis from '@/components/home/KamuYangNulis'
import OfflineHighlight from '@/components/home/OfflineHighlight'
import HowItWorks from '@/components/home/HowItWorks'
import VideoTestimonials from '@/components/home/VideoTestimonials'
import QuoteBanner from '@/components/home/QuoteBanner'
import FAQ from '@/components/home/FAQ'
import CTASection from '@/components/home/CTASection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <WallOfGraduates />
      <MentorActivity />
      <ProblemSection />
      <TigaPrinsip />
      <RoadmapSection />
      <ProductCards />
      <KamuYangNulis />
      <OfflineHighlight />
      <HowItWorks />
      <VideoTestimonials />
      <QuoteBanner />
      <FAQ />
      <CTASection />
    </>
  )
}
