'use client';

import { useState } from 'react';
import {
  Box,
  Button,
  Group,
  Select,
  Stack,
  Text,
  TextInput,
  Modal,
} from '@mantine/core';
import {
  IconSearch,
  IconPlus,
  IconCheck,
} from '@tabler/icons-react';

interface DokumenProps {
  consultationId: string;
}

export default function Dokumen({ consultationId: _consultationId }: DokumenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [successModalOpened, setSuccessModalOpened] = useState(false);

  const handleAddDocument = () => {
    // TODO: Implement actual file upload logic
    setSuccessModalOpened(true);
  };

  return (
    <Stack gap="md">
      {/* Search & View Controls */}
      <Group justify="space-between">
        <TextInput
          placeholder="Cari..."
          leftSection={<IconSearch size={16} />}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.currentTarget.value)}
          style={{ flex: 1 }}
          size="sm"
        />
        <Select
          defaultValue="Card View"
          data={['Card View', 'List View']}
          size="sm"
          style={{ minWidth: 150 }}
        />
      </Group>

      {/* Empty State */}
      <Box ta="center" py="xl" c="dimmed">
        <Text size="md" fw={500}>
          No Data Found.
        </Text>
        <Text size="sm" c="dimmed" mt="xs">
          Belum ada dokumen yang diunggah
        </Text>
      </Box>

      {/* Add Document Button */}
      <Button
        variant="outline"
        color="#02626b"
        leftSection={<IconPlus size={16} />}
        fullWidth
        size="sm"
        onClick={handleAddDocument}
      >
        Tambah Dokumen
      </Button>

      {/* Success Modal */}
      <Modal
        opened={successModalOpened}
        onClose={() => setSuccessModalOpened(false)}
        centered
        withCloseButton={false}
        size="sm"
      >
        <Stack align="center" gap="md" py="md">
          <Box
            style={{
              width: 60,
              height: 60,
              borderRadius: '50%',
              backgroundColor: '#d1f4e0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <IconCheck size={32} color="#02626b" stroke={3} />
          </Box>
          <Text size="lg" fw={600} ta="center">
            Tambah Dokumen Berhasil
          </Text>
          <Button
            color="#02626b"
            fullWidth
            onClick={() => setSuccessModalOpened(false)}
          >
            Tutup
          </Button>
        </Stack>
      </Modal>
    </Stack>
  );
}