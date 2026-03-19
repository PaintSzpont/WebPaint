"use client";

import { Flex, Box, Text, Container } from "@radix-ui/themes";

export function Footer() {
  return (
    <Box className="border-t border-border py-8">
      <Container size="3">
        <Flex direction={{ initial: "column", sm: "row" }} justify="between" align="center" gap="4">
          <Flex align="center" gap="3">
            <Box className="w-6 h-6 rounded bg-gradient-to-br from-violet-500 to-pink-500" />
            <Text size="2" weight="medium">Paint Szpont</Text>
          </Flex>
          <Text size="2" color="gray">
            © 2026 Paint Szpont. Wszystkie prawa zastrzeżone.
          </Text>
        </Flex>
      </Container>
    </Box>
  );
}
