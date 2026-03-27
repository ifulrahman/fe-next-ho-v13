import { Box, Paper, Group } from '@mantine/core';

interface StatusPaperProps {
  status?: 'active' | 'completed' | 'pending';
  children?: React.ReactNode;
}

export default function StatusPaper({ children }: StatusPaperProps) {
  return (
    <Paper withBorder radius="md" p="md">
      <Group gap="sm">
        <Box 
          h="100%" 
          w="4px" 
          style={{ borderRadius: 2 }}
        />
        <Box flex={1}>
          {children}
        </Box>
      </Group>
    </Paper>
  );
}