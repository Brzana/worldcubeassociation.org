import { ComponentPropsWithoutRef } from "react";
import { Card, Image } from "@chakra-ui/react";
import { components } from "@/types/openapi";
import { getT } from "@/lib/i18n/get18n";

type CompetitionLogoCardProps = {
  competitionInfo: Pick<
    components["schemas"]["V1CompetitionInfo"],
    "name" | "logo_url"
  >;
} & ComponentPropsWithoutRef<typeof Card.Root>;

export default async function CompetitionLogoCard({
  competitionInfo,
  ...cardRootProps
}: CompetitionLogoCardProps) {
  const { t } = await getT();

  const { name, logo_url: logoUrl } = competitionInfo;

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
