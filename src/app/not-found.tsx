import type { Metadata } from "next";
import { Column, Heading, Text } from "@once-ui-system/core";
import { person } from "@/resources";

export const metadata: Metadata = {
  title: `Page Not Found - ${person.name}`,
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Column as="section" fill center paddingBottom="160">
      <Text marginBottom="s" textVariant="display-strong-xl">
        404
      </Text>
      <Heading marginBottom="l" textVariant="display-default-xs">
        Page Not Found
      </Heading>
      <Text onBackground="neutral-weak">The page you are looking for does not exist.</Text>
    </Column>
  );
}
