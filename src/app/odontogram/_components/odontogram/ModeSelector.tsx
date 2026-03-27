'use client';

import { Button, Stack, Text, Group } from '@mantine/core';
import {
  ODONTOGRAM_MODE_AMF,
  ODONTOGRAM_MODE_COF,
  ODONTOGRAM_MODE_FIS,
  ODONTOGRAM_MODE_CARIES,
  ODONTOGRAM_MODE_NVT,
  ODONTOGRAM_MODE_RCT,
  ODONTOGRAM_MODE_FMC,
  ODONTOGRAM_MODE_POC,
  ODONTOGRAM_MODE_IPX,
  ODONTOGRAM_MODE_FRM_ACR,
  ODONTOGRAM_MODE_BRIDGE,
  ODONTOGRAM_MODE_NON,
  ODONTOGRAM_MODE_UNE,
  ODONTOGRAM_MODE_PRE,
  ODONTOGRAM_MODE_ANO,
  ODONTOGRAM_MODE_CFR,
  ODONTOGRAM_MODE_RRX,
  ODONTOGRAM_MODE_MIS,
  ODONTOGRAM_MODE_ARROW_TOP_LEFT,
  ODONTOGRAM_MODE_ARROW_TOP_RIGHT,
  ODONTOGRAM_MODE_ARROW_TOP_TURN_LEFT,
  ODONTOGRAM_MODE_ARROW_TOP_TURN_RIGHT,
  ODONTOGRAM_MODE_ARROW_BOTTOM_LEFT,
  ODONTOGRAM_MODE_ARROW_BOTTOM_RIGHT,
  ODONTOGRAM_MODE_ARROW_BOTTOM_TURN_LEFT,
  ODONTOGRAM_MODE_ARROW_BOTTOM_TURN_RIGHT,
  ODONTOGRAM_MODE_HAPUS,
  ODONTOGRAM_MODE_DEFAULT,
} from './constants';

interface ModeSelectorProps {
  activeMode: number;
  onModeChange: (mode: number) => void;
}

export default function ModeSelector({ activeMode, onModeChange }: ModeSelectorProps) {
  const btn = (mode: number, label: string, color?: string) => (
    <Button
      size="xs"
      variant={activeMode === mode ? 'filled' : 'outline'}
      color={color || 'gray'}
      onClick={() => onModeChange(mode)}
    >
      {label}
    </Button>
  );

  return (
    <Stack gap="md" p="md" style={{ backgroundColor: '#f8f9fa', borderRadius: 8 }}>
      <div>
        <Text size="xs" fw={700} c="dimmed" mb="xs">FILLINGS</Text>
        <Group gap="xs">
          {btn(ODONTOGRAM_MODE_AMF, 'AMF')}
          {btn(ODONTOGRAM_MODE_COF, 'COF', 'green')}
          {btn(ODONTOGRAM_MODE_FIS, 'FIS', 'violet')}
          {btn(ODONTOGRAM_MODE_CARIES, 'CARIES', 'orange')}
        </Group>
      </div>

      <div>
        <Text size="xs" fw={700} c="dimmed" mb="xs">TREATMENTS</Text>
        <Group gap="xs">
          {btn(ODONTOGRAM_MODE_NVT, 'NVT')}
          {btn(ODONTOGRAM_MODE_RCT, 'RCT')}
          {btn(ODONTOGRAM_MODE_FMC, 'FMC')}
          {btn(ODONTOGRAM_MODE_POC, 'POC')}
          {btn(ODONTOGRAM_MODE_IPX, 'IPX')}
          {btn(ODONTOGRAM_MODE_FRM_ACR, 'FRM/ACR')}
          {btn(ODONTOGRAM_MODE_BRIDGE, 'BRIDGE')}
        </Group>
      </div>

      <div>
        <Text size="xs" fw={700} c="dimmed" mb="xs">TOOTH STATUS</Text>
        <Group gap="xs">
          {btn(ODONTOGRAM_MODE_NON, 'NON', 'red')}
          {btn(ODONTOGRAM_MODE_UNE, 'UNE', 'red')}
          {btn(ODONTOGRAM_MODE_PRE, 'PRE', 'red')}
          {btn(ODONTOGRAM_MODE_ANO, 'ANO', 'red')}
          {btn(ODONTOGRAM_MODE_CFR, 'CFR', 'red')}
          {btn(ODONTOGRAM_MODE_RRX, 'RRX', 'red')}
          {btn(ODONTOGRAM_MODE_MIS, 'MIS', 'red')}
        </Group>
      </div>

      <div>
        <Text size="xs" fw={700} c="dimmed" mb="xs">ARROWS</Text>
        <Group gap="xs">
          {btn(ODONTOGRAM_MODE_ARROW_TOP_LEFT, '↖ Top L', 'blue')}
          {btn(ODONTOGRAM_MODE_ARROW_TOP_RIGHT, '↗ Top R', 'blue')}
          {btn(ODONTOGRAM_MODE_ARROW_TOP_TURN_LEFT, '↰ TL', 'blue')}
          {btn(ODONTOGRAM_MODE_ARROW_TOP_TURN_RIGHT, '↱ TR', 'blue')}
          {btn(ODONTOGRAM_MODE_ARROW_BOTTOM_LEFT, '↙ Bot L', 'blue')}
          {btn(ODONTOGRAM_MODE_ARROW_BOTTOM_RIGHT, '↘ Bot R', 'blue')}
          {btn(ODONTOGRAM_MODE_ARROW_BOTTOM_TURN_LEFT, '↲ BL', 'blue')}
          {btn(ODONTOGRAM_MODE_ARROW_BOTTOM_TURN_RIGHT, '↳ BR', 'blue')}
        </Group>
      </div>

      <div>
        <Text size="xs" fw={700} c="dimmed" mb="xs">ACTIONS</Text>
        <Group gap="xs">
          {btn(ODONTOGRAM_MODE_DEFAULT, 'SELECT', 'cyan')}
          {btn(ODONTOGRAM_MODE_HAPUS, 'DELETE', 'red')}
        </Group>
      </div>
    </Stack>
  );
}