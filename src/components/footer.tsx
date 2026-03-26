"use client";

import { Flex, Box, Text, Container, Button } from "@radix-ui/themes";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/src/i18n/navigation";
import { useLocale } from "next-intl";

export function Footer() {
  const t = useTranslations("Footer");
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();

  const toggleLocale = () => {
    const nextLocale = locale === "pl" ? "en" : "pl";

    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <Box className="border-t border-border py-8">
      <Container size="3">
        <Flex
          direction={{ initial: "column", sm: "row" }}
          justify="between"
          align="center"
          gap="4"
        >
          <Flex align="center" gap="3">
            <Box className="w-6 h-6 rounded bg-gradient-to-br from-violet-500 to-pink-500" />
            <Text size="2" weight="medium">
              {t("brandName")}
            </Text>
          </Flex>
          <Flex align="center" gap="3">
            <Text size="2" color="gray">
              {t("copyright")}
            </Text>
            <Button
              variant="outline"
              size="1"
              onClick={toggleLocale}
              className="ml-4"
            >
              PL | EN
            </Button>
          </Flex>
        </Flex>
      </Container>
    </Box>
  );
}
