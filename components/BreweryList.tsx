"use client";

import { useState, useEffect } from "react";
import { SimpleGrid, Loader, Center, Text, Stack } from "@mantine/core";
import { Brewery } from "@/lib/types";
import { getBreweries } from "@/lib/api";
import BreweryCard from "./BreweryCard";

export default function BreweryList() {
  const [breweries, setBreweries] = useState<Brewery[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const data = await getBreweries({ per_page: 50 });
        setBreweries(data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Failed to laod breweries",
        );
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <Center mt="xl">
        <Stack align="center" gap="sm">
          <Loader color="orange" size="lg" />
          <Text c="dimmed">Loading breweries...</Text>
        </Stack>
      </Center>
    );
  }

  if (error) {
    return (
      <Center mt="xl">
        <Text c="red" size="lg">
          Error: {error}
        </Text>
      </Center>
    );
  }

  if (breweries.length === 0) {
    return (
      <Center mt="xl">
        <Text c="dimmed" size="lg">
          No breweries found
        </Text>
      </Center>
    );
  }

  return (
    <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg" mt="lg">
      {breweries.map((brewery) => (
        <BreweryCard key={brewery.obdb_id} brewery={brewery} />
      ))}
    </SimpleGrid>
  );
}
