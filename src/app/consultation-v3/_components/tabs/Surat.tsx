'use client';

import { Box, Text } from '@mantine/core';

interface SuratProps {
  queueNumber: string;
}

export default function Surat({ queueNumber: _queueNumber }: SuratProps) {
  return (
    <Box ta="center" py="xl">
      <Text size="md" c="dimmed">Ini tab Surat</Text>
    </Box>
  );
}