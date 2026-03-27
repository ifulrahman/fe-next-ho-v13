'use client';

import { useRouter } from 'next/navigation';
import {
  ActionIcon,
  Badge,
  Button,
  Card,
  Group,
  Menu,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import {
  IconDotsVertical,
  IconEye,
  IconPlayerPlay,
  IconCalendar,
  IconUser,
  IconStethoscope,
  IconMapPin,
  IconCreditCard,
  IconPrinter,
} from '@tabler/icons-react';

interface QueueCardProps {
  queue: {
    queueNumber: string;
    name: string;
    doctor: string;
    service: string;
    date: string;
    location: string;
    payment: string;
    status: string;
    statusColor: string;
    secondaryStatus?: string;
    secondaryStatusColor?: string;
  };
}

export default function QueueCard({ queue }: QueueCardProps) {
  const router = useRouter();

  const isCompleted = queue.status === 'Selesai';

  const handleStartConsultation = () => {
    router.push(`/consultation-v3/pengisian/${queue.queueNumber}`);
  };

  const handleViewDetail = () => {
    // TODO: Navigate to read-only view
  };

  const handlePrint = () => {
    // TODO: Print consultation result
  };

  return (
    <Card
      withBorder
      radius="md"
      padding="lg"
      style={{
        position: 'relative',
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
        transition: 'all 0.2s',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.12)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.08)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Menu Dots — pojok kanan atas */}
      <Menu position="bottom-end" shadow="md">
        <Menu.Target>
          <ActionIcon
            variant="subtle"
            color="dark"
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <IconDotsVertical size={20} color="#212529" />
          </ActionIcon>
        </Menu.Target>
        <Menu.Dropdown>
          {isCompleted ? (
            <>
              <Menu.Item
                leftSection={<IconEye size={16} />}
                onClick={(e) => { e.stopPropagation(); handleViewDetail(); }}
              >
                Lihat Detail
              </Menu.Item>
              <Menu.Item
                leftSection={<IconPrinter size={16} />}
                onClick={(e) => { e.stopPropagation(); handlePrint(); }}
              >
                Cetak Hasil
              </Menu.Item>
            </>
          ) : (
            <>
              <Menu.Item
                leftSection={<IconEye size={16} />}
                onClick={(e) => { e.stopPropagation(); handleStartConsultation(); }}
              >
                Lihat Detail
              </Menu.Item>
              <Menu.Item
                leftSection={<IconPlayerPlay size={16} />}
                onClick={(e) => { e.stopPropagation(); handleStartConsultation(); }}
              >
                Mulai Konsultasi
              </Menu.Item>
            </>
          )}
        </Menu.Dropdown>
      </Menu>

      <Stack gap="sm">
        {/* Badges */}
        <Group gap="xs">
          <Badge
            size="md"
            color={queue.statusColor}
            variant="filled"
            radius="sm"
            tt="none"
          >
            {queue.status}
          </Badge>
          {queue.secondaryStatus && (
            <Badge
              size="md"
              color={queue.secondaryStatusColor}
              variant="filled"
              radius="sm"
              tt="none"
            >
              {queue.secondaryStatus}
            </Badge>
          )}
        </Group>

        {/* Patient Name — hitam bold */}
        <Title order={4} c="#02626b" fw={700} lineClamp={1}>
          {queue.name}
        </Title>

        {/* Queue Info Grid — label abu di atas, nilai hitam di bawah */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '12px',
          }}
        >
          {/* No Antrean */}
          <div>
            <Group gap={6} mb={2}>
              <IconUser size={14} color="#02626b" />
              <Text size="sm" fw={700} c="#212529">
                No Antrean
              </Text>
            </Group>
            <Text size="sm" fw={400} c="dimmed">
              {queue.queueNumber}
            </Text>
          </div>

          {/* Dokter Terjadwal */}
          <div>
            <Group gap={6} mb={2}>
              <IconStethoscope size={14} color="#02626b" />
              <Text size="sm" fw={700} c="#212529">
                Dokter Terjadwal
              </Text>
            </Group>
            <Text size="sm" fw={400} c="dimmed" lineClamp={1}>
              {queue.doctor}
            </Text>
          </div>

          {/* Tanggal Pelayanan */}
          <div>
            <Group gap={6} mb={2}>
              <IconCalendar size={14} color="#02626b" />
              <Text size="sm" fw={700} c="#212529">
                Tanggal Pelayanan
              </Text>
            </Group>
            <Text size="sm" c="dimmed">
              {queue.date}
            </Text>
          </div>

          {/* Jenis Layanan */}
          <div>
            <Group gap={6} mb={2}>
              <IconStethoscope size={14} color="#02626b" />
              <Text size="sm" fw={700} c="#212529">
                Jenis Layanan
              </Text>
            </Group>
            <Text size="sm" c="dimmed" lineClamp={1}>
              {queue.service}
            </Text>
          </div>

          {/* Lokasi */}
          <div>
            <Group gap={6} mb={2}>
              <IconMapPin size={14} color="#02626b" />
              <Text size="sm" fw={700} c="#212529">
                Lokasi
              </Text>
            </Group>
            <Text size="sm" c="dimmed" lineClamp={1}>
              {queue.location}
            </Text>
          </div>

          {/* Pembayaran */}
          <div>
            <Group gap={6} mb={2}>
              <IconCreditCard size={14} color="#02626b" />
              <Text size="sm" fw={700} c="#212529">
                Pembayaran
              </Text>
            </Group>
            <Text size="sm" c="dimmed">
              {queue.payment}
            </Text>
          </div>
        </div>

        {/* Action Buttons */}
        <Group grow gap="xs" mt="md">
          {isCompleted ? (
            <>
              <Button
                variant="outline"
                color="#02626b"
                size="sm"
                radius="md"
                leftSection={<IconEye size={16} />}
                onClick={(e) => { e.stopPropagation(); handleViewDetail(); }}
              >
                Lihat Detail
              </Button>
              <Button
                variant="filled"
                color="#02626b"
                size="sm"
                radius="md"
                leftSection={<IconPrinter size={16} />}
                onClick={(e) => { e.stopPropagation(); handlePrint(); }}
              >
                Cetak Hasil
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                color="#02626b"
                size="sm"
                radius="md"
                styles={{
                  root: {
                    backgroundColor: 'white',
                    borderColor: '#02626b',
                    color: '#02626b',
                  },
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#e6f7f5'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'white'; }}
                onClick={(e) => { e.stopPropagation(); handleStartConsultation(); }}
              >
                Assessment Awal
              </Button>
              <Button
                variant="outline"
                color="#02626b"
                size="sm"
                radius="md"
                styles={{
                  root: {
                    backgroundColor: 'white',
                    borderColor: '#02626b',
                    color: '#02626b',
                  },
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#e6f7f5'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'white'; }}
                onClick={(e) => { e.stopPropagation(); handleStartConsultation(); }}
              >
                Masuk
              </Button>
            </>
          )}
        </Group>
      </Stack>
    </Card>
  );
}