"use client";

import { Check } from "lucide-react";
import {
  Flex,
  Grid,
  Text,
  Heading,
  Box,
  Section,
  Container,
} from "@radix-ui/themes";
import { useTranslations } from "next-intl";

export function CanvasPreview() {
  const t = useTranslations("CanvasPreview");

  const features = [t("feature1"), t("feature2"), t("feature3"), t("feature4")];

  return (
    <Section size="4">
      <Container size="3">
        <Grid columns={{ initial: "1", lg: "2" }} gap="9" align="center">
          <Box className="order-2 lg:order-1">
            <Box className="bg-card rounded-2xl shadow-2xl border border-border p-6">
              <Box className="bg-muted/50 rounded-xl aspect-[4/3] relative overflow-hidden">
                <svg
                  className="absolute inset-0 w-full h-full"
                  viewBox="0 0 400 300"
                >
                  <defs>
                    <linearGradient
                      id="paint1"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#7c3aed" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="100"
                    cy="100"
                    r="60"
                    fill="url(#paint1)"
                    opacity="0.8"
                  />
                  <circle
                    cx="200"
                    cy="150"
                    r="80"
                    fill="#f472b6"
                    opacity="0.6"
                  />
                  <circle
                    cx="300"
                    cy="120"
                    r="50"
                    fill="#818cf8"
                    opacity="0.7"
                  />
                  <rect
                    x="150"
                    y="180"
                    width="100"
                    height="80"
                    rx="10"
                    fill="#fbbf24"
                    opacity="0.8"
                  />
                </svg>

                <Box className="absolute bottom-4 left-4 bg-card/90 backdrop-blur rounded-lg p-3 shadow-lg">
                  <Flex gap="2">
                    <Box className="w-8 h-8 rounded bg-violet-500 ring-2 ring-violet-500 ring-offset-2" />
                    <Box className="w-8 h-8 rounded bg-pink-500" />
                    <Box className="w-8 h-8 rounded bg-yellow-500" />
                    <Box className="w-8 h-8 rounded bg-indigo-500" />
                  </Flex>
                </Box>
              </Box>
            </Box>
          </Box>

          <Flex direction="column" gap="6" className="order-1 lg:order-2">
            <Heading size={{ initial: "5", md: "7" }} weight="bold">
              {t("title")}
            </Heading>
            <Text size="3" color="gray" className="leading-relaxed">
              {t("description")}
            </Text>

            <Flex direction="column" gap="3">
              {features.map((item, i) => (
                <Flex key={i} align="center" gap="3">
                  <Box className="w-6 h-6 rounded-full flex items-center justify-center">
                    <Check
                      size={20}
                      className="text-green-600 dark:text-green-400"
                      strokeWidth={3}
                    />
                  </Box>
                  <Text size="2">{item}</Text>
                </Flex>
              ))}
            </Flex>
          </Flex>
        </Grid>
      </Container>
    </Section>
  );
}
