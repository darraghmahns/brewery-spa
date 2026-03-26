"use client";

import { Button } from "@mantine/core";
import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <Button
      variant="subtle"
      color="gray"
      onClick={() => router.push("/")}
      mb="lg"
    >
      Back to all breweries
    </Button>
  );
}
