"use client";

import dynamic from "next/dynamic";
import { Center, Loader, Text, Stack } from "@mantine/core";

const BreweryMap = dynamic(() => import("./BreweryMap"), {
  ssr: false,
  loading: () => (
    <Center style={{ height: "400px" }}>
      <Stack align="center" gap="sm">
        <Loader color="orange" size="md" />
        <Text c="dimmed" size="md">
          Loading map...
        </Text>
      </Stack>
    </Center>
  ),
});

interface BreweryMapWrapperProps {
  name: string;
  latitude: number;
  longitude: number;
}

export default function BreweryMapWrapper({
  name,
  latitude,
  longitude,
}: BreweryMapWrapperProps) {
  return <BreweryMap name={name} latitude={latitude} longitude={longitude} />;
}
