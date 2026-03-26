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
import { useTranslations } from "next-intl";

const icons = [Brush, Layers, Palette, Download, History, Users];

export function FeaturesSection() {
  const t = useTranslations("Features");

  const features = [
    {
      title: t("card1Title"),
      description: t("card1Description"),
      icon: icons[0],
    },
    {
      title: t("card2Title"),
      description: t("card2Description"),
      icon: icons[1],
    },
    {
      title: t("card3Title"),
      description: t("card3Description"),
      icon: icons[2],
    },
    {
      title: t("card4Title"),
      description: t("card4Description"),
      icon: icons[3],
    },
    {
      title: t("card5Title"),
      description: t("card5Description"),
      icon: icons[4],
    },
    {
      title: t("card6Title"),
      description: t("card6Description"),
      icon: icons[5],
    },
  ];

  return (
    <Section size="4" className="bg-card/50">
      <Container size="3">
        <Flex direction="column" align="center" gap="9">
          <Flex
            direction="column"
            align="center"
            gap="3"
            className="text-center max-w-2xl"
          >
            <Badge size="2" variant="soft" color="violet">
              {t("badge")}
            </Badge>
            <Heading size={{ initial: "6", md: "8" }} weight="bold">
              {t("title")}
            </Heading>
            <Text size={{ initial: "3", md: "4" }} color="gray">
              {t("description")}
            </Text>
          </Flex>

          <Grid
            columns={{ initial: "1", sm: "2", lg: "3" }}
            gap="5"
            className="w-full"
          >
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </Grid>
        </Flex>
      </Container>
    </Section>
  );
}
