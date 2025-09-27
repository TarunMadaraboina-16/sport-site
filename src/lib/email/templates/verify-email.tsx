import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Section,
  Text,
  Hr,
  Tailwind,
} from "@react-email/components";

type VerifyEmailProps = {
  name?: string;
  verificationUrl: string;
};

export const VerifyEmailTemplate = (props: VerifyEmailProps) => {
  const { name = "there", verificationUrl } = props;

  return (
    <Html lang="en">
      <Tailwind>
        <Head />
        <Preview>Verify your email address for Sports Site</Preview>
        <Body className="bg-gray-50 font-sans py-10">
          <Container className="max-w-[600px] mx-auto">
            <div className="bg-white border border-gray-200 rounded-lg p-8">
              <div className="mb-8">
                <Heading className="text-2xl font-bold text-gray-900 m-0">
                  Sports Site
                </Heading>
                <Text className="text-gray-600 text-lg mt-2">
                  Connect with teams, players, and trainers
                </Text>
              </div>

              <Heading className="text-gray-900 text-xl font-semibold mb-6">
                Verify your email address
              </Heading>

              <Text className="text-gray-900 text-base mb-4">
                Hi {name},
              </Text>

              <Text className="text-gray-700 text-base mb-6">
                Thanks for signing up for Sports Site! We need to verify your email address to complete your account setup and start connecting you with the soccer community.
              </Text>

              <Section className="mb-8">
                <Button
                  href={verificationUrl}
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg text-base no-underline inline-block"
                >
                  Verify Email Address
                </Button>
              </Section>

              <Text className="text-gray-700 text-base mb-4">
                Or copy and paste this URL into your browser:
              </Text>

              <div className="bg-gray-50 border border-gray-200 rounded-md p-3 mb-6">
                <Link href={verificationUrl} className="text-green-600 text-sm break-all">
                  {verificationUrl}
                </Link>
              </div>

              <Text className="text-gray-700 text-base mb-8">
                If you didn&apos;t create an account with Sports Site, you can safely ignore this email.
              </Text>

              <Hr className="border-gray-200 my-6" />

              <Text className="text-gray-900 text-lg font-medium mb-4">
                Start your soccer journey
              </Text>

              <Text className="text-gray-600 text-sm mb-4">
                You are receiving this email because you have an account registered at Sports Site. Once verified, you&apos;ll be able to connect with teams, find trainers, and join the soccer community in your area.
              </Text>

              <Text className="text-gray-600 text-sm">
                Sports Site Team
              </Text>
            </div>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

