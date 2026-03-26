import { Container, Title, Text } from "@mantine/core";
import BreweryList from "@/components/BreweryList";

export default function Home() {
  return (
    <Container size="xl" py="xl">
      <Title order={1}>Good Brews</Title>
      <Text c="dimmed" mt="xs" mb="lg">
        Finding a place to eat in LA is daunting, finding a good beer
        shouldn&apos;t have to be...
      </Text>
      <BreweryList />
    </Container>
  );
}
