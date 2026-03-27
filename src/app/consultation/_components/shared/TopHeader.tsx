'use client';

import {
  Group,
  Modal,
  Paper,
  Stack,
  Text,
  Title,
  Box,
  Button,
} from '@mantine/core';
import {
  IconChevronDown,
  IconLogout,
} from '@tabler/icons-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface TopHeaderProps {
  userRole?: string;
  hospitalName?: string;
  branchName?: string;
}

export default function TopHeader({
  hospitalName = 'RS Melati',
}: TopHeaderProps) {
  const router = useRouter();
  const [confirmLogoutModal, setConfirmLogoutModal] = useState(false);

  return (
    <>
      <Paper
        radius={0}
        p="sm"
        style={{ backgroundColor: '#02626b', color: 'white' }}
        withBorder={false}
      >
        {/* Teks di tengah + chevron down, tidak bisa diklik */}
        <Group justify="center" align="center" gap="xs">
          <Text size="sm" fw={500} c="white">
            Anda sedang login sebagai dokter di {hospitalName}
          </Text>
          <IconChevronDown size={16} color="white" />
        </Group>
      </Paper>

      {/* Modal Konfirmasi Logout — tetap ada untuk keperluan lain */}
      <Modal
        opened={confirmLogoutModal}
        onClose={() => setConfirmLogoutModal(false)}
        centered
        withCloseButton={false}
        size="md"
        padding="xl"
        radius="lg"
        styles={{ body: { padding: '40px' } }}
      >
        <Stack align="center" gap="xl">
          <Box
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              backgroundColor: '#fee2e2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <IconLogout size={48} stroke={2.5} color="#dc2626" />
          </Box>

          <Title order={3} c="#dc2626" fw={700} ta="center">
            Konfirmasi Keluar
          </Title>

          <Text size="md" c="dimmed" ta="center" fw={500}>
            Apakah Anda yakin ingin keluar dari sistem?
          </Text>

          <Group grow style={{ width: '100%' }} gap="md">
            <Button
              variant="outline"
              color="gray"
              size="md"
              radius="md"
              onClick={() => setConfirmLogoutModal(false)}
            >
              Batal
            </Button>
            <Button
              variant="filled"
              color="red"
              size="md"
              radius="md"
              onClick={() => {
                setConfirmLogoutModal(false);
                router.push('/login');
              }}
            >
              Ya, Keluar
            </Button>
          </Group>
        </Stack>
      </Modal>
    </>
  );
}