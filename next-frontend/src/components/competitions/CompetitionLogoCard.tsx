import { ComponentPropsWithoutRef } from "react";
import { Card, Image } from "@chakra-ui/react";
import { components } from "@/types/openapi";
import { getT } from "@/lib/i18n/get18n";

type CompetitionLogoCardProps = {
  competitionInfo: Pick<
    components["schemas"]["V1CompetitionInfo"],
    "name" | "logo_url" | "information"
  >;
} & ComponentPropsWithoutRef<typeof Card.Root>;

const extractFirstMarkdownImageUrl = (content: string | null) =>
  content?.match(/!\[.*?\]\((.*?)\)/)?.[1];

export default async function CompetitionLogoCard({
  competitionInfo,
  ...cardRootProps
}: CompetitionLogoCardProps) {
  const { t } = await getT();

  const { name, logo_url: uploadedLogoUrl, information } = competitionInfo;

  // Competitions without an uploaded logo keep showing the first image of their information,
  //   which is how logos were displayed before organizers could upload one.
  const logoUrl = uploadedLogoUrl ?? extractFirstMarkdownImageUrl(information);

  if (!logoUrl) return null;

  return (
    <Card.Root maxWidth="md" {...cardRootProps}>
      <Card.Body justifyContent="center">
        <Image
          src={logoUrl}
          alt={t("competitions.competition_info.logo_alt", {
            competition_name: name,
          })}
          maxW="xs"
          borderRadius="md"
        />
      </Card.Body>
    </Card.Root>
  );
}
