import { Button, Column, Heading, Line, Text } from "@once-ui-system/core";
import { baseURL, person } from "@/resources";

export const metadata = {
  title: "Halcyon Times Inc. | Mobile app development in Canada",
  description: "Company information, app support and business inquiries for Halcyon Times Inc., a Canadian mobile app developer.",
  alternates: { canonical: baseURL + "/halcyon-times" },
};

export default function Company() {
  return (
    <Column maxWidth="s" fillWidth gap="32" paddingY="40">
      <Column gap="16">
        <Text variant="label-strong-s" onBackground="brand-medium">
          MOBILE APP DEVELOPMENT · CANADA
        </Text>
        <Heading as="h1" variant="display-strong-l">Halcyon Times Inc.</Heading>
        <Text variant="heading-default-xl" onBackground="neutral-weak">
          Halcyon Times Inc. is a Canadian corporation developing mobile apps.
          This is our official company page on Shannon Chowdhury’s portfolio.
        </Text>
      </Column>
      <Line />
      <Column gap="12">
        <Heading as="h2" variant="heading-strong-xl">Our work</Heading>
        <Text variant="body-default-l">
          Shannon Chowdhury leads product development at Halcyon Times Inc.
          We design how people use our apps, build and test each release, and
          use feedback from customers to decide what to improve next.
        </Text>
      </Column>
      <Column gap="16" padding="24" radius="l" border="neutral-alpha-medium" background="surface">
        <Heading as="h2" variant="heading-strong-xl">App support and business inquiries</Heading>
        <Text variant="body-default-l">
          Contact Shannon Chowdhury at {person.email}. For help with an app,
          include its name, your device model and what happened. Please leave
          out passwords, payment details and other sensitive information.
        </Text>
        <Button href={`mailto:${person.email}?subject=Halcyon%20Times%20Inc.`} arrowIcon>
          Email Halcyon Times Inc.
        </Button>
      </Column>
    </Column>
  );
}
