'use client';

import { Box, Text } from '@mantine/core';

interface LainnyaProps {
  queueNumber: string;
}

export default function Lainnya({ queueNumber: _queueNumber }: LainnyaProps) {
  return (
    <Box ta="center" py="xl">
      <Text size="md" c="dimmed">Ini tab Lainnya</Text>
    </Box>
  );
}