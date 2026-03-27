'use client';

import { Button, Group } from '@mantine/core';

interface FooterButtonsProps {
  onAkhiri?: () => void;
  onSimpan?: () => void;
  akhiriLabel?: string;
  simpanLabel?: string;
  akhiriColor?: string;
  simpanColor?: string;
  loading?: boolean;
  disabled?: boolean;
}

export default function FooterButtons({
  onAkhiri,
  onSimpan,
  akhiriLabel = 'Akhiri Konsultasi',
  simpanLabel = 'Simpan',
  akhiriColor = 'gray',
  simpanColor = '#02626b',
  loading = false,
  disabled = false,
}: FooterButtonsProps) {
  return (
    <Group
      justify="space-between"
      mt="xl"
      pt="md"
      style={{ borderTop: '1px solid #e9ecef' }}
    >
      <Button
        variant="light"
        color={akhiriColor}
        size="sm"
        radius="md"
        onClick={onAkhiri}
        disabled={disabled || loading}
        style={{ minWidth: 150 }}
      >
        {akhiriLabel}
      </Button>
      <Button
        variant="filled"
        color={simpanColor}
        size="sm"
        radius="md"
        onClick={onSimpan}
        loading={loading}
        disabled={disabled}
        style={{ minWidth: 150 }}
      >
        {simpanLabel}
      </Button>
    </Group>
  );
}