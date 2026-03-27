'use client';

import { Badge, Card, Group, Stack, Text } from '@mantine/core';
import PatientAlert from '../shared/PatientAlert';

interface ConsultationHeaderProps {
  consultationId: string;
  patientName: string;
  noRME: string;
  gender: string;
  birthDate: string;
  status: string;
  statusColor: string;
  secondaryStatus?: string;
  secondaryStatusColor?: string;
  date: string;
  keluhan?: string;
  cekVital?: string;
  alergi?: string;
  onAlergiClick?: () => void;
}

export default function ConsultationHeader({
  consultationId: _consultationId,
  patientName,
  noRME,
  gender,
  birthDate,
  status,
  statusColor,
  secondaryStatus,
  secondaryStatusColor,
  date,
  keluhan,
  cekVital,
  alergi,
  onAlergiClick,
}: ConsultationHeaderProps) {
  return (
    <>
      {/* Alert Alergi */}
      {alergi && <PatientAlert message={alergi} onClick={onAlergiClick} />}

      {/* Patient Info Cards */}
      <Group align="flex-start" gap="md" mb="md" wrap="nowrap">
        {/* Card Info Pasien - Kiri */}
        <Card
          withBorder
          radius="md"
          shadow="sm"
          p="lg"
          style={{ flex: '0 0 auto', minWidth: '450px' }}
        >
          <Stack gap="md">
            {/* Badges dan tanggal */}
            <Group justify="space-between" align="center">
              <Group gap="xs">
                <Badge
                  size="md"
                  color={statusColor}
                  variant="filled"
                  radius="sm"
                  tt="none"
                >
                  {status}
                </Badge>
                {secondaryStatus && (
                  <Badge
                    size="md"
                    color={secondaryStatusColor}
                    variant="filled"
                    radius="sm"
                    tt="none"
                  >
                    {secondaryStatus}
                  </Badge>
                )}
              </Group>
              <Text fw={500} size="sm" c="dimmed">
                {date}
              </Text>
            </Group>

            {/* Info Pasien dalam 2 kolom */}
            <Group grow align="flex-start">
              {/* Kolom Kiri */}
              <Stack gap="xs">
                <div>
                  <Text size="xs" c="dimmed" fw={500} mb={2}>
                    Nama Pasien
                  </Text>
                  <Text fw={600} size="sm">
                    {patientName}
                  </Text>
                </div>
                <div>
                  <Text size="xs" c="dimmed" fw={500} mb={2}>
                    No RME
                  </Text>
                  <Text fw={600} size="sm">
                    {noRME}
                  </Text>
                </div>
              </Stack>

              {/* Kolom Kanan */}
              <Stack gap="xs">
                <div>
                  <Text size="xs" c="dimmed" fw={500} mb={2}>
                    Jenis Kelamin
                  </Text>
                  <Text size="sm">{gender}</Text>
                </div>
                <div>
                  <Text size="xs" c="dimmed" fw={500} mb={2}>
                    Tanggal Lahir
                  </Text>
                  <Text size="sm">{birthDate}</Text>
                </div>
              </Stack>
            </Group>
          </Stack>
        </Card>

        {/* Card Keluhan & Cek Vital - Kanan */}
        <Card withBorder radius="md" shadow="sm" p="lg" style={{ flex: 1 }}>
          <Stack gap="md">
            {/* Keluhan */}
            <div>
              <Text fw={700} size="sm" mb="xs">
                Keluhan
              </Text>
              <Text size="sm" c="dimmed">
                {keluhan || '-'}
              </Text>
            </div>

            {/* Cek Vital */}
            <div>
              <Text fw={700} size="sm" mb="xs">
                Cek Vital
              </Text>
              <Text size="sm" c="dimmed">
                {cekVital || '-'}
              </Text>
            </div>
          </Stack>
        </Card>
      </Group>
    </>
  );
}