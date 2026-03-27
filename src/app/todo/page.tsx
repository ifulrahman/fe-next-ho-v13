import { Box, ScrollArea, Container } from '@mantine/core';

export default function TodoPage() {
  return (
    <Container>
      <ScrollArea scrollbars="x" h="50vh">
        <Box p="md">
          {/* Todo items container */}
          {/* Konten todo items akan ditampilkan di sini */}
        </Box>
      </ScrollArea>
    </Container>
  );
}