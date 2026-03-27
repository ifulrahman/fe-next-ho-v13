// app/data-pasien/page.tsx
'use client';

import {
  ActionIcon,
  Badge,
  Button,
  Card,
  Container,
  Group,
  rem,
  Stack,
  Text,
  TextInput,
  Title,
  Center,
  Select,
  Grid,
} from '@mantine/core';
import {
  IconPlus,
  IconSearch,
  IconUser,
  IconCalendar,
  IconEdit,
  IconTrash,
  IconEye,
} from '@tabler/icons-react';
import { useState } from 'react';

interface Pasien {
  id: string;
  noRM: string;
  nama: string;
  umur: number;
  jenisKelamin: 'L' | 'P';
  alamat: string;
  terakhirKunjungan: string;
  status: 'Aktif' | 'Rawat Inap' | 'Selesai' | 'Nonaktif';
  createdAt: Date;
}

const initialPasien: Pasien[] = [
  {
    id: 'p1',
    noRM: 'RM-2025-0001',
    nama: 'Budi Santoso',
    umur: 47,
    jenisKelamin: 'L',
    alamat: 'Jl. Sudirman No. 45, Jakarta Selatan',
    terakhirKunjungan: '2026-02-10',
    status: 'Aktif',
    createdAt: new Date('2025-03-15'),
  },
  {
    id: 'p2',
    noRM: 'RM-2025-0124',
    nama: 'Siti Rahayu',
    umur: 34,
    jenisKelamin: 'P',
    alamat: 'Perumahan Bumi Asri Blok D7',
    terakhirKunjungan: '2026-02-14',
    status: 'Rawat Inap',
    createdAt: new Date('2025-06-22'),
  },
  {
    id: 'p3',
    noRM: 'RM-2024-0897',
    nama: 'Agus Pramono',
    umur: 61,
    jenisKelamin: 'L',
    alamat: 'Kp. Cikarang Rt.05/03',
    terakhirKunjungan: '2025-11-20',
    status: 'Nonaktif',
    createdAt: new Date('2024-09-10'),
  },
  {
    id: 'p4',
    noRM: 'RM-2025-0456',
    nama: 'Dewi Lestari',
    umur: 29,
    jenisKelamin: 'P',
    alamat: 'Jl. Thamrin No. 88',
    terakhirKunjungan: '2026-01-05',
    status: 'Aktif',
    createdAt: new Date('2025-01-12'),
  },
];

const statusColors = {
  Aktif: 'green',
  'Rawat Inap': 'blue',
  Selesai: 'cyan',
  Nonaktif: 'gray',
} as const;

