'use client';

import { useState } from 'react';
import {
  ActionIcon,
  Box,
  Button,
  Group,
  Modal,
  Select,
  Stack,
  Text,
  TextInput,
  UnstyledButton,
} from '@mantine/core';
import {
  IconSearch,
  IconAdjustments,
  IconCalendar,
  IconLayoutGrid,
  IconLayoutList,
} from '@tabler/icons-react';
import { DatePickerInput } from '@mantine/dates';

interface QueueFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedDoctor: string;
  onDoctorChange: (value: string) => void;
  doctors: string[];
  viewMode: 'card' | 'table';
  onViewModeChange: (mode: 'card' | 'table') => void;
  activeTab: string;
  onFilterApply: (filters: FilterValues) => void;
  selectedDate: string | null;
  onDateChange: (date: string | null) => void;
}

export interface FilterValues {
  jenisAntrean: string;
  status: string;
  jenisLayanan: string | null;
  waktuMulai: string;
  waktuSelesai: string;
  pembayaran: string;
}

// ── Chip button ──────────────────────────────────────────────────────────────
function ChipButton({ label, active, onClick, pill = false }: { label: string; active: boolean; onClick: () => void; pill?: boolean }) {
  return (
    <UnstyledButton
      onClick={onClick}
      style={{
        padding: '8px 16px',
        borderRadius: pill ? 24 : 8,
        border: active ? '1px solid #02626b' : '1px solid #dee2e6',
        backgroundColor: active ? '#e6f7f5' : 'white',
        color: active ? '#02626b' : '#868e96',
        fontSize: 15,
        fontWeight: active ? 600 : 400,
        cursor: 'pointer',
        transition: 'all 0.15s',
      }}
    >
      {label}
    </UnstyledButton>
  );
}

