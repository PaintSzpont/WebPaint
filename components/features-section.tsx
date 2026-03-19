"use client";

import { Brush, Layers, Palette, Download, History, Users } from "lucide-react";
import {
  Flex,
  Grid,
  Text,
  Heading,
  Badge,
  Section,
  Container,
} from "@radix-ui/themes";
import { FeatureCard } from "./feature-card";

const features = [
  {
    title: "Pędzle i narzędzia",
    description: "Różnorodne pędzle, gumka, kształty geometryczne i tekst. Dopasuj grubość i krycie.",
    icon: Brush,
  },
  {
    title: "Warstwy",
    description: "Organizuj swoje dzieło z wieloma warstwami. Ukrywaj, blokuj i zmieniaj kolejność.",
    icon: Layers,
  },
  {
    title: "Paleta kolorów",
    description: "Pełna kontrola nad kolorami. HEX, RGB, HSL oraz gotowe palety kolorów.",
    icon: Palette,
  },
  {
    title: "Eksport",
    description: "Pobieraj swoje prace jako PNG, SVG lub zapisuj projekt do późniejszej edycji.",
    icon: Download,
  },
  {
    title: "Historia zmian",
    description: "Cofaj i przywracaj zmiany bez limitu. Zawsze wrócisz do poprzedniej wersji.",
    icon: History,
  },
  {
    title: "Współpraca",
    description: "Zapraszaj znajomych do wspólnego rysowania na tablicy w czasie rzeczywistym.",
    icon: Users,
  },
];

export function FeaturesSection() {
  return (
    <Section size="4" className="bg-card/50">
      <Container size="3">
        <Flex direction="column" align="center" gap="9">
          <Flex direction="column" align="center" gap="3" className="text-center max-w-2xl">
            <Badge size="2" variant="soft" color="violet">
              Funkcje
            </Badge>
            <Heading size={{ initial: "6", md: "8" }} weight="bold">
              Wszystko czego potrzebujesz
            </Heading>
            <Text size={{ initial: "3", md: "4" }} color="gray">
              Profesjonalne narzędzia do rysowania zintegrowane w jednej aplikacji
            </Text>
          </Flex>
          
          <Grid columns={{ initial: "1", sm: "2", lg: "3" }} gap="5" className="w-full">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </Grid>
        </Flex>
      </Container>
    </Section>
  );
}
