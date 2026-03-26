import { Container } from "@mantine/core";
import BackButton from "@/components/BackButton";
import BreweryDetail from "@/components/BreweryDetail";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function BreweryPage({ params }: PageProps) {
  const { id } = await params;

  return (
    <Container size="md" py="xl">
      <BackButton />
      <BreweryDetail id={id} />
    </Container>
  );
}
