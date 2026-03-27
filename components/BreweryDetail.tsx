"use client";

import { useState, useEffect } from "react";
import {
  Card,
  Title,
  Text,
  Badge,
  Group,
  Stack,
  Anchor,
  Loader,
  Center,
  Divider,
} from "@mantine/core";
import { Brewery } from "@/lib/types";
import { getBreweryById } from "@/lib/api";
import BreweryMapWrapper from "./BreweryMapWrapper";

interface BreweryDetailProps {
  id: string;
}

export default function BreweryDetail({ id }: BreweryDetailProps) {
  const [brewery, setBrewery] = useState<Brewery | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const data = await getBreweryById(id);
        setBrewery(data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Failed to laod brewery",
        );
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);

  if (loading) {
    return (
      <Center mt="xl">
        <Stack align="center" gap="sm">
          <Loader color="orange" size="lg" />
          <Text c="dimmed">Loading brewery details...</Text>
        </Stack>
      </Center>
    );
  }

  if (error || !brewery) {
    return (
      <Center mt="xl">
        <Text c="red" size="lg">
          {error || "Brewery not found"}
        </Text>
      </Center>
    );
  }

  const address = [
    brewery.street,
    brewery.city,
    brewery.state,
    brewery.postal_code,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <Card shadow="sm" padding="xl" radius="md" withBorder>
      <Group justify="space-between" mb="md">
        <Title order={2}>{brewery.name}</Title>
        {brewery.brewery_type && (
          <Badge color="orange" variant="light" size="lg">
            {brewery.brewery_type}
          </Badge>
        )}
      </Group>

      <Divider mb="md" />

      <Stack gap="sm">
        <div>
          <Text fw={600} size="sm" c="dimmed">
            Address
          </Text>
          <Text size="md">{address || "Not available"}</Text>
        </div>

        {brewery.phone && (
          <div>
            <Text fw={600} size="sm" c="dimmed">
              Phone
            </Text>
            <Text size="md">{brewery.phone || "Not available"}</Text>
          </div>
        )}

        {brewery.website_url && (
          <div>
            <Text fw={600} size="sm" c="dimmed">
              Website
            </Text>
            <Anchor
              href={brewery.website_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {brewery.website_url}
            </Anchor>
          </div>
        )}

        {brewery.latitude && brewery.longitude && (
          <div>
            <Text fw={600} size="sm" c="dimmed">
              Coordinates
            </Text>
            <Text size="md">
              {brewery.latitude}, {brewery.longitude}
            </Text>
          </div>
        )}

        {brewery.latitude && brewery.longitude && (
          <Card
            mt="lg"
            padding={0}
            radius="md"
            withBorder
            style={{ overflow: "hidden" }}
          >
            <BreweryMapWrapper
              name={brewery.name}
              latitude={brewery.latitude}
              longitude={brewery.longitude}
            />
          </Card>
        )}
      </Stack>
    </Card>
  );
}
