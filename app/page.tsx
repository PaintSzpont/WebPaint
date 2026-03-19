import { Box } from "@radix-ui/themes";
import {
  Header,
  Footer,
  HeroSection,
  FeaturesSection,
  CanvasPreview,
  CTASection,
} from "@/components";

export default function HomePage() {
  return (
    <Box className="min-h-screen">
      <Header />
      <main className="mx-5">
        <HeroSection />
        <FeaturesSection />
        <CanvasPreview />
        <CTASection />
      </main>
      <Footer />
    </Box>
  );
}
