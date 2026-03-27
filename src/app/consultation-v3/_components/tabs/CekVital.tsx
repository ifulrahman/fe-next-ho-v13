'use client';

import { Box, Text } from '@mantine/core';

interface CekVitalProps {
    queueNumber: string;
}

export default function CekVital({ queueNumber: _queueNumber }: CekVitalProps) {
    return (
        <Box ta="center" py="xl">
            <Text size="md" c="dimmed">Ini tab Cek Vital</Text>
        </Box>
    );
}