export default function DataPasienPage() {
  const [pasienList, setPasienList] = useState<Pasien[]>(initialPasien);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | null>(null);

  const filteredPasien = pasienList.filter((p) => {
    const matchSearch =
      p.nama.toLowerCase().includes(search.toLowerCase()) ||
      p.noRM.toLowerCase().includes(search.toLowerCase());
    const matchStatus = !statusFilter || p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const addDummyPasien = () => {
    const dummy: Pasien = {
  id: `p${Date.now()}`,
  noRM: `RM-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9000 + 1000)).padStart(4, '0')}`,
  nama: ['Andi Wijaya', 'Rina Susanti', 'Hadi Nugroho', 'Lina Marlina', 'Sari Puspita'][Math.floor(Math.random() * 5)],
  umur: 18 + Math.floor(Math.random() * 63), // 18–80 tahun
  jenisKelamin: Math.random() > 0.5 ? 'L' : 'P',
  alamat: [
    'Jl. Jend. Sudirman No.45, Jakarta Selatan',
    'Perumahan Bumi Asri Blok D7, Bekasi',
    'Kp. Cikarang Rt.05/03, Cikarang',
    'Jl. MH Thamrin No.88, Jakarta Pusat',
    'Jl. Veteran No.12, Bandung'
  ][Math.floor(Math.random() * 5)],
  terakhirKunjungan: `2026-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
  status: ['Aktif', 'Rawat Inap', 'Selesai', 'Nonaktif'][Math.floor(Math.random() * 4)] as any, // atau lebih baik: keyof typeof statusColors
  createdAt: new Date(),
};
    setPasienList((prev) => [dummy, ...prev]);
  };

  return (
    <Container size="xl" py="xl">
      {/* Header */}
      <Stack gap="xl" mb="xl">
        <Center>
          <Stack gap="md" align="center">
            <Title
              order={1}
              size={rem(42)}
              fw={900}
              variant="gradient"
              ta="center"
            >
              Data Pasien HealtyhOne
            </Title>
            <Text size="lg" c="dimmed" ta="center" fw={300}>
              Manajemen data pasien sederhana & modern
            </Text>
          </Stack>
        </Center>

        {/* Stats Overview */}
        <Grid gutter="md">
          <Grid.Col span={{ base: 6, sm: 3 }}>
            <Card withBorder radius="lg" p="md" ta="center">
              <Text size="xs" c="dimmed" fw={500}>
                Total Pasien
              </Text>
              <Title order={2} c="teal">
                {pasienList.length}
              </Title>
            </Card>
          </Grid.Col>
          <Grid.Col span={{ base: 6, sm: 3 }}>
            <Card withBorder radius="lg" p="md" ta="center">
              <Text size="xs" c="dimmed" fw={500}>
                Aktif
              </Text>
              <Title order={2} c="green">
                {pasienList.filter((p) => p.status === 'Aktif').length}
              </Title>
            </Card>
          </Grid.Col>
          <Grid.Col span={{ base: 6, sm: 3 }}>
            <Card withBorder radius="lg" p="md" ta="center">
              <Text size="xs" c="dimmed" fw={500}>
                Rawat Inap
              </Text>
              <Title order={2} c="blue">
                {pasienList.filter((p) => p.status === 'Rawat Inap').length}
              </Title>
            </Card>
          </Grid.Col>
          <Grid.Col span={{ base: 6, sm: 3 }}>
            <Card withBorder radius="lg" p="md" ta="center">
              <Text size="xs" c="dimmed" fw={500}>
                Terdaftar Bulan Ini
              </Text>
              <Title order={2} c="violet">
                {pasienList.filter((p) => p.createdAt.getMonth() === new Date().getMonth()).length}
              </Title>
            </Card>
          </Grid.Col>
        </Grid>
      </Stack>

      {/* Search & Actions */}
      <Card withBorder radius="lg" p="lg" mb="xl" shadow="sm">
        <Group justify="space-between" align="flex-end" wrap="wrap" gap="md">
          <Group style={{ flex: 1 }}>
            <TextInput
              placeholder="Cari nama atau No. RM..."
              leftSection={<IconSearch size={16} />}
              value={search}
              onChange={(e) => setSearch(e.currentTarget.value)}
              style={{ flex: 1 }}
              size="md"
              radius="md"
            />

            <Select
              placeholder="Semua Status"
              data={['Aktif', 'Rawat Inap', 'Selesai', 'Nonaktif']}
              value={statusFilter}
              onChange={setStatusFilter}
              clearable
              size="md"
              radius="md"
              style={{ minWidth: 180 }}
            />
          </Group>

          <Group>
            <Button
              leftSection={<IconPlus size={16} />}
              variant="gradient"
              gradient={{ from: 'teal', to: 'cyan' }}
              onClick={addDummyPasien}
              radius="md"
            >
              Tambah Pasien
            </Button>
          </Group>
        </Group>
      </Card>

      {/* Pasien List */}
      <Stack gap="md">
        {filteredPasien.length === 0 ? (
          <Card withBorder radius="lg" p="xl" ta="center">
            <Stack align="center" gap="md">
              <IconUser size={48} stroke={1.5} color="var(--mantine-color-gray-4)" />
              <Text size="lg" c="dimmed" fw={500}>
                {search || statusFilter
                  ? 'Tidak ditemukan pasien sesuai filter'
                  : 'Belum ada data pasien. Tambahkan sekarang!'}
              </Text>
            </Stack>
          </Card>
        ) : (
          filteredPasien.map((pasien) => (
            <Card
              key={pasien.id}
              withBorder
              radius="md"
              p="lg"
              style={{
                transition: 'all 0.2s ease',
                cursor: 'pointer',
                '&:hover': {
                  boxShadow: '0 6px 16px rgba(0,0,0,0.08)',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              <Group justify="space-between" align="flex-start" wrap="wrap">
                <Group align="flex-start" gap="md" style={{ flex: 1 }}>
                  <ActionIcon
                    size="xl"
                    radius="xl"
                    variant="light"
                    color="teal"
                    style={{ marginTop: rem(4) }}
                  >
                    <IconUser size={22} />
                  </ActionIcon>

                  <div style={{ flex: 1 }}>
                    <Group gap="xs" mb={6}>
                      <Text fw={600} size="lg">
                        {pasien.nama}
                      </Text>
                      <Badge color="gray" variant="light" size="sm">
                        {pasien.noRM}
                      </Badge>
                    </Group>

                    <Group gap="xs" mb={rem(10)}>
                      <Badge
                        color={statusColors[pasien.status]}
                        variant="light"
                        size="md"
                        radius="sm"
                      >
                        {pasien.status}
                      </Badge>
                      <Badge color="blue" variant="subtle" size="sm">
                        {pasien.umur} th / {pasien.jenisKelamin}
                      </Badge>
                      <Badge color="gray" variant="subtle" size="sm" leftSection={<IconCalendar size={12} />}>
                        {pasien.terakhirKunjungan}
                      </Badge>
                    </Group>

                    <Text size="sm" c="dimmed" lineClamp={1}>
                      {pasien.alamat}
                    </Text>
                  </div>
                </Group>

                <Group gap="xs">
                  <ActionIcon variant="subtle" color="blue" size="lg">
                    <IconEye size={18} />
                  </ActionIcon>
                  <ActionIcon variant="subtle" color="gray" size="lg">
                    <IconEdit size={18} />
                  </ActionIcon>
                  <ActionIcon variant="subtle" color="red" size="lg">
                    <IconTrash size={18} />
                  </ActionIcon>
                </Group>
              </Group>
            </Card>
          ))
        )}
      </Stack>

      {/* Footer note */}
      {pasienList.length > 0 && (
        <Text size="sm" c="dimmed" ta="center" mt="xl" opacity={0.7}>
          Data pasien di atas hanya contoh • Dalam aplikasi real gunakan database & autentikasi
        </Text>
      )}
    </Container>
  );
}