export default function QueueFilters({
  searchQuery,
  onSearchChange,
  selectedDoctor,
  onDoctorChange,
  doctors,
  viewMode,
  onViewModeChange,
  activeTab,
  onFilterApply,
  selectedDate,
  onDateChange,
}: QueueFiltersProps) {
  const [filterOpened, setFilterOpened] = useState(false);
  const [viewMenuOpened, setViewMenuOpened] = useState(false);

  // Filter state
  const [jenisAntrean, setJenisAntrean] = useState('Semua');
  const [status, setStatus] = useState('Semua');
  const [jenisLayanan, setJenisLayanan] = useState<string | null>(null);
  const [waktuMulai, setWaktuMulai] = useState('00:00');
  const [waktuSelesai, setWaktuSelesai] = useState('00:00');
  const [pembayaran, setPembayaran] = useState('Semua');

  const statusOptions = activeTab === 'saat-ini'
    ? ['Semua', 'Berlangsung', 'Dipanggil', 'Menunggu', 'Dijadwalkan']
    : ['Semua', 'Selesai', 'Dibatalkan'];

  const handleReset = () => {
    setJenisAntrean('Semua');
    setStatus('Semua');
    setJenisLayanan(null);
    setWaktuMulai('00:00');
    setWaktuSelesai('00:00');
    setPembayaran('Semua');
  };

  const handleApply = () => {
    onFilterApply({ jenisAntrean, status, jenisLayanan, waktuMulai, waktuSelesai, pembayaran });
    setFilterOpened(false);
  };

  return (
    <>
      {/* Search bar row */}
      <Group mb="sm" gap="sm">
        {/* Search */}
        <TextInput
          placeholder="Cari Nama Pasien"
          leftSection={<IconSearch size={16} />}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          style={{ flex: 1 }}
          size="md"
        />

        {/* Filter icon */}
        <ActionIcon
          variant="default"
          size="lg"
          onClick={() => setFilterOpened(true)}
          style={{ border: '1px solid #dee2e6' }}
        >
          <IconAdjustments size={18} />
        </ActionIcon>

        {/* Date picker */}
        <DatePickerInput
          placeholder="DD/MM/YYYY"
          value={selectedDate}
          onChange={(v) => onDateChange(v)}
          valueFormat="DD/MM/YYYY"
          leftSection={<IconCalendar size={16} />}
          clearable
          size="sm"
          style={{ minWidth: 160 }}
          popoverProps={{ position: 'bottom' }}
        />

        {/* View mode toggle */}
        <Box style={{ position: 'relative' }}>
          <ActionIcon
            variant="default"
            size="lg"
            style={{ border: '1px solid #dee2e6' }}
            onClick={() => setViewMenuOpened((v) => !v)}
          >
            {viewMode === 'card' ? <IconLayoutGrid size={18} /> : <IconLayoutList size={18} />}
          </ActionIcon>

          {viewMenuOpened && (
            <Box
              style={{
                position: 'absolute',
                top: '110%',
                right: 0,
                backgroundColor: 'white',
                border: '1px solid #dee2e6',
                borderRadius: 8,
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                minWidth: 140,
                zIndex: 100,
                overflow: 'hidden',
              }}
            >
              {[
                { label: 'Card View', value: 'card' as const, icon: <IconLayoutGrid size={16} /> },
                { label: 'Table View', value: 'table' as const, icon: <IconLayoutList size={16} /> },
              ].map((item) => (
                <Box
                  key={item.value}
                  onClick={() => { onViewModeChange(item.value); setViewMenuOpened(false); }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 16px',
                    cursor: 'pointer',
                    backgroundColor: viewMode === item.value ? '#e6f7f5' : 'white',
                    color: viewMode === item.value ? '#02626b' : '#495057',
                    fontSize: 14,
                  }}
                  onMouseEnter={(e) => { if (viewMode !== item.value) { e.currentTarget.style.backgroundColor = '#f8f9fa'; } }}
                  onMouseLeave={(e) => { if (viewMode !== item.value) { e.currentTarget.style.backgroundColor = 'white'; } }}
                >
                  {item.icon}
                  {item.label}
                </Box>
              ))}
            </Box>
          )}
        </Box>
      </Group>

      {/* Doctor filter chips */}
      <Group gap="xs" mb="md">
        {doctors.map((doc) => (
          <ChipButton
            key={doc}
            label={doc}
            active={selectedDoctor === doc}
            onClick={() => onDoctorChange(doc)}
          />
        ))}
      </Group>

      {/* Filter Modal */}
      <Modal
        opened={filterOpened}
        onClose={() => setFilterOpened(false)}
        centered
        size="md"
        radius="lg"
        padding="xl"
        withCloseButton={false}
      >
        <Stack gap="lg">
          {/* Header */}
          <Group justify="space-between" align="center">
            <ActionIcon variant="subtle" color="gray" onClick={() => setFilterOpened(false)}>
              ✕
            </ActionIcon>
            <Text fw={600} size="md">Filter</Text>
            <UnstyledButton onClick={handleReset}>
              <Text size="sm" c="#02626b" fw={500}>Reset</Text>
            </UnstyledButton>
          </Group>

          {/* Jenis Antrean */}
          <div>
            <Text size="sm" fw={500} mb="xs">Jenis Antrean</Text>
            <Group gap="xs">
              {['Semua', 'Prioritas', 'IGD', 'Dijadwalkan', 'Umum'].map((item) => (
                <ChipButton key={item} label={item} active={jenisAntrean === item} onClick={() => setJenisAntrean(item)} pill />
              ))}
            </Group>
          </div>

          {/* Status */}
          <div>
            <Text size="sm" fw={500} mb="xs">Status</Text>
            <Group gap="xs">
              {statusOptions.map((item) => (
                <ChipButton key={item} label={item} active={status === item} onClick={() => setStatus(item)} pill />
              ))}
            </Group>
          </div>

          {/* Jenis Layanan */}
          <div>
            <Text size="sm" fw={500} mb="xs">Jenis Layanan</Text>
            <Select
              placeholder="Pilih Jenis Layanan"
              data={['Konsultasi Tatap Muka', 'Telemedicine', 'Radiologi Thorax', 'Konsultasi Persalinan']}
              value={jenisLayanan}
              onChange={setJenisLayanan}
              size="sm"
              clearable
            />
          </div>

          {/* Waktu */}
          <div>
            <Group grow>
              <div>
                <Text size="sm" fw={500} mb="xs">Waktu Mulai</Text>
                <TextInput
                  type="time"
                  value={waktuMulai}
                  onChange={(e) => setWaktuMulai(e.target.value)}
                  size="sm"
                />
              </div>
              <div>
                <Text size="sm" fw={500} mb="xs">Waktu Selesai</Text>
                <TextInput
                  type="time"
                  value={waktuSelesai}
                  onChange={(e) => setWaktuSelesai(e.target.value)}
                  size="sm"
                />
              </div>
            </Group>
          </div>

          {/* Pembayaran */}
          <div>
            <Text size="sm" fw={500} mb="xs">Pembayaran</Text>
            <Group gap="xs">
              {['Semua', 'Pribadi', 'BPJS', 'Asuransi'].map((item) => (
                <ChipButton key={item} label={item} active={pembayaran === item} onClick={() => setPembayaran(item)} pill />
              ))}
            </Group>
          </div>

          {/* Apply Button */}
          <Button variant="filled" color="#02626b" size="md" radius="md" fullWidth onClick={handleApply}>
            Terapkan Filter
          </Button>
        </Stack>
      </Modal>
    </>
  );
}