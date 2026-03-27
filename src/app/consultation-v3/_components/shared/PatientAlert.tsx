'use client';

import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Group,
  Modal,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { IconInfoCircle } from '@tabler/icons-react';

interface PatientAlertProps {
  patientName: string;
  allergies: string;
  fullMessage?: string;
  onClick?: () => void;
}

export default function PatientAlert({
  patientName,
  allergies,
  fullMessage,
  onClick,
}: PatientAlertProps) {
  const [modalOpened, setModalOpened] = useState(false);

  const handleAlertClick = () => {
    if (onClick) {
      onClick();
    } else {
      setModalOpened(true);
    }
  };

  return (
    <>
      <Alert
        color="yellow"
        icon={<IconInfoCircle size={18} />}
        radius="md"
        mb="md"
        styles={{
          root: {
            backgroundColor: '#fef3c7',
            borderColor: '#fcd34d',
            cursor: 'pointer',
            transition: 'all 0.2s',
            '&:hover': {
              backgroundColor: '#fde68a',
              transform: 'scale(1.01)',
            },
          },
          title: { color: '#92400e', fontWeight: 600 },
          message: { color: '#92400e' },
        }}
        onClick={handleAlertClick}
      >
        {fullMessage ||
          `Pasien memiliki alergi terhadap ${allergies}. Pasien sedang hamil. Pasien memiliki riwayat penyakit pribadi 348.989p. Asma tidak spesifik. Pasien tidak memiliki riwayat penyakit keluarga.`}
      </Alert>

      {/* Modal Zoom Informasi Alergi */}
      <Modal
        opened={modalOpened}
        onClose={() => setModalOpened(false)}
        centered
        size="lg"
        padding="xl"
        radius="lg"
        title={
          <Group gap="sm">
            <IconInfoCircle size={24} color="#f59e0b" />
            <Title order={4} c="#92400e">
              Informasi Alergi Pasien
            </Title>
          </Group>
        }
        styles={{
          title: {
            width: '100%',
            padding: '0 0 16px 0',
            borderBottom: '2px solid #fcd34d',
          },
        }}
      >
        <Stack gap="lg">
          <Box
            style={{
              backgroundColor: '#fef3c7',
              padding: '24px',
              borderRadius: '8px',
              border: '2px solid #fcd34d',
            }}
          >
            <Stack gap="md">
              <div>
                <Text fw={600} size="sm" c="#92400e" mb={8}>
                  Nama Pasien
                </Text>
                <Text size="lg" fw={700} c="#78350f">
                  {patientName}
                </Text>
              </div>

              <div>
                <Text fw={600} size="sm" c="#92400e" mb={8}>
                  Alergi Terhadap
                </Text>
                <Text size="md" c="#78350f" style={{ lineHeight: 1.6 }}>
                  {allergies}
                </Text>
              </div>

              <Alert
                icon={<IconInfoCircle size={16} />}
                color="orange"
                variant="light"
                styles={{
                  root: {
                    backgroundColor: '#fff7ed',
                    borderColor: '#fb923c',
                  },
                }}
              >
                <Text size="sm" fw={500}>
                  Harap berhati-hati dalam pemberian obat yang mengandung zat di
                  atas
                </Text>
              </Alert>
            </Stack>
          </Box>

          <Button
            variant="filled"
            color="#02626b"
            size="md"
            radius="md"
            fullWidth
            onClick={() => setModalOpened(false)}
          >
            Tutup
          </Button>
        </Stack>
      </Modal>
    </>
  );
}