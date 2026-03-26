"use client";

import { Button, Flex, Heading, Box, Text, Container } from "@radix-ui/themes";
import { Paintbrush } from "lucide-react";
import { useTranslations } from "next-intl";

export function Header() {
  const t = useTranslations("Navigation");

  return (
    <Box className="sticky top-0 z-50 backdrop-blur-lg bg-background/80 border-b border-border">
      <Container size="3" className="text-white dark:text-black">
        <Flex py="4" px="4" justify="between" align="center">
          <Flex align="center" gap="3">
            <Box className="w-8 h-8 rounded-lg flex items-center justify-center">
              <Paintbrush
                color="var(--icon-color)"
                size={30}
                strokeWidth={2.5}
              />
            </Box>
            <Heading size="5" weight="bold" className="gradient-text">
              {t("brandName")}
            </Heading>
          </Flex>

          <Flex
            gap="4"
            align="center"
            display={{ initial: "none", sm: "flex" }}
          >
            <Text
              size="2"
              className="cursor-pointer hover:text-violet-500 transition-colors"
            >
              {t("features")}
            </Text>
            <Text
              size="2"
              className="cursor-pointer hover:text-violet-500 transition-colors"
            >
              {t("documentation")}
            </Text>
            <Button
              variant="soft"
              color="gray"
              className="cursor-pointer text-white! dark:text-black! hover:text-violet-500! transition-colors p-3!"
              size="2"
            >
              {t("login")}
            </Button>
          </Flex>
        </Flex>
      </Container>
    </Box>
  );
}
