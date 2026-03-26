import { Card, Text, Badge, Group, Anchor } from "@mantine/core";
import Link from "next/link";
import { Brewery } from "@/lib/types";

interface BreweryCardProps {
  brewery: Brewery;
}

export default function BreweryCard({ brewery }: BreweryCardProps) {
  const address = [
    brewery.street,
    brewery.city,
    brewery.state,
    brewery.postal_code,
  ]
    .filter(Boolean)
    .join(". ");

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Group justify="space-between" mb="xs">
        <Anchor
          component={Link}
          href={`brewery/${brewery.obdb_id}`}
          underline="never"
        >
          <Text fw={600} size="lg">
            {brewery.name}
          </Text>
        </Anchor>
        {brewery.brewery_type && (
          <Badge color="orange" variant="light" size="sm">
            {brewery.brewery_type}
          </Badge>
        )}
      </Group>

      <Text size="sm" c="dimmed" mb="xs">
        {address || "Address not available"}
      </Text>

      {brewery.website_url && (
        <Anchor
          href={brewery.website_url}
          target="_blank"
          rel="noopener noreferrer"
          size="sm"
        >
          Visit Website
        </Anchor>
      )}
    </Card>
  );
}
