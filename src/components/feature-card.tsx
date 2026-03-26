"use client";

import { LucideIcon } from "lucide-react";
import { Card, Flex, Heading, Text, Box } from "@radix-ui/themes";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export function FeatureCard({
  title,
  description,
  icon: Icon,
}: FeatureCardProps) {
  return (
    <Card size="2" className="hover:shadow-lg transition-shadow duration-300">
      <Flex direction="column" gap="4" p="2">
        <Box className="w-12 h-12 rounded-xl flex items-center justify-center">
          <Icon size={30} className="text-violet-600 dark:text-violet-400" />
        </Box>
        <Heading size="4" weight="medium">
          {title}
        </Heading>
        <Text size="2" color="gray" className="leading-relaxed">
          {description}
        </Text>
      </Flex>
    </Card>
  );
}
