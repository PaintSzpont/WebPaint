import { Box } from "@radix-ui/themes";
import {
  Header,
  Footer,
  HeroSection,
  FeaturesSection,
  CanvasPreview,
  CTASection,
} from "@/src/components";
import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("HomePage");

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
