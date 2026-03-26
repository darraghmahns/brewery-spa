import { Button } from "@mantine/core";

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold">Brewery Explorer</h1>
      <Button mt="md">Test Mantine Button</Button>
      <p className="mt-2 text-gray-600">Loading Breweries...</p>
    </main>
  );
}
