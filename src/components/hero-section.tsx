"use client";

import {
  Button,
  Flex,
  Grid,
  Text,
  Heading,
  Box,
  Badge,
  Section,
  Container,
} from "@radix-ui/themes";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";

export function HeroSection() {
  const t = useTranslations("Hero");

  return (
    <Section size="4" className="relative overflow-hidden">
      <Box className="absolute top-20 left-10 w-72 h-72 bg-violet-500/20 rounded-full blur-3xl animate-pulse-slow -z-10" />
      <Box className="absolute bottom-10 right-10 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse-slow -z-10" />

      <Container size="3">
        <Grid columns={{ initial: "1", md: "2" }} gap="9" align="center">
          <Flex direction="column" gap="6">
            <Badge size="2" variant="soft" color="violet" className="w-fit">
              {t("badge")}
            </Badge>

            <Heading
              size={{ initial: "7", md: "9" }}
              weight="bold"
              className="leading-tight gradient-text"
            >
              {t("title")}
            </Heading>

            <Text
              size={{ initial: "4", md: "5" }}
              color="gray"
              className="max-w-md"
            >
              {t("description")}
            </Text>

            <Flex gap="3" pt="2">
              <Button size="3" highContrast asChild>
                <Link href="/editor">
                  {t("ctaPrimary")}
                  <ArrowRight size={18} className="ml-2" />
                </Link>
              </Button>
              <Button variant="outline" size="3">
                {t("ctaSecondary")}
              </Button>
            </Flex>
          </Flex>

          <Box className="relative">
            <Box className="relative bg-card rounded-2xl shadow-2xl p-4 border border-border gradient-border animate-float">
              <Flex gap="2" pb="3" justify="start">
                <Box className="w-4 h-4 rounded-full bg-red-500" />
                <Box className="w-4 h-4 rounded-full bg-yellow-500" />
                <Box className="w-4 h-4 rounded-full bg-green-500" />
              </Flex>
              <Box className="bg-gradient-to-br from-violet-100 to-pink-100 dark:from-violet-900/30 dark:to-pink-900/30 rounded-xl aspect-video flex! items-center! justify-center!">
                <Text size="6" className="font-bold" color="gray">
                  {t("canvasPlaceholder")}
                </Text>
              </Box>
            </Box>

            <Box
              className="absolute -top-9 -right-0 lg:-right-9 bg-card rounded-xl shadow-lg p-3 border border-border animate-float"
              style={{ animationDelay: "1s" }}
            >
              <Flex align="center" gap="2">
                <Box className="w-5 h-5 rounded bg-violet-500" />
                <Text size="1" weight="medium">
                  {t("brushActive")}
                </Text>
              </Flex>
            </Box>

            <Box
              className="absolute -bottom-9 -left-0 lg:-left-9 bg-card rounded-xl shadow-lg p-3 border border-border animate-float"
              style={{ animationDelay: "2s" }}
            >
              <Flex align="center" gap="2">
                <CheckCircle2 size={16} className="text-green-500" />
                <Text size="1" weight="medium">
                  {t("saved")}
                </Text>
              </Flex>
            </Box>
          </Box>
        </Grid>
      </Container>
    </Section>
  );
}
