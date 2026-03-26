"use client";

import {
  Button,
  Flex,
  Text,
  Heading,
  Box,
  Section,
  Container,
} from "@radix-ui/themes";
import Link from "next/link";
import { useTranslations } from "next-intl";

export function CTASection() {
  const t = useTranslations("CTA");

  return (
    <Section size="4">
      <Container size="3">
        <Box className="relative bg-gradient-to-br from-violet-600 to-pink-600 rounded-3xl p-8 md:p-12 text-center overflow-hidden">
          <Box
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
            }}
          />

          <Flex direction="column" align="center" gap="6" position="relative">
            <Heading
              size={{ initial: "6", md: "8" }}
              weight="bold"
              className="text-white"
            >
              {t("title")}
            </Heading>
            <Text
              size={{ initial: "3", md: "4" }}
              className="text-white/80 max-w-lg"
            >
              {t("description")}
            </Text>
            <Flex gap="4" wrap="wrap" justify="center">
              <Button
                size="4"
                variant="outline"
                color="gray"
                highContrast
                className="border-white text-white! hover:bg-white hover:text-violet-600"
                asChild
              >
                <Link href="/editor">{t("ctaPrimary")}</Link>
              </Button>
              <Button
                size="4"
                variant="soft"
                color="gray"
                className="bg-white text-white! hover:bg-white/90"
              >
                {t("ctaSecondary")}
              </Button>
            </Flex>
          </Flex>
        </Box>
      </Container>
    </Section>
  );
}
